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

// Phone-wire AA: a wire is never drawn narrower than one pixel; where it really is
// narrower, it is faded by (real width / drawn width) instead. The canvas has no MSAA,
// so the shader also works out the pixel coverage at the wire's edges.
const WIRE_RADIUS = 0.02;
const WIRE_SEGMENTS = 48;
const wireMaterial = new THREE.ShaderMaterial({
  uniforms: THREE.UniformsUtils.merge([THREE.UniformsLib.fog, {
    color: { value: new THREE.Color('#1c1e22') },
    radius: { value: WIRE_RADIUS },
    // Pixels covered by one world unit at a depth of one unit.
    focalPixels: { value: camera.projectionMatrix.elements[5] * renderer.domElement.height / 2 },
  }]),
  vertexShader: /* glsl */`
    #include <common>
    #include <fog_pars_vertex>
    uniform float radius;
    uniform float focalPixels;
    attribute vec3 direction;
    attribute float side;
    varying float vOffset;
    varying float vRadius;
    void main() {
      vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
      // Normal of the plane through the eye and the wire; its xy is the wire's normal on screen.
      vec3 n = normalize(cross((modelViewMatrix * vec4(direction, 0.0)).xyz, mvPosition.xyz));
      float nxy = max(length(n.xy), 1e-4);
      float pixel = max(-mvPosition.z, 0.1) / focalPixels;
      vRadius = radius / nxy;
      // At least half a pixel each side, plus room for the soft edge.
      vOffset = side * (max(vRadius, 0.5 * pixel) + pixel);
      mvPosition.xy += n.xy / nxy * vOffset;
      gl_Position = projectionMatrix * mvPosition;
      #include <fog_vertex>
    }`,
  fragmentShader: /* glsl */`
    #include <common>
    #include <fog_pars_fragment>
    uniform vec3 color;
    uniform float focalPixels;
    varying float vOffset;
    varying float vRadius;
    void main() {
      float pixelsPerUnit = focalPixels * gl_FragCoord.w;
      float realRadius = vRadius * pixelsPerUnit;
      float drawnRadius = max(realRadius, 0.5);
      float coverage = clamp(drawnRadius + 0.5 - abs(vOffset) * pixelsPerUnit, 0.0, 1.0);
      gl_FragColor = vec4(color, coverage * realRadius / drawnRadius);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      #include <fog_fragment>
    }`,
  fog: true,
  transparent: true,
  depthWrite: false,
  side: THREE.DoubleSide,
});

/** A strip along the curve, two vertices per step; the shader turns it to the camera and sets its width. */
function wireGeometry(curve) {
  const position = [], direction = [], side = [], index = [];
  for (let i = 0; i <= WIRE_SEGMENTS; i++) {
    const p = curve.getPointAt(i / WIRE_SEGMENTS);
    const d = curve.getTangentAt(i / WIRE_SEGMENTS);
    position.push(p.x, p.y, p.z, p.x, p.y, p.z);
    direction.push(d.x, d.y, d.z, d.x, d.y, d.z);
    side.push(-1, 1);
    const a = i * 2;
    if (i < WIRE_SEGMENTS) index.push(a, a + 1, a + 2, a + 2, a + 1, a + 3);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(position, 3));
  geometry.setAttribute('direction', new THREE.Float32BufferAttribute(direction, 3));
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
