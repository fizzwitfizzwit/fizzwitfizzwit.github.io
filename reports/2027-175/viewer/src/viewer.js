// Great Pyramid of Giza — cross-section viewer (offline, three.js r170 bundled locally).
// Cut planes: renderer.localClippingEnabled + per-material THREE.Plane on X/Y/Z,
// bound to sliders and draggable 3D handles. See notes/tools.md and notes/model.md.
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const MODEL_URL = 'pyramid.glb';
// Model frame (glTF, as exported by Blender): +X east, +Y up, -Z north.
// Viewer sliders keep the project convention from design/geometry.json:
// X east-west, Y north-south, Z height — converted to glTF axes below.
const AXES = {
  x: { unit: new THREE.Vector3(1, 0, 0), color: 0xff6b57, min: -165, max: 165, def: 7.9 },
  y: { unit: new THREE.Vector3(0, 0, -1), color: 0x7dd46a, min: -225, max: 225, def: 0 },
  z: { unit: new THREE.Vector3(0, 1, 0), color: 0x5aa7ff, min: -40, max: 150, def: 60 },
};
const SPEC_TYPES = new Set(['hypothesised', 'detected-void', 'confirmed-void']);
const CAM = {
  home:  { pos: [560, 430, 680], tgt: [0, 30, 0] },
  long:  { pos: [400, 150, 120], tgt: [7.9, 50, 0] },
  cross: { pos: [70, 250, -470], tgt: [7.9, 45, 0] },
  plan:  { pos: [60, 380, -150], tgt: [7.9, 20, 0] },
};

const $ = (s) => document.querySelector(s);
const canvas = $('#scene');

function webglOK() {
  try {
    const c = document.createElement('canvas');
    return !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl')));
  } catch (e) { return false; }
}
if (!webglOK()) {
  $('#loading').hidden = true;
  $('#fallback').hidden = false;
  throw new Error('WebGL unavailable');
}

// ---------- renderer / scene / camera ----------
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.localClippingEnabled = true;
renderer.toneMapping = THREE.NeutralToneMapping;
renderer.toneMappingExposure = 0.95;

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x191410);

const camera = new THREE.PerspectiveCamera(45, 1, 0.5, 6000);
camera.position.set(...CAM.home.pos);

const controls = new OrbitControls(camera, canvas);
controls.target.set(...CAM.home.tgt);
controls.enableDamping = true;
controls.dampingFactor = 0.08;
controls.maxDistance = 2500;
controls.minDistance = 8;

const hemi = new THREE.HemisphereLight(0xfff2dd, 0x3a2f22, 1.05);
scene.add(hemi);
const sun = new THREE.DirectionalLight(0xffe9c4, 1.7);
sun.position.set(300, 420, 250);
scene.add(sun);
const fill = new THREE.DirectionalLight(0xbfd4ff, 0.35);
fill.position.set(-300, 200, -250);
scene.add(fill);

function resize() {
  const w = canvas.clientWidth || window.innerWidth;
  const h = canvas.clientHeight || window.innerHeight;
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
}
window.addEventListener('resize', resize);
resize();

// ---------- cut state ----------
// A plane keeps the half-space where normal·p + constant >= 0 (glTF axes).
// Cuts keep the "less-than" side in the viewer convention:
//   X: keep x <= v          -> normal (-1,0,0), constant v
//   Y: keep north <= v      -> glTF z >= -v  -> normal (0,0,1), constant -v
//   Z: keep height <= v     -> glTF y <= v   -> normal (0,-1,0), constant v
const planes = {
  x: new THREE.Plane(new THREE.Vector3(-1, 0, 0), 165),
  y: new THREE.Plane(new THREE.Vector3(0, 0, 1), 225),
  z: new THREE.Plane(new THREE.Vector3(0, -1, 0), 150),
};
const activePlanes = [];            // shared instance assigned to every model material
const state = { x: { val: 165, on: false }, y: { val: 225, on: false }, z: { val: 150, on: false } };
const modelMats = [];               // materials of loaded model meshes
const featureMeshes = new Map();    // feature id -> [mesh]
let specOn = true, casingOn = false;

