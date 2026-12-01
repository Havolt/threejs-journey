import * as THREE from "three";
import gsap from "gsap";

// Canvas
const canvas = document.querySelector("canvas.webgl");

// Scene
const scene = new THREE.Scene();

// Object
const geometry = new THREE.BoxGeometry(1, 1, 1);
const material = new THREE.MeshBasicMaterial({ color: 0xff0000 });
const mesh = new THREE.Mesh(geometry, material);
scene.add(mesh);

// Sizes
const sizes = {
  width: 800,
  height: 600,
};

// Camera
const camera = new THREE.PerspectiveCamera(75, sizes.width / sizes.height);
camera.position.z = 3;
scene.add(camera);

// Renderer
const renderer = new THREE.WebGLRenderer({
  canvas: canvas,
});
renderer.setSize(sizes.width, sizes.height);

// let time = performance.now();

const timer = new THREE.Timer();
timer.connect(document);

gsap.to(mesh.position, {
  duration: 1,
  delay: 1,
  x: 2,
  ease: "power2.inOut",
  repeat: -1,
  yoyo: true,
});

// * Three.Timer method
const tick = (timestamp) => {
  console.log("tick");

  timer.update(timestamp);
  const elapsedTime = timer.getElapsed();

  // mesh.rotation.y = elapsedTime;

  // mesh.position.x = Math.cos(elapsedTime);
  // mesh.position.y = Math.sin(elapsedTime);
  // mesh.position.z = Math.tan(elapsedTime);

  renderer.render(scene, camera);
};

renderer.setAnimationLoop(tick);

// * Three.Timer method
// const tick = (timestamp) => {
//   console.log("tick");

//   // const currentTime = performance.now();
//   // const deltaTime = currentTime - time;
//   // time = currentTime;

//   //   console.log(deltaTime);

//   timer.update(timestamp);
//   const elapsedTime = timer.getElapsed();

//   mesh.rotation.y = elapsedTime;

//   mesh.position.x = Math.cos(elapsedTime);
//   mesh.position.y = Math.sin(elapsedTime);
//   // mesh.position.z = Math.tan(elapsedTime);

//   renderer.render(scene, camera);

//   //   Call tick again on next frame
//   window.requestAnimationFrame(tick);
// };

// tick();
