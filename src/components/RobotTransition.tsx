import { usePageTransition } from "../context/PageTransitionContext";

export function RobotTransition() {
  const { isAnimating } = usePageTransition();

  if (!isAnimating) return null;

  return (
    <>
      {/* Cinematic dark overlay */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          zIndex: 100000,
          background:
            "radial-gradient(ellipse at center, rgba(15,15,15,0.92) 0%, rgba(0,0,0,0.97) 100%)",
          animation: "rtOverlay 1800ms ease-out forwards",
        }}
      />

      {/* Robot character container starts centered animation moves it */}
      <div
        className="fixed pointer-events-none"
        style={{
          zIndex: 100001,
          left: "50%",
          top: "50%",
          width: 120,
          height: 180,
          marginLeft: -60,
          marginTop: -90,
          animation:
            "rtSequence 1800ms cubic-bezier(0.22, 0.61, 0.36, 1) forwards",
        }}
      >
        <RobotSVG />
      </div>

      {/* Netflix red scan line flash at midpoint */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          zIndex: 100002,
          background:
            "linear-gradient(180deg, transparent 48%, rgba(229,9,20,0.15) 50%, transparent 52%)",
          animation: "rtScanFlash 1800ms ease-out forwards",
        }}
      />
    </>
  );
}

/* The robot */
function RobotSVG() {
  return (
    <svg
      viewBox="0 0 100 150"
      width="100%"
      height="100%"
      xmlns="http://www.w3.org/2000/svg"
      style={{ overflow: "visible" }}
    >
      {/* Antenna */}
      <line
        x1="50"
        y1="5"
        x2="50"
        y2="18"
        stroke="#666"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <circle cx="50" cy="4" r="4" fill="#e50914" className="rt-antenna" />

      {/* Head */}
      <rect
        x="22"
        y="18"
        width="56"
        height="36"
        rx="10"
        fill="#2d2d2d"
        stroke="#4a4a4a"
        strokeWidth="1.5"
      />

      {/* Visor */}
      <rect x="28" y="26" width="44" height="16" rx="8" fill="#1a1a1a" />

      {/* Eyes */}
      <circle cx="40" cy="34" r="5" fill="#e50914" className="rt-eye" />
      <circle cx="60" cy="34" r="5" fill="#e50914" className="rt-eye" />
      <circle cx="41.5" cy="33" r="2" fill="#ff6b6b" />
      <circle cx="61.5" cy="33" r="2" fill="#ff6b6b" />

      {/* Mouth */}
      <rect x="38" y="46" width="24" height="3" rx="1.5" fill="#4a4a4a" />

      {/* Neck */}
      <rect x="42" y="54" width="16" height="6" rx="3" fill="#3a3a3a" />

      {/* Body */}
      <rect
        x="18"
        y="60"
        width="64"
        height="44"
        rx="8"
        fill="#2d2d2d"
        stroke="#4a4a4a"
        strokeWidth="1.5"
      />

      {/* Chest panel */}
      <rect
        x="30"
        y="66"
        width="40"
        height="30"
        rx="5"
        fill="#222"
        stroke="#3a3a3a"
        strokeWidth="1"
      />

      {/* Chest reactor */}
      <circle
        cx="50"
        cy="81"
        r="6"
        fill="#e50914"
        opacity="0.9"
        className="rt-chest"
      />
      <circle cx="50" cy="81" r="3" fill="#ff4444" />

      {/* Left arm */}
      <g className="rt-arm-l">
        <rect
          x="4"
          y="62"
          width="14"
          height="34"
          rx="7"
          fill="#333"
          stroke="#4a4a4a"
          strokeWidth="1.5"
        />
        <circle
          cx="11"
          cy="98"
          r="5"
          fill="#2a2a2a"
          stroke="#4a4a4a"
          strokeWidth="1"
        />
      </g>

      {/* Right arm */}
      <g className="rt-arm-r">
        <rect
          x="82"
          y="62"
          width="14"
          height="34"
          rx="7"
          fill="#333"
          stroke="#4a4a4a"
          strokeWidth="1.5"
        />
        <circle
          cx="89"
          cy="98"
          r="5"
          fill="#2a2a2a"
          stroke="#4a4a4a"
          strokeWidth="1"
        />
      </g>

      {/* Left leg */}
      <g className="rt-leg-l">
        <rect
          x="30"
          y="104"
          width="14"
          height="30"
          rx="7"
          fill="#333"
          stroke="#4a4a4a"
          strokeWidth="1.5"
        />
        <rect
          x="26"
          y="132"
          width="20"
          height="8"
          rx="4"
          fill="#2a2a2a"
          stroke="#4a4a4a"
          strokeWidth="1"
        />
      </g>

      {/* Right leg */}
      <g className="rt-leg-r">
        <rect
          x="56"
          y="104"
          width="14"
          height="30"
          rx="7"
          fill="#333"
          stroke="#4a4a4a"
          strokeWidth="1.5"
        />
        <rect
          x="54"
          y="132"
          width="20"
          height="8"
          rx="4"
          fill="#2a2a2a"
          stroke="#4a4a4a"
          strokeWidth="1"
        />
      </g>
    </svg>
  );
}
