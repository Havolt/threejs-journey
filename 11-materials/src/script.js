import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";

/**
 * Base
 */
// Canvas
const canvas = document.querySelector("canvas.webgl");

// Scene
const scene = new THREE.Scene();

// Texures
const textureLoader = new THREE.TextureLoader();

const loadTexure = (url) => {
  return textureLoader.load(
    url,
    () => {
      console.log("loaded: ", url);
    },
    () => {},
    (val) => {
      console.log(`ERROR loading: `, url);
    },
  );
};

const doorAlphaTexture = loadTexure("/textures/door/alpha.jpg");
const doorambientOcclusionTexture = loadTexure(
  "/textures/door/ambientOcclusion.jpg",
);
const doorColorTexture = loadTexure("/textures/door/color.jpg");
const doorHeightTexture = loadTexure("/textures/door/height.jpg");
const doorMetalnessTexture = loadTexure("/textures/door/metalness.jpg");
const doorNormalTexture = loadTexure("/textures/door/normal.jpg");
const doorRoughnessTexture = loadTexure("/textures/door/roughness.jpg");

const matcapTexture = loadTexure("/textures/matcaps/1.png");
const gradientTexture = loadTexure("/textures/gradients/3.jpg");

doorColorTexture.colorSpace = THREE.SRGBColorSpace;
matcapTexture.colorSpace = THREE.SRGBColorSpace;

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

// Objects
const sphereGeometry = new THREE.SphereGeometry(1);
const planeGeometry = new THREE.PlaneGeometry(2, 2);
const torusGeometry = new THREE.TorusGeometry(1);

const basicMaterial = new THREE.MeshBasicMaterial({
  //   color: "#118844",
  map: doorColorTexture,
});

const sphere = new THREE.Mesh(sphereGeometry, basicMaterial);
const plane = new THREE.Mesh(planeGeometry, basicMaterial);
const torus = new THREE.Mesh(torusGeometry, basicMaterial);

sphere.position.set(-4, 0, 0);
plane.position.set(0, 0, 0);
torus.position.set(4, 0, 0);

scene.add(sphere);
scene.add(plane);
scene.add(torus);

/**
 * Renderer
 */
const renderer = new THREE.WebGLRenderer({
  canvas: canvas,
});
renderer.setSize(sizes.width, sizes.height);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

/**
 * Animate
 */
const timer = new THREE.Timer();

const tick = () => {
  timer.update();
  const elapsedTime = timer.getElapsed();

  //Update objects
  sphere.rotation.y = 0.1 * elapsedTime;
  plane.rotation.y = 0.1 * elapsedTime;
  torus.rotation.y = 0.1 * elapsedTime;

  sphere.rotation.x = -0.15 * elapsedTime;
  plane.rotation.x = -0.15 * elapsedTime;
  torus.rotation.x = -0.15 * elapsedTime;

  // Update controls
  controls.update();

  // Render
  renderer.render(scene, camera);

  // Call tick again on the next frame
  window.requestAnimationFrame(tick);
};

tick();
