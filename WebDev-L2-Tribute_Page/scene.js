
/* ==========================================
   ADA LOVELACE — CINEMATIC SCENE ENGINE
   Three independent scenes controlled by scroll
========================================== */

(() => {
  const canvas = document.querySelector("#scene");

  if (!canvas || !window.THREE) {
    console.warn("Three.js or scene canvas unavailable.");
    return;
  }

  const THREE = window.THREE;
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  // Main scene
  const world = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(
    55,
    window.innerWidth / window.innerHeight,
    0.1,
    100
  );

  camera.position.set(0, 0, 14);

  const renderer = new THREE.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true
  });

  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
  renderer.setSize(window.innerWidth, window.innerHeight);

  // Lighting
  world.add(new THREE.AmbientLight(0xffffff, 1.1));

  const goldLight = new THREE.PointLight(0xd4a94f, 3, 40);
  goldLight.position.set(5, 5, 8);
  world.add(goldLight);

  const blueLight = new THREE.PointLight(0x6577aa, 2, 35);
  blueLight.position.set(-6, -4, 5);
  world.add(blueLight);

  // Scene groups
  const sceneOne = new THREE.Group();
  const sceneTwo = new THREE.Group();
  const sceneThree = new THREE.Group();

  world.add(sceneOne, sceneTwo, sceneThree);

  // Materials
  const goldMaterial = new THREE.MeshStandardMaterial({
    color: 0xd4a94f,
    metalness: 0.8,
    roughness: 0.3,
    transparent: true,
    opacity: 0.8
  });

  const darkGoldMaterial = new THREE.MeshStandardMaterial({
    color: 0x8e682c,
    metalness: 0.7,
    roughness: 0.4,
    transparent: true,
    opacity: 0.55
  });

  const cardMaterial = new THREE.MeshStandardMaterial({
    color: 0xc5a66b,
    metalness: 0.45,
    roughness: 0.5,
    transparent: true,
    opacity: 0.45
  });

  // Utility: create a gear-like object
  function createGear(group, radius, teeth, x, y, z, material) {
    const gear = new THREE.Group();

    const center = new THREE.Mesh(
      new THREE.TorusGeometry(radius * 0.68, 0.055, 8, 48),
      material
    );

    gear.add(center);

    for (let i = 0; i < teeth; i++) {
      const angle = (i / teeth) * Math.PI * 2;

      const tooth = new THREE.Mesh(
        new THREE.BoxGeometry(0.18, 0.32, 0.12),
        material
      );

      tooth.position.set(
        Math.cos(angle) * radius,
        Math.sin(angle) * radius,
        0
      );

      tooth.rotation.z = angle;
      gear.add(tooth);
    }

    for (let i = 0; i < 4; i++) {
      const spoke = new THREE.Mesh(
        new THREE.BoxGeometry(radius * 1.15, 0.045, 0.07),
        material
      );

      spoke.rotation.z = (i / 4) * Math.PI;
      gear.add(spoke);
    }

    gear.position.set(x, y, z);
    group.add(gear);

    return gear;
  }

  // ==========================================
  // SCENE 1 — THE BIRTH OF AN IDEA
  // ==========================================

  const heroGears = [];

  heroGears.push(
    createGear(sceneOne, 1.2, 12, -5, 2, -2, goldMaterial)
  );

  heroGears.push(
    createGear(sceneOne, 0.8, 10, 5, -2, -1, darkGoldMaterial)
  );

  // Floating punched cards
  const cards = [];

  const cardCount = window.innerWidth < 700 ? 14 : 28;

  for (let i = 0; i < cardCount; i++) {
    const card = new THREE.Mesh(
      new THREE.BoxGeometry(0.85, 1.2, 0.035),
      cardMaterial
    );

    card.position.set(
      (Math.random() - 0.5) * 22,
      (Math.random() - 0.5) * 16,
      (Math.random() - 0.5) * 8
    );

    card.rotation.set(
      Math.random() * Math.PI,
      Math.random() * Math.PI,
      Math.random() * Math.PI
    );

    card.userData.speed = 0.001 + Math.random() * 0.003;

    sceneOne.add(card);
    cards.push(card);
  }

  // ==========================================
  // SCENE 2 — THE ANALYTICAL ENGINE
  // ==========================================

  const engine = new THREE.Group();
  sceneTwo.add(engine);

  // Central mechanical structure
  const centralRing = new THREE.Mesh(
    new THREE.TorusGeometry(2.1, 0.055, 12, 100),
    goldMaterial
  );

  engine.add(centralRing);

  const innerRing = new THREE.Mesh(
    new THREE.TorusGeometry(1.45, 0.035, 10, 100),
    darkGoldMaterial
  );

  engine.add(innerRing);

  const outerRing = new THREE.Mesh(
    new THREE.TorusGeometry(2.8, 0.025, 8, 120),
    goldMaterial
  );

  outerRing.rotation.x = 0.8;
  engine.add(outerRing);

  const engineGears = [];

  engineGears.push(
    createGear(engine, 0.85, 10, -3.3, 0.8, 0, goldMaterial)
  );

  engineGears.push(
    createGear(engine, 0.65, 9, 3.2, -0.8, -0.5, darkGoldMaterial)
  );

  engineGears.push(
    createGear(engine, 0.5, 8, 0, 3.1, -1, goldMaterial)
  );

  // Orbiting mathematical nodes
  const nodes = [];

  for (let i = 0; i < 12; i++) {
    const angle = (i / 12) * Math.PI * 2;

    const node = new THREE.Mesh(
      new THREE.SphereGeometry(0.09, 12, 12),
      goldMaterial
    );

    node.position.set(
      Math.cos(angle) * 3.5,
      Math.sin(angle) * 3.5,
      0
    );

    engine.add(node);
    nodes.push(node);
  }

  // ==========================================
  // SCENE 3 — THE LEGACY
  // ==========================================

  const legacyRings = [];

  for (let i = 0; i < 4; i++) {
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(
        1.4 + i * 0.65,
        0.018,
        8,
        120
      ),
      i % 2 === 0 ? goldMaterial : darkGoldMaterial
    );

    ring.rotation.x = Math.PI * (0.2 + i * 0.12);
    ring.rotation.y = Math.PI * (0.15 + i * 0.1);

    sceneThree.add(ring);
    legacyRings.push(ring);
  }

  // Legacy particles
  const particleCount = window.innerWidth < 700 ? 160 : 320;

  const positions = new Float32Array(particleCount * 3);

  for (let i = 0; i < particleCount; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 18;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 18;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 10;
  }

  const particleGeometry = new THREE.BufferGeometry();

  particleGeometry.setAttribute(
    "position",
    new THREE.BufferAttribute(positions, 3)
  );

  const particleMaterial = new THREE.PointsMaterial({
    color: 0xd4a94f,
    size: 0.045,
    transparent: true,
    opacity: 0.8
  });

  const legacyParticles = new THREE.Points(
    particleGeometry,
    particleMaterial
  );

  sceneThree.add(legacyParticles);

