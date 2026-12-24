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
const wireMaterial = new THREE.MeshBasicMaterial({ color: '#1c1e22' });
const WIRE_RADIUS = 0.02;

// Phone-wire AA: never let a wire get narrower than one pixel. Where it would,
// widen it to a pixel and fade its alpha by the same ratio, so it keeps the same
// visual weight without breaking into dots.
wireMaterial.transparent = true; // opaque (alpha 1) wherever the wire is wider than a pixel
wireMaterial.depthWrite = false; // faded wires must not hide the wires behind them
wireMaterial.onBeforeCompile = (shader) => {
  shader.uniforms.viewportHeight = { value: renderer.getDrawingBufferSize(new THREE.Vector2()).y };
  shader.vertexShader = shader.vertexShader
    .replace('#include <common>', `#include <common>
      uniform float viewportHeight;
      varying float vWireFade;`)
    .replace('#include <begin_vertex>', `
      const float wireRadius = ${WIRE_RADIUS.toFixed(4)};
      vec3 wireCenter = position - normal * wireRadius;
      float viewDepth = -(modelViewMatrix * vec4(wireCenter, 1.0)).z;
      float pixelSize = 2.0 * viewDepth / (projectionMatrix[1][1] * viewportHeight);
      // The tube is a hexagon: at its narrowest it is sqrt(3) radii across.
      float drawnRadius = max(wireRadius, pixelSize / sqrt(3.0));
      vWireFade = wireRadius / drawnRadius;
      vec3 transformed = wireCenter + normal * drawnRadius;`);
  shader.fragmentShader = shader.fragmentShader
    .replace('#include <common>', `#include <common>
      varying float vWireFade;`)
    .replace('#include <color_fragment>', `#include <color_fragment>
      diffuseColor.a *= vWireFade;`);
};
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
    wires.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points), 48, WIRE_RADIUS, 6), wireMaterial));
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
