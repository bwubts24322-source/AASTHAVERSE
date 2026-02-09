"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

export default function Home() {
  const router = useRouter();

  return (
    <div className="relative min-h-screen overflow-hidden bg-[radial-gradient(1200px_circle_at_10%_12%,rgba(255,214,230,0.85),transparent_48%),radial-gradient(1000px_circle_at_85%_8%,rgba(255,198,214,0.7),transparent_45%),radial-gradient(900px_circle_at_50%_80%,rgba(255,240,245,0.9),transparent_60%),linear-gradient(165deg,#fff6f8_0%,#ffe5ee_46%,#fff8fb_100%)] text-[#6a3a49]">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 left-1/2 h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-rose-200/70 blur-[140px] animate-[float-slow_60s_ease-in-out_infinite]" />
        <div className="absolute top-16 right-[-140px] h-[24rem] w-[24rem] rounded-full bg-pink-200/70 blur-[140px] animate-[drift-slow_70s_ease-in-out_infinite]" />
        <div className="absolute bottom-[-220px] left-[-140px] h-[30rem] w-[30rem] rounded-full bg-rose-100/80 blur-[160px] animate-[float-slow_80s_ease-in-out_infinite]" />
        <div className="absolute bottom-[8%] right-[12%] h-[18rem] w-[18rem] rounded-full bg-pink-100/70 blur-[140px] animate-[drift-slow_76s_ease-in-out_infinite]" />

        <div className="absolute left-[14%] top-[30%] h-3 w-3 rounded-full bg-white/60 blur-[4px] animate-[drift-slow_62s_ease-in-out_infinite]" />
        <div className="absolute left-[70%] top-[20%] h-4 w-4 rounded-full bg-white/50 blur-[5px] animate-[float-slow_68s_ease-in-out_infinite]" />
        <div className="absolute left-[78%] top-[62%] h-3 w-3 rounded-full bg-white/45 blur-[4px] animate-[drift-slow_66s_ease-in-out_infinite]" />
        <div className="absolute left-[26%] top-[70%] h-3 w-3 rounded-full bg-white/55 blur-[4px] animate-[float-slow_72s_ease-in-out_infinite]" />

        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.0)_0%,rgba(255,225,235,0.35)_55%,rgba(255,210,225,0.6)_100%)]" />
      </div>

      <motion.main
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 2.8, ease: [0.22, 0.8, 0.2, 1] }}
        className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 text-center"
      >
        <motion.div
          animate={{ y: [0, -8, 0], scale: [1, 1.02, 1] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center"
        >
          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 2.4, ease: [0.22, 0.8, 0.2, 1] }}
            className="text-balance text-5xl font-semibold tracking-[0.12em] text-[#6a3a49] drop-shadow-[0_14px_30px_rgba(255,176,200,0.4)] sm:text-6xl md:text-7xl"
          >
            Welcome to AASTHAVERSE ✨
          </motion.h1>

          <motion.button
            type="button"
            onClick={() => router.push("/valentine")}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 2.2, ease: [0.22, 0.8, 0.2, 1] }}
            className="group relative mt-8 inline-flex items-center text-sm font-medium tracking-[0.4em] text-[#7a4a5a]/80 transition-all duration-700 hover:text-[#5e3242] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-300/50"
          >
            My Love 💖
            <span className="absolute -bottom-3 left-1/2 h-px w-14 -translate-x-1/2 bg-[#e7a8bd]/70 blur-[0.5px] transition-all duration-700 group-hover:w-24 group-hover:bg-[#e28aa7]" />
          </motion.button>
        </motion.div>
      </motion.main>
    </div>
  );
}
    