// Give each cinematic scene independent materials
function isolateMaterials(group) {
  group.traverse((object) => {
    if (!object.isMesh && !object.isPoints) return;

    if (Array.isArray(object.material)) {
      object.material = object.material.map((material) =>
        material.clone()
      );
    } else if (object.material) {
      object.material = object.material.clone();
    }
  });
}

isolateMaterials(sceneOne);
isolateMaterials(sceneTwo);
isolateMaterials(sceneThree);

  // ==========================================
  // SCROLL-DRIVEN SCENE TRANSITIONS
  // ==========================================

  let scrollTarget = 0;
  let scrollCurrent = 0;

  function updateScroll() {
    const maxScroll =
      document.documentElement.scrollHeight - window.innerHeight;

    scrollTarget = maxScroll > 0
      ? window.scrollY / maxScroll
      : 0;
  }

  window.addEventListener("scroll", updateScroll, {
    passive: true
  });

  updateScroll();

  function smoothStep(a, b, value) {
    const t = THREE.MathUtils.clamp(
      (value - a) / (b - a),
      0,
      1
    );

    return t * t * (3 - 2 * t);
  }

  function fadeScene(group, opacity) {
    group.traverse((object) => {
      if (!object.isMesh && !object.isPoints) return;

      const materials = Array.isArray(object.material)
        ? object.material
        : [object.material];

      materials.forEach((material) => {
        material.transparent = true;
        material.opacity = opacity;
      });
    });
  }

  // ==========================================
  // ANIMATION LOOP
  // ==========================================

  const clock = new THREE.Clock();

  function animate() {
    requestAnimationFrame(animate);

    const elapsed = clock.getElapsedTime();

    if (!reducedMotion) {
      scrollCurrent +=
        (scrollTarget - scrollCurrent) * 0.045;

      // Scene 1 transition
      const firstFade =
        1 - smoothStep(0.22, 0.38, scrollCurrent);

      fadeScene(sceneOne, firstFade);

      // Scene 2 transition
      const secondFade =
        smoothStep(0.2, 0.38, scrollCurrent) *
        (1 - smoothStep(0.62, 0.8, scrollCurrent));

      fadeScene(sceneTwo, secondFade);

      // Scene 3 transition
      const thirdFade =
        smoothStep(0.62, 0.82, scrollCurrent);

      fadeScene(sceneThree, thirdFade);

      // Scene 1 motion
      cards.forEach((card) => {
        card.rotation.y += card.userData.speed;
        card.rotation.x += card.userData.speed * 0.6;
        card.position.y += Math.sin(elapsed + card.position.x) * 0.001;
      });

      heroGears.forEach((gear, index) => {
        gear.rotation.z += index === 0 ? 0.003 : -0.004;
      });

      // Scene 2 motion
      engine.rotation.y = Math.sin(elapsed * 0.25) * 0.18;
      engine.rotation.z = Math.sin(elapsed * 0.18) * 0.12;

      centralRing.rotation.z += 0.002;
      innerRing.rotation.z -= 0.003;
      outerRing.rotation.y += 0.002;

      engineGears.forEach((gear, index) => {
        gear.rotation.z += index % 2 === 0 ? 0.004 : -0.004;
      });

      nodes.forEach((node, index) => {
        node.position.z = Math.sin(elapsed + index) * 0.4;
      });

      // Scene 3 motion
      legacyRings.forEach((ring, index) => {
        ring.rotation.z += 0.001 + index * 0.0005;
        ring.rotation.x += 0.0005;
      });

      legacyParticles.rotation.y += 0.0008;

      // Cinematic camera movement
      camera.position.y = -scrollCurrent * 2.5;
      camera.position.z = 14 - scrollCurrent * 2;
      camera.position.x = Math.sin(elapsed * 0.12) * 0.25;

      camera.lookAt(0, -scrollCurrent * 2.5, 0);
    }

    renderer.render(world, camera);
  }

  // Resize
  window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  animate();

  console.log("Ada Lovelace: 3 cinematic scenes initialized.");
})();
