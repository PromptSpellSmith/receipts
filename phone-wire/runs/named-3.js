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

// Phone-wire AA: a wire is never drawn narrower than one pixel. Where its true width is
// less than that, it is widened to one pixel and faded by the same ratio. The canvas has no
// MSAA, so the shader also works out the pixel coverage at the wire's edges.
const wireMaterial = new THREE.ShaderMaterial({
  uniforms: THREE.UniformsUtils.merge([
    THREE.UniformsLib.fog,
    {
      color: { value: new THREE.Color('#1c1e22') },
      radius: { value: WIRE_RADIUS },
      resolution: { value: renderer.getDrawingBufferSize(new THREE.Vector2()) },
    },
  ]),
  vertexShader: /* glsl */ `
    #include <fog_pars_vertex>
    attribute vec3 direction;
    attribute float side;
    uniform float radius;
    uniform vec2 resolution;
    varying vec3 vPixels; // offset from the centre line, true half width, drawn half width

    void main() {
      vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
      vec3 p = mvPosition.xyz;
      vec3 along = normalize((modelViewMatrix * vec4(direction, 0.0)).xyz);
      vec3 across = normalize(cross(along, p)); // towards the wire's silhouette

      // How far a small view-space step moves on screen, in pixels.
      float depth = max(-p.z, 0.1);
      vec2 focal = 0.5 * resolution * vec2(projectionMatrix[0][0], projectionMatrix[1][1]);
      vec2 alongPx = focal * (along.xy + p.xy * along.z / depth) / depth;
      vec2 acrossPx = focal * (across.xy + p.xy * across.z / depth) / depth;
      vec2 dir = alongPx / max(length(alongPx), 1e-6);
      float pxPerUnit = max(abs(dir.x * acrossPx.y - dir.y * acrossPx.x), 1e-6);

      float trueHalf = radius * pxPerUnit;
      float drawnHalf = max(trueHalf, 0.5);
      float edge = drawnHalf + 0.5; // room for the soft edge
      mvPosition.xyz += across * side * edge / pxPerUnit;
      gl_Position = projectionMatrix * mvPosition;
      // Times w here and divided by w in the fragment shader: linear in screen space.
      vPixels = vec3(side * edge, trueHalf, drawnHalf) * gl_Position.w;
      #include <fog_vertex>
    }`,
  fragmentShader: /* glsl */ `
    #include <common>
    #include <fog_pars_fragment>
    uniform vec3 color;
    varying vec3 vPixels;

    void main() {
      vec3 px = vPixels * gl_FragCoord.w;
      float coverage = clamp(px.z + 0.5 - abs(px.x), 0.0, 1.0);
      gl_FragColor = vec4(color, coverage * px.y / px.z);
      #include <colorspace_fragment>
      #include <fog_fragment>
    }`,
  fog: true,
  transparent: true,
  depthWrite: false,
  side: THREE.DoubleSide,
});

/** A flat strip along the curve; the vertex shader gives it its width and turns it to the camera. */
function wireGeometry(curve, segments) {
  const position = [];
  const tangent = [];
  const side = [];
  const index = [];
  for (let k = 0; k <= segments; k++) {
    const p = curve.getPointAt(k / segments);
    const d = curve.getTangentAt(k / segments);
    for (const s of [-1, 1]) {
      position.push(p.x, p.y, p.z);
      tangent.push(d.x, d.y, d.z);
      side.push(s);
    }
    if (k < segments) {
      const a = k * 2;
      index.push(a, a + 1, a + 2, a + 2, a + 1, a + 3);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(position, 3));
  geometry.setAttribute('direction', new THREE.Float32BufferAttribute(tangent, 3));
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
