// =============================================================
// Sem 1 2026 - AR Storybook Main JS (12 Pages + Tap Animation)
// Library: MindAR (image tracking) + Three.js (Raycaster)
// =============================================================

// 1. IMPORTS ---------------------------------------------------
import { loadGLTF } from "/arstudio17/libs/loader.js";
const THREE = window.MINDAR.IMAGE.THREE;

// 2. SETTINGS --------------------------------------------------
const TARGET_FILE = "/arstudio17/assets/targets/targets.mind";
const MAX_TRACK = 12;
const FADE_TIME = 0.3; // seconds to blend from one animation to the next

const MODELS = [
  { name: "page1",  path: "/arstudio17/assets/models/scene1.glb", targetIndex: 0,  scale: { x: 0.3,   y: 0.3,   z: 0.3   }, position: { x: 0, y: 0.2,  z: 0 } },
  { name: "page2",  path: "/arstudio17/assets/models/scene2.glb", targetIndex: 1,  scale: { x: 0.2,   y: 0.2,   z: 0.2   }, position: { x: 0, y: 0,    z: 0 } },
  { name: "page3",  path: "/arstudio17/assets/models/scene3.glb", targetIndex: 2,  scale: { x: 0.005, y: 0.005, z: 0.005 }, position: { x: 0, y: -0.4, z: 0 } },
  { name: "page4",  path: "/arstudio17/assets/models/scene4.glb", targetIndex: 3,  scale: { x: 0.005, y: 0.005, z: 0.005 }, position: { x: 0, y: -0.4, z: 0 } },
  { name: "page5",  path: "/arstudio17/assets/models/scene5.glb", targetIndex: 4,  scale: { x: 0.005, y: 0.005, z: 0.005 }, position: { x: 0, y: -0.4, z: 0 } },
  { name: "page6",  path: "/arstudio17/assets/models/scene6.glb", targetIndex: 5,  scale: { x: 0.005, y: 0.005, z: 0.005 }, position: { x: 0, y: -0.4, z: 0 } },
  { name: "page7",  path: "/arstudio17/assets/models/scene1.glb", targetIndex: 6,  scale: { x: 0.005, y: 0.005, z: 0.005 }, position: { x: 0, y: -0.4, z: 0 } },
  { name: "page8",  path: "/arstudio17/assets/models/scene1.glb", targetIndex: 7,  scale: { x: 0.005, y: 0.005, z: 0.005 }, position: { x: 0, y: -0.4, z: 0 } },
  { name: "page9",  path: "/arstudio17/assets/models/scene1.glb", targetIndex: 8,  scale: { x: 0.005, y: 0.005, z: 0.005 }, position: { x: 0, y: -0.4, z: 0 } },
  { name: "page10", path: "/arstudio17/assets/models/scene1.glb", targetIndex: 9,  scale: { x: 0.005, y: 0.005, z: 0.005 }, position: { x: 0, y: -0.4, z: 0 } },
  { name: "page11", path: "/arstudio17/assets/models/scene1.glb", targetIndex: 10, scale: { x: 0.005, y: 0.005, z: 0.005 }, position: { x: 0, y: -0.4, z: 0 } },
  { name: "page12", path: "/arstudio17/assets/models/scene1.glb", targetIndex: 11, scale: { x: 0.005, y: 0.005, z: 0.005 }, position: { x: 0, y: -0.4, z: 0 } },
];

const mixers = [];
const interactiveItems = [];

// 3. CREATE THE AR ENGINE --------------------------------------
const initializeMindAR = () => {
  return new window.MINDAR.IMAGE.MindARThree({
    container: document.querySelector("#ar-container"),
    imageTargetSrc: TARGET_FILE,
    maxTrack: MAX_TRACK,
  });
};

// 4. LIGHTING ---------------------------------------------------
const setupLighting = (scene) => {
  const hemiLight = new THREE.HemisphereLight(0xffffff, 0xbbbbff, 1.1);
  const dirLight = new THREE.DirectionalLight(0xffffff, 0.8);
  dirLight.position.set(1, 2, 3);
  scene.add(hemiLight, dirLight);
};

// 5. LOAD ONE MODEL --------------------------------------------
const loadSceneModel = async (config) => {
  const gltf = await loadGLTF(config.path);
  gltf.scene.scale.set(config.scale.x, config.scale.y, config.scale.z);
  gltf.scene.position.set(config.position.x, config.position.y, config.position.z);
  return gltf;
};

