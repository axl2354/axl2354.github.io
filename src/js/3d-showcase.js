

import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

let activeViewer = null;

function disposeObject(object) {
  if (!object) return;

  object.traverse((child) => {
    if (!child.isMesh) return;

    child.geometry?.dispose();

    const materials = Array.isArray(child.material)
      ? child.material
      : [child.material];

    materials.forEach((material) => {
      if (!material) return;

      Object.values(material).forEach((value) => {
        if (value && value.isTexture) value.dispose();
      });

      material.dispose();
    });
  });
}

function createViewer(host, modelSrc) {
  host.innerHTML = `
    <div class="portfolio-3d-viewer">
      <div class="portfolio-3d-toolbar">
        <span class="portfolio-3d-status">LOADING MODEL...</span>

        <div class="portfolio-3d-controls">
          <label>
            <input type="checkbox" class="portfolio-3d-auto" checked>
            Auto rotate
          </label>

          <button type="button" class="portfolio-3d-reset">
            Reset view
          </button>
        </div>
      </div>

      <div class="portfolio-3d-stage">
        <canvas class="portfolio-3d-canvas"></canvas>
      </div>

      <p class="portfolio-3d-hint">
        DRAG TO ROTATE / SCROLL TO ZOOM
      </p>
    </div>
  `;

  const stage = host.querySelector('.portfolio-3d-stage');
  const canvas = host.querySelector('.portfolio-3d-canvas');
  const status = host.querySelector('.portfolio-3d-status');
  const autoRotate = host.querySelector('.portfolio-3d-auto');
  const resetButton = host.querySelector('.portfolio-3d-reset');

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0xd3c6ca);

  const camera = new THREE.PerspectiveCamera(45, 1, 0.01, 1000);
  camera.position.set(3, 2, 4);

  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: false,
  });

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true;
  controls.dampingFactor = 0.06;
  controls.enableZoom = true;
  controls.enablePan = true;
  controls.autoRotate = true;
  controls.autoRotateSpeed = 1;

  scene.add(new THREE.AmbientLight(0xffffff, 1.1));

  const keyLight = new THREE.DirectionalLight(0xffffff, 2);
  keyLight.position.set(4, 6, 4);
  scene.add(keyLight);

  const fillLight = new THREE.DirectionalLight(0xdfe7ff, 0.8);
  fillLight.position.set(-4, 2, 3);
  scene.add(fillLight);

  const rimLight = new THREE.DirectionalLight(0xffe6d2, 0.7);
  rimLight.position.set(-3, 3, -4);
  scene.add(rimLight);

  let currentModel = null;
  let frameId = null;
  let observer = null;
  let disposed = false;

  let defaultPosition = camera.position.clone();
  let defaultTarget = controls.target.clone();

  function resize() {
    if (disposed) return;

    const width = stage.clientWidth;
    const height = stage.clientHeight;

    if (!width || !height) return;

    renderer.setSize(width, height, false);

    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  }

  function frameModel(model) {
    const box = new THREE.Box3().setFromObject(model);
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());

    const maxDimension = Math.max(size.x, size.y, size.z);

    if (!Number.isFinite(maxDimension) || maxDimension <= 0) {
      throw new Error('Model has invalid dimensions.');
    }

    model.position.x -= center.x;
    model.position.z -= center.z;
    model.position.y -= box.min.y;

    const framedBox = new THREE.Box3().setFromObject(model);
    const framedSize = framedBox.getSize(new THREE.Vector3());

    const framedCenter = framedBox.getCenter(new THREE.Vector3());

    const maxDim = Math.max(
      framedSize.x,
      framedSize.y,
      framedSize.z
    );

    const distance =
      (maxDim / 2) /
      Math.tan((camera.fov * Math.PI) / 360) *
      1.6;

    camera.near = Math.max(0.01, distance / 100);
    camera.far = Math.max(100, distance * 100);
    camera.updateProjectionMatrix();

    camera.position.set(
      distance * 0.8,
      distance * 0.55,
      distance * 0.9
    );

    controls.target.set(
      framedCenter.x,
      framedSize.y * 0.45,
      framedCenter.z
    );

    controls.minDistance = maxDim * 0.4;
    controls.maxDistance = maxDim * 6;
    controls.update();

    defaultPosition.copy(camera.position);
    defaultTarget.copy(controls.target);
  }

  function animate() {
    if (disposed) return;

    frameId = requestAnimationFrame(animate);

    controls.autoRotate = autoRotate.checked;
    controls.update();

    renderer.render(scene, camera);
  }

  resetButton.addEventListener('click', () => {
    camera.position.copy(defaultPosition);
    controls.target.copy(defaultTarget);
    controls.update();
  });

  autoRotate.addEventListener('change', () => {
    controls.autoRotate = autoRotate.checked;
  });

  const loader = new GLTFLoader();

  loader.load(
    modelSrc,
    (gltf) => {
      if (disposed) {
        disposeObject(gltf.scene);
        return;
      }

      currentModel = gltf.scene || gltf.scenes[0];

      if (!currentModel) {
        status.textContent = 'INVALID MODEL';
        return;
      }

      scene.add(currentModel);
      frameModel(currentModel);

      status.textContent = 'MODEL READY';
      resize();
    },
    undefined,
    (error) => {
      if (disposed) return;

      console.error('Could not load 3D model:', error);
      status.textContent = 'FAILED TO LOAD MODEL';
    }
  );

  if ('ResizeObserver' in window) {
    observer = new ResizeObserver(resize);
    observer.observe(stage);
  } else {
    window.addEventListener('resize', resize);
  }

  resize();
  animate();

  return function destroy() {
    disposed = true;

    if (frameId !== null) {
      cancelAnimationFrame(frameId);
    }

    observer?.disconnect();

    if (!observer) {
      window.removeEventListener('resize', resize);
    }

    controls.dispose();

    disposeObject(currentModel);

    renderer.dispose();
    renderer.forceContextLoss();
  };
}

export function initShowcase() {
  document.addEventListener('portfolio:3d-open', (event) => {
    if (activeViewer) {
      activeViewer();
      activeViewer = null;
    }

    const { host, modelSrc } = event.detail || {};

    if (!host || !modelSrc) return;

    activeViewer = createViewer(host, modelSrc);
  });

  document.addEventListener('portfolio:3d-close', () => {
    if (activeViewer) {
      activeViewer();
      activeViewer = null;
    }
  });
}
