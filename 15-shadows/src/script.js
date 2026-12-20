import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import GUI from "lil-gui";

/**
 * Base
 */
// Debug
const gui = new GUI();

// Canvas
const canvas = document.querySelector("canvas.webgl");

// Scene
const scene = new THREE.Scene();

// Textures
const textureLoader = new THREE.TextureLoader();
const bakedShadow = textureLoader.load("/textures/bakedShadow.jpg");
bakedShadow.colorSpace = THREE.SRGBColorSpace;
bakedShadow.flipY = false;

const simpleShadow = textureLoader.load("/textures/simpleShadow.jpg");

/**
 * Lights
 */
// Ambient light
const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
scene.add(ambientLight);

const ambientLightFolder = gui.addFolder("Ambient light");
ambientLightFolder.add(ambientLight, "intensity").min(0).max(3).step(0.001);

// Directional light
const directionalLight = new THREE.DirectionalLight(0xffffff, 1.5);
directionalLight.castShadow = true;
// console.log(directionalLight.shadow.mapSize.width);
// console.log(directionalLight.shadow.mapSize.height);
directionalLight.shadow.mapSize.width = 1024;
directionalLight.shadow.mapSize.height = 1024;
directionalLight.shadow.camera.near = 1;
directionalLight.shadow.camera.far = 6;
directionalLight.shadow.camera.top = 2;
directionalLight.shadow.camera.bottom = -2;
directionalLight.shadow.camera.left = -2;
directionalLight.shadow.camera.right = 2;
directionalLight.shadow.radius = 10;
// directionalLight.shadow.blurSamples = 8;
directionalLight.shadow.intensity = 1;
directionalLight.shadow.normalBias = 0.05;
directionalLight.position.set(2, 2, -1);
scene.add(directionalLight);

// Directional Light Camera Helper
const directionalLightCameraHelper = new THREE.CameraHelper(
  directionalLight.shadow.camera,
);
scene.add(directionalLightCameraHelper);

const directionalLightFolder = gui.addFolder("Directional light");
directionalLightFolder
  .add(directionalLight, "intensity")
  .min(0)
  .max(3)
  .step(0.001);
directionalLightFolder
  .add(directionalLight.position, "x")
  .min(-5)
  .max(5)
  .step(0.001);
directionalLightFolder
  .add(directionalLight.position, "y")
  .min(-5)
  .max(5)
  .step(0.001);
directionalLightFolder
  .add(directionalLight.position, "z")
  .min(-5)
  .max(5)
  .step(0.001);
// Shadow map
directionalLightFolder
  .add(directionalLight.shadow, "bias")
  .min(-0.05)
  .max(0.05)
  .step(0.0001);
directionalLightFolder
  .add(directionalLight.shadow, "normalBias")
  .min(0)
  .max(0.1)
  .step(0.0001);

/**
 * Materials
 */
const material = new THREE.MeshStandardMaterial();
material.roughness = 0.7;

const materialFolder = gui.addFolder("Material");
materialFolder.add(material, "metalness").min(0).max(1).step(0.001);
materialFolder.add(material, "roughness").min(0).max(1).step(0.001);

/**
 * Objects
 */
const sphere = new THREE.Mesh(new THREE.SphereGeometry(0.5, 32, 32), material);
sphere.castShadow = true;
sphere.receiveShadow = true;
sphere.material.shadowSide = THREE.FrontSide;

const plane = new THREE.Mesh(
  new THREE.PlaneGeometry(5, 5),
  material,
  // new THREE.MeshBasicMaterial({
  //   map: bakedShadow,
  // }),
);
plane.rotation.x = -Math.PI * 0.5;
plane.position.y = -0.5;
plane.receiveShadow = true;

const sphereShadow = new THREE.Mesh(
  new THREE.PlaneGeometry(1.5, 1.5),
  new THREE.MeshBasicMaterial({
    color: 0x000000,
    transparent: true,
    alphaMap: simpleShadow,
  }),
);

sphereShadow.rotation.x = -Math.PI * 0.5;
sphereShadow.position.y = plane.position.y + 0.01;

scene.add(sphere, sphereShadow, plane);

const sphereFolder = gui.addFolder("Sphere");
sphereFolder.add(sphere.position, "x").min(-2).max(2).step(0.001);
sphereFolder.add(sphere.position, "y").min(-2).max(2).step(0.001);
sphereFolder.add(sphere.position, "z").min(-2).max(2).step(0.001);

/**
 * Sizes
 */
const sizes = {
  width: window.innerWidth,
  height: window.innerHeight,
};

window.addEventListener("resize", () => {
  // Update sizes
  sizes.width = window.innerWidth;
  sizes.height = window.innerHeight;

  // Update camera
  camera.aspect = sizes.width / sizes.height;
  camera.updateProjectionMatrix();

  // Update renderer
  renderer.setSize(sizes.width, sizes.height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
});

/**
 * Camera
 */
// Base camera
const camera = new THREE.PerspectiveCamera(
  75,
  sizes.width / sizes.height,
  0.1,
  100,
);
camera.position.x = 1;
camera.position.y = 1;
camera.position.z = 2;
scene.add(camera);

// Controls
const controls = new OrbitControls(camera, canvas);
controls.enableDamping = true;

/**
 * Renderer
 */
const renderer = new THREE.WebGLRenderer({
  canvas: canvas,
});
renderer.shadowMap.enabled = false;
renderer.shadowMap.type = THREE.PCFShadowMap;
renderer.shadowMap.autoUpdate = false;
renderer.shadowMap.needsUpdate = true;
renderer.setSize(sizes.width, sizes.height);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

/**
 * Animate
 */
const timer = new THREE.Timer();

const tick = () => {
  timer.update();
  const elapsedTime = timer.getElapsed();

  // Update sphere position
  sphere.position.x = Math.cos(elapsedTime) * 1.5;
  sphere.position.z = Math.sin(elapsedTime) * 1.5;
  sphere.position.y = Math.abs(Math.sin(elapsedTime) * 3);

  sphereShadow.position.x = sphere.position.x;
  sphereShadow.position.z = sphere.position.z;
  sphereShadow.material.opacity = (1 - sphere.position.y) * 0.3;

  // Update controls
  controls.update();

  // Render
  renderer.render(scene, camera);

  // Call tick again on the next frame
  window.requestAnimationFrame(tick);
};

tick();
