"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import {
  motion,
  useMotionValue,
  useTransform,
  useSpring,
  useMotionValueEvent,
} from "framer-motion";

interface VolumeKnobProps {
  value?: number;        // 0 to 100
  onChange?: (v: number) => void;
  size?: number;         // overall size in px default 64
}

export default function VolumeKnob({ value = 75, onChange, size = 64 }: VolumeKnobProps) {
  const MIN_DEG = -135;
  const MAX_DEG = 135;
  const TOTAL_TICKS = 28;
  const DEGREES_PER_TICK = (MAX_DEG - MIN_DEG) / TOTAL_TICKS;

  const valueToDeg = (v: number) => MIN_DEG + (v / 100) * (MAX_DEG - MIN_DEG);

  const [isDragging, setIsDragging] = useState(false);

  const rawRotation = useMotionValue(valueToDeg(value));
  const snappedRotation = useMotionValue(valueToDeg(value));

  const smoothRotation = useSpring(snappedRotation, {
    stiffness: 400,
    damping: 35,
    mass: 0.8,
  });

  const displayValue = useTransform(smoothRotation, [MIN_DEG, MAX_DEG], [0, 100]);
  const lightOpacity = useTransform(rawRotation, [MIN_DEG, MAX_DEG], [0.02, 0.35]);

  const knobRef = useRef<HTMLDivElement>(null);
  const lastEmitted = useRef(value);

  // Sync external value to internal rotation
  useEffect(() => {
    if (!isDragging) {
      const deg = valueToDeg(value);
      rawRotation.set(deg);
      const snap = Math.round(deg / DEGREES_PER_TICK) * DEGREES_PER_TICK;
      snappedRotation.set(snap);
    }
  }, [value, isDragging]);

  // Emit onChange when rotation changes
  useMotionValueEvent(displayValue, "change", (latest) => {
    const rounded = Math.round(latest);
    if (rounded !== lastEmitted.current && isDragging) {
      lastEmitted.current = rounded;
      onChange?.(rounded);
    }
  });

  const handlePointerDown = useCallback((e: React.PointerEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
    document.body.style.cursor = "grabbing";
    document.body.style.userSelect = "none";
  }, []);

  useEffect(() => {
    if (!isDragging) return;

    const handlePointerMove = (e: PointerEvent) => {
      if (!knobRef.current) return;

      const rect = knobRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const x = e.clientX - centerX;
      const y = e.clientY - centerY;

      let rads = Math.atan2(y, x);
      let degs = rads * (180 / Math.PI) + 90;

      if (degs > 180) degs -= 360;
      if (degs < MIN_DEG && degs > -180) degs = MIN_DEG;
      if (degs > MAX_DEG) degs = MAX_DEG;

      rawRotation.set(degs);
      const snap = Math.round(degs / DEGREES_PER_TICK) * DEGREES_PER_TICK;
      snappedRotation.set(snap);
    };

    const handlePointerUp = () => {
      setIsDragging(false);
      document.body.style.cursor = "";
      document.body.style.userSelect = "";
    };

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", handlePointerUp);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
    };
  }, [isDragging, rawRotation, snappedRotation, DEGREES_PER_TICK, MAX_DEG, MIN_DEG]);

  const ticks = Array.from({ length: TOTAL_TICKS + 1 });

  // Scale factor relative to the original 256px base
  const scale = size / 256;
  const knobSize = size * 0.625;   // 40 over 64 equals 62.5 percent
  const capSize = knobSize * 0.6;  // inner cap

  return (
    <div
      className="relative select-none flex flex-col items-center"
      style={{ width: size, height: size + 18 }}
    >
      {/* Outer container */}
      <div className="relative" style={{ width: size, height: size }}>
        {/* Background Glow */}
        <motion.div
          className="absolute inset-0 bg-orange-500 rounded-full"
          style={{
            opacity: lightOpacity,
            filter: "blur(12px)",
          }}
        />

        {/* Tick Marks Ring */}
        <div className="absolute inset-0 pointer-events-none">
          {ticks.map((_, i) => {
            const angle = (i / TOTAL_TICKS) * (MAX_DEG - MIN_DEG) + MIN_DEG;
            return (
              <div
                key={i}
                className="absolute top-0 left-1/2 h-full"
                style={{
                  transform: `translateX(-50%) rotate(${angle}deg)`,
                  width: Math.max(1, 2 * scale),
                }}
              >
                <TickMark
                  currentRotation={smoothRotation}
                  angle={angle}
                  scale={scale}
                />
              </div>
            );
          })}
        </div>

        {/* The Knob */}
        <div
          className="absolute top-1/2 left-1/2"
          style={{
            width: knobSize,
            height: knobSize,
            transform: "translate(-50%, -50%)",
          }}
        >
          <motion.div
            ref={knobRef}
            className={`relative w-full h-full rounded-full touch-none z-20 ${isDragging ? "cursor-grabbing" : "cursor-grab"}`}
            style={{ rotate: smoothRotation }}
            onPointerDown={handlePointerDown}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
          >
            {/* Knob Body */}
            <div className="w-full h-full rounded-full bg-neutral-900 shadow-[0_4px_16px_rgba(0,0,0,0.8),inset_0_1px_1px_rgba(255,255,255,0.1)] border border-neutral-800 flex items-center justify-center relative overflow-hidden">
              {/* Brushed Metal Texture */}
              <div className="absolute inset-0 opacity-40 bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.1),transparent_50%),conic-gradient(from_0deg,transparent_0deg,#000_360deg)]" />

              {/* Top Cap */}
              <div
                className="relative rounded-full bg-neutral-950 shadow-[inset_0_1px_3px_rgba(0,0,0,1)] border border-neutral-800/50 flex items-center justify-center"
                style={{ width: capSize, height: capSize }}
              >
                {/* Orange Indicator Line */}
                <motion.div
                  className="absolute bg-orange-500 rounded-full"
                  style={{
                    top: Math.max(2, 6 * scale),
                    width: Math.max(2, 4 * scale),
                    height: Math.max(4, 12 * scale),
                    boxShadow: useTransform(
                      rawRotation,
                      (r) =>
                        `0 0 ${Math.max(3, (r + 135) / 18)}px orange`
                    ),
                  }}
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Digital Readout */}
      <div className="flex items-center pointer-events-none mt-0.5">
        <DisplayValue value={displayValue} />
      </div>
    </div>
  );
}

