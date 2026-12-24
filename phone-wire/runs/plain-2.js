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
const WIRE_RADIUS = 0.02;
const WIRE_SEGMENTS = 48;

// Far wires are much thinner than a pixel, so solid geometry breaks into dots.
// Each wire is a ribbon facing the camera, padded by about a pixel per side, and the
// fragment alpha is the share of the pixel that the real wire covers.
const wireMaterial = new THREE.MeshBasicMaterial({
  color: '#1c1e22', transparent: true, depthWrite: false, side: THREE.DoubleSide,
});
wireMaterial.onBeforeCompile = (shader) => {
  shader.uniforms.wireRadius = { value: WIRE_RADIUS };
  shader.uniforms.viewportHeight = { value: renderer.domElement.height };
  shader.vertexShader = shader.vertexShader
    .replace('#include <common>', `#include <common>
      attribute vec3 wireTangent;
      attribute float side;
      uniform float wireRadius;
      uniform float viewportHeight;
      varying float vAcross;`)
    .replace('#include <project_vertex>', `
      vec4 mvPosition = modelViewMatrix * vec4(transformed, 1.0);
      vec3 viewTangent = (modelViewMatrix * vec4(wireTangent, 0.0)).xyz;
      float pixelSize = 2.0 * abs(mvPosition.z) / (projectionMatrix[1][1] * viewportHeight);
      float halfWidth = wireRadius + pixelSize;
      mvPosition.xyz += normalize(cross(viewTangent, mvPosition.xyz)) * side * halfWidth;
      vAcross = side * halfWidth / wireRadius; // -1..1 is the wire itself
      gl_Position = projectionMatrix * mvPosition;`);
  shader.fragmentShader = shader.fragmentShader
    .replace('#include <common>', `#include <common>
      varying float vAcross;
      // Area of a unit pixel on one side of a line at distance d; n = abs(line normal).
      float pixelArea(float d, vec2 n) {
        float lo = max(min(n.x, n.y), 1e-4);
        float hi = max(n.x, n.y);
        vec4 e = max(d + 0.5 * vec4(hi + lo, hi - lo, lo - hi, -hi - lo), 0.0);
        e *= e;
        return clamp((e.x - e.y - e.z + e.w) / (2.0 * hi * lo), 0.0, 1.0);
      }`)
    .replace('#include <opaque_fragment>', `
      vec2 grad = vec2(dFdx(vAcross), dFdy(vAcross));
      float perPixel = max(length(grad), 1e-6);
      vec2 n = abs(grad) / perPixel;
      diffuseColor.a *= pixelArea((vAcross + 1.0) / perPixel, n) - pixelArea((vAcross - 1.0) / perPixel, n);
      #include <opaque_fragment>`);
};

function wireGeometry(curve) {
  const position = [], tangent = [], side = [], index = [];
  for (let k = 0; k <= WIRE_SEGMENTS; k++) {
    const p = curve.getPointAt(k / WIRE_SEGMENTS);
    const d = curve.getTangentAt(k / WIRE_SEGMENTS);
    for (const s of [-1, 1]) {
      position.push(p.x, p.y, p.z);
      tangent.push(d.x, d.y, d.z);
      side.push(s);
    }
    if (k < WIRE_SEGMENTS) {
      const v = k * 2;
      index.push(v, v + 1, v + 2, v + 2, v + 1, v + 3);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(position, 3));
  geometry.setAttribute('wireTangent', new THREE.Float32BufferAttribute(tangent, 3));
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