// 6. SETUP ANIMATIONS PER MODEL (TAP TO CYCLE CLIP) ------------
const setupModelAnimation = (gltf, pageNum) => {
  const clips = gltf.animations || [];
  if (clips.length === 0) {
    return { playNext: () => {} };
  }

  const mixer = new THREE.AnimationMixer(gltf.scene);
  mixers.push(mixer);

  let currentIndex = 0;
  let currentAction = mixer.clipAction(clips[currentIndex]);
  currentAction.play();

  const showClipName = (clipName) => {
    const clipEl = document.querySelector("#clip-name");
    if (clipEl) {
      clipEl.textContent = `Page ${pageNum} · Animation: ${clipName}`;
    }
  };

  const playNext = () => {
    currentIndex = (currentIndex + 1) % clips.length;
    const nextAction = mixer.clipAction(clips[currentIndex]);

    currentAction.fadeOut(FADE_TIME);
    nextAction.reset().fadeIn(FADE_TIME).play();
    currentAction = nextAction;

    showClipName(clips[currentIndex].name || `Clip ${currentIndex + 1}`);
  };

  return { playNext };
};

// 7. UPDATE UI & PLAY VOICE WHEN PAGE TARGET IS FOUND ----------
const onPageDetected = (pageNum) => {
  const statusEl = document.querySelector("#cameraStatus");
  const overlayEl = document.querySelector("#arOverlayText");
  const clipEl = document.querySelector("#clip-name");
  const voiceSelect = document.querySelector("#language");
  const selectedVoice = voiceSelect ? voiceSelect.value : "en";

  if (statusEl) {
    statusEl.textContent = `Detected Page: Page ${pageNum} · Voice: ${selectedVoice.toUpperCase()}`;
  }
  if (overlayEl) {
    overlayEl.textContent = `Page ${pageNum} Scene Active — Tap model to change animation`;
  }
  if (clipEl) {
    clipEl.textContent = `Page ${pageNum} · Tap 3D model to switch animation`;
  }

  if (typeof window.selectStoryPage === "function") {
    window.selectStoryPage(pageNum - 1, true);
  }
  if (typeof window.playPageVoice === "function") {
    window.playPageVoice(pageNum - 1, selectedVoice);
  }
};

// 8. ATTACH ALL 12 MODELS TO THEIR ANCHORS ---------------------
const addModels = async (mindarThree) => {
  const loadedGltfs = await Promise.all(MODELS.map(loadSceneModel));

  MODELS.forEach((config, i) => {
    const gltf = loadedGltfs[i];
    const pageNum = config.targetIndex + 1;
    const anchor = mindarThree.addAnchor(config.targetIndex);
    anchor.group.add(gltf.scene);

    const { playNext } = setupModelAnimation(gltf, pageNum);

    interactiveItems.push({
      scene: gltf.scene,
      anchor,
      pageNum,
      playNext,
    });

    anchor.onTargetFound = () => {
      onPageDetected(pageNum);
    };
  });
};

// 9. TAP DETECTION WITH RAYCASTER ------------------------------
const enableTapInteraction = (renderer, camera) => {
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  const container = document.querySelector("#ar-container");
  if (!container) return;

  container.addEventListener("pointerdown", (event) => {
    const rect = renderer.domElement.getBoundingClientRect();
    pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

    raycaster.setFromCamera(pointer, camera);

    for (const item of interactiveItems) {
      if (!item.anchor.group.visible) continue;
      const hits = raycaster.intersectObject(item.scene, true);
      if (hits.length > 0) {
        item.playNext();
        break;
      }
    }
  });
};

// 10. RENDER LOOP ----------------------------------------------
const startRenderingLoop = (renderer, scene, camera) => {
  const clock = new THREE.Clock();
  renderer.setAnimationLoop(() => {
    const delta = clock.getDelta();
    mixers.forEach((mixer) => mixer.update(delta));
    renderer.render(scene, camera);
  });
};

// 11. START EVERYTHING -----------------------------------------
const start = async () => {
  const mindarThree = initializeMindAR();
  const { renderer, scene, camera } = mindarThree;

  setupLighting(scene);
  await addModels(mindarThree);
  enableTapInteraction(renderer, camera);

  await mindarThree.start();
  startRenderingLoop(renderer, scene, camera);
};

document.addEventListener("DOMContentLoaded", () => {
  start().catch((error) => {
    console.error("AR failed to start:", error);
    const statusEl = document.querySelector("#cameraStatus");
    if (statusEl) {
      statusEl.textContent = "AR could not start. Check camera permission and run via https:// or localhost.";
    }
  });
});