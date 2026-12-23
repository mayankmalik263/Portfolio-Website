import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { Reflector } from "three/examples/jsm/objects/Reflector.js";
import type { WORKS } from "@/data/about";
import { gsap } from "@/lib/gsap";
import { SCULPTURES } from "./gallery-objects";

type Work = (typeof WORKS)[number];
type Options = {
  works: readonly Work[];
  map: HTMLCanvasElement;
  calm: boolean;
  /** The visitor stands at a project (0 to 4) or at the entrance (-1). */
  onNear: (i: number) => void;
  /** The visitor looks at a project (0 to 4), at the door (5) or at nothing (-1). */
  onAim: (i: number) => void;
  onWalk: (on: boolean) => void;
  onOpen: (i: number) => void;
};

/* The room, in metres. The entrance is at +z, the visitor looks to -z. */
const HX = 10;
const HZ = 14;
const TOP = 6.2;
const EYE = 1.7;
const DOOR = 5;
/** Place on the wall and turn of each project: two at the left, one at the end, two at the right. */
const BAYS = [
  { x: -HX, z: 5.4, turn: Math.PI / 2 },
  { x: -HX, z: -5.4, turn: Math.PI / 2 },
  { x: 0, z: -HZ, turn: 0 },
  { x: HX, z: -5.4, turn: -Math.PI / 2 },
  { x: HX, z: 5.4, turn: -Math.PI / 2 },
];
/** The colour tokens of the site (graph.css). The light is set so that a flat surface shows its own token. */
const GROUND = "#111214";
const TILE = "#18191c";
const TILE_2 = "#202226";
const LINE = "#2b2e33";
const LINE_2 = "#3a3e44";
const INK = "#eeeae3";
const INK_2 = "#bdb8af";
const PLINTH = { x: -4.15, z: 1.05, half: 0.42 };

