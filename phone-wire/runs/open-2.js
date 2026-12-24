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

// Distant wires are far thinner than a pixel, so rasterised tubes break into dots.
// Each wire is instead a camera-facing ribbon, padded by the filter radius, whose
// alpha is the wire's real width in pixels seen through a 1 px tent filter: a thin
// wire gets fainter instead of getting gaps, and never looks thicker than it is.
const WIRE_RADIUS = 0.02;
const wireMaterial = new THREE.ShaderMaterial({
  uniforms: THREE.UniformsUtils.merge([THREE.UniformsLib.fog, {
    color: { value: new THREE.Color('#1c1e22') },
    radius: { value: WIRE_RADIUS },
    viewportHeight: { value: renderer.domElement.height },
  }]),
  vertexShader: /* glsl */ `
    attribute vec3 tangentDir;
    attribute float side;
    uniform float radius;
    uniform float viewportHeight;
    varying float vOffset;      // signed distance from the wire's axis, metres
    varying float vPxPerMetre;  // on-screen scale across the wire
    #include <fog_pars_vertex>
    void main() {
      vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
      vec3 along = mat3(modelViewMatrix) * tangentDir;
      // Perpendicular to both the wire and the view ray; also valid behind the camera.
      vec3 across = normalize(cross(along, mvPosition.xyz));
      float focalPx = 0.5 * viewportHeight * projectionMatrix[1][1];
      vPxPerMetre = focalPx / (max(-mvPosition.z, 0.1) * max(length(across.xy), 1e-3));
      vOffset = side * (radius + 1.0 / vPxPerMetre);
      mvPosition.xyz += across * vOffset;
      gl_Position = projectionMatrix * mvPosition;
      #include <fog_vertex>
    }`,
  fragmentShader: /* glsl */ `
    uniform vec3 color;
    uniform float radius;
    varying float vOffset;
    varying float vPxPerMetre;
    #include <common>
    #include <fog_pars_fragment>
    // Integral of the unit tent filter from -1 to x.
    float tentIntegral(float x) {
      x = clamp(x, -1.0, 1.0);
      return 0.5 + x - 0.5 * x * abs(x);
    }
    void main() {
      float d = vOffset * vPxPerMetre;
      float r = radius * vPxPerMetre;
      gl_FragColor = vec4(color, tentIntegral(d + r) - tentIntegral(d - r));
      #include <colorspace_fragment>
      #include <fog_fragment>
    }`,
  fog: true,
  transparent: true,
  depthWrite: false,
  side: THREE.DoubleSide,
});

/** Ribbon along a curve; the vertex shader gives it its width. */
function wireGeometry(curve, segments) {
  const position = [], tangentDir = [], side = [], index = [];
  for (let k = 0; k <= segments; k++) {
    const p = curve.getPointAt(k / segments);
    const d = curve.getTangentAt(k / segments);
    for (const s of [-1, 1]) {
      position.push(p.x, p.y, p.z);
      tangentDir.push(d.x, d.y, d.z);
      side.push(s);
    }
    if (k < segments) {
      const a = k * 2;
      index.push(a, a + 1, a + 2, a + 2, a + 1, a + 3);
    }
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
