import { useState, useEffect } from "react";

export function SplashScreen({ onFinish }: { onFinish: () => void }) {
  const [phase, setPhase] = useState<"black" | "zoom" | "glow" | "expand" | "fade">("black");

  useEffect(() => {
    const t1 = setTimeout(() => setPhase("zoom"), 400);
    const t2 = setTimeout(() => setPhase("glow"), 1600);
    const t3 = setTimeout(() => setPhase("expand"), 2800);
    const t4 = setTimeout(() => setPhase("fade"), 3800);
    const t5 = setTimeout(() => onFinish(), 4600);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
      clearTimeout(t5);
    };
  }, [onFinish]);

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden"
      style={{
        background: "#000000",
        opacity: phase === "fade" ? 0 : 1,
        transition: "opacity 0.8s ease-out",
      }}
    >
      {/* Background ambient glow */}
      <div
        className="absolute inset-0"
        style={{
          background:
            phase === "glow" || phase === "expand"
              ? "radial-gradient(circle at 50% 50%, rgba(229,9,20,0.15) 0%, rgba(0,0,0,1) 70%)"
              : "#000",
          transition: "background 1s ease",
        }}
      />

      {/* Horizontal light streaks */}
      {(phase === "glow" || phase === "expand") && (
        <>
          {Array.from({ length: 12 }).map((_, i) => (
            <div
              key={i}
              className="absolute"
              style={{
                width: "100vw",
                height: `${1 + Math.random() * 2}px`,
                top: `${20 + i * 5}%`,
                left: 0,
                background: `linear-gradient(90deg, transparent 0%, rgba(229,9,20,${0.05 + Math.random() * 0.1}) 30%, rgba(229,9,20,${0.1 + Math.random() * 0.15}) 50%, rgba(229,9,20,${0.05 + Math.random() * 0.1}) 70%, transparent 100%)`,
                animation: `introStreakMove ${2 + Math.random() * 2}s ease-in-out infinite`,
                animationDelay: `${Math.random() * 1}s`,
                opacity: phase === "expand" ? 0 : 0.6,
                transition: "opacity 0.5s ease",
              }}
            />
          ))}
        </>
      )}

      {/* Floating particles */}
      {(phase === "zoom" || phase === "glow" || phase === "expand") && (
        <>
          {Array.from({ length: 30 }).map((_, i) => (
            <div
              key={`p${i}`}
              className="absolute rounded-full"
              style={{
                width: `${2 + Math.random() * 3}px`,
                height: `${2 + Math.random() * 3}px`,
                background: i % 3 === 0 ? "#e50914" : i % 3 === 1 ? "#ff6b6b" : "#ffffff",
                left: `${10 + Math.random() * 80}%`,
                top: `${10 + Math.random() * 80}%`,
                animation: `introParticleFloat ${3 + Math.random() * 4}s ease-in-out infinite`,
                animationDelay: `${Math.random() * 2}s`,
                opacity: 0.4 + Math.random() * 0.6,
                boxShadow: i % 3 === 0 ? "0 0 8px rgba(229,9,20,0.8)" : "none",
              }}
            />
          ))}
        </>
      )}

      {/* THE MAIN "D" LETTER */}
      <div
        className="relative z-10 flex items-center justify-center"
        style={{
          transform:
            phase === "black"
              ? "scale(0.3) rotateY(90deg)"
              : phase === "zoom"
                ? "scale(1) rotateY(0deg)"
                : phase === "glow"
                  ? "scale(1.05) rotateY(0deg)"
                  : phase === "expand"
                    ? "scale(40) rotateY(0deg)"
                    : "scale(40) rotateY(0deg)",
          opacity: phase === "black" ? 0 : phase === "expand" ? 0 : 1,
          transition:
            phase === "zoom"
              ? "transform 1.2s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.6s ease"
              : phase === "expand"
                ? "transform 1s cubic-bezier(0.55, 0, 1, 0.45), opacity 0.8s ease 0.2s"
                : "transform 0.8s ease, opacity 0.5s ease",
        }}
      >
        {/* Shadow behind D */}
        <div
          className="absolute"
          style={{
            fontSize: "clamp(120px, 25vw, 280px)",
            fontFamily: "'Bebas Neue', sans-serif",
            fontWeight: 400,
            color: "transparent",
            textShadow:
              phase === "glow"
                ? "0 0 80px rgba(229,9,20,0.6), 0 0 160px rgba(229,9,20,0.3)"
                : "0 0 40px rgba(229,9,20,0.3)",
            transition: "text-shadow 1s ease",
            userSelect: "none",
            lineHeight: 1,
          }}
        >
          D
        </div>

        {/* Main D with Netflix ribbon effect */}
        <div className="relative">
          {/* The D letter built with red ribbons like Netflix N */}
          <svg
            viewBox="0 0 300 400"
            style={{
              width: "clamp(120px, 22vw, 260px)",
              height: "auto",
              filter:
                phase === "glow"
                  ? "drop-shadow(0 0 30px rgba(229,9,20,0.8)) drop-shadow(0 0 60px rgba(229,9,20,0.4))"
                  : "drop-shadow(0 0 15px rgba(229,9,20,0.5))",
              transition: "filter 1s ease",
            }}
          >
            <defs>
              <linearGradient id="dGrad1" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#e50914" />
                <stop offset="50%" stopColor="#b20710" />
                <stop offset="100%" stopColor="#e50914" />
              </linearGradient>
              <linearGradient id="dGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ff1a25" />
                <stop offset="40%" stopColor="#e50914" />
                <stop offset="100%" stopColor="#8b0000" />
              </linearGradient>
              <linearGradient id="dGrad3" x1="100%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#e50914" />
                <stop offset="50%" stopColor="#ff4444" />
                <stop offset="100%" stopColor="#b20710" />
              </linearGradient>
              <linearGradient id="dShine" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="rgba(255,255,255,0.3)" />
                <stop offset="50%" stopColor="rgba(255,255,255,0)" />
                <stop offset="100%" stopColor="rgba(255,255,255,0.1)" />
              </linearGradient>
              {/* Shadow filter */}
              <filter id="dShadow">
                <feDropShadow dx="3" dy="3" stdDeviation="5" floodColor="rgba(0,0,0,0.5)" />
              </filter>
            </defs>

            {/* Left vertical bar of D like Netflix N left bar */}
            <rect
              x="40"
              y="20"
              width="55"
              height="360"
              rx="4"
              fill="url(#dGrad1)"
              filter="url(#dShadow)"
            >
              {phase === "zoom" && (
                <animate
                  attributeName="height"
                  from="0"
                  to="360"
                  dur="0.8s"
                  fill="freeze"
                  begin="0s"
                />
              )}
            </rect>
            {/* Shine on left bar */}
            <rect x="40" y="20" width="18" height="360" rx="4" fill="url(#dShine)" />

            {/* Top curve of D */}
            <path
              d="M 95 20 Q 240 20, 260 120"
              stroke="url(#dGrad2)"
              strokeWidth="55"
              fill="none"
              strokeLinecap="round"
              filter="url(#dShadow)"
            >
              {phase === "zoom" && (
                <animate
                  attributeName="stroke-dashoffset"
                  from="300"
                  to="0"
                  dur="0.9s"
                  fill="freeze"
                  begin="0.3s"
                />
              )}
            </path>

            {/* Right curve of D the main curved part */}
            <path
              d="M 260 120 Q 280 200, 260 280"
              stroke="url(#dGrad3)"
              strokeWidth="55"
              fill="none"
              strokeLinecap="round"
              filter="url(#dShadow)"
            >
              {phase === "zoom" && (
                <animate
                  attributeName="stroke-dashoffset"
                  from="250"
                  to="0"
                  dur="0.8s"
                  fill="freeze"
                  begin="0.5s"
                />
              )}
            </path>

            {/* Bottom curve of D */}
            <path
              d="M 260 280 Q 240 380, 95 380"
              stroke="url(#dGrad2)"
              strokeWidth="55"
              fill="none"
              strokeLinecap="round"
              filter="url(#dShadow)"
            >
              {phase === "zoom" && (
                <animate
                  attributeName="stroke-dashoffset"
                  from="300"
                  to="0"
                  dur="0.9s"
                  fill="freeze"
                  begin="0.7s"
                />
              )}
            </path>

            {/* Highlight shine across the D */}
            <rect x="40" y="20" width="220" height="360" rx="4" fill="url(#dShine)" opacity="0.15" />
          </svg>

          {/* Inner glow ring during glow phase */}
          {phase === "glow" && (
            <div
              className="absolute inset-0 flex items-center justify-center"
              style={{
                animation: "introGlowPulse 1.2s ease-in-out infinite",
              }}
            >
              <div
                className="rounded-full"
                style={{
                  width: "140%",
                  height: "140%",
                  background: "radial-gradient(circle, rgba(229,9,20,0.2) 0%, transparent 70%)",
                }}
              />
            </div>
          )}
        </div>
      </div>

      {/* Text below D */}
      <div
        className="absolute z-10"
        style={{
          bottom: "18%",
          left: "50%",
          transform: "translateX(-50%)",
          opacity: phase === "glow" ? 1 : 0,
          transition: "opacity 0.8s ease",
          whiteSpace: "nowrap",
        }}
      >
        <p
          className="font-bebas text-white tracking-[0.5em] text-center"
          style={{
            fontSize: "clamp(14px, 2.5vw, 24px)",
            textShadow: "0 0 20px rgba(229,9,20,0.5)",
          }}
        >
          DIVYANSHU JYOTISHI
        </p>
        <p
          className="text-center mt-2 tracking-[0.3em]"
          style={{
            fontSize: "clamp(8px, 1.2vw, 12px)",
            color: "#e50914",
            textShadow: "0 0 10px rgba(229,9,20,0.5)",
          }}
        >
          A PORTFOLIO EXPERIENCE
        </p>
      </div>

      {/* Sound wave bars at bottom */}
      {(phase === "zoom" || phase === "glow") && (
        <div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-end gap-[3px]"
          style={{
            opacity: phase === "glow" ? 0.6 : 0.3,
            transition: "opacity 0.5s ease",
          }}
        >
          {Array.from({ length: 20 }).map((_, i) => (
            <div
              key={`bar${i}`}
              style={{
                width: "3px",
                background: "#e50914",
                borderRadius: "2px",
                animation: `introSoundBar 0.8s ease-in-out infinite alternate`,
                animationDelay: `${i * 0.05}s`,
                height: "8px",
              }}
            />
          ))}
        </div>
      )}

      {/* Corner accents */}
      {phase !== "black" && (
        <>
          <div className="absolute top-6 left-6 w-12 h-12 border-l-2 border-t-2 border-[#e50914]/30" style={{ opacity: phase === "expand" ? 0 : 0.5, transition: "opacity 0.3s" }} />
          <div className="absolute top-6 right-6 w-12 h-12 border-r-2 border-t-2 border-[#e50914]/30" style={{ opacity: phase === "expand" ? 0 : 0.5, transition: "opacity 0.3s" }} />
          <div className="absolute bottom-6 left-6 w-12 h-12 border-l-2 border-b-2 border-[#e50914]/30" style={{ opacity: phase === "expand" ? 0 : 0.5, transition: "opacity 0.3s" }} />
          <div className="absolute bottom-6 right-6 w-12 h-12 border-r-2 border-b-2 border-[#e50914]/30" style={{ opacity: phase === "expand" ? 0 : 0.5, transition: "opacity 0.3s" }} />
        </>
      )}
    </div>
  );
}
