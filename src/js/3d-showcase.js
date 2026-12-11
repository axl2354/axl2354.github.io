import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

/**
 * 3D Showcase viewer
 * -------------------------------------------------
 * HOW TO ADD A DEFAULT MODEL:
 * 1. Put your .glb or .gltf file in /public/models/
 * 2. Set MODEL_PATH below, for example:
 *    const MODEL_PATH = './models/my-model.glb';
 * 3. Reload the site.
 *
 * You can also use the "Load Model" button on the page to preview a local file.
 */

// Set this to a local model path to load it automatically (or leave '' to show the placeholder).
const MODEL_PATH = '';

export function initShowcase() {
  const canvas = document.getElementById('viewer-canvas');
  const stage = document.getElementById('viewer-stage');
  const overlay = document.getElementById('viewer-overlay');
  const loadingEl = document.getElementById('viewer-loading');
  const percentEl = document.getElementById('viewer-percent');
  const statusEl = document.getElementById('viewer-status');
  const filenameEl = document.getElementById('viewer-filename');
  const fileInput = document.getElementById('model-file-input');
  const resetBtn = document.getElementById('viewer-reset');
  const autoRotateInput = document.getElementById('viewer-autorotate');

  if (!canvas || !stage) return;

  // -------------------- Renderer --------------------
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.setClearColor(0xd3c6ca, 1); // matches bedrock viewer stage

  // -------------------- Scene / Camera --------------------
  const scene = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
  camera.position.set(2.4, 1.6, 2.8);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.06;
  controls.enablePan = true;
  controls.enableZoom = true;
  controls.minDistance = 0.5;
  controls.maxDistance = 20;
  controls.target.set(0, 0.8, 0);
  controls.autoRotate = !!(autoRotateInput && autoRotateInput.checked);
  controls.autoRotateSpeed = 1.0;
  controls.update();

  // -------------------- Lights --------------------
  const ambient = new THREE.AmbientLight(0xffffff, 0.85);
  scene.add(ambient);

  const keyLight = new THREE.DirectionalLight(0xffffff, 1.25);
  keyLight.position.set(4, 6, 4);
  scene.add(keyLight);

  const fillLight = new THREE.DirectionalLight(0xdfe7ff, 0.65);
  fillLight.position.set(-4, 2, 3);
  scene.add(fillLight);

  const rimLight = new THREE.DirectionalLight(0xffe6d2, 0.55);
  rimLight.position.set(-3, 3, -4);
  scene.add(rimLight);

  // Subtle ground plane for orientation (simple, not decorative artwork)
  const groundGeo = new THREE.PlaneGeometry(20, 20);
  const groundMat = new THREE.MeshBasicMaterial({
    color: 0xbfb2b8,
    transparent: true,
    opacity: 0.35,
  });
  const ground = new THREE.Mesh(groundGeo, groundMat);
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = 0;
  ground.visible = false;
  scene.add(ground);

  const grid = new THREE.GridHelper(10, 10, 0xb0a3aa, 0xc4b8be);
  grid.material.transparent = true;
  grid.material.opacity = 0.35;
  grid.visible = false;
  scene.add(grid);

  // -------------------- State --------------------
  let currentModel = null;
  let currentObjectUrl = null;
  let isUserInteracting = false;
  let autoRotateEnabled = !!(autoRotateInput && autoRotateInput.checked);
  let frameId = null;

  const defaultCameraPos = camera.position.clone();
  const defaultTarget = controls.target.clone();

  function setStatus(text, mode) {
    if (!statusEl) return;
    statusEl.classList.remove('is-ready', 'is-loading', 'is-error');
    if (mode) statusEl.classList.add(mode);
    const textEl = statusEl.querySelector('.status-text');
    if (textEl) textEl.textContent = text;
  }

  function showOverlay(show) {
    if (!overlay) return;
    overlay.classList.toggle('is-hidden', !show);
  }

  function showLoading(show, percent = 0) {
    if (!loadingEl) return;
    loadingEl.classList.toggle('is-visible', show);
    if (percentEl) percentEl.textContent = `${Math.round(percent)}%`;
  }

  function setFilename(name) {
    if (filenameEl) filenameEl.textContent = name || 'No model loaded';
  }

  function disposeModel(model) {
    if (!model) return;
    scene.remove(model);
    model.traverse((obj) => {
      if (obj.isMesh) {
        if (obj.geometry) obj.geometry.dispose();
        if (Array.isArray(obj.material)) {
          obj.material.forEach(disposeMaterial);
        } else if (obj.material) {
          disposeMaterial(obj.material);
        }
      }
    });
  }

  function disposeMaterial(material) {
    if (!material) return;
    // Dispose common texture maps
    ['map', 'normalMap', 'roughnessMap', 'metalnessMap', 'aoMap', 'emissiveMap'].forEach((key) => {
      if (material[key] && typeof material[key].dispose === 'function') {
        material[key].dispose();
      }
    });
    material.dispose();
  }

  function clearCurrentModel() {
    if (currentModel) {
      disposeModel(currentModel);
      currentModel = null;
    }
    if (currentObjectUrl) {
      URL.revokeObjectURL(currentObjectUrl);
      currentObjectUrl = null;
    }
    ground.visible = false;
    grid.visible = false;
  }

  function frameModel(model) {
    const box = new THREE.Box3().setFromObject(model);
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());

    // Guard against empty/invalid bounds
    if (!isFinite(size.x) || !isFinite(size.y) || !isFinite(size.z) || size.length() === 0) {
      camera.position.set(2.4, 1.6, 2.8);
      controls.target.set(0, 0.8, 0);
      controls.update();
      return;
    }

    // Center model on X/Z and sit it on the ground (y=0)
    model.position.x += -center.x;
    model.position.z += -center.z;
    model.position.y += -box.min.y;

    // Recompute after reposition
    const box2 = new THREE.Box3().setFromObject(model);
    const size2 = box2.getSize(new THREE.Vector3());
    const center2 = box2.getCenter(new THREE.Vector3());

    const maxDim = Math.max(size2.x, size2.y, size2.z, 0.001);
    const fov = (camera.fov * Math.PI) / 180;
    let dist = (maxDim / 2) / Math.tan(fov / 2);
    dist *= 1.6; // padding

    camera.near = Math.max(0.01, dist / 100);
    camera.far = Math.max(100, dist * 100);
    camera.updateProjectionMatrix();

    camera.position.set(dist * 0.8, dist * 0.55, dist * 0.9);
    controls.target.set(center2.x, size2.y * 0.45, center2.z);
    controls.minDistance = maxDim * 0.4;
    controls.maxDistance = maxDim * 6;
    controls.update();

    // Save as the "home" view for reset
    defaultCameraPos.copy(camera.position);
    defaultTarget.copy(controls.target);

    // Place ground slightly below model base
    ground.position.y = 0;
    grid.position.y = 0.001;
    ground.visible = true;
    grid.visible = true;
  }

  function loadModelFromUrl(url, displayName) {
    clearCurrentModel();
    showOverlay(false);
    showLoading(true, 0);
    setStatus('LOADING', 'is-loading');
    setFilename(displayName || 'Loading model...');

    const loader = new GLTFLoader();

    loader.load(
      url,
      (gltf) => {
        currentModel = gltf.scene || (gltf.scenes && gltf.scenes[0]);
        if (!currentModel) {
          showLoading(false);
          showOverlay(true);
          setStatus('ERROR', 'is-error');
          setFilename('Invalid model file');
          return;
        }

        scene.add(currentModel);
        frameModel(currentModel);

        showLoading(false);
        showOverlay(false);
        setStatus('READY', 'is-ready');
        setFilename(displayName || 'Model loaded');
      },
      (progress) => {
        if (progress && progress.total) {
          const pct = (progress.loaded / progress.total) * 100;
          showLoading(true, pct);
        } else if (progress && progress.loaded) {
          // When total is unknown, show a soft indeterminate-ish value
          const approx = Math.min(95, progress.loaded / 10000);
          if (percentEl) percentEl.textContent = 'Loading...';
        }
      },
      (error) => {
        console.error('3D model load error:', error);
        clearCurrentModel();
        showLoading(false);
        showOverlay(true);
        setStatus('ERROR', 'is-error');
        setFilename('Could not load model');

        // Show a helpful message in the overlay without destroying the base instructions.
        if (overlay) {
          const label = overlay.querySelector('.placeholder__label');
          const sub = overlay.querySelector('.placeholder__sub');
          if (label) label.textContent = '3D MODEL VIEWER';
          if (sub) sub.textContent = 'MODEL COULD NOT BE LOADED';
        }
      }
    );
  }
  function resetView() {
    camera.position.copy(defaultCameraPos);
    controls.target.copy(defaultTarget);
    controls.update();
  }

  function resize() {
    const width = stage.clientWidth;
    const height = stage.clientHeight;
    if (width === 0 || height === 0) return;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  }

  function render() {
    frameId = window.requestAnimationFrame(render);
    // Pause auto-rotation while the user interacts.
    controls.autoRotate = autoRotateEnabled && !isUserInteracting;
    controls.update();
    renderer.render(scene, camera);
  }

  // -------------------- Events --------------------
  controls.addEventListener('start', () => {
    isUserInteracting = true;
  });
  controls.addEventListener('end', () => {
    isUserInteracting = false;
  });

  if (autoRotateInput) {
    autoRotateInput.addEventListener('change', () => {
      autoRotateEnabled = autoRotateInput.checked;
      controls.autoRotate = autoRotateEnabled && !isUserInteracting;
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      resetView();
    });
  }

  if (fileInput) {
    fileInput.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;

      const name = file.name || 'Local model';
      const ext = name.split('.').pop().toLowerCase();
      if (!['glb', 'gltf'].includes(ext)) {
        setStatus('ERROR', 'is-error');
        setFilename('Unsupported file type');
        showOverlay(true);
        const sub = overlay ? overlay.querySelector('.placeholder__sub') : null;
        if (sub) sub.textContent = 'PLEASE SELECT A .GLB OR .GLTF FILE';
        return;
      }

      // Revoke previous object URL before creating a new one
      if (currentObjectUrl) {
        URL.revokeObjectURL(currentObjectUrl);
        currentObjectUrl = null;
      }

      currentObjectUrl = URL.createObjectURL(file);
      loadModelFromUrl(currentObjectUrl, name);

      // Allow re-selecting the same file later
      fileInput.value = '';
    });
  }

  // Resize handling
  if ('ResizeObserver' in window) {
    const ro = new ResizeObserver(() => resize());
    ro.observe(stage);
  } else {
    window.addEventListener('resize', resize);
  }
  window.addEventListener('orientationchange', () => {
    window.setTimeout(resize, 100);
  });

  // -------------------- Init --------------------
  resize();
  render();

  // Default state: no model loaded
  if (MODEL_PATH && typeof MODEL_PATH === 'string' && MODEL_PATH.trim()) {
    loadModelFromUrl(MODEL_PATH, MODEL_PATH.split('/').pop());
  } else {
    clearCurrentModel();
    showOverlay(true);
    showLoading(false);
    setStatus('STANDBY', '');
    setFilename('No model loaded');
  }
}
