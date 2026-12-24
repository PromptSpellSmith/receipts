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
// Far wires are much thinner than a pixel, so solid geometry breaks into dots.
// Each wire is a camera-facing ribbon a little wider than the wire; the fragment
// shader sets alpha to the exact share of the pixel the real wire covers.
const wireMaterial = new THREE.MeshBasicMaterial({
  color: '#1c1e22', transparent: true, depthWrite: false, side: THREE.DoubleSide,
});
wireMaterial.onBeforeCompile = (shader) => {
  shader.uniforms.wireRadius = { value: WIRE_RADIUS };
  shader.uniforms.viewHeight = { value: renderer.domElement.height };
  shader.vertexShader = shader.vertexShader
    .replace('#include <common>', `#include <common>
      attribute vec3 along;
      attribute float side;
      uniform float wireRadius;
      uniform float viewHeight;
      varying float vAcross;`)
    .replace('#include <project_vertex>', `
      vec4 mvPosition = modelViewMatrix * vec4(transformed, 1.0);
      vec3 across = normalize(cross((modelViewMatrix * vec4(along, 0.0)).xyz, mvPosition.xyz));
      float pixel = max(-mvPosition.z, 0.0) * 2.0 / (projectionMatrix[1][1] * viewHeight);
      vAcross = side * (wireRadius + 1.5 * pixel); // room for the soft edge
      mvPosition.xyz += across * vAcross;
      gl_Position = projectionMatrix * mvPosition;`);
  shader.fragmentShader = shader.fragmentShader
    .replace('#include <common>', `#include <common>
      uniform float wireRadius;
      varying float vAcross;
      float ramp(float x) { x = max(x, 0.0); return 0.5 * x * x; }
      // Area of a unit pixel on the inner side of an edge x pixels away; n = |edge normal|.
      float edgeCoverage(float x, vec2 n) {
        float a = 0.5 * (n.x + n.y), b = 0.5 * abs(n.x - n.y);
        if (x >= a) return 1.0;
        return (ramp(x + a) - ramp(x + b) - ramp(x - b)) / (n.x * n.y);
      }`)
    .replace('#include <color_fragment>', `#include <color_fragment>
      vec2 slope = vec2(dFdx(vAcross), dFdy(vAcross)); // metres per pixel
      float perPixel = length(slope);
      vec2 n = max(abs(slope) / perPixel, 0.02);
      float x = vAcross / perPixel, r = wireRadius / perPixel;
      diffuseColor.a *= clamp(edgeCoverage(x + r, n) - edgeCoverage(x - r, n), 0.0, 1.0);`);
};

/** Ribbon along a curve; the vertex shader spreads the two sides apart. */
function wireGeometry(curve, segments) {
  const position = [], along = [], side = [], index = [];
  for (let k = 0; k <= segments; k++) {
    const p = curve.getPointAt(k / segments);
    const d = curve.getTangentAt(k / segments);
    position.push(p.x, p.y, p.z, p.x, p.y, p.z);
    along.push(d.x, d.y, d.z, d.x, d.y, d.z);
    side.push(-1, 1);
    const a = 2 * k;
    if (k < segments) index.push(a, a + 1, a + 2, a + 2, a + 1, a + 3);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(position, 3));
  geometry.setAttribute('along', new THREE.Float32BufferAttribute(along, 3));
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
    wires.add(new THREE.Mesh(wireGeometry(new THREE.CatmullRomCurve3(points), 48), wireMaterial));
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
