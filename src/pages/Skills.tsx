import React, { useEffect, useRef, useState, useCallback } from 'react';
// import { FloatingRobot } from "../components/FloatingRobot";

// ==========================================
// 🦋 BUTTERFLY COMPONENT (PURE 3D CANVAS)
// ==========================================
export const SkillButterfly: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    const pos = { x: window.innerWidth / 2, y: window.innerHeight / 2, z: 0 };
    const target = { x: window.innerWidth / 2, y: window.innerHeight / 2, z: 0 };
    
    let vx = 0;
    let vy = 0;
    let vz = 0;
    
    let yaw = 0;   
    let pitch = 0; 
    let roll = 0;  
    
    let wingFlapFrame = 0;
    let isSitting = false;
    let sitTimer = 0;
    let flightStartTime = Date.now();

    const getNewTarget = () => {
      const margin = 50; 
      const currentTime = Date.now();
      const elapsedFlightTime = currentTime - flightStartTime;

      if (elapsedFlightTime >= 6000) { 
        const elements = document.querySelectorAll('h1, h2, h3, p, span, [class*="group"]');
        
        if (elements.length > 0) {
          const randomEl = elements[Math.floor(Math.random() * elements.length)];
          const rect = randomEl.getBoundingClientRect();
          
          target.x = Math.max(margin, Math.min(window.innerWidth - margin, window.scrollX + rect.left + Math.random() * rect.width));
          target.y = Math.max(margin, Math.min(window.innerHeight - margin, window.scrollY + rect.top + Math.random() * rect.height));
          target.z = 0; 
          return;
        }
      }

      target.x = margin + Math.random() * (window.innerWidth - margin * 2);
      target.y = margin + Math.random() * (window.innerHeight - margin * 2);
      target.z = 40 + Math.random() * 80; 
    };

    getNewTarget();

    const updateAndRender = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const dx = target.x - pos.x;
      const dy = target.y - pos.y;
      const dz = target.z - pos.z;
      const distance = Math.sqrt(dx * dx + dy * dy + dz * dz);

      if (isSitting) {
        vx *= 0.8; vy *= 0.8; vz *= 0.8;
        wingFlapFrame += 0.05; 
        
        yaw += (0 - yaw) * 0.1;
        pitch += (0 - pitch) * 0.1;
        roll += (0 - roll) * 0.1;

        sitTimer -= 1;
        if (sitTimer <= 0) {
          isSitting = false;
          flightStartTime = Date.now(); 
          getNewTarget();
        }
      } else {
        const speedFactor = distance < 100 ? 0.002 : 0.004; 
        vx += dx * speedFactor - vx * 0.05; 
        vy += dy * speedFactor - vy * 0.05;
        vz += dz * speedFactor - vz * 0.05;

        pos.x += vx;
        pos.y += vy;
        pos.z += vz;

        const padding = 40;
        if (pos.x < padding) { pos.x = padding; vx *= -0.3; }
        if (pos.x > window.innerWidth - padding) { pos.x = window.innerWidth - padding; vx *= -0.3; }
        if (pos.y < padding) { pos.y = padding; vy *= -0.3; }
        if (pos.y > window.innerHeight - padding) { pos.y = window.innerHeight - padding; vy *= -0.3; }

        const speedSquare = vx * vx + vy * vy;
        wingFlapFrame += Math.max(0.08, Math.min(0.3, Math.sqrt(speedSquare) * 0.05));

        const targetYaw = Math.atan2(vx, -vy);
        const targetPitch = Math.atan2(vz, Math.sqrt(vx * vx + vy * vy));
        
        let angleDiff = targetYaw - yaw;
        while (angleDiff < -Math.PI) angleDiff += Math.PI * 2;
        while (angleDiff > Math.PI) angleDiff -= Math.PI * 2;
        const targetRoll = angleDiff * 0.8;

        yaw += angleDiff * 0.1;
        pitch += (targetPitch - pitch) * 0.1;
        roll += (targetRoll - roll) * 0.1;

        if (distance < 10) {
          if (target.z === 0) {
            isSitting = true;
            sitTimer = 120; 
          } else {
            getNewTarget(); 
          }
        }
      }

      ctx.save();
      
      const cameraFocalLength = 400;
      const scaleProj = cameraFocalLength / (cameraFocalLength + pos.z);
      
      ctx.translate(pos.x, pos.y);
      ctx.scale(scaleProj, scaleProj);

      ctx.rotate(yaw);
      ctx.transform(1, 0, 0, Math.cos(pitch), 0, 0); 
      ctx.rotate(roll);

      const leftWingFold = Math.sin(wingFlapFrame);
      const rightWingFold = Math.sin(wingFlapFrame);
      const sizeMultiplier = 1.2;

      // 1. DRAW LEFT WING
      ctx.save();
      ctx.scale(leftWingFold, 1); 
      ctx.fillStyle = '#0a0a0a';
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(-45 * sizeMultiplier, -50 * sizeMultiplier);
      ctx.lineTo(-55 * sizeMultiplier, -10 * sizeMultiplier);
      ctx.lineTo(-35 * sizeMultiplier, 20 * sizeMultiplier);
      ctx.lineTo(0, 5 * sizeMultiplier);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#66ff00';
      ctx.shadowBlur = isSitting ? 4 : 12; 
      ctx.shadowColor = '#4ee400';
      ctx.beginPath();
      ctx.moveTo(-4 * sizeMultiplier, -5 * sizeMultiplier);
      ctx.lineTo(-40 * sizeMultiplier, -44 * sizeMultiplier);
      ctx.lineTo(-48 * sizeMultiplier, -12 * sizeMultiplier);
      ctx.lineTo(-32 * sizeMultiplier, 14 * sizeMultiplier);
      ctx.lineTo(-3 * sizeMultiplier, 3 * sizeMultiplier);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      // 2. DRAW RIGHT WING
      ctx.save();
      ctx.scale(rightWingFold, 1);
      ctx.fillStyle = '#0a0a0a';
      ctx.shadowColor = 'transparent'; 
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(45 * sizeMultiplier, -50 * sizeMultiplier);
      ctx.lineTo(55 * sizeMultiplier, -10 * sizeMultiplier);
      ctx.lineTo(35 * sizeMultiplier, 20 * sizeMultiplier);
      ctx.lineTo(0, 5 * sizeMultiplier);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#66ff00';
      ctx.shadowBlur = isSitting ? 4 : 12;
      ctx.shadowColor = '#4ee400';
      ctx.beginPath();
      ctx.moveTo(4 * sizeMultiplier, -5 * sizeMultiplier);
      ctx.lineTo(40 * sizeMultiplier, -44 * sizeMultiplier);
      ctx.lineTo(48 * sizeMultiplier, -12 * sizeMultiplier);
      ctx.lineTo(32 * sizeMultiplier, 14 * sizeMultiplier);
      ctx.lineTo(3 * sizeMultiplier, 3 * sizeMultiplier);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      // 3. CENTRAL BODY CORE & ANTENNAE
      ctx.shadowBlur = 0; 
      ctx.fillStyle = '#111111';
      ctx.fillRect(-2.5, -15, 5, 25);

      ctx.beginPath();
      ctx.arc(0, -18, 3.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = '#111111';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(-1, -20);
      ctx.lineTo(-8, -32);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(1, -20);
      ctx.lineTo(8, -32);
      ctx.stroke();

      ctx.restore();

      animationFrameId = requestAnimationFrame(updateAndRender);
    };

    updateAndRender();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        pointerEvents: 'none', 
        zIndex: 9999,          
      }}
    />
  );
};

