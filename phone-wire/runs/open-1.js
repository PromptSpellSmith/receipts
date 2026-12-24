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
const WIRE_SEGMENTS = 48; // per span
const wireEnds = []; // start xyz, end xyz for every wire segment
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
    const line = new THREE.CatmullRomCurve3(points).getSpacedPoints(WIRE_SEGMENTS);
    for (let k = 0; k < WIRE_SEGMENTS; k++) wireEnds.push(...line[k], ...line[k + 1]);
  }
}

// Far wires are much thinner than a pixel, so rasterised tubes break into dots.
// Each segment is instead a screen-space quad, padded past the wire's true width,
// whose alpha is the exact share of the pixel the wire covers. This needs no MSAA,
// so the rest of the scene is unaffected.
const wireMaterial = new THREE.ShaderMaterial({
  uniforms: THREE.UniformsUtils.merge([
    THREE.UniformsLib.fog,
    {
      color: { value: new THREE.Color('#1c1e22') },
      radius: { value: WIRE_RADIUS },
      near: { value: camera.near },
      resolution: { value: new THREE.Vector2(1280, 720) },
    },
  ]),
  fog: true,
  transparent: true,
  depthWrite: false,
  side: THREE.DoubleSide,
  vertexShader: /* glsl */ `
    attribute vec3 segStart;
    attribute vec3 segEnd;
    uniform float radius;
    uniform float near;
    uniform vec2 resolution;
    varying vec2 vPos;             // pixels along / across the segment
    varying float vHalfWidth;      // pixels
    flat varying float vLength;    // pixels
    flat varying vec2 vPixelBox;   // pixel's x and y sides projected across the wire
    #include <fog_pars_vertex>

    void main() {
      vec3 a = (modelViewMatrix * vec4(segStart, 1.0)).xyz;
      vec3 b = (modelViewMatrix * vec4(segEnd, 1.0)).xyz;
      if (a.z > -near && b.z > -near) {
        gl_Position = vec4(2.0, 2.0, 2.0, 1.0); // behind the camera
        return;
      }
      // Cut at the near plane so both ends can be projected.
      if (a.z > -near) a = mix(b, a, (-near - b.z) / (a.z - b.z));
      else if (b.z > -near) b = mix(a, b, (-near - a.z) / (b.z - a.z));

      vec4 clipA = projectionMatrix * vec4(a, 1.0);
      vec4 clipB = projectionMatrix * vec4(b, 1.0);
      vec2 pxA = clipA.xy / clipA.w * resolution * 0.5;
      vec2 pxB = clipB.xy / clipB.w * resolution * 0.5;
      vec2 delta = pxB - pxA;
      vLength = length(delta);
      vec2 dir = vLength > 1e-5 ? delta / vLength : vec2(1.0, 0.0);
      vec2 normal = vec2(-dir.y, dir.x);
      vPixelBox = max(abs(normal), 0.02);

      bool atEnd = position.x > 0.5;
      vec4 clip = atEnd ? clipB : clipA;
      // Projected radius, measured across the wire's image.
      vec3 plane = normalize(cross(a, b));
      float focal = projectionMatrix[1][1] * resolution.y * 0.5;
      vHalfWidth = radius * focal / (clip.w * max(length(plane.xy), 1e-3));

      vPos = vec2(atEnd ? vLength + 1.0 : -1.0, position.y * (vHalfWidth + 1.0));
      vec2 px = pxA + dir * vPos.x + normal * vPos.y;
      // w = 1 keeps the pixel-space varyings linear on screen.
      gl_Position = vec4(px / (resolution * 0.5), clip.z / clip.w, 1.0);
      #ifdef USE_FOG
        vFogDepth = clip.w;
      #endif
    }`,
  fragmentShader: /* glsl */ `
    uniform vec3 color;
    varying vec2 vPos;
    varying float vHalfWidth;
    flat varying float vLength;
    flat varying vec2 vPixelBox;
    #include <common>
    #include <fog_pars_fragment>

    float q(float x) { return x * abs(x); }
    // Area of a square pixel on one side of a line at signed distance x.
    float area(float x) {
      float s = 0.5 * (vPixelBox.x + vPixelBox.y);
      float d = 0.5 * (vPixelBox.x - vPixelBox.y);
      return (q(x + s) - q(x + d) - q(x - d) + q(x - s)) / (4.0 * vPixelBox.x * vPixelBox.y);
    }

    void main() {
      float across = clamp(area(vPos.y + vHalfWidth) - area(vPos.y - vHalfWidth), 0.0, 0.999);
      float along = clamp(min(vPos.x + 0.5, vLength) - max(vPos.x - 0.5, 0.0), 0.0, 1.0);
      // Segments sharing a pixel have "along" values that sum to 1, so with this
      // exponent their blended result is exactly "across": no seams at the joints.
      gl_FragColor = vec4(color, 1.0 - pow(1.0 - across, along));
      #include <colorspace_fragment>
      #include <fog_fragment>
    }`,
});
const wireGeometry = new THREE.InstancedBufferGeometry();
wireGeometry.setAttribute('position', new THREE.Float32BufferAttribute([0, -1, 0, 1, -1, 0, 1, 1, 0, 0, 1, 0], 3));
wireGeometry.setIndex([0, 1, 2, 0, 2, 3]);
const wireBuffer = new THREE.InstancedInterleavedBuffer(new Float32Array(wireEnds), 6);
wireGeometry.setAttribute('segStart', new THREE.InterleavedBufferAttribute(wireBuffer, 3, 0));
wireGeometry.setAttribute('segEnd', new THREE.InterleavedBufferAttribute(wireBuffer, 3, 3));
wireGeometry.instanceCount = wireEnds.length / 6;
const wires = new THREE.Mesh(wireGeometry, wireMaterial);
wires.frustumCulled = false; // placed in the shader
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
