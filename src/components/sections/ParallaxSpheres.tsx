"use client";

import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { useEffect } from "react";

export function ParallaxSpheres({ reducedMotion }: { reducedMotion: boolean }) {
  const systemReduce = useReducedMotion();
  const off = systemReduce || reducedMotion;

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 80, damping: 20, mass: 0.85 });
  const sy = useSpring(my, { stiffness: 80, damping: 20, mass: 0.85 });

  useEffect(() => {
    if (off) return;
    const onMove = (e: PointerEvent) => {
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      mx.set((e.clientX - cx) / Math.max(cx, 1));
      my.set((e.clientY - cy) / Math.max(cy, 1));
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [mx, my, off]);

  const goldX = useTransform(sx, (v) => v * -36);
  const goldY = useTransform(sy, (v) => v * -28);
  const blobX = useTransform(sx, (v) => v * 44);
  const blobY = useTransform(sy, (v) => v * 32);
  const glassX = useTransform(sx, (v) => v * 18);
  const glassY = useTransform(sy, (v) => v * 20);

  return (
    <div className="relative h-full w-full">
      <motion.div
        className="absolute left-[8%] top-[12%] h-44 w-44 rounded-full shadow-[0_40px_120px_-40px_oklch(0.78_0.12_85_/_0.85)]"
        style={{
          background:
            "radial-gradient(circle at 30% 25%, oklch(0.95 0.02 95), oklch(0.72 0.14 85) 38%, oklch(0.45 0.08 75) 100%)",
          ...(off ? {} : { x: goldX, y: goldY }),
        }}
        animate={off ? { y: [0, -8, 0] } : undefined}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        className="absolute right-[4%] top-[16%] h-56 w-72 rounded-[45%] blur-2xl"
        style={{
          background:
            "conic-gradient(from 120deg, oklch(0.72 0.12 165 / 0.45), oklch(0.55 0.1 150 / 0.25), transparent 70%)",
          ...(off ? {} : { x: blobX, y: blobY }),
        }}
        animate={{ rotate: [0, 5, -3, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        className="absolute bottom-[8%] left-[20%] h-36 w-36 rounded-full border border-white/10 bg-white/5 backdrop-blur-xl"
        style={off ? {} : { x: glassX, y: glassY }}
      />
    </div>
  );
}
