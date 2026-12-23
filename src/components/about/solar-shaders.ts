/** Noise used by the planet surfaces and by the sun. */
export const NOISE = /* glsl */ `
vec3 hash3(vec3 p) {
  p = vec3(dot(p, vec3(127.1, 311.7, 74.7)), dot(p, vec3(269.5, 183.3, 246.1)), dot(p, vec3(113.5, 271.9, 124.6)));
  return -1.0 + 2.0 * fract(sin(p) * 43758.5453123);
}
float noise(vec3 p) {
  vec3 i = floor(p), f = fract(p), u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  return mix(
    mix(mix(dot(hash3(i), f), dot(hash3(i + vec3(1, 0, 0)), f - vec3(1, 0, 0)), u.x),
        mix(dot(hash3(i + vec3(0, 1, 0)), f - vec3(0, 1, 0)), dot(hash3(i + vec3(1, 1, 0)), f - vec3(1, 1, 0)), u.x), u.y),
    mix(mix(dot(hash3(i + vec3(0, 0, 1)), f - vec3(0, 0, 1)), dot(hash3(i + vec3(1, 0, 1)), f - vec3(1, 0, 1)), u.x),
        mix(dot(hash3(i + vec3(0, 1, 1)), f - vec3(0, 1, 1)), dot(hash3(i + vec3(1, 1, 1)), f - vec3(1, 1, 1)), u.x), u.y), u.z);
}
float fbm(vec3 p, int octaves) {
  float a = 0.5, s = 0.0;
  for (int i = 0; i < octaves; i++) { s += a * noise(p); p = p * 2.03 + 17.1; a *= 0.5; }
  return s;
}
`;

/**
 * Paints one planet surface into a texture, once. `kind`: 0 gas giant, 1 ocean world, 2 desert, 3 ice, 4 city lights, 5 clouds.
 * `pass`: 0 colour, 1 height, 2 light of the surface itself.
 */