/* Tick mark */
function TickMark({
  currentRotation,
  angle,
  scale,
}: {
  currentRotation: any;
  angle: number;
  scale: number;
}) {
  const opacity = useTransform(currentRotation, (r: number) =>
    r >= angle ? 1 : 0.2
  );
  const color = useTransform(currentRotation, (r: number) =>
    r >= angle ? "#f97316" : "#404040"
  );
  const boxShadow = useTransform(currentRotation, (r: number) =>
    r >= angle ? "0 0 4px rgba(249, 115, 22, 0.5)" : "none"
  );

  return (
    <motion.div
      style={{
        backgroundColor: color,
        opacity,
        boxShadow,
        width: Math.max(1, 2 * scale),
        height: Math.max(2, 6 * scale),
      }}
      className="rounded-full"
    />
  );
}

/* Display value */
function DisplayValue({ value }: { value: any }) {
  const [display, setDisplay] = useState(75);
  useMotionValueEvent(value, "change", (latest: number) =>
    setDisplay(Math.round(latest))
  );

  return (
    <div className="relative">
      <span
        className="absolute inset-0 blur-sm text-orange-500/40 font-mono font-black tabular-nums tracking-wider"
        style={{ fontSize: 10 }}
      >
        {display.toString().padStart(3, "0")}
      </span>
      <span
        className="relative font-mono text-orange-500 font-black tabular-nums tracking-wider"
        style={{ fontSize: 10 }}
      >
        {display.toString().padStart(3, "0")}
        <span className="text-[7px] text-neutral-600 ml-0.5">%</span>
      </span>
    </div>
  );
}
