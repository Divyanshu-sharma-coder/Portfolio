import { SplineScene } from "@/components/ui/splite";

type Position = "top-left" | "top-right" | "bottom-left" | "bottom-right";

interface FloatingRobotProps {
  /** Tailwind width/height classes (overrides size preset) */
  className?: string;
  /** Quick size preset that adapts to different page layouts */
  size?: "sm" | "md" | "lg";
  /** Which corner of the screen the robot should sit in */
  position?: Position;
}

const SIZE_MAP = {
  sm: "w-[140px] h-[180px] md:w-[180px] md:h-[230px]",
  md: "w-[180px] h-[240px] md:w-[240px] md:h-[320px]",
  lg: "w-[220px] h-[300px] md:w-[300px] md:h-[400px]",
};

const POSITION_MAP: Record<Position, string> = {
  "top-left":     "top-20 left-4",       // below navbar
  "top-right":    "top-20 right-4",       // below navbar
  "bottom-left":  "bottom-6 left-4",
  "bottom-right": "bottom-6 right-4",
};

/**
 * A decorative floating 3D Spline robot pinned to a chosen corner.
 * Hidden on small screens to avoid layout issues on mobile.
 * Includes a gentle hover animation for smoothness.
 */
export function FloatingRobot({
  size = "md",
  position = "bottom-right",
  className,
}: FloatingRobotProps) {
  return (
    <div
      className={`fixed z-40 hidden md:block pointer-events-none ${POSITION_MAP[position]} ${className ?? SIZE_MAP[size]}`}
      style={{
        overflow: "visible",
        animation: "robotFloat 4s ease-in-out infinite, robotFadeIn 1.2s ease-out both",
      }}
    >
      {/* Subtle glow behind the robot */}
      <div
        className="absolute inset-0 rounded-full blur-[40px] opacity-15"
        style={{
          background:
            "radial-gradient(circle, #e50914 0%, #ff6b6b 50%, transparent 70%)",
        }}
      />
      <div className="w-full h-full" style={{ overflow: "visible" }}>
        <SplineScene
          scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
          className="w-full h-full"
        />
      </div>
    </div>
  );
}
