import { useEffect, useRef } from "react";
import * as THREE from "three";

export function Fight3D({ className = "" }: { className?: string }) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mountRef.current) return;
    const container = mountRef.current;
    
    // UI Elements creation
    const uiContainer = document.createElement('div');
    uiContainer.style.position = 'absolute';
    uiContainer.style.top = '10px';
    uiContainer.style.left = '10px';
    uiContainer.style.fontFamily = "'Bebas Neue', 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif";
    uiContainer.style.pointerEvents = 'none';
    uiContainer.style.zIndex = '10';
    
    const instructions = document.createElement('div');
    instructions.style.fontWeight = 'bold';
    instructions.style.marginBottom = '5px';
    instructions.style.fontSize = '18px';
    instructions.style.letterSpacing = '1px';
    instructions.style.background = 'linear-gradient(135deg, #F2A900, #FF6B00, #F2A900)';
    instructions.style.webkitBackgroundClip = 'text';
    instructions.style.webkitTextFillColor = 'transparent';
    instructions.style.filter = 'drop-shadow(0 0 10px rgba(242,169,0,0.5))';
    instructions.innerHTML = "ERANGEL SURVIVAL<br>Sandbox mode active. Look around and shoot!";
    uiContainer.appendChild(instructions);

    const victoryBanner = document.createElement('div');
    victoryBanner.style.position = 'absolute';
    victoryBanner.style.top = '35%';
    victoryBanner.style.left = '50%';
    victoryBanner.style.transform = 'translate(-50%, -50%) scale(0.8)';
    victoryBanner.style.fontFamily = "'Bebas Neue', 'Impact', 'Arial Black', sans-serif";
    victoryBanner.style.fontSize = '3rem';
    victoryBanner.style.background = 'linear-gradient(135deg, #F2A900, #FF6B00, #F2A900)';
    victoryBanner.style.webkitBackgroundClip = 'text';
    victoryBanner.style.webkitTextFillColor = 'transparent';
    victoryBanner.style.filter = 'drop-shadow(0 0 20px rgba(242,169,0,0.5))';
    victoryBanner.style.textAlign = 'center';
    victoryBanner.style.pointerEvents = 'none';
    victoryBanner.style.opacity = '0';
    victoryBanner.style.transition = 'all 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
    victoryBanner.style.letterSpacing = '4px';
    victoryBanner.style.zIndex = '20';
    victoryBanner.style.lineHeight = '1.1';
    victoryBanner.innerHTML = "WINNER WINNER<br>CHICKEN DINNER!";
    
    const fireBtn = document.createElement('button');
    fireBtn.id = 'fireBtn';
    fireBtn.style.position = 'absolute';
    fireBtn.style.bottom = '20px';
    fireBtn.style.left = '50%';
    fireBtn.style.transform = 'translateX(-50%)';
    fireBtn.style.padding = '8px 20px';
    fireBtn.style.fontSize = '16px';
    fireBtn.style.fontWeight = 'bold';
    fireBtn.style.color = 'white';
    fireBtn.style.background = 'linear-gradient(to bottom, #ff3333, #b30000)';
    fireBtn.style.border = '2px solid #fff';
    fireBtn.style.borderRadius = '50px';
    fireBtn.style.cursor = 'pointer';
    fireBtn.style.boxShadow = '0 8px 16px rgba(0,0,0,0.4), inset 0 2px 5px rgba(255,255,255,0.5)';
    fireBtn.style.textShadow = '1px 1px 3px black';
    fireBtn.style.pointerEvents = 'auto';
    fireBtn.style.letterSpacing = '1px';
    fireBtn.style.transition = 'all 0.1s ease';
    fireBtn.style.zIndex = '10';
    fireBtn.innerHTML = "FIRE AKM";
    
    const onMouseDownFire = () => {
      fireBtn.style.transform = 'translateX(-50%) scale(0.95)';
      fireBtn.style.boxShadow = '0 4px 8px rgba(0,0,0,0.4)';
    };
    const onMouseUpFire = () => {
      fireBtn.style.transform = 'translateX(-50%) scale(1)';
      fireBtn.style.boxShadow = '0 8px 16px rgba(0,0,0,0.4), inset 0 2px 5px rgba(255,255,255,0.5)';
    };
    fireBtn.addEventListener('mousedown', onMouseDownFire);
    fireBtn.addEventListener('mouseup', onMouseUpFire);
    fireBtn.addEventListener('mouseleave', onMouseUpFire);
    // Touch support mapping for CSS active styles
    fireBtn.addEventListener('touchstart', onMouseDownFire);
    fireBtn.addEventListener('touchend', onMouseUpFire);
    
    container.appendChild(uiContainer);
    container.appendChild(victoryBanner);
    container.appendChild(fireBtn);

    // --- 1. CONFIGURATION & PALETTES ---
    const VOXEL_SIZE = 0.25;
    let globalTimeScale = 1.0; 
    let controlsLocked = false;

    const COLORS = {
        skin:   0xd2b48c, shirt:  0xeeeeee, tie:     0x222222, jeans:   0x3b5998,
        boots:  0x1a1a1a, belt:   0x4a3018, helmet: 0x2a2a2a, visor:  0x050505,
        flash:  0xffaa00, akmSteel: 0x28292a, akmWood: 0x8a4513,
        concrete: 0x82878d, wheat: 0xd2af5d, dirt: 0x544338, warehouse: 0x8b5a42,
        craneYellow: 0xdb9a1a,
        contRed:  0x9e2a2b, contBlue: 0x1f4068, contYellow: 0xcc8e35, contGreen: 0x2e5a44, contTeal: 0x104f55,
        dropRed:  0xa31d1d, dropBlue: 0x1a365d,
        zombieSkin: 0x567d46, zombieShirt: 0x2cbaa8, zombiePants: 0x3c448e,
        angryRed: 0xff0000, mouthDark: 0x150505
    };

    const charVoxels: any[] = [];
    const envVoxels: any[] = [];

    function addChar(x: number, y: number, z: number, color: number) { charVoxels.push({ pos: [x, y, z], color: color }); }
    function addEnv(x: number, y: number, z: number, color: number) { envVoxels.push({ pos: [x, y, z], color: color }); }

    function addVoxelBox(xStart: number, yStart: number, zStart: number, width: number, height: number, depth: number, color: number) {
        for (let x = xStart; x < xStart + width; x++) {
            for (let y = yStart; y < yStart + height; y++) {
                for (let z = zStart; z < zStart + depth; z++) {
                    if (x === xStart || x === xStart + width - 1 || 
                        y === yStart || y === yStart + height - 1 || 
                        z === zStart || z === zStart + depth - 1) {
                        addEnv(x, y, z, color);
                    }
                }
            }
        }
    }

    // --- 2. MAP ENVIRONMENT GENERATION ---
    const radius = 32;
    for (let x = -radius; x <= radius; x++) {
        for (let z = -radius; z <= radius; z++) {
            if (x * x + z * z <= radius * radius) {
                addEnv(x, -2, z, COLORS.dirt);
                let groundColor = COLORS.concrete;
                if (z < -4 || x < -20 || x > 20) groundColor = COLORS.wheat;
                addEnv(x, -1, z, groundColor);
            }
        }
    }

    addVoxelBox(-16, 0, -6,  5, 4, 10, COLORS.contGreen);
    addVoxelBox(-15, 4, -5,  5, 4, 10, COLORS.contRed);
    addVoxelBox(-9,  0, -12, 5, 4, 12, COLORS.contTeal);
    addVoxelBox(6,   0, -14, 5, 4, 12, COLORS.contYellow);
    addVoxelBox(12,  0, -8,  5, 4, 10, COLORS.contGreen);
    addVoxelBox(7,   4, -10, 5, 4, 10, COLORS.contRed);
    addVoxelBox(-22, 0, -20, 10, 6, 8, COLORS.warehouse);
    
    const cX = -16, cZ = -18;
    addVoxelBox(cX, 0, cZ, 2, 22, 2, COLORS.craneYellow);
    addVoxelBox(cX + 8, 0, cZ, 2, 22, 2, COLORS.craneYellow);
    addVoxelBox(cX, 0, cZ + 8, 2, 22, 2, COLORS.craneYellow);
    addVoxelBox(cX + 8, 0, cZ + 8, 2, 22, 2, COLORS.craneYellow);
    addVoxelBox(cX - 4, 22, cZ - 2, 24, 3, 12, COLORS.craneYellow);

    const dropX = 11, dropZ = 2;
    addVoxelBox(dropX, 0, dropZ, 4, 2, 4, COLORS.dropRed);
    addVoxelBox(dropX, 2, dropZ, 4, 1, 4, COLORS.dropBlue);

    // --- 3. PLAYER SURVIVOR & AKM RIFLE GENERATION ---
    for (let y = 0; y <= 3; y++) {
        for (let z = -1; z <= 1; z++) {
            for (let x = -2; x <= -1; x++) addChar(x, y, z, y === 0 ? COLORS.boots : COLORS.jeans);
            for (let x = 1; x <= 2; x++) addChar(x, y, z, y === 0 ? COLORS.boots : COLORS.jeans);
        }
    }
    for (let x = -3; x <= 3; x++) {
        for (let z = -2; z <= 2; z++) addChar(x, 4, z, (x===-3 || x===3 || z===-2 || z===2) ? COLORS.belt : COLORS.jeans);
    }
    for (let y = 5; y <= 9; y++) {
        for (let x = -3; x <= 3; x++) {
            for (let z = -2; z <= 2; z++) {
                let c = COLORS.shirt;
                if (z === 2 && x === 0 && y <= 8) c = COLORS.tie;
                if ((x === -2 || x === 2) && (z === 2 || z === -2)) c = COLORS.belt;
                if (y === 9 && (x === -2 || x === 2)) c = COLORS.belt; 
                if (y === 9 && x === 0 && z === 2) c = COLORS.skin; 
                if(x===-3 || x===3 || z===-2 || z===2 || y===9) addChar(x, y, z, c);
            }
        }
    }
    for (let y = 5; y <= 8; y++) {
        for (let z = -1; z <= 1; z++) {
            addChar(4, y, z, y <= 6 ? COLORS.belt : COLORS.shirt);
            addChar(-4, y + 2, z, y <= 5 ? COLORS.belt : COLORS.shirt);
        }
    }
    const gunX = -4, gunY = 8;
    for (let z = -4; z <= -1; z++) addChar(gunX, gunY, z, COLORS.akmWood);
    for (let z = 0; z <= 3; z++) { addChar(gunX, gunY, z, COLORS.akmSteel); addChar(gunX, gunY + 1, z, COLORS.akmSteel); }
    addChar(gunX, gunY - 1, 0, COLORS.akmWood);
    addChar(gunX, gunY - 1, 2, COLORS.akmSteel); addChar(gunX, gunY - 2, 3, COLORS.akmSteel); 
    for (let z = 4; z <= 6; z++) addChar(gunX, gunY, z, COLORS.akmWood);
    for (let z = 4; z <= 9; z++) addChar(gunX, gunY + 1, z, COLORS.akmSteel);
    for (let z = 7; z <= 11; z++) addChar(gunX, gunY, z, COLORS.akmSteel);
    addChar(gunX, gunY + 1, 11, COLORS.akmSteel);

    for (let y = 10; y <= 16; y++) {
        for (let x = -4; x <= 4; x++) {
            for (let z = -4; z <= 4; z++) {
                if ((Math.abs(x) === 4) && (Math.abs(z) === 4)) continue;
                let c = COLORS.helmet;
                if (y >= 12 && y <= 14 && z === 4 && x >= -2 && x <= 2) c = COLORS.visor;
                if (y === 10 && z < 4 && Math.abs(x) < 4) c = COLORS.skin;
                if (x===-4 || x===4 || y===10 || y===16 || z===-4 || z===4) addChar(x, y, z, c);
            }
        }
    }

    // --- 4. THREE.JS RUNTIME SCENE SETUP ---
    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0x1a1a0e, 15, 65);

    let rendererWidth = container.clientWidth;
    let rendererHeight = container.clientHeight;

    const camera = new THREE.PerspectiveCamera(45, rendererWidth/rendererHeight, 0.1, 1000);
    camera.position.set(0, 5, 16);
    camera.lookAt(0, 2.2, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(rendererWidth, rendererHeight);
    renderer.setClearColor(0x000000, 0);
    renderer.shadowMap.enabled = true;
    container.appendChild(renderer.domElement);

    const dummy = new THREE.Object3D();
    const colorTool = new THREE.Color();
    const geometry = new THREE.BoxGeometry(VOXEL_SIZE, VOXEL_SIZE, VOXEL_SIZE);
    
    const envMaterial = new THREE.MeshStandardMaterial({ roughness: 0.85, metalness: 0.1 });
    const envMesh = new THREE.InstancedMesh(geometry, envMaterial, envVoxels.length);
    envVoxels.forEach((v, i) => {
        dummy.position.set(v.pos[0] * VOXEL_SIZE, v.pos[1] * VOXEL_SIZE, v.pos[2] * VOXEL_SIZE);
        dummy.updateMatrix(); envMesh.setMatrixAt(i, dummy.matrix);
        envMesh.setColorAt(i, colorTool.setHex(v.color));
    });
    envMesh.receiveShadow = true; envMesh.castShadow = true; scene.add(envMesh);

    const charMaterial = new THREE.MeshStandardMaterial({ roughness: 0.55, metalness: 0.1 });
    const charMesh = new THREE.InstancedMesh(geometry, charMaterial, charVoxels.length);
    charVoxels.forEach((v, i) => {
        dummy.position.set(v.pos[0] * VOXEL_SIZE, v.pos[1] * VOXEL_SIZE, v.pos[2] * VOXEL_SIZE);
        dummy.updateMatrix(); charMesh.setMatrixAt(i, dummy.matrix);
        charMesh.setColorAt(i, colorTool.setHex(v.color));
    });
    charMesh.castShadow = true; charMesh.receiveShadow = true;
    
    // Splitting player parts into a structural pivot skeleton for safe struggle animations
    const charGroup = new THREE.Group(); 
    const pBodyPivot = new THREE.Group(); 
    pBodyPivot.add(charMesh);
    charGroup.add(pBodyPivot);
    charGroup.position.set(0, 0, 4); 
    scene.add(charGroup);

    const gunBarrelTip = new THREE.Object3D();
    gunBarrelTip.position.set(gunX * VOXEL_SIZE, gunY * VOXEL_SIZE, 12 * VOXEL_SIZE);
    pBodyPivot.add(gunBarrelTip); // Fastens AKM dynamically to body pivot

    const flashMesh = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.3, 0.3), new THREE.MeshBasicMaterial({ color: COLORS.flash }));
    flashMesh.visible = false; gunBarrelTip.add(flashMesh);

    scene.add(new THREE.AmbientLight(0xffffff, 0.65));
    const sun = new THREE.DirectionalLight(0xfffdf4, 1.2);
    sun.position.set(20, 35, 15); sun.castShadow = true;
    sun.shadow.mapSize.width = 2048; sun.shadow.mapSize.height = 2048; scene.add(sun);

    // --- 5. SOFT SMOKE SYSTEM ---
    function createSoftSmokeTexture() {
        const canvas = document.createElement('canvas'); canvas.width = 64; canvas.height = 64;
        const ctx = canvas.getContext('2d');
        if (!ctx) return new THREE.Texture();
        const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
        grad.addColorStop(0, 'rgba(168, 24, 24, 0.85)');
        grad.addColorStop(0.2, 'rgba(150, 20, 20, 0.6)');
        grad.addColorStop(0.5, 'rgba(130, 18, 18, 0.25)');
        grad.addColorStop(1, 'rgba(130, 18, 18, 0)');
        ctx.fillStyle = grad; ctx.fillRect(0, 0, 64, 64);
        return new THREE.CanvasTexture(canvas);
    }

    const smokeTexture = createSoftSmokeTexture();
    const smokeParticles: any[] = [];
    const maxSmokeCount = 120;
    const smokeGroup = new THREE.Group(); scene.add(smokeGroup);

    const smokeSourceX = (dropX + 2) * VOXEL_SIZE;
    const smokeSourceY = 3.2 * VOXEL_SIZE;
    const smokeSourceZ = (dropZ + 2) * VOXEL_SIZE;

    const smokeMaterial = new THREE.SpriteMaterial({
        map: smokeTexture, transparent: true, blending: THREE.NormalBlending, depthWrite: false
    });

    for (let i = 0; i < maxSmokeCount; i++) {
        const sprite = new THREE.Sprite(smokeMaterial);
        sprite.position.set(
            smokeSourceX + (Math.random() - 0.5) * 0.3,
            smokeSourceY + (Math.random() * 14), 
            smokeSourceZ + (Math.random() - 0.5) * 0.3
        );
        sprite.scale.set(1.5, 1.5, 1.5);
        sprite.userData = {
            vSpeed: 0.03 + Math.random() * 0.02, hSeed: Math.random() * 100, growth: 0.12 + Math.random() * 0.08,
            maxAge: 250 + Math.random() * 150,
            age: Math.random() * 200 
        };
        smokeGroup.add(sprite); smokeParticles.push(sprite);
    }

    function resetSmokeParticle(sprite: any) {
        sprite.position.set(smokeSourceX + (Math.random() - 0.5) * 0.2, smokeSourceY, smokeSourceZ + (Math.random() - 0.5) * 0.2);
        sprite.userData.age = 0;
    }

    // --- 6. ADVANCED SEGMENTED ZOMBIE WITH EXPRESSIONS ---
    const zombieGroup = new THREE.Group();
    const zMatSkin = new THREE.MeshStandardMaterial({ color: COLORS.zombieSkin, roughness: 0.8 });
    const zMatShirt = new THREE.MeshStandardMaterial({ color: COLORS.zombieShirt, roughness: 0.8 });
    const zMatPants = new THREE.MeshStandardMaterial({ color: COLORS.zombiePants, roughness: 0.8 });

    // Head Container Group to separate expressions safely from global instances
    const zHeadGroup = new THREE.Group();
    const zHeadMesh = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.4, 1.4), zMatSkin);
    zHeadGroup.add(zHeadMesh);

    // Isolated Expression Nodes
    const eyeMat = new THREE.MeshBasicMaterial({ color: 0x111111 });
    const mouthMat = new THREE.MeshBasicMaterial({ color: COLORS.mouthDark });
    
    const zRightEye = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.12, 0.05), eyeMat); zRightEye.position.set(-0.3, 0.2, 0.71);
    const zLeftEye = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.12, 0.05), eyeMat); zLeftEye.position.set(0.3, 0.2, 0.71);
    const zMouthMesh = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.12, 0.05), mouthMat); zMouthMesh.position.set(0, -0.2, 0.71);
    zHeadGroup.add(zRightEye, zLeftEye, zMouthMesh);
    zHeadGroup.position.set(0, 3.4, 0);

    const zTorso = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.8, 0.8), zMatShirt); zTorso.position.set(0, 1.8, 0);
    
    const zRightArm = new THREE.Group();
    const rArmMesh = new THREE.Mesh(new THREE.BoxGeometry(0.5, 1.6, 0.5), zMatSkin);
    rArmMesh.position.set(0, -0.6, 0.5); rArmMesh.rotation.x = Math.PI / 2; zRightArm.add(rArmMesh);
    const rShirtSleeve = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.5, 0.55), zMatShirt);
    rShirtSleeve.position.set(0, -0.1, 0); zRightArm.add(rShirtSleeve);
    zRightArm.position.set(-0.95, 2.5, 0);

    const zLeftArm = new THREE.Group();
    const lArmMesh = new THREE.Mesh(new THREE.BoxGeometry(0.5, 1.6, 0.5), zMatSkin);
    lArmMesh.position.set(0, -0.6, 0.5); lArmMesh.rotation.x = Math.PI / 2; zLeftArm.add(lArmMesh);
    const lShirtSleeve = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.5, 0.55), zMatShirt);
    lShirtSleeve.position.set(0, -0.1, 0); zLeftArm.add(lShirtSleeve);
    zLeftArm.position.set(0.95, 2.5, 0);

    const zRightLeg = new THREE.Mesh(new THREE.BoxGeometry(0.6, 1.4, 0.6), zMatPants); zRightLeg.position.set(-0.4, 0.7, 0);
    const zLeftLeg = new THREE.Mesh(new THREE.BoxGeometry(0.6, 1.4, 0.6), zMatPants); zLeftLeg.position.set(0.4, 0.7, 0);

    zombieGroup.add(zHeadGroup, zTorso, zRightArm, zLeftArm, zRightLeg, zLeftLeg);
    
    // Exact positioning setup: stands firmly on ground matrix, scaled exactly to player height
    zombieGroup.position.set(6, -0.25, -6); 
    zombieGroup.scale.set(0.76, 0.76, 0.76); 
    zombieGroup.visible = false;
    scene.add(zombieGroup);

    let physicsParts: any[] = [];
    function detachPart(partMesh: any, isHead = false) {
        const worldPos = new THREE.Vector3(); partMesh.getWorldPosition(worldPos);
        const worldQuat = new THREE.Quaternion(); partMesh.getWorldQuaternion(worldQuat);
        partMesh.parent.remove(partMesh);
        scene.add(partMesh);
        partMesh.position.copy(worldPos); partMesh.quaternion.copy(worldQuat);
        
        physicsParts.push({
            mesh: partMesh,
            velocity: new THREE.Vector3((Math.random() - 0.5) * 4, isHead ? 7 : 2, isHead ? -8 : -2),
            rotSpeed: new THREE.Vector3(Math.random() * 5, Math.random() * 5, Math.random() * 5),
            isHead: isHead,
            age: 0
        });
    }

    // --- 7. CINEMATIC AUTOMATION CORE CLOCK ---
    let cinematicState = 'SANDBOX'; 
    let activeCinematicBullet: any = null;
    let targetRotationX = 0; let targetRotationY = 0;
    let stateClock = 0; // Local counter for sub-state durations

    const onPointerMove = (e: MouseEvent) => {
        if (controlsLocked || !container) return;
        const rect = container.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        targetRotationY = -(x / rect.width - 0.5) * 1.4;
        targetRotationX = -(y / rect.height - 0.5) * 0.5; 
    };
    container.addEventListener('pointermove', onPointerMove);

    const bullets: any[] = [];
    function createBullet(isCinematicTarget: any = null) {
        flashMesh.visible = true; setTimeout(() => { flashMesh.visible = false; }, 45);
        const bMesh = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, 0.5), new THREE.MeshBasicMaterial({ color: 0xfff200 }));
        const tipWorldPos = new THREE.Vector3(); gunBarrelTip.getWorldPosition(tipWorldPos);
        const tipWorldQuat = new THREE.Quaternion(); gunBarrelTip.getWorldQuaternion(tipWorldQuat);
        
        bMesh.position.copy(tipWorldPos); bMesh.quaternion.copy(tipWorldQuat);
        scene.add(bMesh);

        let travelDir;
        if (isCinematicTarget) {
            travelDir = new THREE.Vector3().subVectors(isCinematicTarget, tipWorldPos).normalize();
            bMesh.lookAt(isCinematicTarget);
        } else {
            travelDir = new THREE.Vector3(0, 0, 1).applyQuaternion(tipWorldQuat).normalize();
        }

        const bData = { mesh: bMesh, dir: travelDir, age: 0, target: isCinematicTarget };
        if (isCinematicTarget) activeCinematicBullet = bData;
        else bullets.push(bData);

        pBodyPivot.rotation.x -= 0.06; // Recoil animation kick back
    }

    fireBtn.addEventListener('click', (e) => { e.stopPropagation(); if(!controlsLocked) createBullet(); });
    const onPointerDown = (e: MouseEvent) => { if(e.target !== fireBtn && !controlsLocked) createBullet(); };
    container.addEventListener('pointerdown', onPointerDown);

    function resetEntireEnvironmentState() {
        physicsParts.forEach(p => scene.remove(p.mesh));
        physicsParts = [];
        
        bullets.forEach(b => scene.remove(b.mesh));
        bullets.length = 0;
        
        if (activeCinematicBullet) { scene.remove(activeCinematicBullet.mesh); activeCinematicBullet = null; }
        
        zHeadGroup.position.set(0, 3.4, 0);
        zHeadGroup.rotation.set(0, 0, 0);
        zRightArm.position.set(-0.95, 2.5, 0);
        zRightArm.rotation.set(0, 0, 0);
        
        zombieGroup.add(zHeadGroup);
        zombieGroup.add(zRightArm);
        zombieGroup.add(zRightLeg);
        
        eyeMat.color.setHex(0x111111);
        zMouthMesh.scale.set(1, 1, 1);
        zombieGroup.rotation.set(0, 0, 0);
        zombieGroup.position.set(6, -0.25, -6);
        zombieGroup.visible = false;

        charGroup.position.set(0, 0, 4);
        charGroup.rotation.set(0, 0, 0);
        pBodyPivot.position.set(0, 0, 0);
        pBodyPivot.rotation.set(0, 0, 0);
        gunBarrelTip.rotation.set(0, 0, 0);
        gunBarrelTip.position.set(gunX * VOXEL_SIZE, gunY * VOXEL_SIZE, 12 * VOXEL_SIZE);

        zLeftArm.rotation.set(0, 0, 0);
        rArmMesh.rotation.set(Math.PI / 2, 0, 0);
        lArmMesh.rotation.set(Math.PI / 2, 0, 0);

        victoryBanner.style.opacity = '0';
        victoryBanner.style.transform = 'translate(-50%, -50%) scale(0.8)';
        instructions.innerHTML = "ERANGEL SURVIVAL<br>Sandbox mode active. Look around and shoot!";
        
        stateClock = 0;
        globalTimeScale = 1.0;
        controlsLocked = false;
        if(fireBtn) (fireBtn as HTMLButtonElement).disabled = false;
        fireBtn.style.background = 'linear-gradient(to bottom, #ff3333, #b30000)';
    }

    // --- 8. GRAPHICS & CINEMATIC RUNTIME ENGINE INTERPOLATION ---
    const clock = new THREE.Clock();
    let animationFrameId: number;

    function animate() {
        animationFrameId = requestAnimationFrame(animate);
        
        const rawDelta = clock.getDelta();
        const delta = rawDelta * globalTimeScale;
        
        stateClock += rawDelta;

        if (cinematicState === 'SANDBOX' && stateClock > 3.5) {
            cinematicState = 'ZOMBIE_SPAWN';
            stateClock = 0;
            controlsLocked = true;
            (fireBtn as HTMLButtonElement).disabled = true;
            fireBtn.style.background = '#555';
            zombieGroup.visible = true;
            instructions.innerHTML = "WARNING: Zombie threat closing in!";
        }

        if (cinematicState !== 'SANDBOX' && cinematicState !== 'VICTORY_POSE') {
            const pWorldPos = new THREE.Vector3(); charGroup.getWorldPosition(pWorldPos);
            const zWorldPos = new THREE.Vector3(); zombieGroup.getWorldPosition(zWorldPos);
            targetRotationY = Math.atan2(zWorldPos.x - pWorldPos.x, zWorldPos.z - pWorldPos.z);
            targetRotationX = -0.02;
        }

        if (cinematicState === 'ZOMBIE_SPAWN') {
            zombieGroup.lookAt(charGroup.position.x, zombieGroup.position.y, charGroup.position.z);
            zombieGroup.translateZ(2.5 * delta);
            
            if (zombieGroup.position.distanceTo(charGroup.position) < 6.0) {
                cinematicState = 'SHOOT_ARM';
                stateClock = 0;
                const armTarget = new THREE.Vector3(); zRightArm.getWorldPosition(armTarget);
                createBullet(armTarget);
            }
        } 
        else if (cinematicState === 'SHOOT_ARM' && !activeCinematicBullet) {
            if (stateClock >= 1.2) {
                cinematicState = 'SHOOT_CHEST';
                stateClock = 0;
                const chestTarget = new THREE.Vector3(); zTorso.getWorldPosition(chestTarget);
                createBullet(chestTarget);
            }
        } 
        else if (cinematicState === 'SHOOT_CHEST' && !activeCinematicBullet) {
            eyeMat.color.setHex(COLORS.angryRed);
            zMouthMesh.scale.set(1.5, 4.0, 1); 
            instructions.innerHTML = "CRITICAL: TARGET IS ENRAGED!";
            
            zombieGroup.lookAt(charGroup.position.x, zombieGroup.position.y, charGroup.position.z);
            zombieGroup.translateZ(5.5 * delta); 
            
            zRightArm.rotation.x = -Math.PI / 3;
            zLeftArm.rotation.x = -Math.PI / 3;

            if (zombieGroup.position.distanceTo(charGroup.position) < 1.6) {
                cinematicState = 'CHOKE_GRAB_LIFT';
                stateClock = 0;
            }
        } 
        else if (cinematicState === 'CHOKE_GRAB_LIFT') {
            const dir = new THREE.Vector3(0, 0, 1).applyQuaternion(charGroup.quaternion).normalize();
            zombieGroup.position.copy(charGroup.position).addScaledVector(dir, 1.1);
            zombieGroup.position.y = -0.25;
            zombieGroup.lookAt(charGroup.position.x, zombieGroup.position.y, charGroup.position.z);

            if (stateClock < 1.5) {
                charGroup.position.y += 1.4 * delta;
                pBodyPivot.rotation.z = Math.sin(stateClock * 20) * 0.12; 
                pBodyPivot.rotation.x = Math.cos(stateClock * 20) * 0.08;
            } else if (stateClock >= 1.5 && stateClock < 2.5) {
                const headWorldPos = new THREE.Vector3(); zHeadGroup.getWorldPosition(headWorldPos);
                gunBarrelTip.lookAt(headWorldPos);
            } else if (stateClock >= 2.5) {
                cinematicState = 'SHOOT_HEAD_SLOMO';
                stateClock = 0;
                globalTimeScale = 0.03; 
                const headTarget = new THREE.Vector3(); zHeadGroup.getWorldPosition(headTarget);
                createBullet(headTarget);
            }
        } 
        else if (cinematicState === 'SHOOT_HEAD_SLOMO' && !activeCinematicBullet) {
            cinematicState = 'VICTORY_POSE';
            stateClock = 0;
            globalTimeScale = 1.0; 
            
            detachPart(zHeadGroup, true); 
            victoryBanner.style.opacity = '1';
            victoryBanner.style.transform = 'translate(-50%, -50%) scale(1.0)';
            instructions.innerHTML = "WINNER WINNER CHICKEN DINNER!";
        } 
        else if (cinematicState === 'VICTORY_POSE') {
            if (charGroup.position.y > 0) charGroup.position.y -= 5 * rawDelta;
            if (charGroup.position.y < 0) charGroup.position.y = 0;
            
            pBodyPivot.rotation.set(0, 0, 0);
            charGroup.rotation.x = 0; 

            if (zombieGroup.rotation.x > -Math.PI / 2) zombieGroup.rotation.x -= 3 * rawDelta;
            if (zombieGroup.position.y > -0.7) zombieGroup.position.y -= 2 * rawDelta;

            pBodyPivot.position.set(0, 0.2, 0.3); 
            gunBarrelTip.rotation.x = -Math.PI / 2.5; 

            if (stateClock >= 4.0 && stateClock < 5.0) {
                victoryBanner.style.opacity = '0';
                victoryBanner.style.transform = 'translate(-50%, -50%) scale(0.8)';
            } 
            else if (stateClock >= 10.0) {
                resetEntireEnvironmentState();
                cinematicState = 'SANDBOX';
            }
        }

        for (let i = bullets.length - 1; i >= 0; i--) {
            const b = bullets[i];
            b.mesh.position.addScaledVector(b.dir, 0.95 * globalTimeScale);
            b.age += 1 * globalTimeScale;
            if (b.age > 35) { scene.remove(b.mesh); bullets.splice(i, 1); }
        }

        if (activeCinematicBullet) {
            const b = activeCinematicBullet;
            b.mesh.position.addScaledVector(b.dir, 1.25 * globalTimeScale);
            
            if (b.mesh.position.distanceTo(b.target) < 0.4 || b.age > 100) {
                scene.remove(b.mesh);
                activeCinematicBullet = null;

                if (cinematicState === 'SHOOT_ARM') {
                    detachPart(zRightArm, false); 
                }
            }
            b.age += 1 * globalTimeScale;
        }

        for (let i = physicsParts.length - 1; i >= 0; i--) {
            const p = physicsParts[i];
            p.age += rawDelta;
            
            if (p.age > 3.0) {
                scene.remove(p.mesh);
                physicsParts.splice(i, 1);
                continue;
            }

            p.velocity.y -= 0.22 * globalTimeScale; 
            p.mesh.position.addScaledVector(p.velocity, globalTimeScale);
            p.mesh.rotation.x += p.rotSpeed.x * globalTimeScale * 0.1;
            p.mesh.rotation.y += p.rotSpeed.y * globalTimeScale * 0.1;

            if (p.mesh.position.y <= -0.8) {
                p.mesh.position.y = -0.8;
                if (p.isHead) {
                    p.velocity.y *= -0.55; 
                    p.velocity.x *= 0.8;
                    p.velocity.z *= 0.8;
                } else {
                    p.velocity.set(0, 0, 0); p.rotSpeed.set(0, 0, 0); 
                }
            }
        }

        charGroup.rotation.y += (targetRotationY - charGroup.rotation.y) * 0.12;
        charGroup.rotation.x += (targetRotationX - charGroup.rotation.x) * 0.12;

        smokeParticles.forEach((p) => {
            const data = p.userData;
            data.age += 1.2 * globalTimeScale;
            p.position.y += data.vSpeed * globalTimeScale;
            p.position.x += Math.sin(data.age * 0.015 + data.hSeed) * 0.012 * globalTimeScale;
            p.position.z += Math.cos(data.age * 0.012 + data.hSeed) * 0.008 * globalTimeScale;
            const currentScale = 1.5 + (p.position.y - smokeSourceY) * data.growth;
            p.scale.set(currentScale, currentScale, currentScale);
            const lifeRatio = data.age / data.maxAge;
            p.material.opacity = Math.max(0, (1 - lifeRatio) * 0.65);
            if (p.position.y > smokeSourceY + 14 || lifeRatio >= 1) { resetSmokeParticle(p); }
        });

        renderer.render(scene, camera);
    }
    animate();

    const onResize = () => {
        if (!container) return;
        const width = container.clientWidth;
        const height = container.clientHeight;
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        renderer.setSize(width, height);
    };
    window.addEventListener('resize', onResize);

    return () => {
        cancelAnimationFrame(animationFrameId);
        window.removeEventListener('resize', onResize);
        container.removeEventListener('pointermove', onPointerMove);
        container.removeEventListener('pointerdown', onPointerDown);
        if (container.contains(uiContainer)) container.removeChild(uiContainer);
        if (container.contains(victoryBanner)) container.removeChild(victoryBanner);
        if (container.contains(fireBtn)) container.removeChild(fireBtn);
        if (container.contains(renderer.domElement)) container.removeChild(renderer.domElement);
        geometry.dispose();
        envMaterial.dispose();
        charMaterial.dispose();
        zMatSkin.dispose();
        zMatShirt.dispose();
        zMatPants.dispose();
        eyeMat.dispose();
        mouthMat.dispose();
        smokeMaterial.dispose();
        renderer.dispose();
    };
  }, []);

  return (
    <div 
      ref={mountRef} 
      className={className} 
    />
  );
}