// ==========================================
// DATA STRUCTURE INTERFACES & ARRAYS
// ==========================================
interface AnimalAnimation {
  emoji: string;
  name: string;
  active: boolean;
}

const technicalSkills = [
  { name: "Python", level: 95, animal: "🐍", animalName: "Python Snake", color: "#4CAF50" },
  { name: "Machine Learning", level: 90, animal: "🦁", animalName: "Jungle Lion", color: "#8BC34A" },
  { name: "Deep Learning", level: 88, animal: "🦅", animalName: "Forest Eagle", color: "#66BB6A" },
  { name: "Generative AI", level: 85, animal: "🦋", animalName: "Mystical Butterfly", color: "#AED581" },
  { name: "NLP", level: 87, animal: "🦜", animalName: "Talking Parrot", color: "#81C784" },
  { name: "TensorFlow", level: 85, animal: "🐻", animalName: "Mighty Bear", color: "#A5D6A7" },
  { name: "RAG", level: 88, animal: "🦉", animalName: "Wise Owl", color: "#C8E6C9" },
  { name: "NRDBMS(MongoDB)", level: 82, animal: "🍃", animalName: "Leaf", color: "#43A047" },
  { name: "Pygame", level: 80, animal: "🐸", animalName: "Leaping Frog", color: "#2E7D32" },
  { name: "Git", level: 88, animal: "🐱", animalName: "Walking Cat", color: "#388E3C" },
  { name: "Power BI & Excel & RDBMS(SQL, Oracle)", level: 78, animal: "🪼", animalName: "Posiedon", color: "#66ac6b" },
];

