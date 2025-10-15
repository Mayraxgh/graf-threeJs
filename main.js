import * as THREE from 'https://unpkg.com/three@0.154.0/build/three.module.js';

// Crear escena, cámara y renderizador
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
);
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

// Crear los cubos con diferentes colores y posiciones
const geometria = new THREE.BoxGeometry(1, 1, 1);

const materiales = [
  new THREE.MeshStandardMaterial({ color: "#ffaebc" }), // rojo
  new THREE.MeshStandardMaterial({ color: "#daeead" }), // verde
  new THREE.MeshStandardMaterial({ color: "#ffecef" })  // azul
];

const cubos = [
    new THREE.Mesh(geometria, materiales[0]),
    new THREE.Mesh(geometria, materiales[1]),
    new THREE.Mesh(geometria, materiales[2])
];

// Posiciones separadas en el eje X
cubos[0].position.x = -2;
cubos[1].position.x = 0;
cubos[2].position.x = 2;

// Agregar cubos a la escena
cubos.forEach(cubo => scene.add(cubo));

// Agregar luz
const luz = new THREE.DirectionalLight(0xffffff, 1);
luz.position.set(5, 5, 5).normalize();
scene.add(luz);

// Posicionar la cámara
camera.position.z = 5;

// Velocidades distintas para cada cubo
const velocidades = [
  { x: 0.01, y: 0.01 }, // rojo
  { x: 0.07, y: 0.05 }, // verde
  { x: 0.03, y: 0.015 } // azul
];

// Animación
function animate() {
    cubos.forEach((cubo, i) => {
        cubo.rotation.x += velocidades[i].x;
        cubo.rotation.y += velocidades[i].y;
    });

    renderer.render(scene, camera);
}

renderer.setAnimationLoop(animate);

// Ajustar tamaño al redimensionar ventana
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});
