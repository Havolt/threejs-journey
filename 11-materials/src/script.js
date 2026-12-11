import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import GUI from "lil-gui";
import { HDRLoader } from "three/addons/loaders/HDRLoader.js";

/**
 * GUI
 */
const gui = new GUI();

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

// Lights
// const ambientLight = new THREE.AmbientLight("#fff", 1);
// scene.add(ambientLight);

// const pointLight = new THREE.PointLight("#fff", 30);
// pointLight.position.set(2, 3, 4);
// scene.add(pointLight);

// Environment Map
const hdrLoader = new HDRLoader();
hdrLoader.load("./textures/environmentMap/2k.hdr", (environmentMap) => {
  console.log(environmentMap);
  environmentMap.mapping = THREE.EquirectangularReflectionMapping;

  scene.background = environmentMap;
  scene.environment = environmentMap;
});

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
const sphereGeometry = new THREE.SphereGeometry(0.5, 64, 64);
const planeGeometry = new THREE.PlaneGeometry(1, 1, 100, 100);
const torusGeometry = new THREE.TorusGeometry(0.3, 0.2, 64, 128);

// Materials
// * MeshBasicMaterial
const basicMaterial = new THREE.MeshBasicMaterial();
basicMaterial.map = doorColorTexture;
basicMaterial.color = new THREE.Color("#04e");
basicMaterial.wireframe = true;
basicMaterial.transparent = true;
basicMaterial.opacity = 0.5;
basicMaterial.alphaMap = doorAlphaTexture;
basicMaterial.side = THREE.DoubleSide;

// * MeshNormalMaterial
const normalMaterial = new THREE.MeshNormalMaterial();
normalMaterial.map = doorNormalTexture;

// MeshMatcapMaterial
const matcapMaterial = new THREE.MeshMatcapMaterial();
matcapMaterial.matcap = matcapTexture;

// MeshDepthMaterial
const meshDepthMaterial = new THREE.MeshDepthMaterial();

// MeshLambertMaterial
const meshLambertMaterial = new THREE.MeshLambertMaterial();

// MeshPhongMaterial
const meshPhongMaterial = new THREE.MeshPhongMaterial();
meshPhongMaterial.shininess = 100;
meshPhongMaterial.specular = new THREE.Color("#2277dd");

// MeshToonMaterial
const meshToonMaterial = new THREE.MeshToonMaterial();
gradientTexture.minFilter = THREE.NearestFilter;
gradientTexture.magFilter = THREE.NearestFilter;
gradientTexture.generateMipmaps = false;
meshToonMaterial.gradientMap = gradientTexture;

// MeshStandardMaterial
const meshStandardMaterial = new THREE.MeshStandardMaterial();
meshStandardMaterial.metalness = 1;
meshStandardMaterial.roughness = 1;
meshStandardMaterial.map = doorColorTexture;
meshStandardMaterial.aoMap = doorambientOcclusionTexture;
meshStandardMaterial.aoMapIntensity = 1;
meshStandardMaterial.displacementMap = doorHeightTexture;
meshStandardMaterial.displacementScale = 0.1;
meshStandardMaterial.metallnessMap = doorMetalnessTexture;
meshStandardMaterial.roughnessMap = doorRoughnessTexture;
meshStandardMaterial.normalMap = doorNormalTexture;
meshStandardMaterial.normalScale.set(0.1, 0.1);
meshStandardMaterial.transparent = true;
meshStandardMaterial.alphaMap = doorAlphaTexture;

gui.add(meshStandardMaterial, "metalness").min(0).max(1).step(0.0001);
gui.add(meshStandardMaterial, "roughness").min(0).max(1).step(0.0001);

// MeshPhysicalMaterial
const meshPhysicalMaterial = new THREE.MeshPhysicalMaterial();
meshPhysicalMaterial.metalness = 1;
meshPhysicalMaterial.roughness = 1;
meshPhysicalMaterial.map = doorColorTexture;
meshPhysicalMaterial.aoMap = doorambientOcclusionTexture;
meshPhysicalMaterial.aoMapIntensity = 1;
meshPhysicalMaterial.displacementMap = doorHeightTexture;
meshPhysicalMaterial.displacementScale = 0.1;
meshPhysicalMaterial.metallnessMap = doorMetalnessTexture;
meshPhysicalMaterial.roughnessMap = doorRoughnessTexture;
meshPhysicalMaterial.normalMap = doorNormalTexture;
meshPhysicalMaterial.normalScale.set(0.1, 0.1);
meshPhysicalMaterial.transparent = true;
meshPhysicalMaterial.alphaMap = doorAlphaTexture;

gui.add(meshPhysicalMaterial, "metalness").min(0).max(1).step(0.0001);
gui.add(meshPhysicalMaterial, "roughness").min(0).max(1).step(0.0001);

// Clearcoat
meshPhysicalMaterial.clearcoat = 1;
meshPhysicalMaterial.clearcoatRoughness = 0;

gui.add(meshPhysicalMaterial, "clearcoat").min(0).max(1).step(0.0001);
gui.add(meshPhysicalMaterial, "clearcoatRoughness").min(0).max(1).step(0.0001);

meshPhysicalMaterial.sheen = 1;
meshPhysicalMaterial.sheenRoughness = 0.25;
meshPhysicalMaterial.sheenColor.set(1, 1, 1);

gui.add(meshPhysicalMaterial, "sheen").min(0).max(1).step(0.0001);
gui.add(meshPhysicalMaterial, "sheenRoughness").min(0).max(1).step(0.0001);
gui.add(meshPhysicalMaterial, "sheenColor");

// Iridescence
meshPhysicalMaterial.iridescence = 1;
meshPhysicalMaterial.iridescenceIOR = 1;
meshPhysicalMaterial.iridescenceThicknessMinimum = 100;
meshPhysicalMaterial.iridescenceThicknessMaximum = 800;

gui.add(meshPhysicalMaterial, "iridescence").min(0).max(1).step(0.0001);
gui.add(meshPhysicalMaterial, "iridescenceIOR").min(1).max(2.333).step(0.0001);
gui
  .add(meshPhysicalMaterial, "iridescenceThicknessMinimum")
  .min(1)
  .max(1000)
  .step(1);
gui
  .add(meshPhysicalMaterial, "iridescenceThicknessMaximum")
  .min(1)
  .max(1000)
  .step(1);

// Transmission
meshPhysicalMaterial.transmission = 1;
meshPhysicalMaterial.ior = 1.5; // Index of refraction
meshPhysicalMaterial.transmission = 0.5;

gui.add(meshPhysicalMaterial, "transmission").min(0).max(1).step(0.0001);
gui.add(meshPhysicalMaterial, "ior").min(1).max(2.333).step(0.0001);
gui.add(meshPhysicalMaterial, "thickness").min(0).max(1).step(0.0001);

// basicMaterial | normalMaterial | matcapMaterial |
// meshDepthMaterial | meshLambertMaterial | meshPhongMaterial
// | meshToonMaterial | meshStandardMaterial | meshPhysicalMaterial
const liveMaterial = meshPhysicalMaterial;

const sphere = new THREE.Mesh(sphereGeometry, liveMaterial);
const plane = new THREE.Mesh(planeGeometry, liveMaterial);
const torus = new THREE.Mesh(torusGeometry, liveMaterial);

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
