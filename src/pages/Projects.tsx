import { useState, useEffect } from "react";
import { Fight3D } from "../components/Fight3D";

interface Ember {
  id: number;
  x: number;
  delay: number;
  dur: number;
  size: number;
}

interface PubgProject {
  title: string;
  desc: string;
  tags: string[];
  rarity: string;
  rarityColor: string;
  match: number;
  badge: string;
  badgeName: string;
  animType: string;
  href: string;
}

const PROJECTS: PubgProject[] = [
  {
    title: "Deepseek Local RAG Agent",
    desc: "A RAG Based agent Run completly on your system without API, Huge connections and GPU FREE.",
    tags: ["Python", "Pygame", "Deep Q-Learning", "Neural Networks"],
    rarity: "LEGENDARY",
    rarityColor: "#F2A900",
    match: 98,
    badge: "💣",
    badgeName: "FRAG GRENADE",
    animType: "grenade",
    href: "https://github.com/Divyanshu-sharma-coder/Advanced-AI-Agent-/tree/main/DeepSeek%20Local%20RAG%20Agent",
  },
  {
    title: "CRAG (Correactive RAG Agent)",
    desc: "A Context Aware RAG System that validates, filters, and reasons over retrived information before generating Answers",
    tags: ["Python", "Scikit-learn", "TensorFlow", "Power BI"],
    rarity: "EPIC",
    rarityColor: "#9B59B6",
    match: 96,
    badge: "💨",
    badgeName: "SMOKE GRENADE",
    animType: "smoke",
    href: "https://github.com/Divyanshu-sharma-coder/Advanced-AI-Agent-/tree/main/Correactive%20RAG%20(CRAG)",
  },
  {
    title: "AI System Architect Agent",
    desc: "An autonomous agent that designs and optimizes complex AI system architectures based on high-level requirements using advanced reasoning and planning capabilities.",
    tags: ["NLP", "OpenAI API", "Transformers", "FastAPI"],
    rarity: "LEGENDARY",
    rarityColor: "#F2A900",
    match: 95,
    badge: "🔫",
    badgeName: "M416 ASSAULT RIFLE",
    animType: "gunfire",
    href: "https://github.com/Divyanshu-sharma-coder/Advanced-AI-Agent-/tree/main/AI%20System%20Architect%20Agent",
  },
  {
    title: "Github MCP Agent",
    desc: "An autonomous agent that manages and optimizes GitHub repositories by automating tasks like issue triaging, pull request reviews, and project organization using AI-driven insights.",
    tags: ["Python", "MLflow", "Docker", "Git"],
    rarity: "EPIC",
    rarityColor: "#9B59B6",
    match: 97,
    badge: "🚗",
    badgeName: "UAZ VEHICLE",
    animType: "vehicle",
    href: "https://github.com/Divyanshu-sharma-coder/Advanced-AI-Agent-/tree/main/GITHUB%20MCP%20AGENT",
  },
  {
    title: "Multimodel AI Coding Agent Team",
    desc: "A team of specialized AI agents that collaborate to solve complex coding problems by leveraging their unique strengths in areas like algorithm design, code optimization, and debugging.",
    tags: ["YOLOv8", "OpenCV", "TensorFlow", "Python"],
    rarity: "RARE",
    rarityColor: "#3498DB",
    match: 94,
    badge: "🎯",
    badgeName: "8X SCOPE",
    animType: "scope",
    href: "https://github.com/Divyanshu-sharma-coder/Advanced-AI-Agent-/tree/main/Multimodel%20AI%20Coding%20Agent%20Team",
  },
  {
    title: "Multimodel UI/UX Feedback Agent Team(NaNo Banana Powered)",
    desc: "A Powerful multi-agent team that analyze landing page designs, gives expert UI/UX feedback and automatically Generates imporved designs ising Google Gemini 2.5 Flash",
    tags: ["OpenAI API", "Google Gemini", "React", "Python"],
    rarity: "LEGENDARY",
    rarityColor: "#F2A900",
    match: 93,
    badge: "📦",
    badgeName: "AIRDROP CRATE",
    animType: "airdrop",
    href: "https://github.com/Divyanshu-sharma-coder/Advanced-AI-Agent-/tree/main/MultiModel%20UIUX%20Feedback%20Agent%20Team%20With%20Nano%20Banana",
  },
  {
    title: "AI Meeting Agent",
    desc: "Before stepping into any crucial meeting. it analyze context, gather intelligence, extracts insight, and crafts a winning strategy",
    tags: ["Python", "XGBoost", "SHAP", "Flask"],
    rarity: "EPIC",
    rarityColor: "#9B59B6",
    match: 92,
    badge: "💊",
    badgeName: "MED KIT",
    animType: "medkit",
    href: "https://github.com/Divyanshu-sharma-coder/Advanced-AI-Agent-/tree/main/AI%20Meeting%20Agent",
  },
  {
    title: "Pygame 3D AI",
    desc: "A 3D AI agent built using Pygame that can navigate complex environments, learn from interactions, and adapt its behavior over time using deep reinforcement learning techniques.",
    tags: ["Python", "LSTM", "Alpaca API", "NLP"],
    rarity: "RARE",
    rarityColor: "#3498DB",
    match: 91,
    badge: "🍳",
    badgeName: "THE PAN",
    animType: "pan",
    href: "https://github.com/Divyanshu-sharma-coder/Advanced-AI-Agent-/tree/main/PYGAME%203D%20AI",
  },
];

