import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

/** The light of the hall is strong, so each colour starts lower. */
const DIM = 0.62;

/** One 3D object for each project. It stands on the plinth beside the screens. `move` runs on every picture. */
export type Sculpture = { group: THREE.Group; move: (t: number) => void };

const shade = (color: string, more: THREE.MeshStandardMaterialParameters = {}) => new THREE.MeshStandardMaterial({ color: new THREE.Color(color).multiplyScalar(DIM), roughness: 0.42, metalness: 0.15, ...more });
const box = (w: number, h: number, d: number, m: THREE.Material, r = 0.02) => new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 3, r), m);

/** An open envelope; the letter comes out and goes back. */
function envelope(color: string): Sculpture {
  const group = new THREE.Group();
  const paper = shade(color);
  const back = box(1.1, 0.7, 0.03, paper);
  const letter = box(0.94, 0.62, 0.02, shade("#f6f1e7"));
  letter.position.z = 0.035;
  for (let i = 0; i < 4; i++) {
    const line = box(i ? 0.66 : 0.36, 0.03, 0.01, shade("#8f8a82"), 0.004);
    line.position.set(i ? 0 : -0.15, 0.2 - i * 0.1, 0.014);
    letter.add(line);
  }
  const flat = (points: [number, number][], z: number) => {
    const s = new THREE.Shape(points.map(([x, y]) => new THREE.Vector2(x, y)));
    const m = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: 0.018, bevelEnabled: false }), paper);
    m.position.z = z;
    return m;
  };
  const front = flat([[-0.55, 0.35], [-0.55, -0.35], [0.55, -0.35], [0.55, 0.35], [0, -0.06]], 0.06);
  const lid = flat([[-0.55, 0], [0.55, 0], [0, 0.44]], -0.015);
  lid.position.y = 0.35;
  lid.rotation.x = -0.35;
  group.add(back, letter, front, lid);
  return { group, move: (t) => void (letter.position.y = 0.16 + Math.sin(t * 1.1) * 0.16) };
}

/** An aeroplane that flies around a small globe. */
function plane(color: string): Sculpture {
  const group = new THREE.Group();
  const globe = new THREE.Mesh(new THREE.IcosahedronGeometry(0.36, 3), new THREE.MeshStandardMaterial({ color, wireframe: true, emissive: color, emissiveIntensity: 0.35 }));
  const core = new THREE.Mesh(new THREE.SphereGeometry(0.33, 32, 24), shade("#16181c"));
  const path = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.006, 8, 90), shade(color, { emissive: color, emissiveIntensity: 0.8 }));
  const jet = new THREE.Group();
  const white = shade("#f4f1ea");
  const tint = shade(color);
  const hull = new THREE.Mesh(new THREE.CapsuleGeometry(0.045, 0.3, 6, 16), white);
  const wing = (half: number, root: number, sweep: number, m: THREE.Material) => {
    const s = new THREE.Shape([new THREE.Vector2(0, root), new THREE.Vector2(half, -sweep), new THREE.Vector2(half, -sweep - root * 0.45), new THREE.Vector2(0, -root * 0.4), new THREE.Vector2(-half, -sweep - root * 0.45), new THREE.Vector2(-half, -sweep)]);
    return new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: 0.012, bevelEnabled: false }), m);
  };
  const wings = wing(0.27, 0.07, 0.07, white);
  const tail = wing(0.1, 0.035, 0.035, tint);
  tail.position.y = -0.17;
  const fin = box(0.01, 0.09, 0.1, tint, 0.004);
  fin.position.set(0, -0.17, 0.06);
  jet.add(hull, wings, tail, fin);
  const arm = new THREE.Group();
  jet.position.x = 0.62;
  arm.add(path, jet);
  arm.rotation.x = -1.2;
  group.add(globe, core, arm);
  return {
    group,
    move: (t) => {
      globe.rotation.y = t * 0.25;
      const a = t * 0.9;
      jet.position.set(Math.cos(a) * 0.62, Math.sin(a) * 0.62, 0);
      jet.rotation.z = a;
    },
  };
}

/** One lead agent and six agents around it. Messages run on the lines. */
function agents(color: string): Sculpture {
  const group = new THREE.Group();
  const lead = new THREE.Mesh(new THREE.IcosahedronGeometry(0.2, 1), shade(color, { flatShading: true, emissive: color, emissiveIntensity: 0.25 }));
  group.add(lead);
  const spots = Array.from({ length: 6 }, (_, i) => new THREE.Vector3(Math.cos((i / 6) * Math.PI * 2) * 0.55, Math.sin(i * 2.4) * 0.3, Math.sin((i / 6) * Math.PI * 2) * 0.55));
  const messages = spots.map((p, i) => {
    const node = new THREE.Mesh(new THREE.OctahedronGeometry(0.095), shade(i % 2 ? "#eeeae3" : color, { flatShading: true }));
    node.position.copy(p);
    const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.007, 0.007, p.length(), 6), shade("#8f8a82"));
    rod.position.copy(p).multiplyScalar(0.5);
    rod.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), p.clone().normalize());
    const message = new THREE.Mesh(new THREE.SphereGeometry(0.026, 12, 8), new THREE.MeshBasicMaterial({ color: "#ffffff" }));
    group.add(node, rod, message);
    return message;
  });
  return {
    group,
    move: (t) => {
      lead.rotation.set(t * 0.4, t * 0.6, 0);
      messages.forEach((m, i) => m.position.copy(spots[i]).multiplyScalar(0.5 - 0.5 * Math.cos(t * 1.4 + i)));
    },
  };
}

/** A row of price candles that go up and down. */
function candles(color: string): Sculpture {
  const group = new THREE.Group();
  const up = shade(color, { emissive: color, emissiveIntensity: 0.15 });
  const dark = shade("#d96b5f");
  const bars = Array.from({ length: 7 }, (_, i) => {
    const bar = new THREE.Group();
    const m = i === 2 || i === 4 ? dark : up;
    const wick = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.009, 0.52, 8), m);
    bar.add(box(0.11, 0.3, 0.11, m, 0.015), wick);
    bar.position.x = (i - 3) * 0.17;
    group.add(bar);
    return bar;
  });
  return { group, move: (t) => bars.forEach((b, i) => void (b.position.y = (i - 3) * 0.075 + Math.sin(t * 1.2 + i * 1.3) * 0.1)) };
}

/** A big rupee coin. */
function coin(color: string): Sculpture {
  const c = document.createElement("canvas");
  c.width = c.height = 512;
  const g = c.getContext("2d")!;
  g.fillStyle = "#fff";
  g.fillRect(0, 0, 512, 512);
  g.strokeStyle = g.fillStyle = "#4a3606";
  g.lineWidth = 12;
  g.beginPath();
  g.arc(256, 256, 214, 0, 7);
  g.stroke();
  g.font = "700 300px system-ui, sans-serif";
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillText("₹", 256, 274);
  const map = new THREE.CanvasTexture(c);
  map.colorSpace = THREE.SRGBColorSpace;
  map.center.set(0.5, 0.5);
  map.rotation = Math.PI / 2;
  const metal = { metalness: 0.45, roughness: 0.3 };
  const face = shade(color, { map, ...metal });
  const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.52, 0.52, 0.09, 72), [shade(color, metal), face, face]);
  disc.rotation.set(Math.PI / 2, 0, 0);
  const group = new THREE.Group();
  group.add(disc);
  return { group, move: () => {} };
}

/** In the order of WORKS. */
export const SCULPTURES = [envelope, plane, agents, candles, coin];