export const BAKE = /* glsl */ `
varying vec2 vUv;
uniform int kind;
uniform int pass;
${NOISE}
vec3 rgb(int hex) { return pow(vec3(float((hex >> 16) & 255), float((hex >> 8) & 255), float(hex & 255)) / 255.0, vec3(2.2)); }
float ridge(vec3 p, int o) {
  float a = 0.5, s = 0.0;
  for (int i = 0; i < o; i++) { s += a * (1.0 - abs(noise(p)) * 2.2); p = p * 2.1 + 9.7; a *= 0.5; }
  return s;
}
/** Craters: a flat floor, a raised edge. Returns the height. */
float craters(vec3 p, float scale, float amount) {
  p *= scale;
  vec3 c = floor(p), f = fract(p);
  float h = 0.0;
  for (int x = -1; x <= 1; x++) for (int y = -1; y <= 1; y++) for (int z = -1; z <= 1; z++) {
    vec3 g = vec3(x, y, z), r = hash3(c + g) * 0.5 + 0.5;
    if (r.x > amount) continue;
    float size = 0.18 + 0.32 * r.y, d = length(g + 0.2 + 0.6 * r.zxy - f) / size;
    h += smoothstep(1.0, 0.55, d) * -0.7 + exp(-pow((d - 1.0) * 5.0, 2.0)) * 0.55;
  }
  return h;
}
/** Distance to the lines between cells: the roads between the cities. */
vec2 cells(vec3 p) {
  vec3 c = floor(p), f = fract(p);
  float a = 9.0, b = 9.0;
  for (int x = -1; x <= 1; x++) for (int y = -1; y <= 1; y++) for (int z = -1; z <= 1; z++) {
    vec3 g = vec3(x, y, z);
    float d = length(g + 0.5 + 0.45 * hash3(c + g) - f);
    if (d < a) { b = a; a = d; } else if (d < b) b = d;
  }
  return vec2(a, b - a);
}
void main() {
  float lon = vUv.x * 6.2831853, lat = (vUv.y - 0.5) * 3.14159265;
  vec3 p = vec3(-cos(lon) * cos(lat), sin(lat), sin(lon) * cos(lat)), col = vec3(0.0), glow = vec3(0.0);
  float h = 0.0, alpha = 1.0, pole = abs(p.y);
  if (kind == 0) {
    float bend = fbm(p * vec3(2.2, 5.0, 2.2), 5);
    vec3 q = p - normalize(vec3(0.75, -0.34, 0.57));
    float spot = length(q * vec3(1.0, 1.9, 1.0));
    float y = p.y + bend * 0.07 + 0.09 * exp(-spot * spot * 22.0) * sin(spot * 26.0);
    float band = 0.5 + 0.3 * sin(y * 17.0 + 2.6 * noise(vec3(y * 5.0, 3.0, 1.0))) + 0.2 * sin(y * 41.0 + 5.0 * noise(vec3(y * 9.0, 8.0, 2.0)));
    float fine = fbm(vec3(p.x * 2.4, y * 46.0, p.z * 2.4) + bend * 3.0, 6);
    float curl = fbm(p * vec3(7.0, 20.0, 7.0) + fbm(p * vec3(5.0, 14.0, 5.0), 4) * 5.0, 5);
    col = mix(rgb(0xf8f0e0), rgb(0xd9b384), smoothstep(0.2, 0.7, band + fine * 0.9));
    col = mix(col, rgb(0x9a5f3c), smoothstep(0.6, 1.0, band + curl * 1.3 + fine * 0.5) * 0.8);
    col = mix(col, rgb(0xffffff), smoothstep(0.06, 0.3, curl) * 0.7);
    col = mix(col, rgb(0xb5552f), smoothstep(0.24, 0.1, spot + curl * 0.06) * 0.85);
    col *= 1.0 - 0.38 * smoothstep(0.62, 1.0, pole);
    h = 0.5 + curl * 0.12;
  } else if (kind == 1) {
    vec3 w = p + 0.35 * vec3(fbm(p * 2.0, 4), fbm(p * 2.0 + 7.0, 4), fbm(p * 2.0 + 13.0, 4));
    float n = fbm(w * 1.75 + 2.6, 8) + 0.02, land = smoothstep(0.02, 0.04, n), m = ridge(w * 5.0, 6);
    vec3 sea = mix(rgb(0x0f3f8f), rgb(0x57b4f2), smoothstep(-0.16, 0.025, n));
    vec3 soil = mix(rgb(0x4f8a5b), rgb(0xc9b27c), smoothstep(-0.12, 0.2, fbm(p * 3.0 + 4.0, 6) + 0.12 - pole * 0.1));
    soil = mix(soil, rgb(0x6d5a48), smoothstep(0.62, 0.95, m) * smoothstep(0.06, 0.2, n));
    col = mix(sea, soil * (0.75 + 0.5 * m * 0.8), land);
    float ice = smoothstep(0.8, 0.86, pole + fbm(p * 6.0, 5) * 0.16);
    col = mix(col, rgb(0xf4fbff), ice);
    h = mix(0.3, 0.42 + n * 0.5 + m * 0.16 * smoothstep(0.03, 0.15, n), max(land, ice));
  } else if (kind == 2) {
    float n = fbm(p * 2.0 + 1.5 * fbm(p * 1.6, 5), 8), d = fbm(p * vec3(9.0, 16.0, 9.0) + n * 3.0, 6);
    float c = craters(p, 3.2, 0.3) + craters(p + 3.1, 6.5, 0.4) * 0.6 + craters(p + 8.7, 14.0, 0.45) * 0.3;
    float canyon = smoothstep(0.045, 0.0, abs(p.y + 0.12 + fbm(p * 3.0, 6) * 0.3)) * smoothstep(-0.1, 0.5, p.x);
    col = mix(rgb(0xb9592a), rgb(0xf6b476), smoothstep(-0.25, 0.3, n + d * 0.4));
    col = mix(col, rgb(0x5e2a18), smoothstep(0.02, -0.26, n) * 0.75);
    col *= 1.0 + c * 0.42 + d * 0.35;
    col = mix(col, rgb(0x3f1a10), canyon * 0.75);
    float ice = smoothstep(0.88, 0.92, pole + fbm(p * 7.0, 5) * 0.09);
    col = mix(col, rgb(0xfff1e4), ice);
    h = 0.5 + n * 0.35 + c * 0.24 + d * 0.1 - canyon * 0.3;
  } else if (kind == 3) {
    vec3 w = p + 0.22 * fbm(p * 3.0, 5);
    float n = fbm(p * 2.4 + 5.0, 7), crack = pow(clamp(1.0 - abs(noise(w * 3.4)) * 5.5, 0.0, 1.0), 3.0) + 0.7 * pow(clamp(1.0 - abs(noise(w * 7.5 + 4.0)) * 5.0, 0.0, 1.0), 3.0);
    float c = craters(p + 5.0, 4.5, 0.22) * 0.8 + craters(p, 11.0, 0.35) * 0.4;
    col = mix(rgb(0x6a48b8), rgb(0xd9c2ff), smoothstep(-0.28, 0.3, n + 0.15 * fbm(p * 12.0, 5)));
    col = mix(col, rgb(0x3a2378), smoothstep(0.0, -0.3, n) * 0.6) * (1.0 + c * 0.4);
    col = mix(col, rgb(0xfbf4ff), clamp(crack, 0.0, 1.0) * 0.8);
    col = mix(col, rgb(0xf3eaff), smoothstep(0.84, 0.93, pole + n * 0.2));
    h = 0.5 + n * 0.25 + c * 0.22 - crack * 0.14;
  } else if (kind == 4) {
    float n = fbm(p * 1.9 + 11.0 + 0.6 * fbm(p * 2.0, 4), 8), land = smoothstep(-0.03, 0.0, n);
    float town = smoothstep(-0.08, 0.28, fbm(p * 3.4 + 2.0, 5) + 0.06) * land;
    vec2 a = cells(p * 5.0), b = cells(p * 17.0), c = cells(p * 46.0);
    float road = smoothstep(0.035, 0.0, a.y) * land, street = smoothstep(0.08, 0.0, b.y) * town, lamp = smoothstep(0.32, 0.05, c.x) * smoothstep(0.02, 0.3, town), hub = smoothstep(0.17, 0.0, a.x) * land;
    col = mix(rgb(0x10294f), mix(rgb(0x4d82c4), rgb(0x9fc8f5), smoothstep(-0.05, 0.3, n)), land) * (0.85 + 0.6 * fbm(p * 14.0, 5));
    glow = rgb(0xffc46b) * (lamp * 1.1 + street * 0.55 + hub * 1.3) + rgb(0x9fd0ff) * road * 0.9;
    h = 0.4 + land * (0.1 + n * 0.35) + street * 0.04;
  } else {
    vec3 w = p * vec3(1.0, 1.7, 1.0);
    float n = fbm(w * 2.3 + 1.7 * fbm(w * 2.1 + 3.0, 5), 8);
    col = vec3(1.0);
    alpha = smoothstep(-0.02, 0.2, n) * 0.95;
  }
  gl_FragColor = pass == 0 ? vec4(col, alpha) : pass == 1 ? vec4(vec3(clamp(h, 0.0, 1.0)), 1.0) : vec4(glow, 1.0);
}
`;

