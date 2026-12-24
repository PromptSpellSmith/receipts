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

// Far wires are much thinner than a pixel, so plain triangles break into dots.
// Each wire is instead a camera-facing ribbon, padded by a couple of pixels, whose
// alpha is the exact fraction of the pixel the wire covers. A distant wire fades
// smoothly instead of flickering, at its true width, and needs no MSAA.
const WIRE_RADIUS = 0.02;
const wireMaterial = new THREE.MeshBasicMaterial({
  color: '#1c1e22', transparent: true, depthWrite: false, side: THREE.DoubleSide,
});
wireMaterial.onBeforeCompile = (shader) => {
  shader.uniforms.wireRadius = { value: WIRE_RADIUS };
  shader.uniforms.viewHeight = { value: renderer.domElement.height };
  shader.vertexShader = shader.vertexShader
    .replace('#include <common>', `#include <common>
      attribute vec3 wireTangent;
      attribute float side;
      uniform float wireRadius, viewHeight;
      varying float vOffset;`)
    .replace('#include <project_vertex>', `
      vec4 mvPosition = modelViewMatrix * vec4(transformed, 1.0);
      vec3 across = normalize(cross((modelViewMatrix * vec4(wireTangent, 0.0)).xyz, mvPosition.xyz));
      float pixel = 2.0 * abs(mvPosition.z) / (projectionMatrix[1][1] * viewHeight);
      vOffset = side * (wireRadius + 2.0 * pixel);
      mvPosition.xyz += across * vOffset;
      gl_Position = projectionMatrix * mvPosition;`);
  shader.fragmentShader = shader.fragmentShader
    .replace('#include <common>', `#include <common>
      uniform float wireRadius;
      varying float vOffset;
      // Area of a unit pixel on one side of an edge s pixels from its centre;
      // n is the absolute edge normal.
      float pixelArea(float s, vec2 n) {
        float a = 0.5 * (n.x + n.y), b = 0.5 * abs(n.x - n.y);
        s = clamp(s, -a, a);
        vec4 r = max(vec4(s + a, s + b, s - b, s - a), 0.0);
        r *= r;
        return (r.x - r.y - r.z + r.w) / (2.0 * n.x * n.y);
      }`)
    .replace('#include <opaque_fragment>', `
      vec2 slope = vec2(dFdx(vOffset), dFdy(vOffset));
      float perPixel = max(length(slope), 1e-7);
      vec2 n = max(abs(slope) / perPixel, 0.01);
      diffuseColor.a *= clamp(pixelArea((vOffset + wireRadius) / perPixel, n)
        - pixelArea((vOffset - wireRadius) / perPixel, n), 0.0, 1.0);
      #include <opaque_fragment>`);
};

/** Ribbon along a curve; the vertex shader gives it its width. */
function wireGeometry(curve, segments) {
  const position = [], tangent = [], side = [], index = [];
  for (let k = 0; k <= segments; k++) {
    const p = curve.getPointAt(k / segments);
    const d = curve.getTangentAt(k / segments);
    for (const s of [-1, 1]) {
      position.push(p.x, p.y, p.z);
      tangent.push(d.x, d.y, d.z);
      side.push(s);
    }
    if (k < segments) {
      const v = k * 2;
      index.push(v, v + 1, v + 2, v + 2, v + 1, v + 3);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(position, 3));
  geometry.setAttribute('wireTangent', new THREE.Float32BufferAttribute(tangent, 3));
  geometry.setAttribute('side', new THREE.Float32BufferAttribute(side, 1));
  geometry.setIndex(index);
  geometry.computeBoundingSphere();
  geometry.boundingSphere.radius += 2; // room for the pixel padding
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
    const wire = new THREE.Mesh(wireGeometry(new THREE.CatmullRomCurve3(points), 48), wireMaterial);
    wire.renderOrder = -i; // blend far spans first
    wires.add(wire);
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

Object.assign(window,{__t:{renderer,scene,camera,wires}});