const REFLECTION = {
  name: "BlurredReflection",
  uniforms: { color: { value: null }, tDiffuse: { value: null }, textureMatrix: { value: null } },
  vertexShader: /* glsl */ `
    uniform mat4 textureMatrix;
    varying vec4 vUv;
    void main() { vUv = textureMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
  fragmentShader: /* glsl */ `
    uniform sampler2D tDiffuse;
    varying vec4 vUv;
    void main() {
      vec2 uv = vUv.xy / vUv.w;
      vec3 c = vec3(0.0);
      for (int x = -2; x <= 2; x++) for (int y = -2; y <= 2; y++) c += texture2D(tDiffuse, uv + vec2(float(x) * 0.0016, float(y) * 0.0042)).rgb;
      gl_FragColor = vec4(c / 25.0, 1.0);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`,
};

/** Loads a picture at a useful size through the image service of Next.js. */
const picture = (src: string, width: number) =>
  new THREE.TextureLoader().loadAsync(`/_next/image?url=${encodeURIComponent(src)}&w=${width}&q=75`).then((t) => {
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    return t;
  });

function drawn(w: number, h: number, draw: (g: CanvasRenderingContext2D) => void) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  draw(c.getContext("2d")!);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

/** A hall with one wall for each project. The visitor walks freely, or goes straight to a project with `go`. */
export async function createGallery(host: HTMLElement, { works, map, calm, onNear, onAim, onWalk, onOpen }: Options) {
  const small = host.clientWidth < 700;
  const css = getComputedStyle(host);
  const mono = css.getPropertyValue("--g-mono") || "monospace";
  const sans = css.getPropertyValue("--g-display") || "sans-serif";
  const renderer = new THREE.WebGLRenderer({ antialias: true });
  const [pictures] = await Promise.all([
    Promise.all(works.map((w) => Promise.all(w.images.map((src, k) => picture(src, k || small ? 828 : 1920))))),
    document.fonts.load(`700 100px ${sans}`),
    document.fonts.load(`500 100px ${mono}`),
  ]);
  const el = renderer.domElement;
  el.setAttribute("aria-hidden", "true");
  host.prepend(el);
  renderer.shadowMap.enabled = !small;
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(GROUND);
  scene.fog = new THREE.Fog(GROUND, 16, 46);
  const cam = new THREE.PerspectiveCamera(50, 1, 0.05, 80);
  cam.rotation.order = "YXZ";

  /* Materials. */
  const slabs = drawn(512, 512, (g) => {
    g.fillStyle = "#fff";
    g.fillRect(0, 0, 512, 512);
    g.strokeStyle = "#8a8a8a";
    g.lineWidth = 3;
    g.strokeRect(0, 0, 512, 512);
  });
  slabs.wrapS = slabs.wrapT = THREE.RepeatWrapping;
  slabs.repeat.set(HX / 1.25, HZ / 1.25);
  const flat = (color: string) => new THREE.MeshLambertMaterial({ color });
  const pure = (color: string) => new THREE.MeshBasicMaterial({ color });
  const wallM = flat("#16171a");
  const panelM = flat(TILE);
  const columnM = flat(LINE);
  const beamM = flat(TILE_2);
  const metalM = flat(LINE_2);
  const woodM = flat(LINE_2);
  const lineM = pure(LINE_2);
  const lampM = pure(INK);
  const add = (parent: THREE.Object3D, g: THREE.BufferGeometry, m: THREE.Material | THREE.Material[], x: number, y: number, z: number, shadow = true) => {
    const mesh = new THREE.Mesh(g, m);
    mesh.position.set(x, y, z);
    mesh.castShadow = mesh.receiveShadow = shadow;
    parent.add(mesh);
    return mesh;
  };
  const block = (w: number, h: number, d: number) => new THREE.BoxGeometry(w, h, d);

  /* The shell: walls, floor, ceiling with beams and a skylight, columns. */
  for (const s of [-1, 1]) {
    add(scene, block(0.3, TOP, HZ * 2 + 0.6), wallM, s * (HX + 0.15), TOP / 2, 0);
    add(scene, block(HX * 2, TOP, 0.3), wallM, 0, TOP / 2, s * (HZ + 0.15));
    add(scene, block(0.04, 0.03, HZ * 2), lineM, s * (HX - 0.03), 0.1, 0, false);
    for (const z of [-HZ + 0.3, 0, HZ - 0.3]) add(scene, block(0.6, TOP, 0.9), columnM, s * (HX - 0.3), TOP / 2, z);
    for (const z of [-HZ, HZ]) add(scene, block(0.9, TOP, 0.6), columnM, s * 5.9, TOP / 2, z - Math.sign(z) * 0.3);
    add(scene, block(0.09, 0.07, HZ * 2 - 3), metalM, s * 5.2, TOP - 0.62, 0, false);
  }
  add(scene, block(HX * 2, 0.04, 0.03), lineM, 0, 0.1, -HZ + 0.03, false);
  const floor = add(scene, new THREE.PlaneGeometry(HX * 2, HZ * 2), new THREE.MeshStandardMaterial({ map: slabs, color: TILE, roughness: 0.6, transparent: !small, opacity: small ? 1 : 0.8 }), 0, 0.004, 0);
  floor.rotation.x = -Math.PI / 2;
  floor.castShadow = false;
  let mirror: Reflector | null = null;
  if (!small) {
    mirror = new Reflector(new THREE.PlaneGeometry(HX * 2, HZ * 2), { textureWidth: 1024, textureHeight: 512, multisample: 0, shader: REFLECTION });
    mirror.rotation.x = -Math.PI / 2;
    scene.add(mirror);
  }
  for (const s of [-1, 1]) {
    add(scene, block(HX - 1.6, 0.1, HZ * 2), beamM, s * (HX / 2 + 0.8), TOP + 0.05, 0, false);
    add(scene, block(0.14, 0.7, 20), beamM, s * 1.67, TOP + 0.25, 0, false);
  }
  add(scene, block(3.2, 0.1, HZ * 2), pure(TILE_2), 0, TOP + 0.62, 0, false);
  for (const s of [-1, 1]) add(scene, block(0.05, 0.03, 20), lampM, s * 1.55, TOP - 0.08, 0, false);
  for (let z = -12.6; z <= 12.6; z += 2.8) add(scene, block(HX * 2, 0.42, 0.22), beamM, 0, TOP - 0.2, z, false);
  scene.add(new THREE.HemisphereLight("#ffffff", "#d9d6d0", 3));
  const sky = new THREE.PointLight("#fff6ea", 26, 30, 1.5);
  sky.position.set(0, 5.2, 0);
  scene.add(sky);

  /* The commit graph of the site on the floor: `main` starts at the door, one branch goes to each project. */
  const lane = (points: THREE.Vector3[], color: string) => {
    const path = new THREE.CatmullRomCurve3(points);
    const tube = add(scene, new THREE.TubeGeometry(path, 160, 0.035, 6), pure(color), 0, 0.012, 0, false);
    tube.scale.y = 0.15;
    return path;
  };
  const commit = (x: number, z: number, color: string) => {
    const disc = add(scene, new THREE.CircleGeometry(0.15, 40), pure(GROUND), x, 0.022, z, false);
    const ring = add(scene, new THREE.RingGeometry(0.12, 0.17, 40), pure(color), x, 0.026, z, false);
    disc.rotation.x = ring.rotation.x = -Math.PI / 2;
  };
  lane([new THREE.Vector3(0, 0, HZ), new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, 0, -3.2)], INK);
  const paths = works.map((w, i) => {
    const { x, z } = BAYS[i];
    const s = Math.sign(x);
    const from = s ? z + (s < 0 ? 3.6 : 2.7) : -3.2;
    const points = s ? new THREE.CubicBezierCurve3(new THREE.Vector3(0, 0, from), new THREE.Vector3(0, 0, z), new THREE.Vector3(s * 0.6, 0, z), new THREE.Vector3(s * 3.4, 0, z)).getPoints(24) : [new THREE.Vector3(0, 0, from)];
    for (let k = 1; k <= 8; k++) points.push(s ? new THREE.Vector3(s * (3.4 + ((HX - 3.82) * k) / 8), 0, z) : new THREE.Vector3(0, 0, from - ((HZ - 3.62) * k) / 8));
    const path = lane(points, w.color);
    commit(0, from, s ? INK : w.color);
    commit(s ? s * 6.4 : 0, s ? z : -10.4, w.color);
    // The branch goes up the wall to the tile.
    add(scene, block(s ? 0.012 : 0.07, 0.6, s ? 0.07 : 0.012), pure(w.color), s ? s * (HX - 0.4) : 0, 0.3, s ? z : -HZ + 0.4, false);
    const spark = add(scene, new THREE.SphereGeometry(0.06, 16, 12), pure(INK), points[0].x, 0.06, points[0].z, false);
    spark.visible = !calm;
    return { path, spark };
  });

  /* Benches, and rings that hang under the skylight: one for each project. */
  const solid: [number, number, number, number][] = [];
  for (const x of [3.4, -3.4]) {
    add(scene, new RoundedBoxGeometry(0.85, 0.12, 2.8, 3, 0.03), woodM, x, 0.45, 0);
    for (const d of [-1, 1]) add(scene, block(0.6, 0.4, 0.08), metalM, x, 0.2, d);
    solid.push([x - 0.43, x + 0.43, -1.4, 1.4]);
  }
  const rings = works.map((w, i) => {
    const m = add(scene, new THREE.TorusGeometry(0.62 + i * 0.27, 0.022, 10, 120), pure(w.color), 0, 4.35, 0, false);
    m.rotation.set(i * 0.7, i * 1.1, 0);
    return m;
  });

  /* Text on the walls. */
  const words = (text: string, w: number, h: number, font: string, color: string, spacing = 0) => {
    const map2 = drawn(w, h, (g) => {
      g.fillStyle = color;
      g.font = font;
      g.letterSpacing = `${spacing}px`;
      g.textBaseline = "alphabetic";
      text.split("\n").forEach((line, i) => g.fillText(line, 6, h * 0.8 - (text.split("\n").length - 1 - i) * parseInt(font.slice(4)) * 1.35));
    });
    return map2;
  };
  /** Letters with real thickness: many thin layers, the front one in full colour. */
  const letters = (text: string, height: number) => {
    const group = new THREE.Group();
    const alpha = words(text, 1792, 256, `700 200px ${sans}`, "#fff", -5);
    const g = new THREE.PlaneGeometry(height * 7, height);
    const cutout = (color: string) => new THREE.MeshBasicMaterial({ map: alpha, color, alphaTest: 0.5 });
    const [side, front] = [cutout(LINE_2), cutout(INK)];
    for (let i = 0; i < 7; i++) add(group, g, i < 6 ? side : front, height * 3.5, 0, i * 0.014, false);
    return group;
  };

  /* The five walls. */
  const halo = drawn(256, 256, (g) => {
    const q = g.createRadialGradient(128, 128, 0, 128, 128, 128);
    q.addColorStop(0, "rgba(255,255,255,.95)");
    q.addColorStop(0.5, "rgba(255,255,255,.7)");
    q.addColorStop(0.76, "rgba(255,255,255,.18)");
    q.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = q;
    g.fillRect(0, 0, 256, 256);
  });
  const shine = (color: string, opacity: number) => new THREE.MeshBasicMaterial({ map: halo, color, opacity, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false });
  const targets: THREE.Object3D[] = [];
  const bays = works.map((work, i) => {
    const at = BAYS[i];
    const bay = new THREE.Group();
    bay.position.set(at.x, 0, at.z);
    bay.rotation.y = at.turn;
    scene.add(bay);
    // A raised panel with light behind it.
    add(bay, new THREE.PlaneGeometry(15.5, 10), shine(work.color, 0.36), 0, 2.95, 0.03, false);
    // Like a tile of the site: a thin border around a flat surface.
    add(bay, new RoundedBoxGeometry(8.94, 4.79, 0.16, 3, 0.05), lineM, 0, 2.95, 0.29);
    add(bay, new RoundedBoxGeometry(8.9, 4.75, 0.16, 3, 0.05), panelM, 0, 2.95, 0.3);
    const wash = add(bay, new THREE.PlaneGeometry(9, 5), shine(work.color, 0.1), 0, 0.012, 2.6, false);
    wash.rotation.x = -Math.PI / 2;
    const title = letters(work.name, 0.8);
    title.position.set(-3.3, 4.83, 0.4);
    bay.add(title);

    // The screens keep the shape of their picture.
    const screens = pictures[i].map((tex, k) => {
      const img = tex.image as HTMLImageElement;
      const w = k ? 2.25 : 4.95;
      const h = (w * img.height) / img.width;
      const group = new THREE.Group();
      group.position.set(k ? 3.02 : -0.76, k ? (k === 1 ? 2.86 + h / 2 : 2.7 - h / 2) : 2.78, 0.46);
      const frame = add(group, new RoundedBoxGeometry(w + 0.1, h + 0.1, 0.13, 3, 0.03), new THREE.MeshLambertMaterial({ color: LINE, emissive: work.color, emissiveIntensity: 0 }), 0, 0, 0);
      const face = add(group, new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false, fog: false }), 0, 0, 0.068, false);
      face.userData.bay = i;
      targets.push(face);
      bay.add(group);
      return { group, frame: frame.material as THREE.MeshLambertMaterial, face: face.material as THREE.MeshBasicMaterial, tex };
    });
    // The label below the main screen.
    const branch = `feat/${work.slug}`;
    const label = drawn(1600, 90, (g) => {
      g.font = `500 40px ${mono}`;
      g.fillStyle = work.color;
      g.fillText(branch, 6, 62);
      const w = g.measureText(branch).width;
      g.font = `500 42px ${sans}`;
      g.fillStyle = INK_2;
      g.fillText(work.tags.join("  /  "), w + 46, 62);
    });
    add(bay, new THREE.PlaneGeometry(6.4, 0.36), new THREE.MeshBasicMaterial({ map: label, transparent: true, depthWrite: false }), -0.04, 0.92, 0.4, false);

    // The object on its plinth.
    add(bay, new RoundedBoxGeometry(PLINTH.half * 2, 1.05, PLINTH.half * 2, 3, 0.02), columnM, PLINTH.x, 0.525, PLINTH.z);
    const object = SCULPTURES[i](work.color);
    object.group.position.set(PLINTH.x, 1.72, PLINTH.z);
    object.group.traverse((o) => {
      o.castShadow = true;
      o.userData.bay = i;
    });
    bay.add(object.group);
    targets.push(object.group);

    // Two lamps on the rail with a soft beam.
    const lamp = new THREE.SpotLight("#fff4e6", 95, 14, 0.74, 0.75, 1.7);
    lamp.position.set(0.2, TOP - 0.75, 4.8);
    lamp.target.position.set(-0.4, 1.9, 0);
    lamp.castShadow = !small;
    lamp.shadow.mapSize.set(1024, 1024);
    lamp.shadow.bias = -0.0004;
    lamp.shadow.normalBias = 0.03;
    lamp.shadow.radius = 5;
    lamp.shadow.autoUpdate = false;
    lamp.shadow.needsUpdate = true;
    bay.add(lamp, lamp.target);
    for (const x of [-2.2, 0.2, 2.6]) {
      const body = add(bay, new THREE.CylinderGeometry(0.1, 0.12, 0.34, 20), metalM, x, TOP - 0.86, 4.7, false);
      body.rotation.x = 0.85;
      const bulb = add(bay, new THREE.CircleGeometry(0.095, 20), lampM, x, TOP - 0.98, 4.56, false);
      bulb.rotation.x = 2.42;
    }

    bay.updateMatrixWorld(true);
    const p = bay.localToWorld(new THREE.Vector3(PLINTH.x, 0, PLINTH.z));
    solid.push([p.x - PLINTH.half, p.x + PLINTH.half, p.z - PLINTH.half, p.z + PLINTH.half]);
    const stop = bay.localToWorld(new THREE.Vector3(-0.35, 0, 7.5));
    let video: HTMLVideoElement | null = null;
    let film: THREE.VideoTexture | null = null;
    /** The main screen plays the demo while the visitor stands here. */
    const play = (on: boolean) => {
      if (!("video" in work) || !work.video || calm) return;
      if (on && !video) {
        video = document.createElement("video");
        Object.assign(video, { src: small ? work.video.replace(".mp4", "-preview.mp4") : work.video, muted: true, loop: true, playsInline: true });
        film = new THREE.VideoTexture(video);
        film.colorSpace = THREE.SRGBColorSpace;
        video.addEventListener("playing", () => {
          if (!video || !film) return;
          // Fill the screen without a stretch: cut what is too much.
          const img = screens[0].tex.image as HTMLImageElement;
          const more = video.videoWidth / video.videoHeight / (img.width / img.height);
          film.repeat.set(Math.min(1, 1 / more), Math.min(1, more));
          film.offset.set((1 - film.repeat.x) / 2, 1 - film.repeat.y);
          screens[0].face.map = film;
          screens[0].face.needsUpdate = true;
        });
      }
      if (on) video?.play().catch(() => {});
      else video?.pause();
    };
    const end = () => {
      video?.pause();
      video?.removeAttribute("src");
      film?.dispose();
    };
    return { screens, object, lamp, stop, turn: at.turn, play, end };
  });

  /* The way out: a door to all projects, behind the visitor. */
  const door = new THREE.Group();
  door.position.set(0, 0, HZ);
  door.rotation.y = Math.PI;
  scene.add(door);
  for (const s of [-1, 1]) add(door, block(0.22, 3.5, 0.5), metalM, s * 1.3, 1.75, 0.25);
  add(door, block(2.82, 0.22, 0.5), metalM, 0, 3.6, 0.25);
  const light = drawn(64, 256, (g) => {
    const q = g.createLinearGradient(0, 0, 0, 256);
    q.addColorStop(0, INK_2);
    q.addColorStop(1, INK);
    g.fillStyle = q;
    g.fillRect(0, 0, 64, 256);
  });
  const way = add(door, new THREE.PlaneGeometry(2.4, 3.5), new THREE.MeshBasicMaterial({ map: light, toneMapped: false }), 0, 1.75, 0.06, false);
  way.userData.bay = DOOR;
  targets.push(way);
  add(door, new THREE.PlaneGeometry(9, 8), shine(INK, 0.16), 0, 2, 0.03, false);
  const exit = letters("All projects", 0.62);
  exit.position.set(-1.2, 4.3, 0.05);
  door.add(exit);

  /* The visitor. */
  const me = { x: 0, z: 12.6, yaw: 0, pitch: 0.06, y: 0, vx: 0, vz: 0, vy: 0, step: 0 };
  const lean = { x: 0, y: 0 };
  const mouse = new THREE.Vector2();
  const keys = new Set<string>();
  const stick = { x: 0, y: 0 };
  let walking = false;
  let locked = false;
  let over = false;
  let near = -1;
  let aim = -1;
  let drag: { x: number; y: number; far: number; id: number } | null = null;
  let tour: gsap.core.Timeline | null = null;

  const setNear = (i: number) => {
    if (i === near) return;
    bays[near]?.play(false);
    near = i;
    bays[near]?.play(true);
    onNear(i);
  };
  /** Straight to a project (0 to 4) or back to the entrance (-1), also from the other end of the hall. */
  const go = (i: number, slow = 1) => {
    const bay = bays[i];
    const to = bay ? { x: bay.stop.x, z: bay.stop.z, yaw: bay.turn, pitch: 0.165 } : { x: 0, z: 11.4, yaw: 0, pitch: 0.06 };
    const turn = Math.atan2(Math.sin(to.yaw - me.yaw), Math.cos(to.yaw - me.yaw));
    const far = Math.hypot(to.x - me.x, to.z - me.z);
    const time = calm ? 0 : (0.9 + far * 0.075 + Math.abs(turn) * 0.12) * slow;
    tour?.kill();
    me.vx = me.vz = 0;
    tour = gsap
      .timeline({ onComplete: () => void (tour = null) })
      .to(me, { x: to.x, z: to.z, duration: time, ease: "power2.inOut" }, 0)
      .to(me, { yaw: me.yaw + turn, pitch: to.pitch, duration: time, ease: "power2.inOut" }, 0);
    setNear(i);
  };

  const walk = () => {
    if (walking) return;
    walking = true;
    tour?.kill();
    tour = null;
    host.scrollIntoView({ block: "center", behavior: "instant" });
    window.dispatchEvent(new Event("scroll:stop"));
    // The mouse turns the head. Without this browser feature, or on a phone, a drag does it.
    if (window.matchMedia("(pointer: fine)").matches) Promise.resolve(el.requestPointerLock?.()).catch(() => {});
    onWalk(true);
  };
  const stop = () => {
    if (!walking) return;
    walking = false;
    keys.clear();
    stick.x = stick.y = 0;
    window.dispatchEvent(new Event("scroll:start"));
    if (document.pointerLockElement === el) document.exitPointerLock();
    onWalk(false);
  };
  const onLock = () => {
    const was = locked;
    locked = document.pointerLockElement === el;
    if (was && !locked) stop();
  };
  const look = (dx: number, dy: number, speed: number) => {
    tour?.kill();
    tour = null;
    me.yaw -= dx * speed;
    me.pitch = Math.max(-1.1, Math.min(1.1, me.pitch - dy * speed));
  };

  const ray = new THREE.Raycaster();
  const centre = new THREE.Vector2();
  const find = (p: THREE.Vector2) => {
    ray.setFromCamera(p, cam);
    ray.far = 14;
    const hit = ray.intersectObjects(targets, true)[0];
    return hit ? (hit.object.userData.bay as number) : -1;
  };
  const place = (e: PointerEvent) => {
    const b = el.getBoundingClientRect();
    mouse.set(((e.clientX - b.left) / b.width) * 2 - 1, 1 - ((e.clientY - b.top) / b.height) * 2);
  };
  const down = (e: PointerEvent) => {
    if (e.button) return;
    place(e);
    drag = { x: e.clientX, y: e.clientY, far: 0, id: e.pointerId };
  };
  const move = (e: PointerEvent) => {
    if (locked) {
      // Some browsers report one very large step after the lock.
      if (Math.abs(e.movementX) < 400) look(e.movementX, e.movementY, 0.0021);
      return;
    }
    over = e.target === el;
    if (over) place(e);
    if (!drag || drag.id !== e.pointerId) return;
    const dx = e.clientX - drag.x;
    const dy = e.clientY - drag.y;
    drag.x = e.clientX;
    drag.y = e.clientY;
    drag.far += Math.abs(dx) + Math.abs(dy);
    if (drag.far > 6) look(-dx, walking ? -dy : 0, 0.0045);
  };
  const up = (e: PointerEvent) => {
    if (!drag || drag.id !== e.pointerId) return;
    const tap = drag.far < 7 && e.type === "pointerup";
    drag = null;
    if (!tap) return;
    const i = find(locked ? centre : mouse);
    if (i >= 0) open(i);
    else if (!walking && e.pointerType === "mouse") walk();
  };
  const open = (i: number) => {
    stop();
    onOpen(i);
  };
  const MOVES = ["KeyW", "KeyA", "KeyS", "KeyD", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"];
  const press = (e: KeyboardEvent) => {
    if (e.ctrlKey || e.metaKey || e.altKey || (e.target as HTMLElement).closest?.("input, textarea, select, [contenteditable]")) return;
    // The first W, A, S or D starts the walk when the hall fills most of the screen.
    if (!walking && shown > 0.75 && MOVES.indexOf(e.code) >= 0 && MOVES.indexOf(e.code) < 4) walk();
    if (!walking) return;
    if (e.code === "Escape") return stop();
    if (e.code === "KeyE" || e.code === "Enter") {
      if (e.code === "Enter" && e.target instanceof HTMLButtonElement) return;
      if (aim >= 0) open(aim);
    } else if (e.code === "KeyF") {
      if (document.fullscreenElement) document.exitFullscreen();
      else host.requestFullscreen?.().catch(() => {});
    } else if (e.code === "Space") {
      if (!me.y) me.vy = 4.2;
    } else if (MOVES.includes(e.code) || e.code.startsWith("Shift")) {
      tour?.kill();
      tour = null;
      keys.add(e.code);
    } else return;
    e.preventDefault();
  };
  const release = (e: KeyboardEvent) => void keys.delete(e.code);
  const blur = () => keys.clear();
  el.addEventListener("pointerdown", down);
  window.addEventListener("pointermove", move);
  window.addEventListener("pointerup", up);
  window.addEventListener("pointercancel", up);
  window.addEventListener("keydown", press);
  window.addEventListener("keyup", release);
  window.addEventListener("blur", blur);
  document.addEventListener("pointerlockchange", onLock);

  const free = (x: number, z: number) => {
    const r = 0.38;
    // Far enough from the walls to see a full screen.
    if (Math.abs(x) > HX - 2.6 || z < -HZ + 2.6 || z > HZ - 1.1) return false;
    return !solid.some(([a, b, c, d]) => x > a - r && x < b + r && z > c - r && z < d + r);
  };

  const pen = map.getContext("2d")!;
  /** The small map: the room, the projects and the place of the visitor. */
  const chart = () => {
    const w = map.width;
    const s = w / (HX * 2 + 2);
    const px = (x: number) => (x + HX + 1) * s;
    const pz = (z: number) => (z + HZ + 1) * s;
    pen.clearRect(0, 0, w, map.height);
    pen.fillStyle = "rgba(24,25,28,.9)";
    pen.strokeStyle = LINE_2;
    pen.lineWidth = 2;
    pen.beginPath();
    pen.roundRect(px(-HX), pz(-HZ), HX * 2 * s, HZ * 2 * s, 8);
    pen.fill();
    pen.stroke();
    pen.fillStyle = "rgba(238,234,227,.22)";
    solid.forEach(([a, b, c, d]) => pen.fillRect(px(a), pz(c), (b - a) * s, (d - c) * s));
    BAYS.forEach((b, i) => {
      const wide = b.turn ? 8 : 50 * (s / 5);
      const high = b.turn ? 8 * s : 8;
      pen.fillStyle = works[i].color;
      pen.globalAlpha = near === i || aim === i ? 1 : 0.6;
      pen.fillRect(px(b.x) - (b.turn ? wide / 2 : 4 * s), pz(b.z) - high / 2, b.turn ? wide : 8 * s, high);
    });
    pen.globalAlpha = 1;
    pen.save();
    pen.translate(px(me.x), pz(me.z));
    pen.rotate(-me.yaw);
    pen.fillStyle = "rgba(238,234,227,.16)";
    pen.beginPath();
    pen.moveTo(0, 0);
    pen.arc(0, 0, 46, -Math.PI / 2 - 0.6, -Math.PI / 2 + 0.6);
    pen.fill();
    pen.fillStyle = "#eeeae3";
    pen.beginPath();
    pen.moveTo(0, -12);
    pen.lineTo(8, 9);
    pen.lineTo(0, 5);
    pen.lineTo(-8, 9);
    pen.fill();
    pen.restore();
  };

  let wide = 50;
  let tick = 0;
  const draw = (d: number, t: number) => {
    const on = (...k: string[]) => (k.some((c) => keys.has(c)) ? 1 : 0);
    const run = on("ShiftLeft", "ShiftRight");
    if (walking) {
      let f = on("KeyW", "ArrowUp") - on("KeyS", "ArrowDown") - stick.y;
      let s = on("KeyD", "ArrowRight") - on("KeyA", "ArrowLeft") + stick.x;
      const l = Math.hypot(f, s);
      if (l > 1) {
        f /= l;
        s /= l;
      }
      const speed = run ? 7.6 : 4.3;
      const sin = Math.sin(me.yaw);
      const cos = Math.cos(me.yaw);
      const ease = 1 - Math.exp(-d * 10);
      me.vx += ((-sin * f + cos * s) * speed - me.vx) * ease;
      me.vz += ((-cos * f - sin * s) * speed - me.vz) * ease;
      const x = me.x + me.vx * d;
      const z = me.z + me.vz * d;
      // Along a wall the visitor slides instead of a full stop. From inside a solid thing every step out is free.
      const stuck = !free(me.x, me.z);
      if (stuck || free(x, me.z)) me.x = Math.max(-HX + 2.6, Math.min(HX - 2.6, x));
      else me.vx = 0;
      if (stuck || free(me.x, z)) me.z = Math.max(-HZ + 2.6, Math.min(HZ - 1.1, z));
      else me.vz = 0;
      me.vy -= 11 * d;
      me.y = Math.max(0, me.y + me.vy * d);
      if (!me.y) me.vy = Math.max(0, me.vy);

      let best = -1;
      let least = 6.4;
      bays.forEach((b, i) => {
        const dist = Math.hypot(b.stop.x - me.x, b.stop.z - me.z);
        if (dist < least && Math.cos(me.yaw - b.turn) > 0.2) [best, least] = [i, dist];
      });
      if (best >= 0 || me.z > 9) setNear(best);
    } else {
      me.y *= 0.85;
    }
    const pace = walking ? Math.hypot(me.vx, me.vz) : 0;
    me.step += pace * d * 1.75;
    const still = walking || drag || !over;
    lean.x += ((still ? 0 : mouse.x) - lean.x) * 0.05;
    lean.y += ((still ? 0 : mouse.y) - lean.y) * 0.05;
    const bob = calm || me.y ? 0 : Math.min(1, pace / 4);
    cam.position.set(me.x + Math.cos(me.yaw) * lean.x * 0.35, EYE + me.y + Math.sin(me.step * 2) * 0.035 * bob, me.z - Math.sin(me.yaw) * lean.x * 0.35);
    cam.rotation.set(me.pitch + lean.y * 0.03, me.yaw - lean.x * 0.07, calm ? 0 : Math.sin(me.step) * 0.004 * bob);
    const fov = wide + (run && pace > 5 && !calm ? 7 : 0);
    if (Math.abs(cam.fov - fov) > 0.05) {
      cam.fov += (fov - cam.fov) * 0.12;
      cam.updateProjectionMatrix();
    }
    cam.updateMatrixWorld();

    const now = locked || (walking && !over) ? find(centre) : over && !(drag && drag.far > 6) ? find(mouse) : walking ? find(centre) : -1;
    if (now !== aim) {
      aim = now;
      onAim(aim);
    }
    el.style.cursor = aim >= 0 ? "pointer" : "grab";
    bays.forEach((b, i) => {
      b.screens.forEach((s, k) => {
        s.group.position.z += ((aim === i ? 0.74 - k * 0.08 : 0.46) - s.group.position.z) * 0.12;
        s.frame.emissiveIntensity += ((aim === i ? 0.9 : 0) - s.frame.emissiveIntensity) * 0.12;
      });
      if (calm) return;
      b.object.group.rotation.y = t * 0.45 + i;
      b.object.group.position.y = 1.72 + Math.sin(t * 1.1 + i) * 0.05;
      b.object.move(t);
      // Only the light near the visitor paints new shadows.
      b.lamp.shadow.autoUpdate = i === near || i === aim;
    });
    if (!calm) paths.forEach(({ path, spark }, i) => {
      path.getPointAt((t * 0.16 + i * 0.2) % 1, spark.position);
      spark.position.y = 0.06;
    });
    if (!calm) rings.forEach((r, i) => r.rotation.set(i * 0.7 + t * (0.12 + i * 0.02), i * 1.1 + t * 0.09, 0));
    renderer.render(scene, cam);
    if (walking && tick++ % 2 === 0) chart();
  };

  /** A slow computer gets fewer pixels, so that the walk stays smooth. */
  let sharp = 1;
  let slow = 0;
  const pace = (ms: number) => {
    slow = Math.max(0, slow + (ms > 21 ? 1 : -1));
    if (slow < 45 || sharp < 0.6) return;
    slow = 0;
    sharp *= 0.85;
    fit();
  };

  const fit = () => {
    const w = host.clientWidth;
    const h = host.clientHeight;
    if (!w || !h) return;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, small ? 1.75 : 1.5) * sharp);
    renderer.setSize(w, h);
    cam.aspect = w / h;
    wide = cam.aspect < 1.75 ? Math.min(82, THREE.MathUtils.radToDeg(2 * Math.atan((Math.tan(THREE.MathUtils.degToRad(25)) * 1.75) / cam.aspect))) : 50;
    cam.fov = wide;
    cam.updateProjectionMatrix();
  };
  const size = new ResizeObserver(fit);
  size.observe(host);
  fit();
  chart();

  let last = 0;
  let seen = false;
  let shown = 0;
  const watch = new IntersectionObserver(
    ([e]) => {
      shown = e.intersectionRatio;
      const live = shown > 0.08;
      if (!live) stop();
      if (shown > 0.3 && !seen) {
        seen = true;
        if (near < 0) go(-1, 1.6);
      }
      if (!last !== live) return;
      last = live ? performance.now() : 0;
      renderer.setAnimationLoop(
        live
          ? () => {
              const t = performance.now();
              pace(t - last);
              draw(Math.min((t - last) / 1000, 0.05), t / 1000);
              last = t;
            }
          : null,
      );
      if (live) bays[near]?.play(true);
      else bays[near]?.play(false);
    },
    { threshold: [0, 0.1, 0.35, 0.6, 0.8, 1] },
  );
  watch.observe(host);

  const dispose = () => {
    stop();
    watch.disconnect();
    size.disconnect();
    tour?.kill();
    renderer.setAnimationLoop(null);
    window.removeEventListener("pointermove", move);
    window.removeEventListener("pointerup", up);
    window.removeEventListener("pointercancel", up);
    window.removeEventListener("keydown", press);
    window.removeEventListener("keyup", release);
    window.removeEventListener("blur", blur);
    document.removeEventListener("pointerlockchange", onLock);
    bays.forEach((b) => b.end());
    mirror?.dispose();
    scene.traverse((o) => {
      const m = o as THREE.Mesh;
      m.geometry?.dispose();
      [m.material].flat().forEach((x) => {
        (x as THREE.MeshStandardMaterial | undefined)?.map?.dispose();
        x?.dispose();
      });
      if (o instanceof THREE.SpotLight) o.dispose();
    });
    renderer.dispose();
    el.remove();
  };
  return { go, walk, stop, stick, dispose };
}