export const PLAIN_VERTEX = /* glsl */ `
varying vec2 vUv;
void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`;

/** Shared by the sun and the air around a planet. */
export const BALL_VERTEX = /* glsl */ `
varying vec3 vP;
varying vec3 vN;
varying vec3 vW;
void main() {
  vP = normalize(position);
  vN = normalize(mat3(modelMatrix) * normal);
  vec4 w = modelMatrix * vec4(position, 1.0);
  vW = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}
`;

/** Air: a thin edge of light, brighter on the side of the sun (the sun is at the origin). */
export const AIR = /* glsl */ `
varying vec3 vN;
varying vec3 vW;
uniform vec3 color;
void main() {
  float edge = dot(normalize(vN), normalize(cameraPosition - vW));
  float day = smoothstep(-0.35, 0.6, dot(normalize(vN), normalize(-vW)));
  gl_FragColor = vec4(color, pow(clamp(-edge * 1.9, 0.0, 1.0), 2.6) * (0.12 + 0.88 * day));
  #include <colorspace_fragment>
}
`;

/** The surface of the sun: hot cells that move, dark spots and a bright edge. */
export const SUN = /* glsl */ `
varying vec3 vP;
varying vec3 vN;
varying vec3 vW;
uniform float time;
${NOISE}
void main() {
  vec3 p = vP;
  vec3 w = p + 0.16 * vec3(noise(p * 3.0 + time * 0.12), noise(p * 3.0 + 9.0 - time * 0.1), noise(p * 3.0 + 21.0));
  float big = fbm(w * 2.6 + vec3(0.0, time * 0.05, 0.0), 4);
  float cell = 1.0 - abs(noise(w * 11.0 + time * 0.16)) * 2.0;
  float grain = fbm(w * 26.0 - time * 0.25, 3);
  float heat = 0.56 + big * 0.95 + (cell - 0.6) * 0.3 + grain * 0.5;
  float spot = smoothstep(-0.2, -0.36, big + grain * 0.12);
  float edge = 1.0 - clamp(dot(normalize(vN), normalize(cameraPosition - vW)), 0.0, 1.0);
  vec3 c = mix(vec3(0.62, 0.1, 0.01), vec3(1.0, 0.36, 0.05), smoothstep(0.1, 0.5, heat));
  c = mix(c, vec3(1.0, 0.72, 0.28), smoothstep(0.45, 0.8, heat));
  c = mix(c, vec3(1.0, 0.95, 0.78), smoothstep(0.78, 1.15, heat));
  c = mix(c, vec3(0.28, 0.04, 0.0), spot * 0.75);
  c += vec3(1.0, 0.42, 0.1) * pow(edge, 2.2) * 0.85;
  gl_FragColor = vec4(c, 1.0);
  #include <colorspace_fragment>
}
`;

export const GLOW_VERTEX = /* glsl */ `
varying vec2 vUv;
uniform float size;
void main() {
  vUv = uv * 2.0 - 1.0;
  gl_Position = projectionMatrix * (modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0) + vec4(position.xy * size, 0.0, 0.0));
}
`;

/** The glow of the sun with soft flames. It always faces the camera; `inner` is the edge of the sun. */
export const GLOW = /* glsl */ `
varying vec2 vUv;
uniform float time;
uniform float inner;
${NOISE}
void main() {
  float r = length(vUv);
  vec2 d = vUv / max(r, 0.001);
  float flame = fbm(vec3(d * 2.6, r * 2.4 - time * 0.12), 4), ray = fbm(vec3(d * 7.0, time * 0.08), 3);
  float out1 = max(0.0, r - inner) / (1.0 - inner);
  float a = exp(-out1 * (8.5 - flame * 9.0)) * 0.85 + exp(-out1 * 3.6) * (0.2 + ray * 0.35);
  a *= smoothstep(1.0, 0.55, r);
  gl_FragColor = vec4(mix(vec3(1.0, 0.36, 0.07), vec3(1.0, 0.75, 0.38), exp(-out1 * 7.0)), clamp(a, 0.0, 1.0));
  #include <colorspace_fragment>
}
`;
