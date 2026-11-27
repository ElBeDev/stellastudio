// Estrella 3D de la sección «frase»: top de 4 puntas + aro. Geometría paramétrica, sin modelos externos.
// Si WebGL no está disponible, se queda el póster SVG.
import * as THREE from 'three';

const stage = document.getElementById('heroStage');
const canvas = document.getElementById('heroCanvas');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

const METAL = 0xe9e9ee; // titanio pulido
const GEMA = 0xf29ac6;  // zirconia rosa, como las piezas de sus fotos

function estrella() {
  // Destello de 4 puntas con lados cóncavos, como el del logo.
  const R = 1.35, r = 0.2, s = new THREE.Shape();
  const pt = (a, d) => [Math.sin(a) * d, Math.cos(a) * d];
  s.moveTo(...pt(0, R));
  for (let i = 1; i <= 4; i++) {
    const a = (i * Math.PI) / 2, m = a - Math.PI / 4;
    const k = i % 2 ? 0.78 : 1; // horizontales un poco más cortas
    s.quadraticCurveTo(...pt(m, r), ...pt(a, R * k));
  }
  const g = new THREE.ExtrudeGeometry(s, { depth: 0.14, bevelEnabled: true, bevelThickness: 0.09, bevelSize: 0.07, bevelSegments: 8, curveSegments: 40 });
  g.center();
  return g;
}

function estudio() {
  // Entorno de estudio generado por código (sin HDRI externo): cuarto gris con cajas de luz.
  const s = new THREE.Scene();
  s.add(new THREE.Mesh(new THREE.BoxGeometry(30, 30, 30), new THREE.MeshBasicMaterial({ color: 0x4b4744, side: THREE.BackSide })));
  const luz = (w, h, x, y, z, k, tinte = 0xffffff) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(tinte).multiplyScalar(k), side: THREE.DoubleSide }));
    m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m);
  };
  luz(14, 8, 0, 9, 9, 3.4);            // caja principal, arriba y al frente
  luz(4, 14, -11, 1, 5, 3.2);          // tira izquierda
  luz(4, 14, 11, -1, 4, 2.6, 0xfff0dc); // tira derecha, cálida
  luz(10, 3, 0, -9, 6, 1.2);         // rebote inferior
  luz(8, 8, 0, 3, -12, 2.2, 0xffe6c8);  // contraluz
  return s;
}

try {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.92;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(estudio(), 0.035).texture;

  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 50);
  camera.position.set(0, 0, 9);

  const metal = new THREE.MeshStandardMaterial({ color: METAL, metalness: 1, roughness: 0.2, envMapIntensity: 1 });
  const gema = new THREE.MeshPhysicalMaterial({ color: GEMA, metalness: 0.1, roughness: 0.02, clearcoat: 1, flatShading: true, envMapIntensity: 2.4 });

  const pieza = new THREE.Group();
  const top = new THREE.Mesh(estrella(), metal);
  const piedra = new THREE.Mesh(new THREE.IcosahedronGeometry(0.2, 0), gema);
  piedra.position.z = 0.17; piedra.scale.z = 0.6;
  const bisel = new THREE.Mesh(new THREE.TorusGeometry(0.21, 0.035, 16, 48), metal);
  bisel.position.z = 0.15;
  const poste = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 1.0, 24), metal);
  poste.rotation.x = Math.PI / 2; poste.position.z = -0.6;
  const disco = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.05, 48), metal);
  disco.rotation.x = Math.PI / 2; disco.position.z = -1.1;
  pieza.add(top, piedra, bisel, poste, disco);

  const aro = new THREE.Mesh(new THREE.TorusGeometry(2.05, 0.05, 24, 220), metal);
  const orbita = new THREE.Group();
  orbita.add(aro);
  orbita.rotation.set(1.15, 0.35, 0);

  const todo = new THREE.Group();
  todo.add(pieza, orbita);
  scene.add(todo);

  const mouse = { x: 0, y: 0 }, lerp = { x: 0, y: 0 };
  addEventListener('pointermove', (e) => { mouse.x = (e.clientX / innerWidth) * 2 - 1; mouse.y = (e.clientY / innerHeight) * 2 - 1; }, { passive: true });

  function ajusta() {
    const w = stage.clientWidth, h = stage.clientHeight;
    const movil = w < 900;
    renderer.setPixelRatio(Math.min(devicePixelRatio, movil ? 1.5 : 2));
    renderer.setSize(w, h, false);
    camera.aspect = w / h; camera.updateProjectionMatrix();
    const s = movil ? Math.min(0.6, (w / h) * 1.05) : 0.8;
    todo.scale.setScalar(s);
    todo.position.set(0, movil ? 0.75 : 0.72, 0);
  }
  ajusta();
  addEventListener('resize', ajusta);

  let visible = true, t0 = performance.now(), raf = 0;
  function pinta(now) {
    const t = (now - t0) / 1000;
    lerp.x += (mouse.x - lerp.x) * 0.05; lerp.y += (mouse.y - lerp.y) * 0.05;
    pieza.rotation.y = Math.sin(t * 0.45) * 0.75 + lerp.x * 0.7;
    pieza.rotation.x = Math.sin(t * 0.3) * 0.18 + lerp.y * 0.45;
    pieza.rotation.z = Math.sin(t * 0.2) * 0.08;
    pieza.position.y = Math.sin(t * 0.8) * 0.06;
    aro.rotation.z = t * 0.25;
    orbita.rotation.y = 0.35 + t * 0.12 + lerp.x * 0.3;
    orbita.rotation.x = 1.15 + lerp.y * 0.2;
    renderer.render(scene, camera);
    if (visible && !reduce) raf = requestAnimationFrame(pinta);
  }
  const arranca = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(pinta); };

  // Pausa cuando el hero no se ve o la pestaña está oculta.
  new IntersectionObserver(([e]) => { visible = e.isIntersecting && !document.hidden; if (visible) arranca(); }).observe(stage);
  document.addEventListener('visibilitychange', () => { visible = !document.hidden; if (visible) arranca(); });

  arranca();
  stage.classList.add('is-3d');
} catch (err) {
  console.warn('[stella] Hero 3D no disponible, se queda el póster.', err);
}