const ANIM_DURATION_MS = 2800;

export function Projects() {
  const [embers, setEmbers] = useState<Ember[]>([]);
  const [activeAnim, setActiveAnim] = useState<string | null>(null);
  const [animBadge, setAnimBadge] = useState({ emoji: "", name: "" });

  useEffect(() => {
    const e: Ember[] = Array.from({ length: 25 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      delay: Math.random() * 5,
      dur: 3 + Math.random() * 4,
      size: 2 + Math.random() * 3,
    }));
    setEmbers(e);
  }, []);

  const triggerAnim = (type: string, emoji: string, name: string, href?: string) => {
    if (activeAnim) return;
    setActiveAnim(type);
    setAnimBadge({ emoji, name });
    setTimeout(() => {
      setActiveAnim(null);
      setAnimBadge({ emoji: "", name: "" });
      if (href) {
        // Open after the animation in a new tab only.
        const opened = window.open(href, "_blank");
        if (opened) {
          opened.opener = null;
        }
      }
    }, ANIM_DURATION_MS);
  };

  return (
    <div
      className="min-h-screen relative overflow-hidden"
      style={{
        background: "linear-gradient(180deg, #1a1a0e 0%, #12120a 30%, #0d0d06 60%, #080804 100%)",
        fontFamily: "'Bebas Neue', 'Arial Black', sans-serif",
      }}
    >
      {/* Camo pattern overlay */}
      <div
        className="fixed inset-0 pointer-events-none z-0 opacity-[0.03]"
        style={{
          backgroundImage: `repeating-conic-gradient(rgba(200,180,100,0.3) 0% 25%, transparent 0% 50%)`,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Scanlines */}
      <div
        className="fixed inset-0 pointer-events-none z-[1] opacity-[0.04]"
        style={{
          backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.03) 2px, rgba(255,255,255,0.03) 4px)",
        }}
      />

      {/* Rising embers */}
      <div className="fixed inset-0 pointer-events-none z-[2]">
        {embers.map((e) => (
          <div
            key={e.id}
            className="absolute rounded-full"
            style={{
              left: `${e.x}%`,
              bottom: "-10px",
              width: `${e.size}px`,
              height: `${e.size}px`,
              background: `radial-gradient(circle, #F2A900, #FF6B00, transparent)`,
              boxShadow: `0 0 ${e.size * 2}px rgba(242,169,0,0.5)`,
              animation: `pubgEmberRise ${e.dur}s linear infinite`,
              animationDelay: `${e.delay}s`,
            }}
          />
        ))}
      </div>

      {/* Corner HUD brackets */}
      <div className="fixed top-24 left-6 pointer-events-none z-[3] opacity-30 hidden md:block">
        <div style={{ borderLeft: "2px solid #F2A900", borderTop: "2px solid #F2A900", width: 30, height: 30 }} />
      </div>
      <div className="fixed top-24 right-6 pointer-events-none z-[3] opacity-30 hidden md:block">
        <div style={{ borderRight: "2px solid #F2A900", borderTop: "2px solid #F2A900", width: 30, height: 30 }} />
      </div>
      <div className="fixed bottom-6 left-6 pointer-events-none z-[3] opacity-30 hidden md:block">
        <div style={{ borderLeft: "2px solid #F2A900", borderBottom: "2px solid #F2A900", width: 30, height: 30 }} />
      </div>
      <div className="fixed bottom-6 right-6 pointer-events-none z-[3] opacity-30 hidden md:block">
        <div style={{ borderRight: "2px solid #F2A900", borderBottom: "2px solid #F2A900", width: 30, height: 30 }} />
      </div>

      {/* Center dot (you) */}
      <div className="hidden lg:block relative -z-50" />

      {/* Bottom HUD bar */}
      <div className="fixed bottom-0 left-0 right-0 z-[5] pointer-events-none hidden sm:block">
        <div className="flex items-center justify-between px-4 sm:px-6 py-3" style={{ background: "linear-gradient(0deg, rgba(10,10,5,0.95), transparent)" }}>
          <div className="flex items-center gap-3 sm:gap-6">
            <div className="flex items-center gap-2">
              <span style={{ color: "#F2A900", fontSize: 12, fontFamily: "'Bebas Neue'" }}>🎯 KILLS</span>
              <span className="font-bold text-lg" style={{ color: "#F2A900", fontFamily: "'Bebas Neue'", letterSpacing: 2 }}>08</span>
            </div>
            <div className="flex items-center gap-2">
              <span style={{ color: "rgba(242,169,0,0.6)", fontSize: 12, fontFamily: "'Bebas Neue'" }}>👥 ALIVE</span>
              <span className="font-bold text-lg" style={{ color: "rgba(242,169,0,0.8)", fontFamily: "'Bebas Neue'", letterSpacing: 2 }}>24</span>
            </div>
          </div>
          <div className="text-center">
            <span className="font-bold text-xl tracking-[6px]" style={{ color: "#F2A900", fontFamily: "'Bebas Neue'" }}>
              PUBG
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span style={{ color: "#FF6B00", fontSize: 12, fontFamily: "'Bebas Neue'" }}>⏱️ ZONE</span>
            <span className="font-bold text-lg" style={{ color: "#FF6B00", fontFamily: "'Bebas Neue'", letterSpacing: 2 }}>2:47</span>
          </div>
        </div>
      </div>

      {/* Ammo counter */}
      <div className="fixed bottom-16 right-6 z-[5] pointer-events-none hidden lg:block">
        <div className="text-right" style={{ fontFamily: "'Bebas Neue'" }}>
          <div className="text-xs tracking-[3px]" style={{ color: "rgba(242,169,0,0.5)" }}>AMMO</div>
          <div className="text-3xl font-bold tracking-[4px]" style={{ color: "#F2A900" }}>
            <span>30</span>
            <span style={{ color: "rgba(242,169,0,0.3)" }}> / 90</span>
          </div>
        </div>
      </div>

      {/* Animation overlay */}
      {activeAnim && (
        <div className="fixed inset-0 z-[200] pointer-events-none flex items-center justify-center">
          {/* Dark flash */}
          <div className="absolute inset-0" style={{ background: "rgba(0,0,0,0.6)", animation: "pubgFlashIn 0.3s ease-out" }} />

          {/* GRENADE EXPLOSION */}
          {activeAnim === "grenade" && (
            <div className="relative flex items-center justify-center">
              {/* Shockwave rings */}
              <div className="absolute w-[400px] h-[400px] rounded-full" style={{ border: "3px solid rgba(255,100,0,0.6)", animation: "pubgShockwave 1s ease-out forwards" }} />
              <div className="absolute w-[300px] h-[300px] rounded-full" style={{ border: "2px solid rgba(255,200,0,0.4)", animation: "pubgShockwave 1.2s ease-out 0.2s forwards" }} />
              {/* Fireball */}
              <div className="absolute w-48 h-48 rounded-full" style={{ background: "radial-gradient(circle, #fff 0%, #FFD700 20%, #FF6B00 50%, #FF0000 70%, transparent 100%)", animation: "pubgExplode 1.5s ease-out forwards", boxShadow: "0 0 100px 50px rgba(255,100,0,0.5)" }} />
              {/* Flying debris */}
              {Array.from({ length: 12 }).map((_, i) => (
                <div
                  key={i}
                  className="absolute w-3 h-3 rounded-sm"
                  style={{
                    background: i % 2 === 0 ? "#555" : "#F2A900",
                    animation: `pubgDebris 1.5s ease-out forwards`,
                    animationDelay: `${i * 0.05}s`,
                    transform: `rotate(${i * 30}deg) translateX(20px)`,
                  }}
                />
              ))}
              {/* Grenade emoji */}
              <span className="relative text-[80px] z-10" style={{ animation: "pubgBounceIn 0.5s ease-out", filter: "drop-shadow(0 0 30px rgba(255,100,0,0.8))" }}>💣</span>
            </div>
          )}

          {/* SMOKE GRENADE */}
          {activeAnim === "smoke" && (
            <div className="absolute inset-0 flex items-center justify-center">
              {Array.from({ length: 40 }).map((_, i) => (
                <div
                  key={i}
                  className="absolute rounded-full"
                  style={{
                    width: `${40 + Math.random() * 120}px`,
                    height: `${40 + Math.random() * 120}px`,
                    background: `radial-gradient(circle, rgba(200,200,200,${0.3 + Math.random() * 0.4}), transparent)`,
                    left: `${20 + Math.random() * 60}%`,
                    top: `${20 + Math.random() * 60}%`,
                    animation: `pubgSmokeExpand ${1 + Math.random() * 2}s ease-out forwards`,
                    animationDelay: `${Math.random() * 0.8}s`,
                  }}
                />
              ))}
              <span className="relative text-[80px] z-10" style={{ animation: "pubgBounceIn 0.5s ease-out", filter: "drop-shadow(0 0 30px rgba(200,200,200,0.8))" }}>💨</span>
            </div>
          )}

          {/* Gunfire and glass break */}
          {activeAnim === "gunfire" && (
            <div className="absolute inset-0 flex items-center justify-center">
              {/* Muzzle flash */}
              <div className="absolute left-[10%] top-1/2 -translate-y-1/2" style={{ animation: "pubgMuzzleFlash 0.15s ease-out infinite" }}>
                <div className="w-20 h-20 rounded-full" style={{ background: "radial-gradient(circle, #fff, #FFD700, transparent)", boxShadow: "0 0 40px 20px rgba(255,200,0,0.6)" }} />
              </div>
              {/* Bullet holes */}
              {Array.from({ length: 8 }).map((_, i) => (
                <div
                  key={i}
                  className="absolute w-4 h-4 rounded-full"
                  style={{
                    background: "radial-gradient(circle, #333 30%, transparent 70%)",
                    boxShadow: "0 0 4px rgba(0,0,0,0.8), inset 0 0 3px rgba(255,255,255,0.2)",
                    left: `${30 + Math.random() * 40}%`,
                    top: `${20 + Math.random() * 60}%`,
                    animation: `pubgBulletHole 0.3s ease-out forwards`,
                    animationDelay: `${i * 0.15}s`,
                    opacity: 0,
                  }}
                />
              ))}
              {/* Glass crack SVG overlay */}
              <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none" style={{ animation: "pubgGlassCrack 0.5s ease-out 0.3s forwards", opacity: 0 }}>
                <line x1="50" y1="50" x2="20" y2="10" stroke="rgba(255,255,255,0.6)" strokeWidth="0.3" />
                <line x1="50" y1="50" x2="80" y2="15" stroke="rgba(255,255,255,0.5)" strokeWidth="0.2" />
                <line x1="50" y1="50" x2="10" y2="60" stroke="rgba(255,255,255,0.4)" strokeWidth="0.3" />
                <line x1="50" y1="50" x2="90" y2="70" stroke="rgba(255,255,255,0.5)" strokeWidth="0.2" />
                <line x1="50" y1="50" x2="30" y2="90" stroke="rgba(255,255,255,0.4)" strokeWidth="0.3" />
                <line x1="50" y1="50" x2="70" y2="85" stroke="rgba(255,255,255,0.5)" strokeWidth="0.2" />
                <line x1="50" y1="50" x2="5" y2="30" stroke="rgba(255,255,255,0.3)" strokeWidth="0.2" />
                <line x1="50" y1="50" x2="95" y2="40" stroke="rgba(255,255,255,0.4)" strokeWidth="0.2" />
              </svg>
              <span className="relative text-[80px] z-10" style={{ animation: "pubgGunRecoil 0.15s ease-out infinite", filter: "drop-shadow(0 0 30px rgba(255,200,0,0.8))" }}>🔫</span>
            </div>
          )}

          {/* VEHICLE */}
          {activeAnim === "vehicle" && (
            <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
              <div style={{ animation: "pubgVehicleDrive 2s ease-in-out forwards" }}>
                <span className="text-[100px]" style={{ filter: "drop-shadow(0 0 20px rgba(242,169,0,0.5))" }}>🚗</span>
              </div>
              {/* Dust trail */}
              {Array.from({ length: 15 }).map((_, i) => (
                <div
                  key={i}
                  className="absolute rounded-full"
                  style={{
                    width: `${20 + Math.random() * 30}px`,
                    height: `${20 + Math.random() * 30}px`,
                    background: `rgba(180,150,100,${0.2 + Math.random() * 0.3})`,
                    bottom: `${40 + Math.random() * 20}%`,
                    animation: `pubgDust 1.5s ease-out forwards`,
                    animationDelay: `${0.5 + i * 0.1}s`,
                    opacity: 0,
                  }}
                />
              ))}
            </div>
          )}

          {/* SCOPE */}
          {activeAnim === "scope" && (
            <div className="absolute inset-0 flex items-center justify-center" style={{ animation: "pubgScopeZoom 1s ease-out forwards" }}>
              {/* Scope overlay */}
              <div className="absolute inset-0" style={{ background: "radial-gradient(circle, transparent 25%, rgba(0,0,0,0.95) 45%)" }} />
              {/* Crosshairs */}
              <div className="absolute w-[1px] h-full" style={{ background: "rgba(242,169,0,0.5)", left: "50%" }} />
              <div className="absolute h-[1px] w-full" style={{ background: "rgba(242,169,0,0.5)", top: "50%" }} />
              {/* Range circles */}
              <div className="absolute w-40 h-40 rounded-full" style={{ border: "1px solid rgba(242,169,0,0.3)" }} />
              <div className="absolute w-60 h-60 rounded-full" style={{ border: "1px solid rgba(242,169,0,0.2)" }} />
              {/* Center reticle */}
              <div className="absolute w-3 h-3 rounded-full" style={{ border: "2px solid #F2A900" }} />
              {/* Sweep */}
              <div className="absolute w-60 h-60 rounded-full overflow-hidden">
                <div className="absolute top-1/2 left-1/2 w-1/2 h-[1px] origin-left" style={{ background: "linear-gradient(90deg, rgba(242,169,0,0.6), transparent)", animation: "pubgRadarSweep 2s linear infinite" }} />
              </div>
              {/* Range data */}
              <div className="absolute bottom-[35%] right-[30%] text-right" style={{ fontFamily: "'Bebas Neue'", color: "#F2A900" }}>
                <div className="text-sm tracking-[3px]">RANGE</div>
                <div className="text-2xl tracking-[4px]">342M</div>
              </div>
              <span className="relative text-[80px] z-10" style={{ filter: "drop-shadow(0 0 30px rgba(242,169,0,0.5))" }}>🎯</span>
            </div>
          )}

          {/* AIRDROP */}
          {activeAnim === "airdrop" && (
            <div className="absolute inset-0 overflow-hidden">
              {/* Plane */}
              <div className="absolute top-[15%]" style={{ animation: "pubgPlaneFly 2s linear forwards" }}>
                <span className="text-[60px]">✈️</span>
              </div>
              {/* Parachute and crate dropping */}
              <div className="absolute left-1/2 -translate-x-1/2" style={{ animation: "pubgCrateDrop 2s ease-in forwards", animationDelay: "0.6s", top: "-100px", opacity: 0 }}>
                <div className="text-center">
                  <span className="text-[40px]">🪂</span>
                  <br />
                  <span className="text-[70px]" style={{ filter: "drop-shadow(0 0 30px rgba(242,169,0,0.6))" }}>📦</span>
                </div>
              </div>
              {/* Smoke at landing */}
              {Array.from({ length: 6 }).map((_, i) => (
                <div
                  key={i}
                  className="absolute rounded-full"
                  style={{
                    width: "60px",
                    height: "60px",
                    background: "rgba(200,200,200,0.3)",
                    bottom: "30%",
                    left: `${40 + (i - 3) * 8}%`,
                    animation: "pubgSmokeExpand 1s ease-out forwards",
                    animationDelay: `${2 + i * 0.1}s`,
                    opacity: 0,
                  }}
                />
              ))}
            </div>
          )}

          {/* MEDKIT */}
          {activeAnim === "medkit" && (
            <div className="relative flex items-center justify-center">
              {/* Healing ring */}
              <div className="absolute w-48 h-48 rounded-full" style={{ border: "4px solid rgba(0,255,100,0.5)", animation: "pubgHealRing 2s ease-in-out forwards", boxShadow: "0 0 30px rgba(0,255,100,0.3), inset 0 0 30px rgba(0,255,100,0.1)" }} />
              {/* Health bar */}
              <div className="absolute bottom-[30%] w-64 h-3 rounded-full overflow-hidden" style={{ background: "rgba(50,50,50,0.8)" }}>
                <div className="h-full rounded-full" style={{ background: "linear-gradient(90deg, #ff4444, #FFD700, #00ff66)", animation: "pubgHealthFill 2s ease-out forwards", width: "0%" }} />
              </div>
              {/* Healing particles */}
              {Array.from({ length: 12 }).map((_, i) => (
                <div
                  key={i}
                  className="absolute text-sm"
                  style={{
                    animation: `pubgHealParticle 1.5s ease-out infinite`,
                    animationDelay: `${i * 0.2}s`,
                    left: `${45 + Math.sin(i) * 15}%`,
                    top: `${50 + Math.cos(i) * 15}%`,
                    color: "#00ff66",
                  }}
                >
                  +
                </div>
              ))}
              <span className="relative text-[80px] z-10" style={{ animation: "pubgBounceIn 0.5s ease-out", filter: "drop-shadow(0 0 30px rgba(0,255,100,0.6))" }}>💊</span>
            </div>
          )}

          {/* PAN */}
          {activeAnim === "pan" && (
            <div className="relative flex items-center justify-center">
              {/* Pan swing */}
              <div style={{ animation: "pubgPanSwing 0.3s ease-in-out infinite alternate" }}>
                <span className="text-[100px]" style={{ filter: "drop-shadow(0 0 20px rgba(200,200,200,0.5))" }}>🍳</span>
              </div>
              {/* Bullet sparks deflecting */}
              {Array.from({ length: 8 }).map((_, i) => (
                <div
                  key={i}
                  className="absolute w-1 h-6 rounded-full"
                  style={{
                    background: "linear-gradient(180deg, #FFD700, #FF6B00, transparent)",
                    animation: `pubgSpark 0.5s ease-out forwards`,
                    animationDelay: `${i * 0.3}s`,
                    transform: `rotate(${-30 + i * 45}deg)`,
                    transformOrigin: "center bottom",
                    opacity: 0,
                  }}
                />
              ))}
              {/* DEFLECTED text */}
              <div className="absolute top-[25%] font-bold tracking-[6px]" style={{ color: "#F2A900", fontFamily: "'Bebas Neue'", fontSize: 28, animation: "pubgBounceIn 0.5s ease-out 0.5s both", textShadow: "0 0 20px rgba(242,169,0,0.5)" }}>
                DEFLECTED!
              </div>
            </div>
          )}

          {/* Label */}
          <div className="absolute bottom-[15%] left-1/2 -translate-x-1/2 z-20" style={{ animation: "pubgLabelIn 0.5s ease-out 0.3s both" }}>
            <div className="px-8 py-3 rounded text-center" style={{ background: "rgba(20,20,10,0.9)", border: "2px solid rgba(242,169,0,0.5)", boxShadow: "0 0 30px rgba(242,169,0,0.2)" }}>
              <div className="text-3xl mb-1">{animBadge.emoji}</div>
              <p className="text-xl font-bold tracking-[4px]" style={{ color: "#F2A900", fontFamily: "'Bebas Neue'" }}>{animBadge.name}</p>
              <p className="text-xs mt-1 tracking-[2px]" style={{ color: "rgba(242,169,0,0.6)" }}>ITEM DEPLOYED</p>
            </div>
          </div>
        </div>
      )}

      {/* Page content */}
      <div className="relative z-10 pt-24 pb-32 px-6 md:px-16 max-w-[1400px] mx-auto">
        {/* Header Section */}
        <div className="mb-10 flex flex-col xl:flex-row items-center xl:items-start justify-between gap-10">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-5 rounded flex items-center justify-center" style={{ background: "linear-gradient(135deg, #F2A900, #FF6B00)" }}>
              <span className="text-black text-[9px] font-black">⚔️</span>
            </div>
            <span className="text-xs tracking-[0.25em] uppercase font-bold" style={{ color: "#F2A900", fontFamily: "'Bebas Neue'" }}>
              B A T T L E G R O U N D &nbsp; P R O J E C T S
            </span>
          </div>

          <h1
            className="tracking-wider"
            style={{
              fontSize: "clamp(48px, 10vw, 110px)",
              lineHeight: 1,
              fontFamily: "'Bebas Neue', sans-serif",
              background: "linear-gradient(135deg, #F2A900, #FF6B00, #F2A900)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              filter: "drop-shadow(0 0 20px rgba(242,169,0,0.3))",
            }}
          >
            Welcome To The Battleground
          </h1>

          <p className="mt-3 text-sm max-w-xl" style={{ color: "rgba(242,169,0,0.5)", fontFamily: "'Helvetica Neue', sans-serif" }}>
            8 combat-tested projects ready for deployment. Click any project to trigger its weapon effect. 🎯
          </p>

          {/* Stats */}
          <div className="flex items-center gap-4 mt-5 flex-wrap">
            <span className="text-sm font-bold" style={{ color: "#F2A900", fontFamily: "'Bebas Neue'", letterSpacing: 2 }}>8 PROJECTS</span>
            <span style={{ color: "rgba(242,169,0,0.3)" }}>|</span>
            <span className="text-sm font-bold" style={{ color: "#F2A900", fontFamily: "'Bebas Neue'", letterSpacing: 2 }}>PRODUCTION-GRADE</span>
            <span style={{ color: "rgba(242,169,0,0.3)" }}>|</span>
            <div className="px-3 py-1 rounded text-xs font-bold" style={{ background: "rgba(242,169,0,0.1)", border: "1px solid rgba(242,169,0,0.3)", color: "#F2A900", fontFamily: "'Bebas Neue'", letterSpacing: 2 }}>
              🍗 WINNER WINNER CHICKEN DINNER
            </div>
          </div>

          {/* Click instruction */}
          <div className="mt-6 inline-flex items-center gap-2 px-4 py-2 rounded text-sm" style={{ background: "rgba(242,169,0,0.08)", border: "1px solid rgba(242,169,0,0.2)", color: "#F2A900", fontFamily: "'Bebas Neue'", letterSpacing: 2 }}>
            <span style={{ animation: "pubgBlink 1.5s infinite" }}>🎯</span>
            TAP A PROJECT TO DEPLOY ITS WEAPON & SEE THE FULL CODE IN BATTLEFIELD
          </div>
          </div>
          
          {/* Interactive Cinematic Scene embedded next to the title */}
          <Fight3D className="w-[300px] h-[225px] md:w-[450px] md:h-[300px]  overflow-hidden shrink-0 relative " />
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
          {PROJECTS.map((p, i) => (
            <div
              key={i}
              onClick={() => triggerAnim(p.animType, p.badge, p.badgeName, p.href)}
              className="group cursor-pointer relative overflow-hidden rounded-lg transition-all duration-500"
              style={{
                background: "linear-gradient(135deg, rgba(30,30,15,0.9), rgba(20,20,10,0.95))",
                border: `1px solid ${p.rarityColor}33`,
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget;
                el.style.border = `1px solid ${p.rarityColor}88`;
                el.style.boxShadow = `0 0 30px ${p.rarityColor}22, inset 0 0 30px ${p.rarityColor}08`;
                el.style.transform = "translateY(-4px) scale(1.02)";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget;
                el.style.border = `1px solid ${p.rarityColor}33`;
                el.style.boxShadow = "none";
                el.style.transform = "translateY(0) scale(1)";
              }}
            >
              {/* Left airdrop stripe */}
              <div className="absolute left-0 top-0 bottom-0 w-1" style={{ background: `linear-gradient(180deg, ${p.rarityColor}, transparent)` }} />

              {/* Rarity badge */}
              <div className="absolute top-3 right-3 px-2 py-0.5 rounded text-[10px] font-bold tracking-[2px]" style={{ background: `${p.rarityColor}22`, border: `1px solid ${p.rarityColor}44`, color: p.rarityColor, fontFamily: "'Bebas Neue'" }}>
                {p.rarity}
              </div>

              <div className="p-6">
                {/* Badge and title */}
                <div className="flex items-center gap-4 mb-4">
                  <div
                    className="w-16 h-16 rounded-lg flex items-center justify-center text-3xl transition-transform duration-500 group-hover:scale-125 group-hover:rotate-12"
                    style={{
                      background: `${p.rarityColor}15`,
                      border: `1px solid ${p.rarityColor}30`,
                      boxShadow: `0 0 15px ${p.rarityColor}15`,
                    }}
                  >
                    {p.badge}
                  </div>
                  <div>
                    <h3 className="text-white font-bold text-lg leading-tight transition-colors duration-300" style={{ fontFamily: "'Bebas Neue'", letterSpacing: 1 }}>
                      <span className="group-hover:text-[#F2A900] transition-colors">{p.title}</span>
                    </h3>
                    <span className="text-[11px] tracking-[2px]" style={{ color: `${p.rarityColor}88`, fontFamily: "'Bebas Neue'" }}>{p.badgeName}</span>
                  </div>
                </div>

                {/* Description */}
                <p className="text-sm leading-relaxed mb-4" style={{ color: "rgba(200,190,150,0.6)", fontFamily: "'Helvetica Neue', sans-serif" }}>
                  {p.desc}
                </p>

                {/* Match and tags */}
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xs font-bold" style={{ color: "#00ff66" }}>{p.match}% MATCH</span>
                  <span style={{ color: "rgba(242,169,0,0.3)" }}>|</span>
                  <span className="text-xs" style={{ color: "rgba(242,169,0,0.5)" }}>2026</span>
                </div>

                <div className="flex flex-wrap gap-1.5 mb-4">
                  {p.tags.map((tag) => (
                    <span key={tag} className="px-2 py-0.5 rounded text-[10px]" style={{ background: "rgba(242,169,0,0.08)", border: "1px solid rgba(242,169,0,0.15)", color: "rgba(242,169,0,0.7)" }}>
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Deploy button */}
                <div className="flex gap-2">
                  <button
                    className="flex-1 py-2.5 rounded text-xs font-bold tracking-[3px] flex items-center justify-center gap-2 transition-all duration-300"
                    style={{
                      background: "linear-gradient(135deg, #F2A900, #FF6B00)",
                      color: "#000",
                      fontFamily: "'Bebas Neue'",
                    }}
                    onMouseEnter={(e) => { e.currentTarget.style.boxShadow = "0 0 20px rgba(242,169,0,0.4)"; }}
                    onMouseLeave={(e) => { e.currentTarget.style.boxShadow = "none"; }}
                  >
                    ⚔️ DEPLOY
                  </button>
                  <button
                    className="py-2.5 px-4 rounded text-xs font-bold tracking-[2px] transition-all duration-300"
                    style={{
                      background: "rgba(242,169,0,0.1)",
                      border: "1px solid rgba(242,169,0,0.3)",
                      color: "#F2A900",
                      fontFamily: "'Bebas Neue'",
                    }}
                  >
                    INTEL
                  </button>
                </div>

                {/* Progress bar at bottom */}
                <div className="mt-4 h-[3px] rounded-full overflow-hidden" style={{ background: "rgba(242,169,0,0.1)" }}>
                  <div className="h-full rounded-full" style={{ width: `${p.match}%`, background: `linear-gradient(90deg, ${p.rarityColor}88, ${p.rarityColor})` }} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* PUBG ANIMATION KEYFRAMES */}
      <style>{`
        @keyframes pubgEmberRise {
          0% { transform: translateY(0) scale(1); opacity: 0; }
          10% { opacity: 1; }
          100% { transform: translateY(-100vh) scale(0.3); opacity: 0; }
        }
        @keyframes pubgRadarSweep {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes pubgBlink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.2; }
        }
        @keyframes pubgFlashIn {
          0% { opacity: 0; }
          50% { opacity: 0.8; }
          100% { opacity: 0.6; }
        }
        @keyframes pubgShockwave {
          0% { transform: scale(0); opacity: 1; }
          100% { transform: scale(3); opacity: 0; }
        }
        @keyframes pubgExplode {
          0% { transform: scale(0); opacity: 1; }
          30% { transform: scale(1.5); opacity: 1; }
          100% { transform: scale(3); opacity: 0; }
        }
        @keyframes pubgDebris {
          0% { transform: translate(0, 0) rotate(0deg); opacity: 1; }
          100% { transform: translate(${Math.random() > 0.5 ? '' : '-'}${100 + Math.random() * 200}px, ${Math.random() > 0.5 ? '' : '-'}${100 + Math.random() * 200}px) rotate(720deg); opacity: 0; }
        }
        @keyframes pubgBounceIn {
          0% { transform: scale(0) rotate(-20deg); opacity: 0; }
          60% { transform: scale(1.2) rotate(5deg); opacity: 1; }
          100% { transform: scale(1) rotate(0deg); opacity: 1; }
        }
        @keyframes pubgSmokeExpand {
          0% { transform: scale(0); opacity: 0; }
          50% { opacity: 0.6; }
          100% { transform: scale(2.5); opacity: 0; }
        }
        @keyframes pubgMuzzleFlash {
          0% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.3; transform: scale(0.8); }
          100% { opacity: 1; transform: scale(1.1); }
        }
        @keyframes pubgGunRecoil {
          0% { transform: translateX(0); }
          50% { transform: translateX(-8px) rotate(-3deg); }
          100% { transform: translateX(0); }
        }
        @keyframes pubgBulletHole {
          0% { transform: scale(0); opacity: 0; }
          100% { transform: scale(1); opacity: 1; }
        }
        @keyframes pubgGlassCrack {
          0% { opacity: 0; }
          100% { opacity: 1; }
        }
        @keyframes pubgVehicleDrive {
          0% { transform: translateX(-100vw) rotate(0deg); }
          50% { transform: translateX(0) rotate(-2deg); }
          100% { transform: translateX(100vw) rotate(0deg); }
        }
        @keyframes pubgDust {
          0% { transform: scale(0) translateX(50px); opacity: 0; }
          50% { opacity: 0.5; }
          100% { transform: scale(2) translateX(-100px); opacity: 0; }
        }
        @keyframes pubgScopeZoom {
          0% { transform: scale(3); opacity: 0; }
          100% { transform: scale(1); opacity: 1; }
        }
        @keyframes pubgPlaneFly {
          0% { transform: translateX(-200px); opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { transform: translateX(calc(100vw + 200px)); opacity: 0; }
        }
        @keyframes pubgCrateDrop {
          0% { top: -100px; opacity: 0; }
          20% { opacity: 1; }
          100% { top: 55%; opacity: 1; }
        }
        @keyframes pubgHealRing {
          0% { transform: scale(0.5) rotate(0deg); opacity: 0; border-style: dashed; }
          50% { transform: scale(1) rotate(180deg); opacity: 1; }
          100% { transform: scale(1.3) rotate(360deg); opacity: 0; }
        }
        @keyframes pubgHealthFill {
          0% { width: 10%; }
          100% { width: 100%; }
        }
        @keyframes pubgHealParticle {
          0% { transform: translateY(0); opacity: 1; }
          100% { transform: translateY(-60px); opacity: 0; }
        }
        @keyframes pubgPanSwing {
          0% { transform: rotate(-30deg); }
          100% { transform: rotate(30deg); }
        }
        @keyframes pubgSpark {
          0% { transform: translateY(0) scale(1); opacity: 0; }
          20% { opacity: 1; }
          100% { transform: translateY(-80px) scale(0.3); opacity: 0; }
        }
        @keyframes pubgLabelIn {
          0% { transform: translateX(-50%) translateY(30px); opacity: 0; }
          100% { transform: translateX(-50%) translateY(0); opacity: 1; }
        }
      `}</style>
    </div>
  );
}
