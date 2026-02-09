"use client";

import { motion } from "framer-motion";

export default function ValentineYesPage() {
  const messageLines = [
    "Happy Valentine’s Day, my love Aastha ❤️",
    "I hope that every Valentine’s Day of my life is written with you in it—hand in hand, heart to heart, always.",
    "I feel endlessly blessed to have a wife like you: breathtakingly beautiful, irresistibly charming, and effortlessly captivating in every way.",
    "Thank you, my love, for choosing me, for loving me, for being you.",
    "My heart is kind to the world, but it belongs only to you—only you, today and forever.",
    "You are my peace, my desire, my safe place, and my greatest blessing.",
    "Every smile of yours feels like home, every touch feels like destiny.",
    "I don’t just love you—I choose you, every single day, in every lifetime.",
    "Always be mine, as I am forever yours.",
  ];

  const petals = [
    { left: "12%", top: "-10%", size: "8px", delay: "0s", duration: "22s" },
    { left: "22%", top: "-18%", size: "10px", delay: "4s", duration: "26s" },
    { left: "36%", top: "-14%", size: "7px", delay: "2s", duration: "24s" },
    { left: "52%", top: "-20%", size: "9px", delay: "6s", duration: "28s" },
    { left: "68%", top: "-16%", size: "8px", delay: "1s", duration: "25s" },
    { left: "78%", top: "-12%", size: "11px", delay: "3s", duration: "27s" },
  ];

  return (
    <div className="relative min-h-screen overflow-hidden bg-[radial-gradient(1200px_circle_at_15%_12%,rgba(255,90,120,0.35),transparent_45%),radial-gradient(1000px_circle_at_85%_10%,rgba(180,40,70,0.35),transparent_46%),radial-gradient(900px_circle_at_50%_82%,rgba(255,210,220,0.28),transparent_60%),linear-gradient(165deg,#2b0a14_0%,#4a0f1f_45%,#2a0712_100%)] text-[#f7e7ec]">
      <div className="pointer-events-none absolute inset-0">
        <motion.div
          className="absolute left-1/2 top-1/2 h-[26rem] w-[26rem] -translate-x-1/2 -translate-y-1/2"
          animate={{ scale: [1, 1.06, 1], opacity: [0.85, 1, 0.85] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        >
          <div className="absolute left-0 top-0 h-40 w-40 rounded-full bg-rose-500/50 blur-[16px]" />
          <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-rose-500/50 blur-[16px]" />
          <div className="absolute left-1/2 top-12 h-40 w-40 -translate-x-1/2 rotate-45 rounded-[32px] bg-rose-500/50 blur-[16px]" />
          <div className="absolute left-1/2 top-14 h-44 w-44 -translate-x-1/2 rotate-45 rounded-[36px] bg-pink-300/30 blur-[40px]" />
        </motion.div>

        {petals.map((petal) => (
          <span
            key={`${petal.left}-${petal.delay}`}
            className="absolute rounded-full bg-rose-200/70 blur-[1px]"
            style={{
              left: petal.left,
              top: petal.top,
              width: petal.size,
              height: petal.size,
              animation: `petal-float ${petal.duration} ease-in-out ${petal.delay} infinite`,
            }}
          />
        ))}

        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,210,220,0.08)_0%,rgba(120,20,40,0.35)_55%,rgba(0,0,0,0.55)_100%)]" />
      </div>
      <motion.main
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 2.6, ease: [0.22, 0.8, 0.2, 1] }}
        className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 text-center"
      >
        <motion.div
          animate={{ y: [0, -6, 0], scale: [1, 1.02, 1] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="flex w-full max-w-3xl flex-col items-center rounded-[32px] border border-[#f2c8b8]/50 bg-white/5 px-6 py-10 shadow-[0_30px_80px_rgba(20,0,8,0.45)] backdrop-blur-[6px] sm:px-10 sm:py-12"
        >
          {messageLines.map((line, index) => (
            <motion.p
              key={line}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + index * 0.18, duration: 1.4, ease: [0.22, 0.8, 0.2, 1] }}
              className={
                index === 0
                  ? "text-balance text-3xl font-semibold tracking-[0.08em] text-[#f8e9ee] drop-shadow-[0_12px_28px_rgba(255,140,165,0.35)] sm:text-4xl md:text-5xl"
                  : "mt-5 text-base leading-relaxed tracking-[0.08em] text-[#f7dfe6]/90 sm:text-lg"
              }
            >
              {line}
            </motion.p>
          ))}

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.4, duration: 1.6, ease: [0.22, 0.8, 0.2, 1] }}
            className="mt-8 text-sm font-medium tracking-[0.2em] text-[#ffe6ef] drop-shadow-[0_8px_24px_rgba(255,160,185,0.4)] sm:text-base"
          >
            I love you more than words, more than time, more than anything ❤️
          </motion.p>
        </motion.div>
      </motion.main>
    </div>
  );
}
