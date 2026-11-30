(function () {
  const canvas = document.getElementById('office-3d-canvas');
  const status = document.getElementById('office-scene-status');
  const desks = [
    { id: 'meja-01', number: 'MEJA 01', role: 'Tata Naskah', color: 0xf2b544, hair: 0x5c3828, skin: 0xd89562, x: -4.15, z: -1.65 },
    { id: 'meja-02', number: 'MEJA 02', role: 'Wakaf & SIWAK', color: 0x4c9ceb, hair: 0x39271f, skin: 0xc47e53, x: 0, z: -1.65 },
    { id: 'meja-03', number: 'MEJA 03', role: 'Arsip Digital', color: 0x8d68dc, hair: 0x70442d, skin: 0xe0a26e, x: 4.15, z: -1.65 },
    { id: 'meja-04', number: 'MEJA 04', role: 'Publikasi & Humas', color: 0xec6681, hair: 0x4b3025, skin: 0xe6b07f, x: -2.05, z: 1.75 },
    { id: 'meja-05', number: 'MEJA 05', role: 'Teknis & Otomasi', color: 0x34a889, hair: 0x68402d, skin: 0xb97650, x: 2.05, z: 1.75 }
  ];

  function showFallback(message) {
    status.hidden = false;
    status.textContent = message;
    canvas.hidden = true;
    window.virtualOffice3D = { setState: function () {} };
  }

  if (!window.THREE) {
    showFallback('Scene 3D tidak dapat dimuat. Gunakan tombol karyawan di bagian atas untuk memilih staf.');
    return;
  }

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: false });
  } catch (error) {
    showFallback(`Perangkat ini tidak dapat menjalankan WebGL 3D. Gunakan tombol karyawan di bagian atas untuk memilih staf. (${error.message})`);
    return;
  }

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0xc8dfec);
  scene.fog = new THREE.Fog(0xc8dfec, 48, 92);
  const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 80);
  const cameraTarget = new THREE.Vector3(0, 0.8, -0.1);
  let cameraAngle = 0.42;
  let cameraElevation = 0.63;
  let cameraDistance = 31;
  const workers = [];
  const clickableAreas = [];
  let pingPongBall = null;
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  const clock = new THREE.Clock();
  let selectedDeskId = null;
  let workingDeskId = null;
  let completedDeskId = null;
  let hoveredDeskId = null;
  let isDragging = false;
  let didDrag = false;
  let suppressClick = false;
  let pointerX = 0;
  let pointerY = 0;

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputEncoding = THREE.sRGBEncoding;
  renderer.toneMapping = THREE.NoToneMapping;

  scene.add(new THREE.HemisphereLight(0xeaf5ff, 0x637b4e, 0.65));
  const sunlight = new THREE.DirectionalLight(0xfff1d4, 0.9);
  sunlight.position.set(-5, 11, 7);
  sunlight.castShadow = true;
  sunlight.shadow.mapSize.set(2048, 2048);
  sunlight.shadow.camera.left = -16;
  sunlight.shadow.camera.right = 16;
  sunlight.shadow.camera.top = 15;
  sunlight.shadow.camera.bottom = -15;
  sunlight.shadow.bias = -0.0003;
  scene.add(sunlight);
  const officeFill = new THREE.PointLight(0xffe9bd, 0.22, 20);
  officeFill.position.set(0, 5, -1.5);
  scene.add(officeFill);
  const gardenFill = new THREE.PointLight(0xe2f3c7, 0.25, 18);
  gardenFill.position.set(8.5, 5, 0.2);
  scene.add(gardenFill);

  function material(color, roughness, extra) {
    return new THREE.MeshStandardMaterial(Object.assign({
      color: color,
      roughness: roughness === undefined ? 0.78 : roughness
    }, extra || {}));
  }

  function addBox(parent, width, height, depth, color, x, y, z, options) {
    const mesh = new THREE.Mesh(
      new THREE.BoxGeometry(width, height, depth),
      material(color, options && options.roughness, options && options.material)
    );
    mesh.position.set(x, y, z);
    mesh.castShadow = !(options && options.noShadow);
    mesh.receiveShadow = true;
    if (options && options.rotationY) mesh.rotation.y = options.rotationY;
    parent.add(mesh);
    return mesh;
  }

  function addCylinder(parent, radiusTop, radiusBottom, height, color, x, y, z, sides) {
    const mesh = new THREE.Mesh(
      new THREE.CylinderGeometry(radiusTop, radiusBottom, height, sides || 12),
      material(color)
    );
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  }

  function addSphere(parent, radius, color, x, y, z, scale) {
    const mesh = new THREE.Mesh(
      new THREE.SphereGeometry(radius, 24, 18),
      material(color)
    );
    mesh.position.set(x, y, z);
    if (scale) mesh.scale.set(scale[0], scale[1], scale[2]);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  }

  function addRoom() {
    const lawn = addBox(scene, 42, 0.42, 32, 0x5c8546, 0, -0.21, 0, { roughness: 1 });
    lawn.receiveShadow = true;

    const floor = addBox(scene, 13.4, 0.2, 10.4, 0xd9d4c6, 0, -0.12, -0.2, { roughness: 0.92 });
    floor.receiveShadow = true;
    addBox(scene, 13.45, 0.09, 0.28, 0x927c5d, 0, 0.015, -5.38);
    addBox(scene, 0.28, 0.09, 10.4, 0x927c5d, -6.58, 0.015, -0.2);
    addBox(scene, 0.28, 0.09, 10.4, 0x927c5d, 6.58, 0.015, -0.2);

    addBox(scene, 13.2, 4.3, 0.3, 0xd7d1c1, 0, 2.05, -5.28);
    addBox(scene, 0.22, 1.2, 8.9, 0xd7d3c8, -6.52, 0.58, -0.8);
    addBox(scene, 0.22, 1.2, 8.9, 0xd7d3c8, 6.52, 0.58, -0.8);
    addBox(scene, 13.25, 0.18, 0.3, 0x806d50, 0, 0.12, -5.08);

    [-3.6, 2.9].forEach((x) => {
      addBox(scene, 2.05, 1.48, 0.12, 0x78a79a, x, 2.75, -5.1, {
        roughness: 0.3,
        material: { metalness: 0.04, emissive: 0x365b50, emissiveIntensity: 0.08 }
      });
      [-1, 1].forEach((side) => addBox(scene, 0.08, 1.65, 0.16, 0xc1aa7d, x + side * 1.03, 2.75, -5.04));
      addBox(scene, 2.1, 0.08, 0.16, 0xc1aa7d, x, 2.75, -5.04);
      addBox(scene, 2.2, 0.1, 0.18, 0xc1aa7d, x, 1.9, -5.0);
      addBox(scene, 0.08, 1.62, 0.16, 0xc1aa7d, x, 2.75, -5.0);
    });

    addBox(scene, 1.85, 0.82, 0.13, 0x425d49, 0, 3.48, -5.06);
    addBox(scene, 1.68, 0.64, 0.05, 0xe4c77c, 0, 3.48, -4.96, { noShadow: true });
    addBox(scene, 0.15, 0.12, 0.04, 0x638d77, -0.43, 3.52, -4.91, { noShadow: true });
    addBox(scene, 0.15, 0.12, 0.04, 0x90a96f, -0.22, 3.52, -4.91, { noShadow: true });
    addBox(scene, 0.15, 0.12, 0.04, 0xc98e60, 0, 3.52, -4.91, { noShadow: true });
    addBox(scene, 0.15, 0.12, 0.04, 0x9b8064, 0.22, 3.52, -4.91, { noShadow: true });
    addBox(scene, 0.15, 0.12, 0.04, 0xd2b768, 0.43, 3.52, -4.91, { noShadow: true });

    const clockFace = new THREE.Mesh(
      new THREE.CircleGeometry(0.35, 24),
      material(0xf6f0dc)
    );
    clockFace.position.set(5.45, 3.25, -5.08);
    scene.add(clockFace);
    addBox(scene, 0.035, 0.2, 0.035, 0x45473c, 5.45, 3.31, -5.01);
    addBox(scene, 0.15, 0.035, 0.035, 0x45473c, 5.5, 3.24, -5.01);

    [-1.9, 1.9].forEach(x => {
      addBox(scene, 0.24, 3.0, 0.24, 0x947b56, x, 1.45, 4.15);
    });
    addBox(scene, 4.45, 0.18, 1.9, 0xc2a675, 0, 3.0, 4.15);
    addBox(scene, 4.25, 0.12, 0.24, 0x806c4e, 0, 2.88, 5.05);
    addBox(scene, 1.8, 0.12, 1.0, 0xb4a07d, 0, 0.02, 5.3);
    addBox(scene, 1.8, 0.12, 1.0, 0xb4a07d, 0, 0.02, 6.2);

    addBox(scene, 42, 0.14, 1.5, 0xbcb8a8, 0, -0.05, 8.2);
    addBox(scene, 42, 0.12, 0.22, 0x817e70, 0, 0.02, 7.42);
    addBox(scene, 42, 0.12, 0.22, 0x817e70, 0, 0.02, 8.98);
    addBox(scene, 42, 0.12, 4.5, 0x494c49, 0, -0.04, 11.28, { roughness: 0.96 });
    for (let x = -20; x <= 20; x += 5) {
      addBox(scene, 2.5, 0.025, 0.12, 0xe7dcae, x, 0.03, 11.28, { noShadow: true });
    }
    for (let x = -1.8; x <= 1.8; x += 0.6) {
      addBox(scene, 0.28, 0.035, 3.2, 0xf2eee0, x, 0.035, 11.28, { noShadow: true });
    }

    addTree(-17, -8.7, 1.25, 0x4e8647);
    addTree(-12.4, -9.1, 0.95, 0x639550);
    addTree(12.7, -9.0, 1.0, 0x4d8147);
    addTree(17.2, -7.1, 1.25, 0x5c914b);
    addTree(-16.8, 3.2, 1.1, 0x63944e);
    addTree(16.8, 2.8, 1.2, 0x4f8444);
    addTree(-17, 14.2, 1.0, 0x62944e);
    addTree(17, 14.0, 0.95, 0x50854a);

    [-14, 14].forEach(x => {
      addCylinder(scene, 0.11, 0.14, 3.6, 0x55594d, x, 1.8, 7.4, 10);
      addBox(scene, 0.65, 0.12, 0.2, 0xf3df9e, x, 3.58, 7.4);
    });
  }

  function addPlant(x, z, scale) {
    addCylinder(scene, 0.32 * scale, 0.23 * scale, 0.55 * scale, 0xb97a42, x, 0.28 * scale, z, 8);
    const stem = addCylinder(scene, 0.035 * scale, 0.035 * scale, 0.9 * scale, 0x438852, x, 0.88 * scale, z, 6);
    stem.rotation.z = -0.08;
    for (let i = 0; i < 5; i++) {
      const angle = i * Math.PI * 0.4;
      const leaf = addSphere(scene, 0.25 * scale, i % 2 ? 0x45a75b : 0x66be69,
        x + Math.cos(angle) * 0.2 * scale,
        1.15 * scale + (i % 2) * 0.18 * scale,
        z + Math.sin(angle) * 0.18 * scale,
        [0.55, 1.55, 0.42]);
      leaf.rotation.z = Math.cos(angle) * 0.55;
    }
  }

  function addTree(x, z, scale, leafColor) {
    addCylinder(scene, 0.2 * scale, 0.34 * scale, 2.2 * scale,
      0x795b3b, x, 1.1 * scale, z, 9);
    const crown = [
      [-0.48, 2.35, 0.08, 0.88],
      [0.42, 2.48, -0.04, 0.94],
      [0, 3.05, 0.02, 1.0],
      [-0.1, 2.75, 0.56, 0.7]
    ];
    crown.forEach((part, index) => {
      addSphere(scene, part[3] * scale, index % 2 ? leafColor : 0x65994f,
        x + part[0] * scale, part[1] * scale, z + part[2] * scale,
        [1.0, 0.9, 0.95]);
    });
  }

  function createTextSprite(title, subtitle, background) {
    const labelCanvas = document.createElement('canvas');
    labelCanvas.width = 512;
    labelCanvas.height = 128;
    const context = labelCanvas.getContext('2d');
    context.fillStyle = background || 'rgba(20, 32, 75, 0.92)';
    context.beginPath();
    context.roundRect(8, 8, 496, 112, 22);
    context.fill();
    context.strokeStyle = 'rgba(255, 207, 72, 0.86)';
    context.lineWidth = 5;
    context.stroke();
    context.textAlign = 'center';
    context.fillStyle = '#ffe27b';
    context.font = 'bold 33px Arial';
    context.fillText(title, 256, 55);
    context.fillStyle = '#f6f7ff';
    context.font = '23px Arial';
    context.fillText(subtitle, 256, 91);
    const texture = new THREE.CanvasTexture(labelCanvas);
    texture.encoding = THREE.sRGBEncoding;
    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: texture, transparent: true, depthTest: false }));
    sprite.scale.set(1.95, 0.49, 1);
    sprite.renderOrder = 20;
    return sprite;
  }

  function addPingPongArea() {
    const centerX = -9.15;
    const centerZ = 0.05;
    addBox(scene, 4.9, 0.08, 5.8, 0xb8aa89, centerX, -0.04, centerZ);
    addBox(scene, 4.6, 0.06, 0.18, 0x6a854e, centerX, 0.02, -2.83);
    addBox(scene, 4.6, 0.06, 0.18, 0x6a854e, centerX, 0.02, 2.93);
    addBox(scene, 0.18, 0.06, 5.8, 0x6a854e, centerX - 2.27, 0.02, centerZ);
    addBox(scene, 0.18, 0.06, 5.8, 0x6a854e, centerX + 2.27, 0.02, centerZ);
    addBox(scene, 3.2, 0.12, 1.75, 0x2d6859, centerX, 1.02, centerZ);
    addBox(scene, 3.08, 0.04, 1.63, 0x4b9975, centerX, 1.105, centerZ);
    addBox(scene, 0.035, 0.012, 1.6, 0xf3ebcb, centerX, 1.132, centerZ);
    addBox(scene, 3.05, 0.012, 0.035, 0xf3ebcb, centerX, 1.132, centerZ);
    addBox(scene, 3.1, 0.22, 0.07, 0xe9f0e2, centerX, 1.23, centerZ);
    [-1.25, 1.25].forEach(x => {
      [-0.62, 0.62].forEach(z => addBox(scene, 0.09, 0.96, 0.09, 0x34445e, centerX + x, 0.52, centerZ + z));
    });
    addBox(scene, 0.35, 0.9, 0.12, 0x96774f, centerX, 0.48, centerZ + 1.18);
    addBox(scene, 0.35, 0.9, 0.12, 0x96774f, centerX, 0.48, centerZ - 1.18);

    pingPongBall = addSphere(scene, 0.085, 0xffffff, centerX, 1.55, centerZ, [1, 1, 1]);
    const label = createTextSprite('TENIS MEJA', 'Istirahat aktif', 'rgba(24, 86, 88, 0.94)');
    label.position.set(centerX, 3.15, -2.9);
    label.scale.set(2.15, 0.53, 1);
    scene.add(label);
  }

  function addGardenArea() {
    const centerX = 10.1;
    addBox(scene, 7.0, 0.08, 8.4, 0x567c43, centerX, -0.025, 0.05, { roughness: 0.98 });
    addBox(scene, 6.9, 0.12, 0.16, 0x806b4d, centerX, 0.06, -4.12);
    addBox(scene, 6.9, 0.12, 0.16, 0x806b4d, centerX, 0.06, 4.22);
    addBox(scene, 0.16, 0.12, 8.4, 0x806b4d, centerX - 3.42, 0.06, 0.05);
    addBox(scene, 0.16, 0.12, 8.4, 0x806b4d, centerX + 3.42, 0.06, 0.05);
    addBox(scene, 1.0, 0.04, 4.1, 0xc7b68f, centerX - 0.15, 0.09, 0.15);
    [-1.35, 0, 1.35].forEach(z => {
      addBox(scene, 0.72, 0.045, 0.72, 0xe5d3a3, centerX - 0.15, 0.13, z);
    });

    addBox(scene, 2.05, 0.16, 0.52, 0x806040, 7.05, 0.62, 2.72);
    addBox(scene, 2.05, 0.12, 0.16, 0x5d4935, 7.05, 1.04, 2.92);
    [-0.72, 0.72].forEach(x => addBox(scene, 0.12, 0.58, 0.4, 0x5d4935, 7.05 + x, 0.32, 2.72));

    addPlant(6.95, -2.6, 0.9);
    addPlant(11.0, 2.85, 0.86);
    addCylinder(scene, 0.58, 0.66, 0.18, 0x9c9b83, 10.6, 0.17, -2.45, 16);
    addCylinder(scene, 0.34, 0.43, 0.28, 0x78aaa0, 10.6, 0.36, -2.45, 16);
    addSphere(scene, 0.18, 0xc2e3d8, 10.6, 0.68, -2.45, [1, 0.45, 1]);

    const label = createTextSprite('TAMAN SANTAI', 'Area rehat luar ruang', 'rgba(55, 91, 48, 0.94)');
    label.position.set(centerX, 3.15, -3.85);
    label.scale.set(2.4, 0.56, 1);
    scene.add(label);
  }

  function addDesk(desk) {
    const group = new THREE.Group();
    group.position.set(desk.x, 0, desk.z);
    scene.add(group);
    addBox(group, 1.85, 0.15, 0.94, 0xd9a54f, 0, 0.91, 0);
    addBox(group, 1.82, 0.07, 0.9, 0xffd47c, 0, 1.01, 0);
    [-0.74, 0.74].forEach(x => {
      [-0.34, 0.34].forEach(z => addBox(group, 0.12, 0.84, 0.12, 0xb47c3e, x, 0.43, z));
    });
    addBox(group, 0.48, 0.38, 0.68, 0x987044, -0.57, 0.47, 0.03);
    addBox(group, 0.55, 0.06, 0.42, 0x25345f, 0.1, 1.08, 0.18);
    addBox(group, 0.62, 0.49, 0.09, 0x16254d, 0.1, 1.42, 0.23);
    addBox(group, 0.51, 0.37, 0.025, 0x56b6ff, 0.1, 1.42, 0.176, {
      roughness: 0.28,
      material: { emissive: 0x2289ff, emissiveIntensity: 0.8 }
    });
    addBox(group, 0.06, 0.29, 0.06, 0x31416e, 0.1, 1.14, 0.23);
    addBox(group, 0.56, 0.045, 0.24, 0x27365b, 0.12, 1.09, -0.28);
    addCylinder(group, 0.075, 0.09, 0.14, 0xf4e6d3, 0.67, 1.08, -0.22, 12);
    addCylinder(group, 0.085, 0.085, 0.035, 0xb95638, 0.67, 1.17, -0.22, 12);
    addBox(group, 0.06, 0.06, 0.08, desk.color, -0.23, 1.08, -0.25);
    addBox(group, 0.8, 0.08, 0.1, 0xf8d366, 0, 1.1, 0.43);
    addBox(group, 0.08, 0.6, 0.1, 0x8d632f, -0.83, 0.55, 0);
    addBox(group, 0.08, 0.6, 0.1, 0x8d632f, 0.83, 0.55, 0);

    const chair = new THREE.Group();
    chair.position.set(0, 0, -0.91);
    group.add(chair);
    addCylinder(chair, 0.36, 0.4, 0.16, 0x32406f, 0, 0.63, 0, 10);
    addBox(chair, 0.64, 0.54, 0.13, 0x465990, 0, 1.0, -0.29);
    addCylinder(chair, 0.08, 0.08, 0.56, 0x303c61, 0, 0.32, -0.03, 10);
    for (let i = 0; i < 5; i++) {
      const leg = addBox(chair, 0.52, 0.055, 0.075, 0x35415f, 0, 0.06, 0);
      leg.rotation.y = i * Math.PI * 0.4;
      leg.rotation.z = Math.sin(i * Math.PI * 0.4) * 0.08;
    }

    const tag = createTextSprite(desk.number, desk.role);
    tag.position.set(desk.x, 2.85, desk.z - 1.1);
    scene.add(tag);
    desk.screen = group.children.find(child => child.position.y === 1.42 && child.position.z === 0.176);
  }

  function addLimb(parent, side, color, skinColor) {
    const shoulder = new THREE.Group();
    shoulder.position.set(side * 0.3, 1.48, 0.02);
    parent.add(shoulder);
    const upperArm = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.105, 0.4, 16), material(color));
    upperArm.position.set(side * 0.045, -0.2, 0.015);
    upperArm.rotation.z = side * -0.18;
    upperArm.castShadow = true;
    shoulder.add(upperArm);
    addSphere(shoulder, 0.125, color, 0, 0, 0, [1, 1, 0.95]);
    const elbow = new THREE.Group();
    elbow.position.set(side * 0.09, -0.39, 0.05);
    shoulder.add(elbow);
    addSphere(elbow, 0.085, color, 0, 0, 0, [1, 1, 0.95]);
    const forearm = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.075, 0.36, 14), material(color));
    forearm.position.y = -0.17;
    forearm.rotation.z = -side * 0.22;
    forearm.castShadow = true;
    elbow.add(forearm);
    const hand = new THREE.Group();
    hand.position.set(side * 0.12, -0.34, 0.01);
    elbow.add(hand);
    const palm = addSphere(hand, 0.095, skinColor, 0, 0, 0, [1.08, 0.72, 0.95]);
    palm.rotation.z = side * 0.12;
    for (let fingerIndex = 0; fingerIndex < 4; fingerIndex++) {
      const fingerX = (fingerIndex - 1.5) * 0.038;
      const finger = addCylinder(hand, 0.018, 0.015, 0.12, skinColor,
        fingerX, -0.09, 0.018, 10);
      finger.rotation.z = side * 0.035 + (fingerIndex - 1.5) * 0.018;
    }
    const thumb = addCylinder(hand, 0.022, 0.018, 0.09, skinColor,
      side * 0.09, -0.035, 0.02, 10);
    thumb.rotation.z = side * -0.55;
    return { shoulder: shoulder, elbow: elbow, hand: hand, side: side };
  }

  function createWorker(desk, index) {
    const root = new THREE.Group();
    root.position.set(desk.x, 0, desk.z - 0.94);
    scene.add(root);
    const shirtColor = 0xf4f3ed;
    const uniform = material(shirtColor);
    const hair = material(desk.hair);

    const torso = new THREE.Mesh(new THREE.SphereGeometry(0.5, 32, 24), uniform);
    torso.scale.set(0.78, 1.08, 0.66);
    torso.position.y = 1.25;
    torso.castShadow = true;
    torso.receiveShadow = true;
    root.add(torso);
    addBox(root, 0.68, 0.1, 0.12, 0x292a2b, 0, 0.91, 0.02);
    addBox(root, 0.12, 0.1, 0.04, 0xb69758, 0, 0.91, 0.1);

    addBox(root, 0.17, 0.15, 0.08, 0xfaf9f4, -0.09, 1.62, 0.28).rotation.z = -0.42;
    addBox(root, 0.17, 0.15, 0.08, 0xfaf9f4, 0.09, 1.62, 0.28).rotation.z = 0.42;
    addBox(root, 0.13, 0.13, 0.07, 0x2868a8, 0, 1.55, 0.33);
    const tieShape = new THREE.Shape();
    tieShape.moveTo(-0.075, 0);
    tieShape.lineTo(0.075, 0);
    tieShape.lineTo(0.065, -0.31);
    tieShape.lineTo(0, -0.43);
    tieShape.lineTo(-0.065, -0.31);
    tieShape.closePath();
    const tie = new THREE.Mesh(new THREE.ShapeGeometry(tieShape), material(0x2868a8, 0.42));
    tie.position.set(0, 1.51, 0.34);
    tie.castShadow = true;
    root.add(tie);
    addBox(root, 0.19, 0.2, 0.025, 0xe6e5df, -0.24, 1.39, 0.29);
    addBox(root, 0.15, 0.015, 0.018, 0xfaf9f4, -0.24, 1.47, 0.31);
    addCylinder(root, 0.11, 0.13, 0.2, desk.skin, 0, 1.72, 0);
    const head = addSphere(root, 0.46, desk.skin, 0, 2.14, 0.02, [1, 1.08, 0.92]);
    addSphere(root, 0.49, desk.hair, 0, 2.43, -0.045, [1.04, 0.48, 0.94]);
    const sweptHair = addSphere(root, 0.34, desk.hair, -0.17, 2.52, 0.2, [1.14, 0.46, 0.82]);
    sweptHair.rotation.z = -0.24;
    addSphere(root, 0.25, desk.hair, 0.11, 2.62, 0.02, [1.08, 0.38, 0.9]);
    addSphere(root, 0.23, desk.hair, -0.4, 2.19, 0.05, [0.42, 0.68, 0.55]);
    addSphere(root, 0.23, desk.hair, 0.4, 2.19, 0.05, [0.42, 0.68, 0.55]);

    [-1, 1].forEach(side => {
      addSphere(root, 0.13, desk.skin, side * 0.43, 2.12, 0.02, [0.75, 1, 0.7]);
      addSphere(root, 0.115, 0xe9a18f, side * 0.45, 2.12, 0.09, [0.72, 0.95, 0.48]);
    });
    const eyes = [];
    [-0.16, 0.16].forEach(x => {
      const eye = new THREE.Group();
      eye.position.set(x, 2.16, 0.39);
      root.add(eye);
      addSphere(eye, 0.105, 0xfaf8ef, 0, 0, 0, [1, 1.15, 0.62]);
      addSphere(eye, 0.064, 0x55382d, 0, -0.01, 0.075, [0.95, 1.1, 0.7]);
      addSphere(eye, 0.035, 0x171719, 0, -0.01, 0.115, [0.9, 1.05, 0.65]);
      addSphere(eye, 0.022, 0xffffff, -0.018, 0.02, 0.14, [1, 1, 0.7]);
      eyes.push(eye);
      const brow = addBox(root, 0.2, 0.045, 0.055, desk.hair, x, 2.34, 0.4);
      brow.rotation.z = x < 0 ? 0.12 : -0.12;
    });
    const smileCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.12, 1.99, 0.437),
      new THREE.Vector3(-0.06, 1.95, 0.46),
      new THREE.Vector3(0, 1.94, 0.465),
      new THREE.Vector3(0.06, 1.95, 0.46),
      new THREE.Vector3(0.12, 1.99, 0.437)
    ]);
    const smile = new THREE.Mesh(new THREE.TubeGeometry(smileCurve, 12, 0.024, 6, false), material(0x943d3b));
    root.add(smile);

    const strapCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.23, 1.65, 0.25),
      new THREE.Vector3(0.12, 1.42, 0.34),
      new THREE.Vector3(-0.12, 1.12, 0.36),
      new THREE.Vector3(-0.34, 0.92, 0.29)
    ]);
    const bagStrap = new THREE.Mesh(
      new THREE.TubeGeometry(strapCurve, 16, 0.045, 7, false),
      material(0x252629, 0.84)
    );
    bagStrap.castShadow = true;
    root.add(bagStrap);
    addBox(root, 0.34, 0.58, 0.24, 0x252629, -0.42, 0.76, 0.2);
    addBox(root, 0.25, 0.19, 0.035, 0x3c3d3f, -0.42, 0.61, 0.34);
    addBox(root, 0.08, 0.035, 0.025, 0xb7a06d, -0.42, 0.64, 0.365);

    const leftArm = addLimb(root, -1, shirtColor, desk.skin);
    const rightArm = addLimb(root, 1, shirtColor, desk.skin);
    const legs = [-1, 1].map(side => {
      const leg = new THREE.Group();
      leg.position.set(side * 0.16, 0.62, 0);
      root.add(leg);

      const thigh = new THREE.Mesh(new THREE.CylinderGeometry(0.155, 0.13, 0.42, 14), material(0x252629));
      thigh.position.y = -0.02;
      thigh.castShadow = true;
      leg.add(thigh);
      addSphere(leg, 0.136, 0x252629, 0, -0.25, 0.018, [1, 0.82, 0.92]);

      const shin = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.105, 0.42, 14), material(0x252629));
      shin.position.y = -0.49;
      shin.castShadow = true;
      leg.add(shin);
      addSphere(leg, 0.11, 0xd6d1c5, 0, -0.72, 0.02, [0.92, 0.58, 0.78]);

      const shoe = addBox(leg, 0.27, 0.15, 0.39, 0x171819, 0, -0.82, 0.14);
      shoe.geometry.translate(0, 0, 0.04);
      addBox(leg, 0.25, 0.035, 0.42, 0xf0eee5, 0, -0.895, 0.15);
      return leg;
    });

    const shadow = new THREE.Mesh(
      new THREE.CircleGeometry(0.56, 24),
      new THREE.MeshBasicMaterial({ color: 0x404b75, transparent: true, opacity: 0.24 })
    );
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.y = 0.025;
    root.add(shadow);
    const selectionRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.72, 0.035, 8, 48),
      new THREE.MeshBasicMaterial({ color: 0xffd34d })
    );
    selectionRing.rotation.x = -Math.PI / 2;
    selectionRing.position.y = 0.045;
    selectionRing.visible = false;
    root.add(selectionRing);

    const clickableArea = new THREE.Mesh(
      new THREE.BoxGeometry(2.2, 2.9, 2.2),
      new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, colorWrite: false, depthWrite: false })
    );
    clickableArea.position.set(desk.x, 1.4, desk.z - 0.32);
    clickableArea.userData.deskId = desk.id;
    scene.add(clickableArea);
    clickableAreas.push(clickableArea);

    const badge = createTextSprite('SIAP BEKERJA', desk.number, 'rgba(21, 65, 76, 0.92)');
    badge.scale.set(1.5, 0.38, 1);
    badge.position.set(desk.x, 3.15, desk.z - 0.98);
    scene.add(badge);

    const restTargets = [
      { activity: 'pingpong', position: new THREE.Vector3(-9.15, 0, -1.55), rotation: 0 },
      { activity: 'pingpong', position: new THREE.Vector3(-9.15, 0, 1.65), rotation: Math.PI },
      { activity: 'garden', position: new THREE.Vector3(7.05, 0, -1.7), rotation: 0.35 },
      { activity: 'garden', position: new THREE.Vector3(9.55, 0, -1.65), rotation: -0.35 },
      { activity: 'garden', position: new THREE.Vector3(8.35, 0, 0.75), rotation: Math.PI }
    ];
    const rest = restTargets[index];
    if (rest.activity === 'pingpong') {
      const paddle = new THREE.Group();
      paddle.position.set(0.04, -0.03, 0.12);
      rightArm.hand.add(paddle);
      const paddleFace = addCylinder(paddle, 0.22, 0.22, 0.06, index === 0 ? 0xe15d55 : 0x4a74d9, 0, 0.2, 0, 16);
      paddleFace.rotation.x = Math.PI / 2;
      addBox(paddle, 0.075, 0.28, 0.075, 0xd4a15b, 0, 0.01, 0);
    }

    return {
      desk: desk,
      root: root,
      torso: torso,
      head: head,
      leftArm: leftArm,
      rightArm: rightArm,
      eyes: eyes,
      legs: legs,
      ring: selectionRing,
      badge: badge,
      phase: 'idle',
      completedPending: false,
      walkPath: [],
      walkIndex: 0,
      waveTimer: 0,
      phaseElapsed: 0,
      gaitPhase: 0,
      gaitBlend: 0,
      walkSpeed: 0,
      blinkOffset: index * 0.73,
      restActivity: rest.activity,
      restTarget: rest.position,
      restRotation: rest.rotation,
      startPosition: new THREE.Vector3(desk.x, 0, desk.z - 0.94),
      screen: desk.screen,
      clickableArea: clickableArea
    };
  }

  function updateBadge(worker, text, color) {
    const replacement = createTextSprite(text, worker.desk.number, color);
    replacement.scale.copy(worker.badge.scale);
    replacement.position.copy(worker.badge.position);
    scene.remove(worker.badge);
    worker.badge.material.map.dispose();
    worker.badge.material.dispose();
    worker.badge = replacement;
    scene.add(replacement);
  }

  function makePathToDesk(worker) {
    const desk = worker.desk;
    const side = desk.x < -3 ? 1 : desk.x > 3 ? -1 : desk.x < 0 ? 1 : -1;
    const start = worker.startPosition.clone();
    const aisle = new THREE.Vector3(desk.x + side * 1.2, 0, start.z);
    const front = new THREE.Vector3(desk.x + side * 1.2, 0, desk.z + 0.83);
    const current = worker.root.position;
    const isAtDesk = current.distanceTo(start) < 0.35;
    if (isAtDesk) return [start];
    if (Math.abs(current.x - desk.x) < 1.7 && Math.abs(current.z - desk.z) < 1.9) {
      return current.distanceTo(start) < 1.7 ? [aisle, front, start] : [front, aisle, start];
    }

    const path = [];
    if (worker.restActivity === 'pingpong' && Math.abs(current.x + 9.15) < 3) {
      path.push(new THREE.Vector3(-11.05, 0, current.z));
      path.push(new THREE.Vector3(-11.05, 0, 5.25));
    } else {
      path.push(new THREE.Vector3(current.x, 0, 5.25));
    }
    path.push(new THREE.Vector3(desk.x, 0, 5.25));
    path.push(new THREE.Vector3(desk.x, 0, desk.z + 0.83));
    path.push(front, aisle, start);
    return path;
  }

  function makeWalkPath(worker, returnPath) {
    const desk = worker.desk;
    const side = desk.x < -3 ? 1 : desk.x > 3 ? -1 : desk.x < 0 ? 1 : -1;
    const start = worker.startPosition.clone();
    const aisle = new THREE.Vector3(desk.x + side * 1.2, 0, start.z);
    const front = new THREE.Vector3(desk.x + side * 1.2, 0, desk.z + 0.83);
    const meeting = new THREE.Vector3(desk.x, 0, desk.z + 0.83);
    if (returnPath) return [front, aisle, start];
    return makePathToDesk(worker).concat([aisle, front, meeting]);
  }

  function makeRestPath(worker) {
    const desk = worker.desk;
    const side = desk.x < -3 ? 1 : desk.x > 3 ? -1 : desk.x < 0 ? 1 : -1;
    const start = worker.startPosition.clone();
    const aisle = new THREE.Vector3(desk.x + side * 1.2, 0, start.z);
    const front = new THREE.Vector3(desk.x + side * 1.2, 0, desk.z + 0.83);
    const current = worker.root.position;
    const path = [];

    if (current.distanceTo(start) < 0.35) {
      path.push(aisle, front, new THREE.Vector3(desk.x, 0, desk.z + 0.83), new THREE.Vector3(desk.x, 0, 5.25));
    } else {
      if (worker.restActivity === 'pingpong' && Math.abs(current.x + 9.15) < 3) {
        path.push(new THREE.Vector3(-11.05, 0, current.z));
        path.push(new THREE.Vector3(-11.05, 0, 5.25));
      } else {
        path.push(new THREE.Vector3(current.x, 0, 5.25));
      }
    }

    if (worker.restActivity === 'pingpong') {
      path.push(new THREE.Vector3(-11.05, 0, 5.25));
      path.push(new THREE.Vector3(-11.05, 0, worker.restTarget.z));
    } else {
      path.push(new THREE.Vector3(worker.restTarget.x, 0, 5.25));
    }
    path.push(worker.restTarget.clone());
    return path;
  }

  function beginWalk(worker, path, nextPhase) {
    worker.walkPath = path;
    worker.walkIndex = 0;
    worker.nextPhase = nextPhase;
    worker.phase = 'walking';
    worker.phaseElapsed = 0;
  }

  function setWorkerStatus(worker, phase) {
    if (phase === 'walking' || phase === 'briefing' || phase === 'returning') {
      updateBadge(worker, phase === 'briefing' ? 'BRIEFING' : 'BERJALAN', 'rgba(68, 59, 137, 0.94)');
    } else if (phase === 'typing') {
      updateBadge(worker, 'SEDANG MENGETIK', 'rgba(17, 114, 83, 0.96)');
    } else if (phase === 'celebrate') {
      updateBadge(worker, 'TUGAS SELESAI', 'rgba(144, 99, 22, 0.96)');
    } else if (phase === 'resting') {
      updateBadge(worker, worker.restActivity === 'pingpong' ? 'MAIN TENIS MEJA' : 'SANTAI DI TAMAN',
        worker.restActivity === 'pingpong' ? 'rgba(24, 108, 104, 0.96)' : 'rgba(57, 121, 61, 0.96)');
    } else {
      updateBadge(worker, 'SIAP BEKERJA', 'rgba(21, 65, 76, 0.92)');
    }
  }

  function addOfficeFurniture() {
    desks.forEach((desk, index) => {
      addDesk(desk);
      workers.push(createWorker(desk, index));
    });
  }

  addRoom();
  addOfficeFurniture();
  addPingPongArea();
  addGardenArea();
  workers.forEach(worker => {
    beginWalk(worker, makeRestPath(worker), 'resting');
    setWorkerStatus(worker, 'walking');
  });

  function updateCamera() {
    const horizontal = cameraDistance * Math.cos(cameraElevation);
    camera.position.set(
      cameraTarget.x + Math.sin(cameraAngle) * horizontal,
      cameraTarget.y + Math.sin(cameraElevation) * cameraDistance,
      cameraTarget.z + Math.cos(cameraAngle) * horizontal
    );
    camera.lookAt(cameraTarget);
  }

  function resizeRenderer() {
    const bounds = canvas.getBoundingClientRect();
    const width = Math.max(1, Math.round(bounds.width));
    const height = Math.max(1, Math.round(bounds.height));
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.fov = camera.aspect < 0.72 ? 70 : 36;
    camera.updateProjectionMatrix();
    cameraDistance = camera.aspect < 0.72 ? 43 : 31;
    updateCamera();
  }

  function pickDesk(clientX, clientY) {
    const bounds = canvas.getBoundingClientRect();
    pointer.x = ((clientX - bounds.left) / bounds.width) * 2 - 1;
    pointer.y = -((clientY - bounds.top) / bounds.height) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);
    const hit = raycaster.intersectObjects(clickableAreas, false)[0];
    return hit ? hit.object.userData.deskId : null;
  }

  canvas.addEventListener('pointerdown', event => {
    isDragging = true;
    didDrag = false;
    pointerX = event.clientX;
    pointerY = event.clientY;
    canvas.setPointerCapture(event.pointerId);
  });
  canvas.addEventListener('pointermove', event => {
    if (isDragging) {
      const dx = event.clientX - pointerX;
      const dy = event.clientY - pointerY;
      if (Math.abs(dx) + Math.abs(dy) > 3) didDrag = true;
      cameraAngle -= dx * 0.006;
      cameraElevation = THREE.MathUtils.clamp(cameraElevation + dy * 0.003, 0.35, 1.05);
      pointerX = event.clientX;
      pointerY = event.clientY;
      updateCamera();
      return;
    }
    const deskId = pickDesk(event.clientX, event.clientY);
    if (deskId !== hoveredDeskId) {
      hoveredDeskId = deskId;
      canvas.style.cursor = deskId ? 'pointer' : 'grab';
    }
  });
  canvas.addEventListener('pointerup', event => {
    isDragging = false;
    suppressClick = didDrag;
    if (canvas.hasPointerCapture(event.pointerId)) canvas.releasePointerCapture(event.pointerId);
    if (didDrag) window.setTimeout(() => { suppressClick = false; }, 0);
  });
  canvas.addEventListener('pointercancel', () => { isDragging = false; });
  canvas.addEventListener('click', event => {
    if (suppressClick) return;
    const deskId = pickDesk(event.clientX, event.clientY);
    if (deskId) window.dispatchEvent(new CustomEvent('virtual-office-open-taskboard', { detail: { deskId: deskId } }));
  });
  canvas.addEventListener('wheel', event => {
    event.preventDefault();
    cameraDistance = THREE.MathUtils.clamp(cameraDistance + event.deltaY * 0.012, 22, 48);
    updateCamera();
  }, { passive: false });

  function smoothValue(current, target, response, delta) {
    const blend = 1 - Math.exp(-response * delta);
    return current + (target - current) * blend;
  }

  function smoothAngle(current, target, response, delta) {
    const difference = Math.atan2(Math.sin(target - current), Math.cos(target - current));
    return current + difference * (1 - Math.exp(-response * delta));
  }

  function walkWorker(worker, delta) {
    const destination = worker.walkPath[worker.walkIndex];
    if (!destination) {
      worker.phase = worker.nextPhase;
      worker.phaseElapsed = 0;
      setWorkerStatus(worker, worker.phase);
      return;
    }
    const dx = destination.x - worker.root.position.x;
    const dz = destination.z - worker.root.position.z;
    const distance = Math.sqrt(dx * dx + dz * dz);
    if (distance < 0.08) {
      worker.root.position.x = destination.x;
      worker.root.position.z = destination.z;
      worker.walkIndex += 1;
      return;
    }
    const desiredSpeed = Math.min(2.15, Math.max(0.45, Math.sqrt(distance) * 2));
    worker.walkSpeed = smoothValue(worker.walkSpeed, desiredSpeed, 5, delta);
    const step = Math.min(distance, worker.walkSpeed * delta);
    worker.root.position.x += (dx / distance) * step;
    worker.root.position.z += (dz / distance) * step;
    worker.root.rotation.y = smoothAngle(worker.root.rotation.y, Math.atan2(dx, dz), 7, delta);
    worker.gaitPhase += delta * (4 + worker.walkSpeed * 3.8);
  }

  function animateWorker(worker, elapsed, delta) {
    worker.phaseElapsed += delta;
    worker.waveTimer = Math.max(0, worker.waveTimer - delta);
    const isMoving = worker.phase === 'walking' || worker.phase === 'returning';
    worker.gaitBlend = smoothValue(worker.gaitBlend, isMoving ? 1 : 0, 9, delta);
    const gait = Math.sin(worker.gaitPhase) * 0.46 * worker.gaitBlend;
    const breathing = Math.sin(elapsed * 1.7 + worker.desk.x) * 0.025;
    let leftArmX = breathing - gait * 0.65;
    let rightArmX = breathing + gait * 0.65;
    let leftArmZ = -0.15;
    let rightArmZ = 0.15;
    let leftElbowX = 0;
    let rightElbowX = 0;
    let headYaw = Math.sin(elapsed * 0.55 + worker.desk.x) * 0.055;
    let headPitch = Math.sin(elapsed * 1.2 + worker.desk.z) * 0.025;
    let torsoLean = 0;
    let leftLegX = gait;
    let rightLegX = -gait;
    let torsoBob = Math.abs(Math.sin(worker.gaitPhase * 2)) * 0.025 * worker.gaitBlend;

    worker.ring.visible = worker.desk.id === selectedDeskId;
    worker.ring.material.opacity = hoveredDeskId === worker.desk.id ? 0.95 : 0.72;
    worker.clickableArea.position.set(worker.root.position.x, 1.4, worker.root.position.z);
    worker.badge.position.set(worker.root.position.x, 3.15, worker.root.position.z - 0.08);
    if (worker.phase === 'resting') {
      worker.root.rotation.y = smoothAngle(worker.root.rotation.y, worker.restRotation, 4, delta);
    }

    if (worker.phase === 'walking' || worker.phase === 'returning') {
      walkWorker(worker, delta);
    } else if (worker.phase === 'briefing') {
      headYaw += Math.sin(elapsed * 2.6) * 0.1;
      rightArmZ = -0.95;
      rightElbowX = -0.18;
      if (worker.phaseElapsed > 0.8) {
        beginWalk(worker, makeWalkPath(worker, true), worker.completedPending ? 'celebrate' : 'typing');
        setWorkerStatus(worker, 'returning');
      }
    } else if (worker.phase === 'typing') {
      const typingMotion = Math.sin(elapsed * 12 + worker.desk.x);
      leftArmX = -0.42 + typingMotion * 0.1;
      rightArmX = -0.42 - typingMotion * 0.1;
      leftArmZ = -0.48;
      rightArmZ = 0.48;
      leftElbowX = -0.38 + Math.sin(elapsed * 10) * 0.08;
      rightElbowX = -0.38 + Math.cos(elapsed * 10.5) * 0.08;
      headPitch += Math.sin(elapsed * 2.2) * 0.045;
      if (worker.screen) worker.screen.material.emissiveIntensity = 0.92 + Math.sin(elapsed * 6) * 0.12;
    } else if (worker.phase === 'celebrate') {
      rightArmZ = -1.35 + Math.sin(elapsed * 4.5) * 0.09;
      rightElbowX = -0.28;
      headYaw += Math.sin(elapsed * 2.4) * 0.1;
      torsoLean = Math.sin(elapsed * 4) * 0.035;
      torsoBob = Math.max(0, Math.sin(elapsed * 4)) * 0.045;
      if (worker.phaseElapsed > 1.8) {
        worker.completedPending = false;
        beginWalk(worker, makeRestPath(worker), 'resting');
        setWorkerStatus(worker, 'walking');
      }
    } else if (worker.phase === 'resting') {
      if (worker.restActivity === 'pingpong') {
        const swing = Math.sin(elapsed * 3.4 + worker.desk.x) * 0.34;
        rightArmX = -0.34 + swing;
        rightArmZ = -0.56;
        rightElbowX = -0.24 + Math.sin(elapsed * 3.4 + worker.desk.x - 0.5) * 0.18;
        leftArmX = Math.sin(elapsed * 1.8) * 0.045;
        headYaw += Math.sin(elapsed * 1.5 + worker.desk.x) * 0.09;
        torsoLean = Math.sin(elapsed * 1.7 + worker.desk.x) * 0.018;
      } else {
        const stretch = Math.sin(elapsed * 0.55 + worker.desk.x);
        leftArmZ = -0.2 - Math.max(0, stretch) * 0.32;
        rightArmZ = 0.2 + Math.max(0, -stretch) * 0.32;
        headYaw += Math.sin(elapsed * 0.7 + worker.desk.z) * 0.12;
        torsoLean = Math.sin(elapsed * 0.9 + worker.desk.x) * 0.022;
      }
    } else if (worker.phase === 'idle') {
      if (worker.waveTimer > 0) {
        rightArmZ = -1.2 + Math.sin(elapsed * 7) * 0.12;
        rightElbowX = -0.25;
      } else if (worker.phaseElapsed > 0.8) {
        beginWalk(worker, makeRestPath(worker), 'resting');
        setWorkerStatus(worker, 'walking');
      }
    }

    const armResponse = 10;
    worker.leftArm.shoulder.rotation.x = smoothValue(worker.leftArm.shoulder.rotation.x, leftArmX, armResponse, delta);
    worker.leftArm.shoulder.rotation.z = smoothValue(worker.leftArm.shoulder.rotation.z, leftArmZ, armResponse, delta);
    worker.rightArm.shoulder.rotation.x = smoothValue(worker.rightArm.shoulder.rotation.x, rightArmX, armResponse, delta);
    worker.rightArm.shoulder.rotation.z = smoothValue(worker.rightArm.shoulder.rotation.z, rightArmZ, armResponse, delta);
    worker.leftArm.elbow.rotation.x = smoothValue(worker.leftArm.elbow.rotation.x, leftElbowX, 12, delta);
    worker.rightArm.elbow.rotation.x = smoothValue(worker.rightArm.elbow.rotation.x, rightElbowX, 12, delta);
    worker.head.rotation.y = smoothValue(worker.head.rotation.y, headYaw, 7, delta);
    worker.head.rotation.x = smoothValue(worker.head.rotation.x, headPitch, 7, delta);
    worker.torso.rotation.z = smoothValue(worker.torso.rotation.z, torsoLean, 7, delta);
    worker.torso.position.y = 1.25 + breathing * 0.35 + torsoBob;
    worker.legs[0].rotation.x = smoothValue(worker.legs[0].rotation.x, leftLegX, 12, delta);
    worker.legs[1].rotation.x = smoothValue(worker.legs[1].rotation.x, rightLegX, 12, delta);
    worker.legs[0].rotation.z = smoothValue(worker.legs[0].rotation.z, -0.035, 12, delta);
    worker.legs[1].rotation.z = smoothValue(worker.legs[1].rotation.z, 0.035, 12, delta);

    const blinkPhase = (elapsed + worker.blinkOffset) % 4.8;
    const blink = Math.max(0, 1 - Math.abs(blinkPhase - 4.42) / 0.12);
    worker.eyes.forEach(eye => {
      eye.scale.y = 1 - blink * 0.88;
    });
  }

  function animate() {
    requestAnimationFrame(animate);
    const delta = Math.min(clock.getDelta(), 0.05);
    const elapsed = clock.elapsedTime;
    if (pingPongBall) {
      const bounce = Math.abs(Math.sin(elapsed * 3.2));
      pingPongBall.position.set(-9.15 + Math.sin(elapsed * 3.2) * 0.78, 1.3 + bounce * 0.62, 0.05);
    }
    workers.forEach(worker => animateWorker(worker, elapsed, delta));
    renderer.render(scene, camera);
  }

  const resizeObserver = new ResizeObserver(resizeRenderer);
  resizeObserver.observe(canvas.parentElement);
  resizeRenderer();
  updateCamera();
  animate();

  window.virtualOffice3D = {
    setState: function (state) {
      const previousWorkingDeskId = workingDeskId;
      const previousSelectedDeskId = selectedDeskId;
      selectedDeskId = state.selectedDeskId;
      workingDeskId = state.workingDeskId;
      completedDeskId = state.completedDeskId;
      workers.forEach(worker => {
        if (worker.desk.id === selectedDeskId && previousSelectedDeskId !== selectedDeskId && worker.desk.id !== workingDeskId) {
          worker.waveTimer = 0.9;
        }
        const headingToRest = worker.phase === 'walking' && worker.nextPhase === 'resting';
        const canStartTask = worker.phase === 'resting' || worker.phase === 'idle' || headingToRest;
        if (worker.desk.id === workingDeskId && canStartTask) {
          worker.completedPending = false;
          worker.phaseElapsed = 0;
          beginWalk(worker, makeWalkPath(worker, false), 'briefing');
          setWorkerStatus(worker, 'walking');
        }
        if (previousWorkingDeskId === worker.desk.id && !workingDeskId) {
          worker.phaseElapsed = 0;
          if (completedDeskId === worker.desk.id) {
            if (worker.phase === 'typing' || worker.phase === 'idle') {
              worker.phase = 'celebrate';
              setWorkerStatus(worker, 'celebrate');
            } else {
              worker.completedPending = true;
              if (worker.phase === 'walking' && worker.nextPhase === 'typing') worker.nextPhase = 'celebrate';
            }
          } else {
            worker.completedPending = false;
            beginWalk(worker, makePathToDesk(worker), 'idle');
            setWorkerStatus(worker, 'returning');
          }
        }
      });
      updateCamera();
    }
  };
})();
