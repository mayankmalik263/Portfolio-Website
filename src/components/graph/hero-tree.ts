import * as THREE from "three";
import { ACTIVITY, LANES, type COMMITS, type Lane } from "@/data/home";

type Options = {
  commits: typeof COMMITS;
  calm: boolean;
  /** Wide screens show the full text on the tile. Small screens show it below the tree. */
  wide: boolean;
  /** The commit in front changed. */
  onAt: (i: number) => void;
  /** A click on the tile in front. */
  onOpen: (i: number) => void;
};

/** The colour tokens of the site (graph.css). The light is set so that a flat surface shows its own token. */
const GROUND = "#111214";
const TILE = "#18191c";
const TILE_2 = "#202226";
const LINE = "#2b2e33";
const LINE_2 = "#3a3e44";
const INK = "#eeeae3";
const INK_2 = "#bdb8af";
const MUTED = "#8f8a82";
const COLOR: Record<Lane, string> = { main: INK, work: "#f0a35e", build: "#7db4ff", lead: "#c9a6ff" };
const LANE_KEYS = Object.keys(LANES) as Lane[];

/** The turn between two branches, and the height between them. */
const TURN = 2.15;
const RISE = 1.25;
/** The highest speed for one step, in commits per second. A longer way is a little faster. */
const SPEED = 0.6;
/** Leaves on the top of the trunk. The other leaves are on the branches. */
const CROWN = 75;

const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));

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

const picture = (src: string) =>
  new Promise<HTMLImageElement>((done, fail) => {
    const i = new Image();
    i.onload = () => done(i);
    i.onerror = () => fail(new Error(`Picture not found: ${src}`));
    i.src = src;
  });

/** Splits a text into lines that fit the width. */
function lines(g: CanvasRenderingContext2D, text: string, width: number) {
  const out = [""];
  for (const word of text.split(" ")) {
    const next = `${out[out.length - 1]} ${word}`.trim();
    if (g.measureText(next).width > width) out.push(word);
    else out[out.length - 1] = next;
  }
  return out;
}

/**
 * The commit history as a tree: the four lanes twist into a trunk, each commit is a branch with a tile,
 * and there is one leaf for each GitHub contribution. The newest commit is at the top.
 * At rest the tree is still. While the mouse is on the tree, the leaves move and the wheel turns the tree
 * in place of the page. The page scrolls again when the tree is at its end, or when the mouse is somewhere else.
 */
