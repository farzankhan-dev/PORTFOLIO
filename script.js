import * as THREE from 'https://unpkg.com/three@0.150.0/build/three.module.js';

/* =========================
   SCENE
========================= */

const scene = new THREE.Scene();

/* =========================
   CAMERA
========================= */

const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);

camera.position.z = 30;

/* =========================
   RENDERER
========================= */

const canvas = document.querySelector('#bg');

const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: true,
  alpha: true
});

renderer.setPixelRatio(
  Math.min(window.devicePixelRatio, 2)
);

renderer.setSize(
  window.innerWidth,
  window.innerHeight
);

renderer.outputColorSpace =
  THREE.SRGBColorSpace;

/* =========================
   TORUS (RING)
========================= */

const torusGeometry = new THREE.TorusGeometry(
  10,
  2.5,
  16,
  100
);

const torusMaterial =
  new THREE.MeshStandardMaterial({
    color: 0x00ffff,
    wireframe: true
  });

const torus = new THREE.Mesh(
  torusGeometry,
  torusMaterial
);

/* Move Ring To Right Side */

torus.position.x = 12;

scene.add(torus);

/* =========================
   STARS
========================= */

const starGeometry =
  new THREE.SphereGeometry(0.15, 12, 12);

const starMaterial =
  new THREE.MeshBasicMaterial({
    color: 0xffffff
  });

function addStar(){

  const star = new THREE.Mesh(
    starGeometry,
    starMaterial
  );

  const [x, y, z] = Array(3)
    .fill()
    .map(() =>
      THREE.MathUtils.randFloatSpread(120)
    );

  star.position.set(x, y, z);

  scene.add(star);
}

/* Optimized Star Count */

Array(150).fill().forEach(addStar);

/* =========================
   LIGHTS
========================= */

const pointLight =
  new THREE.PointLight(0xffffff, 1);

pointLight.position.set(15, 15, 15);

const ambientLight =
  new THREE.AmbientLight(0xffffff, 0.4);

scene.add(pointLight, ambientLight);

/* =========================
   MOUSE INTERACTION
========================= */

let mouseX = 0;
let mouseY = 0;

window.addEventListener('mousemove', (event) => {

  mouseX =
    (event.clientX / window.innerWidth) * 2 - 1;

  mouseY =
    -(event.clientY / window.innerHeight) * 2 + 1;
});

/* =========================
   SCROLL EFFECT
========================= */

function moveCamera(){

  const top =
    document.body.getBoundingClientRect().top;

  camera.position.z = 30 + top * -0.01;

  camera.position.x = top * -0.0002;

  camera.rotation.y = top * -0.0002;
}

window.addEventListener('scroll', moveCamera);

/* =========================
   ANIMATION LOOP
========================= */

function animate(){

  requestAnimationFrame(animate);

  /* Auto Rotation */

  torus.rotation.x += 0.002;

  torus.rotation.y += 0.003;

  torus.rotation.z += 0.002;

  /* Smooth Mouse Movement */

  torus.rotation.x += mouseY * 0.0005;

  torus.rotation.y += mouseX * 0.0005;

  renderer.render(scene, camera);
}

animate();

/* =========================
   RESIZE
========================= */

window.addEventListener('resize', () => {

  camera.aspect =
    window.innerWidth / window.innerHeight;

  camera.updateProjectionMatrix();

  renderer.setSize(
    window.innerWidth,
    window.innerHeight
  );
});

/* =========================
   CLEANUP
========================= */

window.addEventListener('beforeunload', () => {

  torusGeometry.dispose();

  torusMaterial.dispose();

  starGeometry.dispose();

  starMaterial.dispose();

  renderer.dispose();
});