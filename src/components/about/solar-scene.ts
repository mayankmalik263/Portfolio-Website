import * as THREE from "three";
import type { ROLES } from "@/data/about";
import { gsap } from "@/lib/gsap";
import { AIR, BAKE, BALL_VERTEX, GLOW, GLOW_VERTEX, PLAIN_VERTEX, SUN } from "./solar-shaders";

type Role = (typeof ROLES)[number];

/** Look of each planet, in the order of ROLES after the sun. `angle` is the start place on the orbit. */
const LOOK = [
  { size: 1.2, angle: 0.2, air: "#ffe9c9", bump: 1.2, tilt: 0.3, rough: 0.9 },
  { size: 0.86, angle: 2.6, air: "#6db8ff", bump: 5, tilt: 0.12, rough: 0.62 },
  { size: 0.76, angle: 5.0, air: "#ffab6b", bump: 9, tilt: -0.35, rough: 0.95 },
  { size: 0.82, angle: 1.7, air: "#c9a6ff", bump: 6, tilt: 0.35, rough: 0.55 },
  { size: 0.88, angle: 3.75, air: "#7db4ff", bump: 3, tilt: -0.25, rough: 0.7 },
];
const SUN_SIZE = 1.7;
const orbit = (i: number) => 4.2 + i * 1.65;
const vec = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);

/**
 * The solar system of the About page: the sun is Mayank, each planet is a team, each dot in a ring is one person.
 * `onPick` runs when the visitor clicks the sun (0) or a planet (1 to 5). `go(-1)` shows everything.
 */
