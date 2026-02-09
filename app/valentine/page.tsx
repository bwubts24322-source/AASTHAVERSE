"use client";

import { useCallback, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

type NoPosition = {
  x: number;
  y: number;
};

const getNextNoPosition = (): NoPosition => {
  const x = 20 + Math.random() * 60;
  const y = 15 + Math.random() * 65;
  return { x, y };
};

export default function ValentinePage() {
  const router = useRouter();
  const [noPosition, setNoPosition] = useState<NoPosition>({ x: 72, y: 40 });

  const moveNo = useCallback(() => {
    setNoPosition(getNextNoPosition());
  }, []);

  return (
    <div className="relative min-h-screen overflow-hidden bg-[radial-gradient(1200px_circle_at_12%_12%,rgba(255,197,214,0.75),transparent_48%),radial-gradient(1000px_circle_at_85%_10%,rgba(255,166,186,0.65),transparent_45%),radial-gradient(900px_circle_at_50%_82%,rgba(255,255,255,0.9),transparent_60%),linear-gradient(165deg,#fff8fb_0%,#ffe3ec_46%,#fff4f8_100%)] text-[#6d3748]">
      <div className="pointer-events-none absolute inset-0">
        <motion.div
          className="absolute left-1/2 top-1/2 h-[22rem] w-[22rem] -translate-x-1/2 -translate-y-1/2"
          animate={{ scale: [1, 1.05, 1], opacity: [0.85, 1, 0.85] }}
          transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <div className="absolute left-0 top-0 h-40 w-40 rounded-full bg-rose-200/70 blur-[20px]" />
          <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-rose-200/70 blur-[20px]" />
          <div className="absolute left-1/2 top-12 h-40 w-40 -translate-x-1/2 rotate-45 rounded-[32px] bg-rose-200/70 blur-[20px]" />
          <div className="absolute left-1/2 top-16 h-44 w-44 -translate-x-1/2 rotate-45 rounded-[36px] bg-pink-200/40 blur-[40px]" />
        </motion.div>

        <div className="absolute left-[10%] top-[30%] h-4 w-4 rounded-full bg-white/60 blur-[6px]" />
        <div className="absolute left-[70%] top-[20%] h-5 w-5 rounded-full bg-white/55 blur-[7px]" />
        <div className="absolute left-[75%] top-[65%] h-4 w-4 rounded-full bg-white/50 blur-[6px]" />
        <div className="absolute left-[26%] top-[70%] h-4 w-4 rounded-full bg-white/60 blur-[6px]" />

        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.0)_0%,rgba(255,220,232,0.4)_55%,rgba(255,200,218,0.65)_100%)]" />
      </div>

      <motion.main
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 2.2, ease: [0.22, 0.8, 0.2, 1] }}
        className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 text-center"
      >
        <motion.div
          animate={{ y: [0, -6, 0], scale: [1, 1.02, 1] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center"
        >
          <h1 className="text-balance text-4xl font-semibold tracking-[0.08em] text-[#6d3748] drop-shadow-[0_12px_30px_rgba(255,170,195,0.45)] sm:text-5xl md:text-6xl">
            Will you be my Valentine? ❤️
          </h1>

          <div className="relative mt-12 flex min-h-[120px] w-full max-w-md items-center justify-center">
            <button
              type="button"
              onClick={() => router.push("/valentine/yes")}
              className="rounded-full border border-rose-300/60 bg-white/70 px-10 py-3 text-sm font-medium tracking-[0.25em] text-[#6d3748] shadow-[0_10px_25px_rgba(255,176,200,0.25)] backdrop-blur-md transition-all duration-500 hover:border-rose-300 hover:bg-white hover:shadow-[0_14px_30px_rgba(255,160,190,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-300/60"
            >
              Yes
            </button>

            <motion.button
              type="button"
              onMouseEnter={moveNo}
              onFocus={moveNo}
              onMouseDown={moveNo}
              onClick={(event) => {
                event.preventDefault();
                moveNo();
              }}
              animate={{ left: `${noPosition.x}%`, top: `${noPosition.y}%` }}
              transition={{ type: "spring", stiffness: 120, damping: 16 }}
              className="absolute rounded-full border border-rose-300/50 bg-white/60 px-9 py-3 text-sm font-medium tracking-[0.25em] text-[#7a4556] shadow-[0_8px_20px_rgba(255,170,190,0.2)] backdrop-blur-md transition-all duration-300 hover:shadow-[0_12px_24px_rgba(255,150,180,0.28)] focus-visible:outline-none"
              style={{ transform: "translate(-50%, -50%)" }}
            >
              No
            </motion.button>
          </div>
        </motion.div>
      </motion.main>
    </div>
  );
}