function applyCut(axis) {
  const s = state[axis];
  planes[axis].constant = (axis === 'y' ? -s.val : s.val);
  const before = activePlanes.length;
  if (activePlanes.length) activePlanes.length = 0;
  for (const a of ['x', 'y', 'z']) if (state[a].on) activePlanes.push(planes[a]);
  if ((before === 0) !== (activePlanes.length === 0)) {
    for (const m of modelMats) m.needsUpdate = true; // program cache key includes plane count
  }
  positionHandle(axis);
  const r = $('#range' + axis.toUpperCase()), o = $('#val' + axis.toUpperCase());
  if (r && +r.value !== s.val) r.value = String(s.val);
  if (o) o.textContent = s.on ? s.val.toFixed(1) + ' m' : 'off';
}

// ---------- draggable plane handles ----------
const handles = {};
function makeHandle(axis) {
  const A = AXES[axis];
  let geo;
  if (axis === 'x') geo = new THREE.PlaneGeometry(460, 200);
  else if (axis === 'y') geo = new THREE.PlaneGeometry(340, 200);
  else geo = new THREE.PlaneGeometry(340, 460);
  const mat = new THREE.MeshBasicMaterial({
    color: A.color, transparent: true, opacity: 0.13, side: THREE.DoubleSide,
    depthWrite: false, clippingPlanes: null,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.renderOrder = 20;
  const edges = new THREE.LineSegments(
    new THREE.EdgesGeometry(geo),
    new THREE.LineBasicMaterial({ color: A.color, transparent: true, opacity: 0.85, clippingPlanes: null })
  );
  mesh.add(edges);
  mesh.visible = false;
  mesh.userData.axis = axis;
  scene.add(mesh);
  handles[axis] = mesh;
}
for (const a of ['x', 'y', 'z']) makeHandle(a);

function positionHandle(axis) {
  const h = handles[axis], s = state[axis];
  h.visible = s.on;
  if (axis === 'x') { h.position.set(s.val, 55, 0); h.rotation.set(0, Math.PI / 2, 0); }
  else if (axis === 'y') { h.position.set(0, 55, -s.val); h.rotation.set(0, 0, 0); }
  else { h.position.set(0, s.val, 0); h.rotation.set(-Math.PI / 2, 0, 0); }
}

// Drag: intersect the pointer ray with a plane that contains the axis and faces the camera.
const raycaster = new THREE.Raycaster();
const ndc = new THREE.Vector2();
const drag = { axis: null, plane: new THREE.Plane(), startVal: 0, startHit: new THREE.Vector3() };
const _v = new THREE.Vector3(), _vd = new THREE.Vector3();

function pickHandle(e) {
  const r = canvas.getBoundingClientRect();
  ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
  raycaster.setFromCamera(ndc, camera);
  const vis = Object.values(handles).filter((h) => h.visible);
  const hit = raycaster.intersectObjects(vis, false)[0];
  return hit ? hit.object : null;
}
canvas.addEventListener('pointerdown', (e) => {
  const h = pickHandle(e);
  if (!h) return;
  e.stopPropagation(); e.preventDefault();
  const axis = h.userData.axis, A = AXES[axis];
  camera.getWorldDirection(_vd);
  if (Math.abs(_vd.dot(A.unit)) > 0.985) return; // viewing along the axis: use the slider
  drag.axis = axis;
  drag.startVal = state[axis].val;
  // plane contains the axis and faces the camera as closely as possible:
  // normal = view direction with its axis component removed (⊥ axis by construction)
  drag.plane.setFromNormalAndCoplanarPoint(
    _vd.clone().sub(A.unit.clone().multiplyScalar(_vd.dot(A.unit))).normalize(), h.position);
  raycaster.ray.intersectPlane(drag.plane, drag.startHit);
  controls.enabled = false;
  canvas.setPointerCapture(e.pointerId);
}, true); // capture phase: beats OrbitControls' handler
canvas.addEventListener('pointermove', (e) => {
  if (!drag.axis) return;
  e.preventDefault();
  const A = AXES[drag.axis];
  const r = canvas.getBoundingClientRect();
  ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
  raycaster.setFromCamera(ndc, camera);
  const p = new THREE.Vector3();
  if (!raycaster.ray.intersectPlane(drag.plane, p)) return;
  const delta = p.sub(drag.startHit).dot(A.unit);
  state[drag.axis].val = Math.min(AXES[drag.axis].max, Math.max(AXES[drag.axis].min, drag.startVal + delta));
  applyCut(drag.axis);
});
function endDrag(e) {
  if (!drag.axis) return;
  drag.axis = null;
  controls.enabled = true;
  try { canvas.releasePointerCapture(e.pointerId); } catch (_) {}
}
canvas.addEventListener('pointerup', endDrag);
canvas.addEventListener('pointercancel', endDrag);

// ---------- model load ----------
// fetch works when served over http(s); over file:// Chrome blocks it, so fall back
// to the embedded base64 copy in pyramid-data.js (same bytes as pyramid.glb).
const loadingEl = $('#loading');
function loadGLB() {
  return new Promise((resolve, reject) => {
    const fromEmbed = () => {
      if (!window.PYRAMID_GLB_B64) { reject(new Error('no embedded GLB')); return; }
      try {
        const bin = atob(window.PYRAMID_GLB_B64);
        const arr = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
        new GLTFLoader().parse(arr.buffer, '', resolve, reject);
      } catch (e2) { reject(e2); }
    };
    // file:// blocks fetch/XHR in Chrome: go straight to the embedded copy.
    if (location.protocol === 'file:' && window.PYRAMID_GLB_B64) { fromEmbed(); return; }
    new GLTFLoader().load(MODEL_URL, resolve, undefined, (err) => {
      if (window.PYRAMID_GLB_B64) fromEmbed(); else reject(err);
    });
  });
}
loadGLB().then(
  (gltf) => {
    const root = gltf.scene;
    root.traverse((o) => {
      if (!o.isMesh) return;
      const name = o.name || '';
      // longest feature-id prefix match against names like "BV-01b-big-void-..."
      let best = null;
      for (const f of (window.FEATURES || [])) {
        const id = f.id;
        if (name === id || name.startsWith(id + '-') || name.startsWith(id + '.')) {
          if (!best || id.length > best.length) best = id;
        }
      }
      o.userData.featureId = best;
      if (best) {
        if (!featureMeshes.has(best)) featureMeshes.set(best, []);
        featureMeshes.get(best).push(o);
      }
      const mats = Array.isArray(o.material) ? o.material : [o.material];
      for (const m of mats) {
        if (modelMats.includes(m)) continue;
        m.clippingPlanes = activePlanes;
        m.clipShadows = true;
        // lift void colours so sections read against the core interior
        if (/^MAT-(known|detected|confirmed|hypothesised)/.test(m.name || '')) {
          m.emissive.copy(m.color).multiplyScalar(0.5);
        }
        // bedrock top and core base are coplanar at y=0: bias bedrock back to avoid z-fighting
        if (/^MAT-(bedrock|context)/.test(m.name || '')) {
          m.polygonOffset = true; m.polygonOffsetFactor = 1; m.polygonOffsetUnits = 1;
        }
        modelMats.push(m);
      }
    });
    scene.add(root);
    applyVisibility();
    loadingEl.hidden = true;
    readUrlParams();
    window.__viewerReady = true;
  },
  (err) => {
    loadingEl.textContent = 'Could not load pyramid.glb — keep it next to index.html.';
    console.error(err);
  }
);

function featureType(id) {
  const f = (window.FEATURES || []).find((x) => x.id === id);
  return f ? f.type : 'known';
}
function applyVisibility() {
  for (const [id, meshes] of featureMeshes) {
    const t = featureType(id);
    let v = true;
    if (SPEC_TYPES.has(t) && !specOn) v = false;
    if (id === 'EX-02') v = casingOn;
    for (const m of meshes) m.visible = v;
  }
  document.querySelectorAll('.fitem').forEach((el) => {
    const t = featureType(el.dataset.id);
    const hidden = (SPEC_TYPES.has(t) && !specOn) || (el.dataset.id === 'EX-02' && !casingOn);
    el.classList.toggle('dim', hidden);
    el.disabled = hidden;
  });
}

// ---------- UI wiring ----------
for (const axis of ['x', 'y', 'z']) {
  const A = axis.toUpperCase();
  const cb = $('#cut' + A), rg = $('#range' + A);
  cb.addEventListener('change', () => {
    state[axis].on = cb.checked;
    if (cb.checked && Math.abs(state[axis].val - AXES[axis].max) < 1e-6) {
      state[axis].val = AXES[axis].def; // enabling at the far end jumps to a useful cut
    }
    applyCut(axis);
  });
  rg.addEventListener('input', () => {
    state[axis].val = parseFloat(rg.value);
    applyCut(axis);
  });
  applyCut(axis);
}

const PRESETS = {
  none:  { cuts: {}, cam: CAM.home },
  long:  { cuts: { x: 7.9 }, cam: CAM.long },
  cross: { cuts: { y: 0 },   cam: CAM.cross },
  plan:  { cuts: { z: 25 },  cam: CAM.plan },
};
function applyPreset(name) {
  const p = PRESETS[name];
  if (!p) return;
  for (const axis of ['x', 'y', 'z']) {
    const on = Object.prototype.hasOwnProperty.call(p.cuts, axis);
    state[axis].on = on;
    if (on) state[axis].val = p.cuts[axis];
    $('#cut' + axis.toUpperCase()).checked = on;
    applyCut(axis);
  }
  flyTo(p.cam.pos, p.cam.tgt);
}
document.querySelectorAll('#presets button[data-preset]').forEach((b) =>
  b.addEventListener('click', () => applyPreset(b.dataset.preset)));
$('#resetBtn').addEventListener('click', () => {
  applyPreset('none');
  clearHighlight();
  document.querySelectorAll('.fitem.sel').forEach((el) => el.classList.remove('sel'));
  $('#togRotate').checked = false;
  controls.autoRotate = false;
});

$('#togSpec').addEventListener('change', (e) => { specOn = e.target.checked; applyVisibility(); });
$('#togCasing').addEventListener('change', (e) => { casingOn = e.target.checked; applyVisibility(); });
$('#togRotate').addEventListener('change', (e) => { controls.autoRotate = e.target.checked; controls.autoRotateSpeed = 0.8; });

const panelToggle = $('#panelToggle');
panelToggle.addEventListener('click', () => {
  const open = document.body.classList.toggle('panel-open');
  panelToggle.setAttribute('aria-expanded', String(open));
});

// ---------- feature list, framing, highlight ----------
const listEl = $('#featureList');
for (const f of (window.FEATURES || [])) {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'fitem';
  b.dataset.id = f.id;
  b.setAttribute('role', 'listitem');
  b.innerHTML = `<span class="dot dot-${f.type}"></span><span class="fid">${f.id}</span><span class="fname">${f.label}</span>`;
  b.title = f.note || '';
  b.addEventListener('click', () => selectFeature(f.id));
  listEl.appendChild(b);
}
let highlight = null, tween = null;
// x-ray: when inspecting a buried feature, fade the solid envelopes so it stays visible
const XRAY_RE = /^MAT-(core|bedrock|context|casing|wood)/;
let xraySaved = null;
function setXray(on) {
  if (on === !!xraySaved) return;
  hemi.intensity = on ? 2.4 : 1.05;   // interiors are shadowed: lift ambient while inspecting
  sun.intensity = on ? 2.6 : 1.7;
  if (on) {
    xraySaved = [];
    for (const m of modelMats) {
      if (XRAY_RE.test(m.name || '')) {
        xraySaved.push([m, m.transparent, m.opacity, m.depthWrite]);
        m.transparent = true; m.opacity = 0.13; m.depthWrite = false;
      }
    }
  } else {
    for (const [m, t, o, d] of xraySaved) { m.transparent = t; m.opacity = o; m.depthWrite = d; }
    xraySaved = null;
  }
}
const _box = new THREE.Box3();
function meshesOf(id) { return featureMeshes.get(id) || []; }
function selectFeature(id) {
  const meshes = meshesOf(id);
  if (!meshes.length) return;
  document.querySelectorAll('.fitem.sel').forEach((el) => el.classList.remove('sel'));
  const el = document.querySelector(`.fitem[data-id="${CSS.escape(id)}"]`);
  if (el) el.classList.add('sel');
  _box.makeEmpty();
  for (const m of meshes) { m.updateWorldMatrix(true, false); _box.expandByObject(m); }
  if (_box.isEmpty()) return;
  const c = _box.getCenter(new THREE.Vector3());
  const size = _box.getSize(new THREE.Vector3());
  const dist = Math.max(size.x, size.y, size.z, 6) * 1.9 + 12;
  const dir = camera.position.clone().sub(controls.target).normalize();
  flyTo(c.clone().add(dir.multiplyScalar(dist)).toArray(), c.toArray());
  clearHighlight();
  setXray(true);
  highlight = new THREE.Box3Helper(_box.clone(), 0xffcc00);
  highlight.material.depthTest = false;
  highlight.renderOrder = 30;
  scene.add(highlight);
}
function clearHighlight() {
  if (highlight) { scene.remove(highlight); highlight.material.dispose(); highlight = null; }
  setXray(false);
}
function flyTo(pos, tgt, ms = 650) {
  tween = {
    t0: performance.now(), ms,
    p0: camera.position.clone(), p1: new THREE.Vector3(...pos),
    q0: controls.target.clone(), q1: new THREE.Vector3(...tgt),
  };
}
function stepTween(now) {
  if (!tween) return;
  let k = (now - tween.t0) / tween.ms;
  if (k >= 1) { k = 1; }
  const e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; // easeInOut
  camera.position.lerpVectors(tween.p0, tween.p1, e);
  controls.target.lerpVectors(tween.q0, tween.q1, e);
  if (k === 1) tween = null;
}

// ---------- URL params (headless testing / sharing) ----------
function readUrlParams() {
  const q = new URLSearchParams(location.search);
  const preset = q.get('preset');
  if (preset && PRESETS[preset]) applyPreset(preset);
  for (const axis of ['x', 'y', 'z']) {
    const v = q.get(axis);
    if (v !== null && isFinite(parseFloat(v))) {
      state[axis].on = true;
      state[axis].val = Math.min(AXES[axis].max, Math.max(AXES[axis].min, parseFloat(v)));
      $('#cut' + axis.toUpperCase()).checked = true;
      applyCut(axis);
    }
  }
  if (q.get('spec') === '0') { specOn = false; $('#togSpec').checked = false; applyVisibility(); }
  if (q.get('casing') === '1') { casingOn = true; $('#togCasing').checked = true; applyVisibility(); }
  if (q.get('rot') === '1') { controls.autoRotate = true; $('#togRotate').checked = true; }
  if (q.get('panel') === '0') document.body.classList.remove('panel-open');
}

// ---------- test hook ----------
window.__viewer = {
  scene, camera, renderer, modelMats,
  setCut(axis, val, on = true) {
    state[axis].on = !!on;
    state[axis].val = val;
    $('#cut' + axis.toUpperCase()).checked = !!on;
    applyCut(axis);
  },
  preset: applyPreset,
  toggle(name, on) {
    const el = { spec: $('#togSpec'), casing: $('#togCasing'), rotate: $('#togRotate') }[name];
    if (el) { el.checked = on; el.dispatchEvent(new Event('change')); }
  },
  select: selectFeature,
  state: () => JSON.parse(JSON.stringify(state)),
  planesActive: () => activePlanes.length,
  handleScreenPos(axis) {
    const v = handles[axis].position.clone().project(camera);
    const r = canvas.getBoundingClientRect();
    return { x: r.left + (v.x * 0.5 + 0.5) * r.width, y: r.top + (-v.y * 0.5 + 0.5) * r.height };
  },
  hiddenSpecCount() {
    let n = 0;
    for (const [id, ms] of featureMeshes) {
      if (SPEC_TYPES.has(featureType(id))) for (const m of ms) if (!m.visible) n++;
    }
    return n;
  },
  cam(pos, tgt) { tween = null; camera.position.set(...pos); controls.target.set(...tgt); },
  setHandles(on) { for (const a of ['x', 'y', 'z']) handles[a].visible = !!on && state[a].on; },
};

// ---------- render loop ----------
renderer.setAnimationLoop((now) => {
  stepTween(now);
  controls.update();
  renderer.render(scene, camera);
});