export function createSolar(box: HTMLElement, roles: readonly Role[], calm: boolean, onPick: (i: number) => void) {
  const small = box.clientWidth < 700;
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.domElement.setAttribute("aria-hidden", "true");
  box.append(renderer.domElement);
  const scene = new THREE.Scene();
  const cam = new THREE.PerspectiveCamera(38, 1, 0.1, 300);
  // Light on the night sides: strong in the view of all teams, weak near a planet.
  const fill = new THREE.DirectionalLight("#fff4e6", 1.5);
  fill.position.set(0, 12, 23);
  scene.add(fill, new THREE.AmbientLight("#e4e2f0", 0.16), new THREE.PointLight("#fff0dc", 3.3, 0, 0));
  const sys = new THREE.Group();
  scene.add(sys);
  const targets: THREE.WebGLRenderTarget[] = [];

  /* Surfaces: painted once into textures, so that the moving picture stays fast. */
  const bakeScene = new THREE.Scene();
  const bakeMat = new THREE.ShaderMaterial({ vertexShader: PLAIN_VERTEX, fragmentShader: BAKE, uniforms: { kind: { value: 0 }, pass: { value: 0 } }, depthTest: false });
  const bakeQuad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), bakeMat);
  bakeQuad.frustumCulled = false;
  bakeScene.add(bakeQuad);
  const bake = (kind: number, pass: number) => {
    const w = small ? 1024 : 2048;
    const rt = new THREE.WebGLRenderTarget(w, w / 2, { generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, depthBuffer: false, colorSpace: pass === 1 ? THREE.NoColorSpace : THREE.SRGBColorSpace });
    rt.texture.wrapS = THREE.RepeatWrapping;
    rt.texture.anisotropy = 8;
    bakeMat.uniforms.kind.value = kind;
    bakeMat.uniforms.pass.value = pass;
    renderer.setRenderTarget(rt);
    renderer.render(bakeScene, cam);
    renderer.setRenderTarget(null);
    targets.push(rt);
    return rt.texture;
  };

  /* The sun. */
  const time = { value: 0 };
  const sun = new THREE.Mesh(new THREE.SphereGeometry(SUN_SIZE, 96, 64), new THREE.ShaderMaterial({ vertexShader: BALL_VERTEX, fragmentShader: SUN, uniforms: { time } }));
  const glowSize = SUN_SIZE * 3.4;
  const glow = new THREE.Mesh(
    new THREE.PlaneGeometry(2, 2),
    new THREE.ShaderMaterial({ vertexShader: GLOW_VERTEX, fragmentShader: GLOW, uniforms: { time, size: { value: glowSize }, inner: { value: SUN_SIZE / glowSize } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }),
  );
  glow.frustumCulled = false;
  sys.add(sun, glow);

  /* The stars: many small ones, a few bright ones. */
  for (const [count, size, opacity] of [
    [1400, 0.16, 0.55],
    [160, 0.42, 0.9],
  ]) {
    const at = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) vec().randomDirection().multiplyScalar(60 + Math.random() * 60).toArray(at, i * 3);
    scene.add(new THREE.Points(new THREE.BufferGeometry().setAttribute("position", new THREE.BufferAttribute(at, 3)), new THREE.PointsMaterial({ color: "#e6e2da", size, transparent: true, opacity, depthWrite: false })));
  }

  /* The planets. */
  const place = new THREE.Object3D();
  const planets = roles.slice(1).map((role, i) => {
    const look = LOOK[i];
    const { size } = look;
    const R = orbit(i);
    const group = new THREE.Group();
    const tilted = new THREE.Group();
    // The ring leans to the camera that visits the planet.
    tilted.rotation.set(0.34, 0, look.tilt);
    group.add(tilted);
    const line = Array.from({ length: 200 }, (_, k) => vec(Math.cos((k / 100) * Math.PI) * R, 0, Math.sin((k / 100) * Math.PI) * R));
    sys.add(new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(line), new THREE.LineBasicMaterial({ color: "#eeeae3", transparent: true, opacity: 0.13 })), group);

    const ball = new THREE.Mesh(
      new THREE.SphereGeometry(size, 96, 64),
      new THREE.MeshStandardMaterial({ map: bake(i, 0), bumpMap: bake(i, 1), bumpScale: look.bump, roughness: look.rough, ...(i === 4 ? { emissiveMap: bake(4, 2), emissive: "#ffffff", emissiveIntensity: 1.3 } : null) }),
    );
    tilted.add(ball);
    let clouds: THREE.Mesh | null = null;
    if (i === 1) {
      clouds = new THREE.Mesh(new THREE.SphereGeometry(size * 1.018, 96, 64), new THREE.MeshStandardMaterial({ map: bake(5, 0), transparent: true, depthWrite: false, roughness: 1 }));
      tilted.add(clouds);
    }
    group.add(new THREE.Mesh(new THREE.SphereGeometry(size * 1.13, 64, 48), new THREE.ShaderMaterial({ vertexShader: BALL_VERTEX, fragmentShader: AIR, uniforms: { color: { value: new THREE.Color(look.air) } }, transparent: true, depthWrite: false, side: THREE.BackSide, blending: THREE.AdditiveBlending })));

    const ring = new THREE.Group();
    tilted.add(ring);
    const n = role.people;
    if (n) {
      const lanes = n > 500 ? 10 : n > 80 ? 3 : n > 30 ? 2 : 1;
      const dot = n > 500 ? 0.018 : n > 30 ? 0.032 : 0.062;
      const dots = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 10, 8), new THREE.MeshStandardMaterial({ color: role.color, emissive: role.color, emissiveIntensity: 0.4 }), n);
      for (let k = 0; k < n; k++) {
        const r = size * 1.42 + (k % lanes) * (n > 500 ? 0.085 : 0.13);
        const a = (k / n) * Math.PI * 2;
        place.position.set(Math.cos(a) * r, 0, Math.sin(a) * r);
        place.scale.setScalar(dot);
        place.updateMatrix();
        dots.setMatrixAt(k, place.matrix);
      }
      ring.add(dots);
    } else {
      // KASA Traders: no number of people, so one closed ring stands for the one system.
      const hoop = new THREE.Mesh(new THREE.TorusGeometry(size * 1.5, 0.022, 10, 160), new THREE.MeshStandardMaterial({ color: role.color, emissive: role.color, emissiveIntensity: 0.6 }));
      hoop.rotation.x = Math.PI / 2;
      ring.add(hoop);
    }
    return { group, ball, clouds, ring, size, R, angle: look.angle };
  });
  bakeMat.dispose();
  bakeQuad.geometry.dispose();

  /* Names over the scene. */
  const names = roles.map((r) => {
    const el = document.createElement("span");
    el.className = "ab-star-name";
    el.textContent = r.name;
    el.setAttribute("aria-hidden", "true");
    box.append(el);
    return el;
  });

  /* Camera: it moves from one place to the next with `way`. */
  const wide = { p: vec(0, 13, 21.5), l: vec(0, 0, 1.7) };
  const from = { p: vec(0, 34, 60), l: vec() };
  const to = { p: vec(), l: vec() };
  const eye = vec();
  const way = { v: 0 };
  const flow = { v: 1 };
  let now = -1;
  let turn = 0;
  let speed = 0;
  let yaw = 0;
  let hover = -1;
  let drag: { x: number; far: number } | null = null;
  const mouse = new THREE.Vector2();
  const lean = new THREE.Vector2();
  const tmp = vec();

  const fly = (duration: number) => {
    way.v = 0;
    gsap.killTweensOf([way, flow]);
    gsap.to(way, { v: 1, duration: calm ? 0 : duration, ease: "power3.inOut" });
    gsap.to(flow, { v: now < 0 ? 1 : 0, duration: calm ? 0 : 0.8 });
  };
  /** The side of the sun with the most room between the three inner planets, so that none stands before the camera. */
  const clear = () => {
    const taken = planets.slice(0, 3).map((p) => Math.atan2(Math.cos(p.angle - turn), Math.sin(p.angle - turn)));
    const room = (a: number) => Math.min(...taken.map((b) => Math.abs(Math.atan2(Math.sin(a - b), Math.cos(a - b)))));
    return Array.from({ length: 36 }, (_, k) => (k / 18) * Math.PI).reduce((best, a) => (room(a) > room(best) ? a : best));
  };
  const go = (i: number) => {
    if (i === now) return;
    from.p.copy(cam.position);
    from.l.copy(eye);
    now = i;
    yaw = i ? 0 : clear();
    box.classList.toggle("is-near", i >= 0);
    fly(2.2);
  };

  const ray = new THREE.Raycaster();
  const ball = new THREE.Sphere();
  /** The sun (0) or planet (1 to 5) under the pointer, with some room around it for fingers. */
  const find = (e: PointerEvent) => {
    const b = box.getBoundingClientRect();
    mouse.set(((e.clientX - b.left) / b.width) * 2 - 1, 1 - ((e.clientY - b.top) / b.height) * 2);
    ray.setFromCamera(mouse, cam);
    let best = -1;
    let near = Infinity;
    [sun, ...planets.map((p) => p.group)].forEach((o, i) => {
      o.getWorldPosition(ball.center);
      ball.radius = i ? planets[i - 1].size * 1.45 : SUN_SIZE;
      const hit = ray.ray.intersectSphere(ball, tmp);
      const d = hit ? hit.distanceTo(cam.position) : Infinity;
      if (d < near) [near, best] = [d, i];
    });
    return best;
  };
  const down = (e: PointerEvent) => void (drag = { x: e.clientX, far: 0 });
  const move = (e: PointerEvent) => {
    if (drag) {
      const dx = e.clientX - drag.x;
      drag.x = e.clientX;
      drag.far += Math.abs(dx);
      speed = dx * 0.005;
      if (now < 0) turn += speed;
      else yaw -= speed;
    } else if (box.contains(e.target as Node)) {
      hover = find(e);
      box.style.cursor = hover >= 0 && hover !== now ? "pointer" : "grab";
    } else hover = -1;
  };
  const up = (e: PointerEvent) => {
    if (drag && drag.far < 7 && e.type === "pointerup") {
      const i = find(e);
      if (i >= 0) onPick(i);
    }
    drag = null;
  };
  box.addEventListener("pointerdown", down);
  window.addEventListener("pointermove", move);
  window.addEventListener("pointerup", up);
  window.addEventListener("pointercancel", up);

  const draw = (d: number) => {
    const k = calm ? 0 : d;
    time.value += k;
    if (!drag) {
      if (now < 0) turn += speed;
      else yaw -= speed;
      speed *= 0.94;
    }
    fill.intensity = 0.12 + flow.v * 1.4;
    lean.lerp(mouse, 0.04);
    sys.rotation.y = turn;
    sun.rotation.y += k * 0.05;
    planets.forEach((p, i) => {
      p.angle += (k * flow.v * 0.08) / Math.sqrt(1 + i);
      p.group.position.set(Math.cos(p.angle) * p.R, 0, Math.sin(p.angle) * p.R);
      p.group.rotation.y = -p.angle;
      p.ball.rotation.y += k * 0.12;
      if (p.clouds) p.clouds.rotation.y += k * 0.17;
      p.ring.rotation.y += k * (0.1 + i * 0.03);
      const s = hover === i + 1 && now !== i + 1 ? 1.18 : 1;
      p.group.scale.setScalar(p.group.scale.x + (s - p.group.scale.x) * 0.12);
    });
    scene.updateMatrixWorld();

    if (now < 0) {
      to.p.copy(wide.p);
      to.p.x += lean.x * 1.6;
      to.p.y += lean.y;
      to.l.copy(wide.l);
    } else if (!now) {
      to.p.set(Math.sin(yaw) * 7.4, 1.5, Math.cos(yaw) * 7.4);
      to.l.set(0, 0, 0);
    } else {
      // Beside the planet and a little toward the sun: the day side is in front, the night side at the edge.
      const p = planets[now - 1];
      p.group.getWorldPosition(to.l);
      tmp.copy(to.l).normalize();
      to.p.set(-tmp.z, 0, tmp.x).multiplyScalar(4.3).addScaledVector(tmp, -2.3).applyAxisAngle(THREE.Object3D.DEFAULT_UP, yaw).add(tmp.set(0, 1.55, 0)).multiplyScalar(p.size).add(to.l);
    }
    cam.position.lerpVectors(from.p, to.p, way.v);
    cam.position.y += Math.sin(way.v * Math.PI) * 3;
    eye.lerpVectors(from.l, to.l, Math.min(1, way.v * 1.2));
    cam.lookAt(eye);
    renderer.render(scene, cam);

    const { clientWidth: w, clientHeight: h } = box;
    names.forEach((el, i) => {
      const p = planets[i - 1];
      (p ? p.group : sun).getWorldPosition(tmp);
      tmp.y -= p ? p.size * 1.25 : SUN_SIZE * 1.2;
      tmp.project(cam);
      el.style.transform = `translate(${((tmp.x + 1) / 2) * w}px, ${((1 - tmp.y) / 2) * h}px) translate(-50%, 4px)`;
    });
  };

  const fit = () => {
    const w = box.clientWidth;
    const h = box.clientHeight;
    if (!w || !h) return;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(w, h);
    cam.aspect = w / h;
    // A narrow screen gets a wider lens, so that all orbits stay in the picture.
    cam.fov = cam.aspect < 1.65 ? Math.min(80, 2 * THREE.MathUtils.radToDeg(Math.atan((Math.tan(THREE.MathUtils.degToRad(19)) * 1.65) / cam.aspect))) : 38;
    cam.updateProjectionMatrix();
  };
  const size = new ResizeObserver(fit);
  size.observe(box);
  fit();

  // The picture moves only while it is on the screen. The first time, the camera flies in from far away.
  let last = 0;
  let seen = false;
  const watch = new IntersectionObserver(
    ([e]) => {
      if (e.isIntersecting && !seen) {
        seen = true;
        fly(2.8);
      }
      last = performance.now();
      renderer.setAnimationLoop(
        e.isIntersecting
          ? () => {
              const t = performance.now();
              draw(Math.min((t - last) / 1000, 0.05));
              last = t;
            }
          : null,
      );
    },
    { threshold: 0.15 },
  );
  watch.observe(box);

  const dispose = () => {
    watch.disconnect();
    size.disconnect();
    gsap.killTweensOf([way, flow]);
    renderer.setAnimationLoop(null);
    box.removeEventListener("pointerdown", down);
    window.removeEventListener("pointermove", move);
    window.removeEventListener("pointerup", up);
    window.removeEventListener("pointercancel", up);
    scene.traverse((o) => {
      const m = o as THREE.Mesh;
      m.geometry?.dispose();
      (m.material as THREE.Material | undefined)?.dispose();
    });
    targets.forEach((t) => t.dispose());
    names.forEach((el) => el.remove());
    renderer.dispose();
    renderer.domElement.remove();
  };
  return { go, dispose };
}
