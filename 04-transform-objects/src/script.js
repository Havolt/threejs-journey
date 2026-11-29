import * as THREE from "three";

// Canvas
const canvas = document.querySelector("canvas.webgl");

// Scene
const scene = new THREE.Scene();

/**
 * Objects
 */
const geometry = new THREE.BoxGeometry(1, 1, 1);
const material = new THREE.MeshBasicMaterial({ color: 0xff0000 });
const mesh = new THREE.Mesh(geometry, material);
mesh.position.set(0.6, -0.5, 1);
scene.add(mesh);

// Distance between object and center of scene
console.log(mesh.position.length());

// Scale
mesh.scale.set(2, 0.5, 0.5);

// Rotate
mesh.rotation.reorder("YXZ");
mesh.rotateX(Math.PI);
mesh.rotateY(Math.PI / 2);
mesh.rotateZ(2);

// Group
const group = new THREE.Group();
scene.add(group);

const cube1 = new THREE.Mesh(
  new THREE.BoxGeometry(1, 1, 1),
  new THREE.MeshBasicMaterial({ color: "blue" }),
);

const cube2 = new THREE.Mesh(
  new THREE.BoxGeometry(0.5, 0.5, 0.5),
  new THREE.MeshBasicMaterial({ color: "blue" }),
);

cube2.position.set(1, 1, 1);

const cube3 = new THREE.Mesh(
  new THREE.BoxGeometry(2, 1, 1),
  new THREE.MeshBasicMaterial({ color: "blue" }),
);

cube3.position.set(-1, -1, 1);

group.add(cube1, cube2, cube3);
group.position.y = 1;

/**
 * Sizes
 */
const sizes = {
  width: 800,
  height: 600,
};

/**
 * Camera
 */
const camera = new THREE.PerspectiveCamera(75, sizes.width / sizes.height);
camera.position.z = 3;
// camera.position.x = 1;
// camera.position.y = 1;
scene.add(camera);

// camera.lookAt(mesh.position);

console.log(mesh.position.distanceTo(camera.position));

// Axes Helper
const axesHelper = new THREE.AxesHelper(2);
scene.add(axesHelper);

/**
 * Renderer
 */
const renderer = new THREE.WebGLRenderer({
  canvas: canvas,
});
renderer.setSize(sizes.width, sizes.height);
renderer.render(scene, camera);