export async function createTree(host: HTMLElement, { commits, calm, wide, onAt, onOpen }: Options) {
  const css = getComputedStyle(host);
  const display = css.getPropertyValue("--g-display") || "sans-serif";
  const body = css.getPropertyValue("--g-body") || "sans-serif";
  const mono = css.getPropertyValue("--g-mono") || "monospace";
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  let pics: HTMLImageElement[];
  try {
    [pics] = await Promise.all([
      Promise.all(commits.map((c) => picture(c.slug ? `/_next/image?url=${encodeURIComponent(c.img)}&w=1080&q=75` : c.img))),
      document.fonts.load(`600 60px ${display}`),
      document.fonts.load(`400 36px ${body}`),
      document.fonts.load(`500 32px ${mono}`),
    ]);
  } catch (e) {
    renderer.dispose();
    throw e;
  }

  const el = renderer.domElement;
  el.setAttribute("aria-hidden", "true");
  host.append(el);
  const scene = new THREE.Scene();
  scene.add(new THREE.HemisphereLight("#ffffff", "#c9c5be", 2.6));
  const sun = new THREE.DirectionalLight("#fff4e6", 1.6);
  sun.position.set(-4, 7, 6);
  scene.add(sun);
  const cam = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
  const all = new THREE.Group();
  scene.add(all);

  const flat = (color: string) => new THREE.MeshLambertMaterial({ color });
  const pure = (color: string, more?: THREE.MeshBasicMaterialParameters) => new THREE.MeshBasicMaterial({ color, ...more });
  const add = <M extends THREE.Material>(to: THREE.Object3D, g: THREE.BufferGeometry, m: M, x = 0, y = 0, z = 0) => {
    const o = new THREE.Mesh(g, m);
    o.position.set(x, y, z);
    to.add(o);
    return o;
  };
  const glow = drawn(128, 128, (g) => {
    const q = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    q.addColorStop(0, "rgba(255,255,255,1)");
    q.addColorStop(0.4, "rgba(255,255,255,.35)");
    q.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = q;
    g.fillRect(0, 0, 128, 128);
  });

  /* Trunk and branches. */
  const last = commits.length - 1;
  const heightOf = (i: number) => 1.1 + (last - i) * RISE;
  const top = heightOf(0) + 1.25;
  const tube = (points: THREE.Vector3[], r: number, color: string) => {
    const curve = new THREE.CatmullRomCurve3(points);
    add(all, new THREE.TubeGeometry(curve, 160, r, 8), pure(color));
    return curve;
  };
  const trunk = (lane: Lane, y: number) => {
    const a = LANE_KEYS.indexOf(lane) * (Math.PI / 2) + y * 0.55;
    const r = 0.17 + 0.45 * Math.exp(-(y + 0.6) * 1.6);
    return V(Math.cos(a) * r, y, Math.sin(a) * r);
  };
  for (const lane of LANE_KEYS) {
    const p: THREE.Vector3[] = [];
    for (let y = -0.6; y < (lane === "main" ? top : top - 1); y += 0.2) p.push(trunk(lane, y));
    tube(p, 0.075, COLOR[lane]);
  }
  const branches = commits.map((c, i) => {
    const a = i * TURN;
    const y = heightOf(i);
    const s = trunk(c.lane, y - 0.9);
    const end = V(Math.cos(a) * 2.35, y + 0.75, Math.sin(a) * 2.35);
    const curve = tube(
      [s, V(s.x + Math.cos(a) * 0.35, y - 0.35, s.z + Math.sin(a) * 0.35), V(Math.cos(a) * 1.3, y + 0.35, Math.sin(a) * 1.3), end],
      0.05,
      COLOR[c.lane],
    );
    const twigs = [0, 1, 2].map((k) => {
      const q = curve.getPointAt(0.45 + k * 0.17);
      const w = a + (k % 2 ? 0.8 : -0.8);
      const z = V(q.x + Math.cos(w), q.y + 0.5 + k * 0.12, q.z + Math.sin(w));
      return tube([q, V((q.x + z.x) / 2, (q.y + z.y) / 2 + 0.18, (q.z + z.z) / 2), z], 0.022, COLOR[c.lane]);
    });
    return { lane: c.lane, curve, twigs, end };
  });

  /* Leaves: one for each contribution. */
  const count = Number(ACTIVITY.contributions.replace(/\D/g, ""));
  const soft = (r: number) => (Math.random() + Math.random() - 1) * r;
  const leaves = Array.from({ length: count }, (_, i) => {
    let p = V(0, top - 1.2 + Math.random() * 1.1, 0);
    let lane: Lane = "main";
    if (i >= CROWN) {
      const b = branches[i % branches.length];
      lane = b.lane;
      p = Math.random() < 0.7 ? b.twigs[i % 3].getPointAt(0.25 + Math.random() * 0.75) : b.curve.getPointAt(0.35 + Math.random() * 0.5);
    }
    return { x: p.x + soft(0.62), y: p.y + soft(0.5), z: p.z + soft(0.62), lane, size: Math.random(), turn: Math.random() * 6 };
  });
  const leaf = new THREE.OctahedronGeometry(0.085);
  leaf.scale(1, 0.35, 0.62);
  const foliage = new THREE.InstancedMesh(leaf, new THREE.MeshLambertMaterial(), count);
  foliage.frustumCulled = false;
  const tint = new THREE.Color();
  leaves.forEach((l, i) => foliage.setColorAt(i, tint.set(COLOR[l.lane]).multiplyScalar(0.4 + l.size * 0.75)));
  all.add(foliage);
  const falling = Array.from({ length: calm ? 0 : 26 }, (_, i) => ({
    m: add(all, leaf, flat(COLOR[LANE_KEYS[i % 4]])),
    a: Math.random() * 6.3,
    r: 0.8 + Math.random() * 2.6,
    start: Math.random() * 9,
  }));

  /* Ground with year rings. */
  add(all, new THREE.CircleGeometry(4.6, 90), flat(TILE), 0, -0.62, 0).rotation.x = -Math.PI / 2;
  for (let i = 1; i < 5; i++) add(all, new THREE.RingGeometry(i * 1.1 - 0.012, i * 1.1 + 0.012, 100), pure(LINE), 0, -0.61, 0).rotation.x = -Math.PI / 2;

  /* A tile for each commit. It hangs from the ring at the end of its branch. */
  const face = (i: number) => {
    const c = commits[i];
    const pic = pics[i];
    const shot = !!c.slug;
    const g0 = document.createElement("canvas").getContext("2d")!;
    g0.font = `600 60px ${display}`;
    const title = lines(g0, c.title, shot ? 900 : 780);
    g0.font = `400 36px ${body}`;
    const text = wide ? lines(g0, c.body, 904) : [];
    const y0 = shot ? 662 : 92;
    const yText = y0 + 92 + title.length * 66 + 8;
    const h = Math.max(shot ? 0 : 190, wide ? yText + (text.length - 1) * 50 + 52 : y0 + 92 + (title.length - 1) * 66 + 50);
    const map = drawn(1000, h, (g) => {
      g.fillStyle = TILE;
      g.beginPath();
      g.roundRect(3, 3, 994, h - 6, 18);
      g.fill();
      g.strokeStyle = LINE_2;
      g.lineWidth = 4;
      g.stroke();
      g.save();
      g.beginPath();
      if (shot) {
        g.roundRect(28, 28, 944, 560, 10);
        g.clip();
        g.drawImage(pic, 28, 28, 944, (944 * pic.height) / pic.width);
      } else {
        g.roundRect(846, 40, 108, 108, 12);
        g.fillStyle = "#fff";
        g.fill();
        g.clip();
        const q = Math.min(108 / pic.width, 108 / pic.height);
        g.drawImage(pic, 900 - (pic.width * q) / 2, 94 - (pic.height * q) / 2, pic.width * q, pic.height * q);
      }
      g.restore();
      g.font = `500 32px ${mono}`;
      g.fillStyle = COLOR[c.lane];
      g.fillText(c.hash, 48, y0);
      g.fillStyle = MUTED;
      g.fillText(c.when, 48 + g.measureText(`${c.hash}  `).width, y0);
      g.fillStyle = INK;
      g.font = `600 60px ${display}`;
      title.forEach((l, k) => g.fillText(l, 48, y0 + 92 + k * 66));
      g.fillStyle = INK_2;
      g.font = `400 36px ${body}`;
      text.forEach((l, k) => g.fillText(l, 48, yText + k * 50));
    });
    return { map, ratio: h / 1000 };
  };
  const W = wide ? 2.6 : 2.3;
  const tiles = commits.map((c, i) => {
    const { map, ratio } = face(i);
    const h = W * ratio;
    const g = new THREE.Group();
    g.position.copy(branches[i].end);
    g.rotation.y = Math.PI / 2 - i * TURN;
    all.add(g);
    add(g, new THREE.TorusGeometry(0.17, 0.04, 12, 44), pure(COLOR[c.lane]), 0, 0, 0.12);
    add(g, new THREE.CircleGeometry(0.15, 40), pure(GROUND), 0, 0, 0.12);
    const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glow, color: COLOR[c.lane], transparent: true, opacity: 0.45, depthWrite: false, blending: THREE.AdditiveBlending }));
    halo.scale.setScalar(1.7);
    g.add(halo);
    const sway = new THREE.Group();
    g.add(sway);
    const tile = new THREE.Group();
    tile.position.set(wide ? 0.6 : 0.3, h > 2 ? -0.95 : -0.5 - h / 2, 0.75);
    sway.add(tile);
    const front = add(tile, new THREE.PlaneGeometry(W, h), new THREE.MeshBasicMaterial({ map, transparent: true }));
    front.userData.i = i;
    const back = add(tile, new THREE.PlaneGeometry(W - 0.03, h - 0.03), pure(TILE_2, { transparent: true }), 0, 0, -0.01);
    back.rotation.y = Math.PI;
    return { sway, tile, front, back };
  });

  /* The place in the history: 0 is the newest commit. `v` goes to `goal` at a calm speed. */
  const s = { v: 0, goal: 0, speed: 0, top: SPEED };
  let at = -1;
  const go = (i: number) => {
    s.goal = i;
    s.top = Math.max(SPEED, Math.abs(i - s.v) / 4);
  };

  /* Pointer: move to look, drag to climb, click to open. A finger can still scroll the page. */
  const mouse = new THREE.Vector2();
  const ray = new THREE.Raycaster();
  let over = false;
  let held = false;
  let startX = 0;
  let startV = 0;
  let dragged = false;
  const place = (e: MouseEvent) => {
    const b = el.getBoundingClientRect();
    mouse.set(((e.clientX - b.left) / b.width) * 2 - 1, 1 - ((e.clientY - b.top) / b.height) * 2);
  };
  /** The left part of the picture is behind the text: there the mouse is not on the tree. */
  const onTree = () => !wide || mouse.x > -0.15;
  const hit = () => {
    ray.setFromCamera(mouse, cam);
    const h = ray.intersectObjects(tiles.filter((t) => t.tile.visible).map((t) => t.front))[0];
    return h ? (h.object.userData.i as number) : -1;
  };
  const down = (e: PointerEvent) => {
    if (e.button) return;
    place(e);
    held = true;
    dragged = false;
    startX = e.clientX;
    startV = s.v;
  };
  const move = (e: PointerEvent) => {
    place(e);
    over = e.pointerType === "mouse" && onTree();
    if (!held) {
      el.style.cursor = hit() >= 0 ? "pointer" : "grab";
      return;
    }
    const dx = e.clientX - startX;
    if (!dragged && Math.abs(dx) < 6) return;
    if (!dragged) {
      dragged = true;
      el.setPointerCapture(e.pointerId);
      el.style.cursor = "grabbing";
    }
    go(clamp(startV - dx * (wide ? 0.005 : 0.008), 0, last));
  };
  const up = (e: PointerEvent) => {
    if (!held) return;
    held = false;
    if (dragged) {
      go(Math.round(s.goal));
      return;
    }
    if (e.type !== "pointerup") return;
    const i = hit();
    if (i < 0) return;
    if (i === at) onOpen(i);
    else go(i);
  };
  const leave = () => {
    over = false;
  };
  /* The wheel. Each movement of the wheel (events less than 0.25 s apart) belongs to the tree or to the page. */
  let owner: "tree" | "page" = "page";
  let turned = -9999;
  let settle = 0;
  const wheel = (e: WheelEvent) => {
    const dy = e.deltaY * (e.deltaMode === 1 ? 33 : e.deltaMode === 2 ? 400 : 1);
    if (e.ctrlKey || Math.abs(dy) < Math.abs(e.deltaX) || !dy) return;
    place(e);
    const end = dy > 0 ? last : 0;
    const done = Math.abs(s.v - end) < 0.03;
    if (e.timeStamp - turned > 250) owner = onTree() && !done && el.getBoundingClientRect().top > -160 ? "tree" : "page";
    else if (done) owner = "page";
    turned = e.timeStamp;
    if (owner === "page") return;
    // Keep the page and its smooth scroll (Lenis, on the window) in place.
    e.preventDefault();
    e.stopPropagation();
    go(clamp(s.goal + clamp(dy, -120, 120) * 0.0025, 0, last));
    // After the wheel stops, go on to the next commit in the same direction.
    window.clearTimeout(settle);
    settle = window.setTimeout(() => go(clamp(dy > 0 ? Math.ceil(s.goal - 0.1) : Math.floor(s.goal + 0.1), 0, last)), 220);
  };
  el.addEventListener("wheel", wheel, { passive: false });
  el.addEventListener("pointerdown", down);
  el.addEventListener("pointermove", move);
  el.addEventListener("pointerup", up);
  el.addEventListener("pointercancel", up);
  el.addEventListener("pointerleave", leave);

  /* Size. A slow computer gets fewer pixels. */
  let sharp = Math.min(window.devicePixelRatio, 2);
  let stale = true;
  const fit = () => {
    const w = host.clientWidth;
    const h = host.clientHeight;
    if (!w || !h) return;
    renderer.setPixelRatio(sharp);
    renderer.setSize(w, h);
    cam.aspect = w / h;
    const need = wide ? 1.7 : 0.92;
    cam.fov = cam.aspect < need ? Math.min(80, (2 * Math.atan((Math.tan(Math.PI / 9) * need) / cam.aspect) * 180) / Math.PI) : 40;
    if (wide) cam.setViewOffset(w, h, -w * 0.15, 0, w, h);
    else cam.clearViewOffset();
    cam.updateProjectionMatrix();
    stale = true;
  };
  const size = new ResizeObserver(fit);
  size.observe(host);
  fit();

  const o = new THREE.Object3D();
  let lx = 0;
  let ly = 0;
  let before = 0;
  let slow = 0;
  /** 0 is still air, 1 is a soft wind. The time of the wind stops with it, so the leaves come to rest slowly. */
  let wind = 0;
  let air = 0;
  const frame = (now: number) => {
    const real = (now - before) / 1000;
    const d = Math.min(real, 0.05);
    before = now;

    const left = s.goal - s.v;
    if (calm) s.v = s.goal;
    else {
      const wish = clamp(left * 1.6, -s.top, s.top);
      s.speed += (wish - s.speed) * Math.min(1, d * 3.5);
      s.v += s.speed * d;
      if (Math.abs(left) < 0.0005 && Math.abs(s.speed) < 0.002) {
        s.v = s.goal;
        s.speed = 0;
      }
    }
    const blow = calm ? 0 : over || held ? 1 : 0;
    wind += (blow - wind) * Math.min(1, d * 1.3);
    if (!blow && wind < 0.004) wind = 0;
    air += d * wind * 0.7;
    const tx = over && !calm ? mouse.x : 0;
    const ty = over && !calm ? mouse.y : 0;
    lx += (tx - lx) * Math.min(1, d * 1.2);
    ly += (ty - ly) * Math.min(1, d * 1.2);

    /* Nothing moves: keep the last picture. */
    const busy = wind > 0 || s.speed !== 0 || left !== 0 || Math.abs(tx - lx) + Math.abs(ty - ly) > 0.002;
    if (!busy && !stale) {
      slow = 0;
      return;
    }
    if (busy && real < 0.2) {
      slow = clamp(slow + (real > 1 / 40 ? 1 : -1), 0, 45);
      if (slow === 45 && sharp > 1) {
        slow = 0;
        sharp = Math.max(1, sharp - 0.25);
        fit();
      }
    }
    stale = false;
    const next = clamp(Math.round(s.v), 0, last);
    if (next !== at) onAt((at = next));

    all.rotation.y = s.v * TURN - Math.PI / 2 + (wide ? 0.24 : 0.12) + lx * 0.12;
    const y = (last - s.v) * RISE + 0.95 + ly * 0.25;
    cam.position.set(0, y + 0.55, 9.3);
    cam.lookAt(0, y, 0);

    leaves.forEach((l, i) => {
      o.position.set(l.x + Math.sin(air * 1.3 + l.y * 2 + l.turn) * 0.05, l.y + Math.sin(air * 1.7 + l.turn) * 0.035, l.z);
      o.rotation.set(Math.sin(air + l.turn) * 0.5, l.turn + air * 0.2, Math.sin(air * 1.4 + l.turn) * 0.6);
      o.scale.setScalar(0.7 + l.size * 0.7);
      o.updateMatrix();
      foliage.setMatrixAt(i, o.matrix);
    });
    foliage.instanceMatrix.needsUpdate = true;
    /* A few leaves fall while the wind blows. */
    for (const f of falling) {
      f.m.visible = wind > 0.02;
      f.m.scale.setScalar(Math.max(0.001, wind));
      const q = (air * 0.5 + f.start) % 9;
      f.m.position.set(Math.cos(f.a + q * 0.5) * f.r, top - 0.6 - q, Math.sin(f.a + q * 0.5) * f.r);
      f.m.rotation.set(q * 2, q * 3, q);
    }
    tiles.forEach((c, i) => {
      const n = Math.max(0, 1 - Math.abs(i - s.v));
      c.tile.visible = Math.abs(i - s.v) < 1.6;
      c.front.material.opacity = 0.1 + 0.9 * Math.min(1, n * 1.4);
      c.back.material.opacity = 0.3 * n;
      c.tile.scale.setScalar(0.66 + 0.34 * n);
      c.sway.rotation.z = Math.sin(air * 0.9 + i) * 0.014;
    });
    renderer.render(scene, cam);
  };
  /* Draw only while the tree is on the screen. */
  const seen = new IntersectionObserver(([e]) => {
    before = performance.now();
    renderer.setAnimationLoop(e.isIntersecting ? frame : null);
  });
  seen.observe(host);

  return {
    go,
    dispose() {
      window.clearTimeout(settle);
      seen.disconnect();
      size.disconnect();
      renderer.setAnimationLoop(null);
      scene.traverse((x) => {
        const m = x as THREE.Mesh;
        m.geometry?.dispose();
        for (const q of [m.material ?? []].flat()) {
          (q as THREE.MeshBasicMaterial).map?.dispose();
          q.dispose();
        }
      });
      foliage.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      el.remove();
    },
  };
}
