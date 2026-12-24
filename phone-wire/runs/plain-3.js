import * as THREE from './three.module.min.js';

const renderer = new THREE.WebGLRenderer({ canvas: document.getElementById('c'), antialias: false });
renderer.setSize(1280, 720, false);

const scene = new THREE.Scene();
scene.background = new THREE.Color('#cfdde8');
scene.fog = new THREE.Fog('#cfdde8', 150, 900);
const camera = new THREE.PerspectiveCamera(50, 1280 / 720, 0.1, 2000);
scene.add(new THREE.HemisphereLight('#ffffff', '#7f8a70', 2.2));
const sun = new THREE.DirectionalLight('#fff2dd', 1.6);
sun.position.set(40, 60, 20);
scene.add(sun);

const ground = new THREE.Mesh(new THREE.PlaneGeometry(3000, 3000), new THREE.MeshLambertMaterial({ color: '#93a37d' }));
ground.rotation.x = -Math.PI / 2;
scene.add(ground);
const road = new THREE.Mesh(new THREE.PlaneGeometry(7, 3000), new THREE.MeshLambertMaterial({ color: '#6d7075' }));
road.rotation.x = -Math.PI / 2;
road.position.y = 0.02;
scene.add(road);

// Poles every 40 m on the left of the road, three wires between them.
const GAP = 40;
const POLES = 16;
const HEIGHTS = [9.2, 8.4, 7.6];
const wood = new THREE.MeshLambertMaterial({ color: '#5a4a3c' });
// Most of each wire is thinner than a pixel, so drawing it as solid geometry makes it break up and
// flicker. Instead each wire is a camera-facing ribbon, padded by a pixel, whose alpha is the exact
// share of each pixel that the wire covers. It keeps its true width and fades as it gets thinner.
const WIRE_RADIUS = 0.02;
const WIRE_SEGMENTS = 48;
const wireMaterial = new THREE.ShaderMaterial({
  uniforms: {
    ...THREE.UniformsUtils.clone(THREE.UniformsLib.fog),
    color: { value: new THREE.Color('#1c1e22') },
    radius: { value: WIRE_RADIUS },
    halfResolution: { value: renderer.getDrawingBufferSize(new THREE.Vector2()).multiplyScalar(0.5) },
  },
  vertexShader: /* glsl */ `
    #include <fog_pars_vertex>
    attribute vec3 tangentDir;
    attribute float side;
    uniform float radius;
    uniform vec2 halfResolution;
    varying float vOffset; // pixels from the wire's centre line
    varying float vHalfWidth; // pixels
    varying vec2 vNormal2;

    // Direction in pixels (times w squared) that a point at clip moves when pushed along the view vector v.
    vec2 screenMotion(vec4 clip, vec3 v) {
      vec4 d = projectionMatrix * vec4(v, 0.0);
      return (d.xy * clip.w - clip.xy * d.w) * halfResolution;
    }

    void main() {
      vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
      vec3 along = mat3(modelViewMatrix) * tangentDir;
      gl_Position = projectionMatrix * mvPosition;
      vec2 dir = normalize(screenMotion(gl_Position, along));
      vec2 normal2 = vec2(-dir.y, dir.x);
      vec3 across = normalize(cross(along, mvPosition.xyz));
      float w = max(abs(gl_Position.w), 0.1);
      vHalfWidth = radius * abs(dot(screenMotion(gl_Position, across), normal2)) / (w * w);
      vOffset = side * (vHalfWidth + 1.0);
      vNormal2 = normal2;
      gl_Position.xy += normal2 * vOffset / halfResolution * gl_Position.w;
      #include <fog_vertex>
    }`,
  fragmentShader: /* glsl */ `
    #include <common>
    #include <fog_pars_fragment>
    uniform vec3 color;
    varying float vOffset;
    varying float vHalfWidth;
    varying vec2 vNormal2;

    float ramp(float x) { x = max(x, 0.0); return x * x; }

    // Share of a unit pixel lying on one side of an edge at signed distance x, with |normal| = n.
    float edge(float x, vec2 n) {
      float s = 0.5 * (n.x + n.y);
      float d = 0.5 * abs(n.x - n.y);
      x = clamp(x, -s, s);
      return (ramp(x + s) - ramp(x + d) - ramp(x - d)) / (2.0 * n.x * n.y);
    }

    void main() {
      vec2 n = max(abs(normalize(vNormal2)), 0.01);
      float coverage = edge(vOffset + vHalfWidth, n) - edge(vOffset - vHalfWidth, n);
      gl_FragColor = vec4(color, clamp(coverage, 0.0, 1.0));
      #include <colorspace_fragment>
      #include <fog_fragment>
    }`,
  fog: true,
  transparent: true,
  depthWrite: false,
  side: THREE.DoubleSide,
});

function wireGeometry(curve) {
  const position = [];
  const tangentDir = [];
  const side = [];
  const index = [];
  for (let i = 0; i <= WIRE_SEGMENTS; i++) {
    const p = curve.getPointAt(i / WIRE_SEGMENTS);
    const d = curve.getTangentAt(i / WIRE_SEGMENTS);
    position.push(...p, ...p);
    tangentDir.push(...d, ...d);
    side.push(-1, 1);
    const a = i * 2;
    if (i < WIRE_SEGMENTS) index.push(a, a + 1, a + 2, a + 2, a + 1, a + 3);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(position, 3));
  geometry.setAttribute('tangentDir', new THREE.Float32BufferAttribute(tangentDir, 3));
  geometry.setAttribute('side', new THREE.Float32BufferAttribute(side, 1));
  geometry.setIndex(index);
  return geometry;
}

const wires = new THREE.Group();
for (let i = 0; i < POLES; i++) {
  const z = 10 - i * GAP;
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.18, 10, 10), wood);
  pole.position.set(-9, 5, z);
  scene.add(pole);
  if (i === POLES - 1) continue;
  for (const h of HEIGHTS) {
    const points = [];
    for (let k = 0; k <= 24; k++) {
      const u = k / 24;
      points.push(new THREE.Vector3(-9, h - 1.1 * 4 * u * (1 - u), z - u * GAP));
    }
    wires.add(new THREE.Mesh(wireGeometry(new THREE.CatmullRomCurve3(points)), wireMaterial));
  }
}
scene.add(wires);

/** Draw the drive at t seconds. */
window.renderAt = (t) => {
  camera.position.set(1.6, 1.5, 6 - t * 8);
  camera.lookAt(-6, 5.2, camera.position.z - 40);
  renderer.render(scene, camera);
};

const start = performance.now();
function loop() {
  window.renderAt(((performance.now() - start) / 1000) % 12);
  requestAnimationFrame(loop);
}
if (!new URLSearchParams(location.search).has('still')) loop();