const roleSkills = [
  { title: "AI System Design", desc: "Architecting end-to-end AI solutions", animal: "🐺", animalName: "Alpha Wolf" },
  { title: "Model Training & Evaluation", desc: "Hyperparameter optimization & metrics", animal: "🐆", animalName: "Fast Leopard" },
  { title: "Feature Engineering", desc: "Advanced feature transformation", animal: "🦎", animalName: "Adaptive Chameleon" },
  { title: "ML Pipelines", desc: "Automated data to deployment workflows", animal: "🐜", animalName: "Ant Colony" },
  { title: "Intelligent Game AI", desc: "Adaptive agents with reinforcement learning", animal: "🐊", animalName: "Stealth Croc" },
  { title: "Predictive Analytics", desc: "Forecasting with statistical models", animal: "🦇", animalName: "Echo Bat" },
];

// ==========================================
// MAIN SKILLS JUNGLE COMPONENT
// ==========================================
export function Skills() {
  const [activeTab, setActiveTab] = useState<"technical" | "roles">("technical");
  const [animalAnim, setAnimalAnim] = useState<AnimalAnimation>({ emoji: "", name: "", active: false });
  const [fireflies, setFireflies] = useState<Array<{ id: number; x: number; y: number; delay: number; size: number }>>([]);
  const [leaves, setLeaves] = useState<Array<{ id: number; x: number; delay: number; duration: number; type: string }>>([]);

  useEffect(() => {
    const ff = Array.from({ length: 35 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      delay: Math.random() * 6,
      size: 2 + Math.random() * 4,
    }));
    setFireflies(ff);

    const lf = Array.from({ length: 12 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      delay: Math.random() * 8,
      duration: 6 + Math.random() * 6,
      type: ["🍃", "🍂", "🌿", "🍁"][Math.floor(Math.random() * 4)],
    }));
    setLeaves(lf);
  }, []);

  const triggerAnimal = useCallback((emoji: string, name: string) => {
    if (animalAnim.active) return;
    setAnimalAnim({ emoji, name, active: true });
    setTimeout(() => {
      setAnimalAnim({ emoji: "", name: "", active: false });
    }, 2800);
  }, [animalAnim.active]);

  return (
    <div className="min-h-screen relative overflow-hidden" style={{ background: "linear-gradient(180deg, #0a1a0a 0%, #0d2818 30%, #0a1f0a 60%, #061208 100%)" }}>
      
      <SkillButterfly />

      {/* Deep forest fog */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div style={{
          position: "absolute", bottom: 0, left: 0, right: 0, height: "40%",
          background: "linear-gradient(0deg, rgba(20,80,30,0.3) 0%, transparent 100%)",
        }} />
        <div style={{
          position: "absolute", top: 0, left: 0, right: 0, height: "30%",
          background: "linear-gradient(180deg, rgba(0,0,0,0.6) 0%, transparent 100%)",
        }} />
      </div>

      {/* Fireflies */}
      <div className="fixed inset-0 pointer-events-none z-[1]">
        {fireflies.map((f) => (
          <div
            key={f.id}
            className="absolute rounded-full"
            style={{
              left: `${f.x}%`,
              top: `${f.y}%`,
              width: `${f.size}px`,
              height: `${f.size}px`,
              background: "radial-gradient(circle, #a0ff50 0%, #60ff20 40%, transparent 70%)",
              boxShadow: `0 0 ${f.size * 3}px ${f.size}px rgba(160,255,80,0.4)`,
              animation: `fireflyFloat ${3 + f.delay}s ease-in-out infinite`,
              animationDelay: `${f.delay}s`,
            }}
          />
        ))}
      </div>

      {/* Falling leaves */}
      <div className="fixed inset-0 pointer-events-none z-[1] overflow-hidden">
        {leaves.map((l) => (
          <div
            key={l.id}
            className="absolute"
            style={{
              left: `${l.x}%`,
              top: "-5%",
              fontSize: "20px",
              animation: `leafFall ${l.duration}s linear infinite`,
              animationDelay: `${l.delay}s`,
              opacity: 0.6,
            }}
          >
            {l.type}
          </div>
        ))}
      </div>

      {/* Left vines */}
      <div className="fixed left-0 top-0 bottom-0 w-16 pointer-events-none z-[2] hidden lg:block" style={{
        background: "linear-gradient(90deg, rgba(10,30,10,0.8) 0%, transparent 100%)",
      }}>
        <div className="h-full flex flex-col justify-around items-center opacity-60 text-2xl">
          <span style={{ animation: "vineGrow 3s ease-in-out infinite" }}>🌿</span>
          <span style={{ animation: "vineGrow 3s ease-in-out infinite 0.5s" }}>🍃</span>
          <span style={{ animation: "vineGrow 3s ease-in-out infinite 1s" }}>🌱</span>
          <span style={{ animation: "vineGrow 3s ease-in-out infinite 1.5s" }}>🌿</span>
          <span style={{ animation: "vineGrow 3s ease-in-out infinite 2s" }}>🍂</span>
        </div>
      </div>

      {/* Right vines */}
      <div className="fixed right-0 top-0 bottom-0 w-16 pointer-events-none z-[2] hidden lg:block" style={{
        background: "linear-gradient(-90deg, rgba(10,30,10,0.8) 0%, transparent 100%)",
      }}>
        <div className="h-full flex flex-col justify-around items-center opacity-60 text-2xl">
          <span style={{ animation: "vineGrow 3s ease-in-out infinite 0.3s" }}>🌿</span>
          <span style={{ animation: "vineGrow 3s ease-in-out infinite 0.8s" }}>🍃</span>
          <span style={{ animation: "vineGrow 3s ease-in-out infinite 1.3s" }}>🌱</span>
          <span style={{ animation: "vineGrow 3s ease-in-out infinite 1.8s" }}>🌿</span>
          <span style={{ animation: "vineGrow 3s ease-in-out infinite 2.3s" }}>🍂</span>
        </div>
      </div>

      {/* Ground forest floor */}
      <div className="fixed bottom-0 left-0 right-0 h-20 pointer-events-none z-[2]" style={{
        background: "linear-gradient(0deg, rgba(10,30,10,0.9) 0%, rgba(15,40,15,0.4) 50%, transparent 100%)",
      }}>
        <div className="absolute bottom-2 left-0 right-0 flex justify-around text-xl opacity-40">
          <span>🌱</span><span>🍄</span><span>🌱</span><span>🪨</span><span>🌱</span><span>🍄</span><span>🌱</span><span>🪨</span><span>🌱</span>
        </div>
      </div>

      {/* Animal animation overlay */}
      {animalAnim.active && (
        <div className="fixed inset-0 z-[100] pointer-events-none flex items-center justify-center">
          <div className="absolute inset-0 bg-black/40" style={{ animation: "fade-in 0.3s ease-out" }} />
          <div className="relative" style={{ animation: "animalCross 2.5s ease-in-out forwards" }}>
            <span
              className="block"
              style={{
                fontSize: "clamp(100px, 20vw, 200px)",
                filter: "drop-shadow(0 0 40px rgba(100,255,50,0.6))",
                animation: "animalBounce 0.4s ease-in-out infinite",
              }}
            >
              {animalAnim.emoji}
            </span>
          </div>
          <div className="absolute bottom-[20%] left-1/2 -translate-x-1/2" style={{ animation: "fade-in 0.5s ease-out 0.3s both" }}>
            <div className="px-8 py-3 rounded-xl text-center" style={{
              background: "rgba(10,30,10,0.9)",
              border: "2px solid rgba(100,255,50,0.4)",
              boxShadow: "0 0 30px rgba(100,255,50,0.2)",
            }}>
              <p className="text-2xl md:text-3xl font-bold" style={{ color: "#7CFC00", fontFamily: "'Bebas Neue', sans-serif", letterSpacing: "3px" }}>
                {animalAnim.name}
              </p>
              <p className="text-xs mt-1" style={{ color: "rgba(160,255,80,0.7)" }}>Spirit Animal Summoned</p>
            </div>
          </div>
        </div>
      )}

      {/* Hero section */}
      <div className="relative z-10 pt-24 pb-10 px-6 md:px-16 max-w-[1400px] mx-auto">
        <div className="flex items-center gap-3 mb-4" style={{ animation: "slide-up 0.7s ease-out" }}>
          <div className="w-8 h-5 rounded flex items-center justify-center" style={{ background: "linear-gradient(135deg, #2E7D32, #66BB6A)" }}>
            <span className="text-white text-[9px] font-black">🌲</span>
          </div>
          <span className="text-xs tracking-[0.25em] uppercase font-bold" style={{ color: "#66BB6A" }}>
            T H E &nbsp; J U N G L E &nbsp; O F &nbsp; S K I L L S
          </span>
        </div>

        <h1
          className="font-bebas tracking-wider"
          style={{
            fontSize: "clamp(48px, 10vw, 120px)",
            lineHeight: 1,
            background: "linear-gradient(135deg, #7CFC00, #32CD32, #228B22, #ADFF2F)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            filter: "drop-shadow(0 0 20px rgba(50,205,50,0.3))",
            animation: "slide-up 0.7s ease-out 0.15s both",
          }}
        >
          Welcome to the jungle of skills
        </h1>

        <p className="mt-3 text-sm md:text-base max-w-xl" style={{ color: "rgba(160,255,80,0.6)", animation: "slide-up 0.7s ease-out 0.3s both" }}>
          Every skill is a creature in this jungle — click them to summon their spirit animal 🌿
        </p>

        <div className="flex items-center gap-4 mt-5 flex-wrap" style={{ animation: "slide-up 0.7s ease-out 0.4s both" }}>
          <span className="text-sm font-bold" style={{ color: "#7CFC00" }}>11 Skills</span>
          <span style={{ color: "rgba(100,200,50,0.4)" }}>•</span>
          <span className="text-sm font-bold" style={{ color: "#7CFC00" }}>6 Roles</span>
          <span style={{ color: "rgba(100,200,50,0.4)" }}>•</span>
          <div className="px-3 py-1 rounded text-xs font-bold" style={{
            background: "rgba(50,205,50,0.15)",
            border: "1px solid rgba(50,205,50,0.3)",
            color: "#7CFC00",
          }}>
            🌟 Advanced Level
          </div>
        </div>

        <div
          className="mt-6 inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm"
          style={{
            background: "rgba(50,205,50,0.1)",
            border: "1px solid rgba(50,205,50,0.2)",
            color: "#7CFC00",
            animation: "pulse-green 2s ease-in-out infinite",
          }}
        >
          <span style={{ animation: "animalBounce 1s ease-in-out infinite" }}>🦘</span>
          Click any skill to summon its spirit animal!
        </div>
      </div>

      {/* Tab navigation */}
      <div className="relative z-10 px-6 md:px-16 max-w-[1400px] mx-auto">
        <div className="flex gap-8 mb-10" style={{ borderBottom: "2px solid rgba(50,205,50,0.15)" }}>
          <button
            onClick={() => setActiveTab("technical")}
            className="pb-4 text-sm font-bold transition-all duration-300 cursor-pointer relative"
            style={{
              color: activeTab === "technical" ? "#7CFC00" : "rgba(160,255,80,0.4)",
              borderBottom: activeTab === "technical" ? "3px solid #32CD32" : "3px solid transparent",
            }}
          >
            🐾 The Predators (Technical)
          </button>
          <button
            onClick={() => setActiveTab("roles")}
            className="pb-4 text-sm font-bold transition-all duration-300 cursor-pointer relative"
            style={{
              color: activeTab === "roles" ? "#7CFC00" : "rgba(160,255,80,0.4)",
              borderBottom: activeTab === "roles" ? "3px solid #32CD32" : "3px solid transparent",
            }}
          >
            🐺 The Pack Hunters (Roles)
          </button>
        </div>

        {/* Technical skills grid */}
        {activeTab === "technical" && (
          <div className="grid md:grid-cols-2 gap-4 pb-32">
            {technicalSkills.map((skill, i) => (
              <div
                key={skill.name}
                onClick={() => triggerAnimal(skill.animal, skill.animalName)}
                className="group cursor-pointer relative overflow-hidden rounded-xl transition-all duration-500"
                style={{
                  background: "linear-gradient(135deg, rgba(15,40,15,0.8) 0%, rgba(10,30,10,0.9) 100%)",
                  border: "1px solid rgba(50,205,50,0.15)",
                  animation: `slide-up 0.5s ease-out ${i * 0.07}s both`,
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLDivElement).style.border = "1px solid rgba(50,205,50,0.5)";
                  (e.currentTarget as HTMLDivElement).style.boxShadow = "0 0 30px rgba(50,205,50,0.15), inset 0 0 30px rgba(50,205,50,0.05)";
                  (e.currentTarget as HTMLDivElement).style.transform = "translateY(-3px) scale(1.02)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLDivElement).style.border = "1px solid rgba(50,205,50,0.15)";
                  (e.currentTarget as HTMLDivElement).style.boxShadow = "none";
                  (e.currentTarget as HTMLDivElement).style.transform = "translateY(0) scale(1)";
                }}
              >
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{
                  background: "radial-gradient(circle at 50% 50%, rgba(50,205,50,0.08) 0%, transparent 70%)",
                }} />

                <div className="relative p-5">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-4">
                      <div
                        className="w-14 h-14 rounded-xl flex items-center justify-center text-3xl transition-all duration-500 group-hover:scale-125 group-hover:rotate-6"
                        style={{
                          background: "rgba(50,205,50,0.1)",
                          border: "1px solid rgba(50,205,50,0.2)",
                          boxShadow: "0 0 15px rgba(50,205,50,0.1)",
                        }}
                      >
                        {skill.animal}
                      </div>
                      <div>
                        <span className="text-white font-bold text-base block transition-colors duration-300 group-hover:text-[#7CFC00]">
                          {skill.name}
                        </span>
                        <span className="text-xs block mt-0.5" style={{ color: "rgba(160,255,80,0.4)" }}>
                          {skill.animalName}
                        </span>
                      </div>
                    </div>
                    <span className="text-lg font-black" style={{ color: "#7CFC00" }}>
                      {skill.level}%
                    </span>
                  </div>

                  <div className="w-full h-3 rounded-full overflow-hidden" style={{ background: "rgba(50,205,50,0.1)" }}>
                    <div
                      className="h-full rounded-full relative overflow-hidden"
                      style={{
                        width: `${skill.level}%`,
                        background: `linear-gradient(90deg, #1B5E20, #2E7D32, #43A047, ${skill.color})`,
                        animation: `jungleGrow 1.5s ease-out ${i * 0.1}s both`,
                        boxShadow: `0 0 10px rgba(50,205,50,0.4)`,
                      }}
                    >
                      <div
                        className="absolute inset-0"
                        style={{
                          background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.15), transparent)",
                          animation: "jungleShimmer 2s linear infinite",
                        }}
                      />
                    </div>
                  </div>

                  <p className="text-[10px] mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ color: "rgba(160,255,80,0.5)" }}>
                    🐾 Click to summon {skill.animalName}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Role based skills grid */}
        {activeTab === "roles" && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 pb-32">
            {roleSkills.map((skill, i) => (
              <div
                key={skill.title}
                onClick={() => triggerAnimal(skill.animal, skill.animalName)}
                className="group cursor-pointer relative overflow-hidden rounded-xl transition-all duration-500"
                style={{
                  background: "linear-gradient(180deg, rgba(15,40,15,0.7) 0%, rgba(10,25,10,0.9) 100%)",
                  border: "1px solid rgba(50,205,50,0.12)",
                  animation: `slide-up 0.5s ease-out ${i * 0.1}s both`,
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLDivElement).style.border = "1px solid rgba(50,205,50,0.5)";
                  (e.currentTarget as HTMLDivElement).style.boxShadow = "0 0 40px rgba(50,205,50,0.15)";
                  (e.currentTarget as HTMLDivElement).style.transform = "translateY(-5px)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLDivElement).style.border = "1px solid rgba(50,205,50,0.12)";
                  (e.currentTarget as HTMLDivElement).style.boxShadow = "none";
                  (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)";
                }}
              >
                <div className="h-1 w-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{
                  background: "linear-gradient(90deg, transparent, #32CD32, transparent)",
                }} />

                <div className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <span
                      className="text-5xl block transition-all duration-500 group-hover:scale-125"
                      style={{ filter: "drop-shadow(0 0 10px rgba(50,205,50,0.3))" }}
                    >
                      {skill.animal}
                    </span>
                    <span className="text-xs font-bold px-2 py-1 rounded" style={{
                      color: "#7CFC00",
                      background: "rgba(50,205,50,0.1)",
                    }}>
                      {skill.animalName}
                    </span>
                  </div>

                  <h3 className="text-white font-bold text-lg mb-2 transition-colors duration-300 group-hover:text-[#7CFC00]">
                    {skill.title}
                  </h3>
                  <p className="text-sm leading-relaxed" style={{ color: "rgba(160,255,80,0.5)" }}>
                    {skill.desc}
                  </p>

                  {/* Bottom vine line */}
                  <div className="mt-5 h-[2px] rounded-full transition-all duration-500 origin-left scale-x-0 group-hover:scale-x-100" style={{
                    background: "linear-gradient(90deg, #1B5E20, #32CD32, #7CFC00)",
                    boxShadow: "0 0 8px rgba(50,205,50,0.4)",
                  }} />

                  <p className="text-[10px] mt-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ color: "rgba(160,255,80,0.4)" }}>
                    🐾 Click to summon
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}