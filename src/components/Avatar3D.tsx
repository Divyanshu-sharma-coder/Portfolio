import { useEffect, useRef } from "react";
import * as THREE from "three";

type Position = "top-left" | "top-right" | "bottom-left" | "bottom-right";

export interface Avatar3DProps {
  className?: string;
  size?: "sm" | "md" | "lg";
  position?: Position;
}

export function Avatar3D({
  size = "md",
  className = "",
  position,
}: Avatar3DProps) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mountRef.current) return;

    // --- 1. CONFIGURATION & PALETTE ---
    const VOXEL_SIZE = 0.25;
    const COLORS = {
      skin:   0xffccaa, hair:   0xd95c14, robe:   0x1a1a1a, shirtY: 0xffd700,
      shirtR: 0x8b0000, wand:   0x5c4033, eye:    0x000000, pants:  0x222222,
      shoes:  0x050505, grass:  0x2d4c1e, dirt:   0x3d2817, water:  0x2b6cb0,
      magic:  0x00ffff
    };

    // --- 2. VOXEL DATA GENERATORS ---
    const charVoxels: Array<{pos: number[], color: number}> = [];
    const envVoxels: Array<{pos: number[], color: number}> = [];
    const wandVoxels: Array<{pos: number[], color: number, id: string}> = []; 

    function addChar(x: number, y: number, z: number, color: number) { charVoxels.push({ pos: [x, y, z], color }); }
    function addEnv(x: number, y: number, z: number, color: number) { envVoxels.push({ pos: [x, y, z], color }); }
    function addWand(x: number, y: number, z: number, color: number, id: string) { wandVoxels.push({ pos: [x, y, z], color, id}); }

    // --- BUILD ENVIRONMENT (Static) ---
    const radius = 18;
    for (let x = -radius; x <= radius; x++) {
      for (let z = -radius; z <= radius; z++) {
        if (x * x + z * z <= radius * radius) {
          addEnv(x, -2, z, COLORS.dirt);
          addEnv(x, -3, z, COLORS.dirt);

          const pondX = x - 7;
          const pondZ = z - 6;
          if (pondX * pondX + pondZ * pondZ <= 25) {
            addEnv(x, -1, z, COLORS.water); 
          } else {
            addEnv(x, -1, z, COLORS.grass); 
            if(Math.random() < 0.03) addEnv(x, 0, z, COLORS.magic);
          }
        }
      }
    }

    // --- BUILD CHARACTER (Interactive) ---
    for (let y = 0; y <= 2; y++) {
      for (let z = -1; z <= 1; z++) {
        for (let x = -2; x <= -1; x++) addChar(x, y, z, y === 0 ? COLORS.shoes : COLORS.pants);
        for (let x = 1; x <= 2; x++) addChar(x, y, z, y === 0 ? COLORS.shoes : COLORS.pants);
      }
    }

    for (let y = 3; y <= 7; y++) {
      for (let x = -3; x <= 3; x++) {
        for (let z = -2; z <= 2; z++) {
          let c = COLORS.robe;
          if (z === 2 && x >= -1 && x <= 1) {
            if (y < 6) c = (y % 2 === 0) ? COLORS.shirtR : COLORS.shirtY;
            else if (x === 0) c = COLORS.skin; 
          }
          addChar(x, y, z, c);
        }
      }
    }

    for (let y = 3; y <= 6; y++) {
      for (let z = -1; z <= 1; z++) {
        addChar(4, y, z, y === 3 ? COLORS.skin : COLORS.robe);
        addChar(-4, y + 1, z + 2, y === 3 ? COLORS.skin : COLORS.robe);
      }
    }
    
    // Wand
    addWand(-4, 5, 4, COLORS.wand, 'base');
    addWand(-4, 6, 5, COLORS.wand, 'mid');
    addWand(-4, 7, 6, COLORS.wand, 'top');
    addWand(-4, 8, 7, COLORS.magic, 'tip');

    for (let y = 8; y <= 15; y++) {
      for (let x = -5; x <= 5; x++) {
        for (let z = -4; z <= 4; z++) {
          if ((x === -5 || x === 5) && (z === -4 || z === 4) && (y === 8 || y === 15)) continue;
          let c = COLORS.skin;
          if (y >= 14 || z <= -3) c = COLORS.hair;
          if (y === 13 && z === 4 && (x === -4 || x === 4 || x === -1)) c = COLORS.hair;
          if (y >= 11 && (x === -5 || x === 5)) c = COLORS.hair;
          if (y >= 10 && y <= 11 && z === 4 && (x === -2 || x === 2)) c = COLORS.eye;

          if (x===-5 || x===5 || y===8 || y===15 || z===-4 || z===4) {
            addChar(x, y, z, c);
          }
        }
      }
    }

    // --- 3. THREE.JS RENDERING ---
    const container = mountRef.current;
    
    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0x0a0a12, 10, 50);

    const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.set(0, 5, 18);

    const getCorners = () => {
      const vFOV = THREE.MathUtils.degToRad(camera.fov);
      const h = 2 * Math.tan(vFOV / 2) * camera.position.z;
      const w = h * camera.aspect;
      // Using solid margins relative to world units so the 9-unit-wide base doesn't clip off screen.
      // 5.5 units covers the 4.5 radius of the base + 1 unit of breathing room padding.
      const marginX = 5.5; 
      const marginY = 6.5; 
      
      const targetX = Math.max(0, w / 2 - marginX);
      const targetY = Math.max(0, h / 2 - marginY);

      return [
        { x: -targetX, y: targetY }, 
        { x: targetX, y: targetY },  
        { x: -targetX, y: -targetY },
        { x: targetX, y: -targetY }  
      ];
    };

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0); 
    renderer.shadowMap.enabled = true;
    container.appendChild(renderer.domElement);

    const geometry = new THREE.BoxGeometry(VOXEL_SIZE, VOXEL_SIZE, VOXEL_SIZE);
    const material = new THREE.MeshStandardMaterial({ roughness: 0.8, metalness: 0.1 });
    
    const globalGroup = new THREE.Group();
    scene.add(globalGroup);
    
    const envMesh = new THREE.InstancedMesh(geometry, material, envVoxels.length);
    const dummy = new THREE.Object3D();
    const colorTool = new THREE.Color();
    envVoxels.forEach((v, i) => {
      dummy.position.set(v.pos[0] * VOXEL_SIZE, v.pos[1] * VOXEL_SIZE, v.pos[2] * VOXEL_SIZE);
      dummy.updateMatrix();
      envMesh.setMatrixAt(i, dummy.matrix);
      envMesh.setColorAt(i, colorTool.setHex(v.color));
    });
    envMesh.receiveShadow = true;
    globalGroup.add(envMesh);

    const charMesh = new THREE.InstancedMesh(geometry, material, charVoxels.length);
    charVoxels.forEach((v, i) => {
      dummy.position.set(v.pos[0] * VOXEL_SIZE, v.pos[1] * VOXEL_SIZE, v.pos[2] * VOXEL_SIZE);
      dummy.updateMatrix();
      charMesh.setMatrixAt(i, dummy.matrix);
      charMesh.setColorAt(i, colorTool.setHex(v.color));
    });
    charMesh.castShadow = true;

    const wandGroup = new THREE.Group();
    const wandMesh = new THREE.InstancedMesh(geometry, material, wandVoxels.length);
    wandVoxels.forEach((v, i) => {
      dummy.position.set(v.pos[0] * VOXEL_SIZE, v.pos[1] * VOXEL_SIZE, v.pos[2] * VOXEL_SIZE);
      dummy.updateMatrix();
      wandMesh.setMatrixAt(i, dummy.matrix);
      wandMesh.setColorAt(i, colorTool.setHex(v.color));
    });
    wandMesh.castShadow = true;
    wandGroup.add(wandMesh);
    
    wandGroup.position.set(-1, 1.25, 1);
    wandMesh.position.set(1, -1.25, -1);

    const charGroup = new THREE.Group();
    charGroup.add(charMesh);
    charGroup.add(wandGroup);
    globalGroup.add(charGroup);
    
    const initialCorners = getCorners();
    let spawnX = initialCorners[3].x; // bottom right
    let spawnY = initialCorners[3].y;
    globalGroup.position.set(spawnX, spawnY, 0);

    const ambient = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambient);
    const dirLight = new THREE.DirectionalLight(0xffffff, 0.8);
    dirLight.position.set(10, 20, 10);
    dirLight.castShadow = true;
    scene.add(dirLight);
    
    // Magic Sparkles
    const sparkGeo = new THREE.BufferGeometry();
    const sparkCount = 40;
    const sparkPos = new Float32Array(sparkCount * 3);
    for(let i=0; i<sparkCount*3; i++) sparkPos[i] = 0;
    sparkGeo.setAttribute('position', new THREE.BufferAttribute(sparkPos, 3));
    const sparkMat = new THREE.PointsMaterial({color: 0x00ffff, size: 0.2, transparent: true, opacity: 0});
    const sparks = new THREE.Points(sparkGeo, sparkMat);
    scene.add(sparks);
    
    // Portal ring
    const portalGeo = new THREE.TorusGeometry(3.5, 0.15, 16, 100);
    const portalMat = new THREE.MeshStandardMaterial({color: 0x8b00ff, emissive: 0x8b00ff, emissiveIntensity: 2, transparent: true, opacity: 0});
    const portalRing = new THREE.Mesh(portalGeo, portalMat);
    portalRing.rotation.x = Math.PI / 2;
    // Portal hole
    const holeGeo = new THREE.CircleGeometry(3.45, 64);
    const holeMat = new THREE.MeshBasicMaterial({color: 0x000000, transparent: true, opacity: 0});
    const portalHole = new THREE.Mesh(holeGeo, holeMat);
    portalHole.rotation.x = -Math.PI / 2;
    portalHole.position.y = -0.01;
    
    const portalGroup = new THREE.Group();
    portalGroup.add(portalRing);
    portalGroup.add(portalHole);
    portalGroup.position.set(spawnX, spawnY - 1.5, 0);
    portalGroup.scale.set(0.01, 0.01, 0.01);
    scene.add(portalGroup);

    // --- SPEECH BUBBLE SETUP ---
    const SPELLS = [
      "Expecto Patronum!",
      "Wingardium Leviosa!",
      "Alohomora!",
      "Avada Kedavra!"
    ];
    let spellString = "";
    let typedChars = 0;
    let spellDisplayTime = 0;

    const bubbleEl = document.createElement("div");
    bubbleEl.style.position = "absolute";
    bubbleEl.style.background = "#fff";
    bubbleEl.style.color = "#1a1a1a";
    bubbleEl.style.fontFamily = "'Comic Sans MS', 'Chalkboard SE', 'Patrick Hand', cursive";
    bubbleEl.style.fontWeight = "700";
    bubbleEl.style.fontSize = "14px";
    bubbleEl.style.padding = "10px 16px";
    bubbleEl.style.borderRadius = "20px 20px 20px 6px";
    bubbleEl.style.boxShadow = "0 4px 20px rgba(0,0,0,0.35), inset 0 0 0 2.5px #222";
    bubbleEl.style.opacity = "0";
    bubbleEl.style.transition = "opacity 0.2s ease, transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1)";
    bubbleEl.style.transform = "translate(-50%, -50%) scale(0)";
    bubbleEl.style.pointerEvents = "none";
    bubbleEl.style.zIndex = "60";
    bubbleEl.style.whiteSpace = "nowrap";
    
    // Add tail (manga thought trail) manually matching RobotChatBubble
    const tailHtml = `
      <div style="position: absolute; bottom: -12px; left: 18px; display: flex; flex-direction: column; align-items: flex-start; margin-left: 10px;">
        <div style="width: 12px; height: 12px; background: #fff; border: 2.5px solid #222; border-radius: 50%;"></div>
        <div style="width: 8px; height: 8px; background: #fff; border: 2px solid #222; border-radius: 50%; margin-top: 2px; margin-left: 6px;"></div>
        <div style="width: 5px; height: 5px; background: #fff; border: 1.5px solid #222; border-radius: 50%; margin-top: 1px; margin-left: 12px;"></div>
      </div>
    `;
    container.appendChild(bubbleEl);

    // --- 4. SMOOTH CURSOR INTERACTION ---
    let targetRotationX = 0;
    let targetRotationY = 0;

    const onPointerMove = (e: MouseEvent) => {
      const maxRotY = 0.8;
      const maxRotX = 0.4;
      const calcY = (e.clientX / window.innerWidth - 0.5) * 1.5;
      const calcX = (e.clientY / window.innerHeight - 0.5) * 0.8; 
      targetRotationY = Math.max(-maxRotY, Math.min(maxRotY, calcY));
      targetRotationX = Math.max(-maxRotX, Math.min(maxRotX, calcX));
    };
    window.addEventListener('pointermove', onPointerMove);

    // --- 5. ANIMATION LOOP ---
    let animationFrameId: number;
    const clock = new THREE.Clock();
    
    let phase = 'idle'; // idle, speak, cast, open_portal, jump_in, close_portal, wait, reopen_portal, jump_out, close_reopen
    let phaseTimer = 0;
    
    const TELEPORT_INTERVAL = 7; 
    let nextTeleportTime = clock.getElapsedTime() + TELEPORT_INTERVAL;

    function animate() {
      animationFrameId = requestAnimationFrame(animate);
      const delta = clock.getDelta();
      const t = clock.getElapsedTime();
      
      const sparkPositions = sparks.geometry.attributes.position.array as Float32Array;
      
      if (phase === 'idle' || phase === 'wait' || phase === 'speak') {
          charGroup.rotation.y += (targetRotationY - charGroup.rotation.y) * 0.08;
          charGroup.rotation.x += (targetRotationX - charGroup.rotation.x) * 0.08;
      }
      
      if (phase === 'idle' && t > nextTeleportTime) {
          phase = 'speak';
          phaseTimer = t;
          spellString = SPELLS[Math.floor(Math.random() * SPELLS.length)];
          typedChars = 0;
          spellDisplayTime = 0;
          bubbleEl.innerHTML = "";
          bubbleEl.style.opacity = "1";
          
          // Position bubble near head
          const headPos = new THREE.Vector3(spawnX, spawnY + 2.5, 0);
          headPos.project(camera);
          const x = (headPos.x *  .5 + .5) * window.innerWidth;
          const y = (headPos.y * -.5 + .5) * window.innerHeight;
          bubbleEl.style.left = `${x}px`;
          bubbleEl.style.top = `${y}px`;
          bubbleEl.style.transform = "translate(-50%, -100%) scale(1)";
      }
      
      if (phase === 'speak') {
          const typeSpeed = 0.05; 
          const expectedChars = Math.floor((t - phaseTimer) / typeSpeed);
          
          if (expectedChars > typedChars && typedChars < spellString.length) {
              typedChars++;
              bubbleEl.innerHTML = `<span>${spellString.slice(0, typedChars)}</span>` + 
                (typedChars < spellString.length ? `<span style="display:inline-block; width:2px; height:12px; background:#e50914; margin-left:2px; vertical-align:middle;"></span>` : '') +
                tailHtml;
          }
          
          if (typedChars >= spellString.length) {
             if (!spellDisplayTime) spellDisplayTime = t;
             if (t - spellDisplayTime > 1.0) { // Wait 1 sec before casting
                 bubbleEl.style.opacity = "0";
                 bubbleEl.style.transform = "translate(-50%, -100%) scale(0)";
                 phase = 'cast';
                 phaseTimer = t;
             }
          }
      }
      else if (phase === 'cast') {
          const progress = (t - phaseTimer) / 0.8; 
          wandGroup.rotation.x = Math.sin(progress * Math.PI * 2) * -1;
          wandGroup.rotation.z = Math.sin(progress * Math.PI) * 0.5;
          
          sparkMat.opacity = 1;
          for(let i=0; i<sparkCount; i++) {
              sparkPositions[i*3] = (globalGroup.position.x + charGroup.position.x - 1) + (Math.random()-0.5)*1.5;
              sparkPositions[i*3+1] = (globalGroup.position.y + charGroup.position.y + 2) + (Math.random()-0.5)*1.5;
              sparkPositions[i*3+2] = (globalGroup.position.z + charGroup.position.z + 1) + (Math.random()-0.5)*1.5;
          }
          sparks.geometry.attributes.position.needsUpdate = true;
          
          if (progress >= 1) {
              phase = 'open_portal';
              phaseTimer = t;
              wandGroup.rotation.set(0,0,0);
              sparkMat.opacity = 0;
              portalGroup.position.set(spawnX, spawnY + 1.0, 0);
          }
      }
      else if (phase === 'open_portal') {
          const progress = (t - phaseTimer) / 0.5; 
          portalMat.opacity = Math.min(progress, 1);
          holeMat.opacity = Math.min(progress, 0.95);
          portalGroup.scale.set(Math.min(progress, 1), 1, Math.min(progress, 1));
          portalRing.rotation.z += delta * 5;
          
          if (progress >= 1) {
              phase = 'jump_in';
              phaseTimer = t;
          }
      }
      else if (phase === 'jump_in') {
          portalRing.rotation.z += delta * 8;
          const progress = (t - phaseTimer) / 0.6; 
          
          globalGroup.position.y = spawnY - (2.0 * progress);
          const s = Math.max(0, 1 - progress);
          globalGroup.scale.setScalar(s);
          
          if (progress >= 1) {
              phase = 'close_portal';
              phaseTimer = t;
              globalGroup.visible = false;
          }
      }
      else if (phase === 'close_portal') {
          portalRing.rotation.z += delta * 5;
          const progress = (t - phaseTimer) / 0.4;
          portalMat.opacity = 1 - progress;
          holeMat.opacity = 1 - progress;
          portalGroup.scale.set(1-progress, 1, 1-progress);
          
          if (progress >= 1) {
              phase = 'wait';
              phaseTimer = t;
          }
      }
      else if (phase === 'wait') {
          const progress = (t - phaseTimer) / 0.5; 
          if (progress >= 1) {
              phase = 'reopen_portal';
              phaseTimer = t;
              
              const corners = getCorners();
              const chosen = corners[Math.floor(Math.random() * corners.length)];
              spawnX = chosen.x;
              spawnY = chosen.y;
              
              globalGroup.position.set(spawnX, spawnY - 2.0, 0);
              portalGroup.position.set(spawnX, spawnY + 1.0, 0);
          }
      }
      else if (phase === 'reopen_portal') {
          const progress = (t - phaseTimer) / 0.5;
          portalMat.opacity = progress;
          holeMat.opacity = progress * 0.95;
          portalGroup.scale.set(progress, 1, progress);
          portalRing.rotation.z -= delta * 5;
          
          if (progress >= 1) {
              phase = 'jump_out';
              phaseTimer = t;
              globalGroup.visible = true;
          }
      }
      else if (phase === 'jump_out') {
          portalRing.rotation.z -= delta * 8;
          const progress = (t - phaseTimer) / 0.6;
          
          globalGroup.position.y = spawnY - 2.0 * (1 - progress);
          const s = Math.min(1, progress);
          globalGroup.scale.setScalar(s);
          
          if (progress >= 1) {
              phase = 'close_reopen';
              phaseTimer = t;
              globalGroup.scale.setScalar(1);
              globalGroup.position.y = spawnY;
          }
      }
      else if (phase === 'close_reopen') {
          portalRing.rotation.z -= delta * 5;
          const progress = (t - phaseTimer) / 0.4;
          portalMat.opacity = 1 - progress;
          holeMat.opacity = 1 - progress;
          portalGroup.scale.set(1-progress, 1, 1-progress);
          
          if (progress >= 1) {
              phase = 'idle';
              nextTeleportTime = t + TELEPORT_INTERVAL;
          }
      }
      
      charGroup.position.y = Math.sin(t * 2) * 0.15;

      renderer.render(scene, camera);
    }
    animate();

    const onResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      cancelAnimationFrame(animationFrameId);
      if (container && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      geometry.dispose();
      material.dispose();
      sparkGeo.dispose();
      sparkMat.dispose();
      portalGeo.dispose();
      portalMat.dispose();
      holeGeo.dispose();
      holeMat.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div 
      ref={mountRef} 
      className={`fixed inset-0 z-50 pointer-events-none ${className} ${size} ${position || ""}`} 
    />
  );
}