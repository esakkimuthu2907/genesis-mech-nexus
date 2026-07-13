import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import collegeLogo from "@/assets/logo.png";
import sympoLogo from "@/assets/sympo-logo.png.asset.json";
import gearChrome from "@/assets/gear-chrome.png";
import gearDark from "@/assets/gear-dark.png";

/**
 * Cinematic mechanical intro splash. Solid black background.
 * Logos rendered with mix-blend-mode: screen so their white backgrounds
 * fall away and only the artwork shines through.
 */
export function SplashScreen({ onDone }: { onDone: () => void }) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => {
      setVisible(false);
      setTimeout(onDone, 900);
    }, 5400);
    return () => clearTimeout(t);
  }, [onDone]);

  const line = {
    hidden: { opacity: 0, y: 24, filter: "blur(8px)" },
    show: (i: number) => ({
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { delay: 2.2 + i * 0.35, duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
    }),
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="splash"
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-black"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.08, filter: "blur(12px)" }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
        >
          {/* Cinematic mechanical gear transmission */}
          <motion.img
            src={gearChrome}
            alt=""
            aria-hidden
            className="absolute -left-40 -top-32 h-[520px] w-[520px] opacity-25 pointer-events-none select-none"
            style={{ filter: "drop-shadow(0 0 30px rgba(255,140,40,0.35))" }}
            animate={{ rotate: 360 }}
            transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
          />
          <motion.img
            src={gearDark}
            alt=""
            aria-hidden
            className="absolute -right-32 -bottom-32 h-[560px] w-[560px] opacity-30 pointer-events-none select-none"
            animate={{ rotate: -360 }}
            transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
          />
          <motion.img
            src={gearChrome}
            alt=""
            aria-hidden
            className="absolute right-[18%] top-[10%] h-[220px] w-[220px] opacity-20 pointer-events-none select-none"
            animate={{ rotate: -360 }}
            transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
          />
          <motion.img
            src={gearDark}
            alt=""
            aria-hidden
            className="absolute left-[15%] bottom-[12%] h-[180px] w-[180px] opacity-25 pointer-events-none select-none"
            animate={{ rotate: 360 }}
            transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
          />

          {/* Rotating orbit rings */}
          {[280, 400, 540].map((size, i) => (
            <motion.div
              key={size}
              className="absolute rounded-full border border-primary/25"
              style={{ width: size, height: size }}
              animate={{ rotate: i % 2 === 0 ? 360 : -360 }}
              transition={{ duration: 20 + i * 8, repeat: Infinity, ease: "linear" }}
            >
              <span
                className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full"
                style={{ background: "oklch(0.72 0.24 45)", boxShadow: "0 0 18px oklch(0.72 0.24 45)" }}
              />
            </motion.div>
          ))}

          {/* Ignition sparks */}
          {Array.from({ length: 28 }).map((_, i) => (
            <motion.span
              key={i}
              className="absolute h-1 w-1 rounded-full"
              style={{
                background: i % 2 ? "oklch(0.85 0.2 60)" : "oklch(0.65 0.27 25)",
                boxShadow: "0 0 10px currentColor",
                left: "50%",
                top: "50%",
              }}
              initial={{ x: 0, y: 0, opacity: 0 }}
              animate={{
                x: Math.cos((i / 28) * Math.PI * 2) * (180 + Math.random() * 240),
                y: Math.sin((i / 28) * Math.PI * 2) * (180 + Math.random() * 240),
                opacity: [0, 1, 0],
              }}
              transition={{ delay: 1.4 + (i % 6) * 0.05, duration: 1.8, ease: "easeOut" }}
            />
          ))}

          {/* Scanline sweep */}
          <motion.div
            aria-hidden
            className="absolute inset-x-0 h-[2px] pointer-events-none"
            style={{
              background: "linear-gradient(90deg, transparent, oklch(0.72 0.24 45), transparent)",
              boxShadow: "0 0 22px oklch(0.72 0.24 45)",
            }}
            initial={{ top: "0%", opacity: 0 }}
            animate={{ top: ["0%", "100%"], opacity: [0, 1, 0] }}
            transition={{ delay: 0.4, duration: 1.6, ease: "easeInOut" }}
          />

          {/* Logos — mix-blend-mode: screen strips their white background on black */}
          <div className="relative flex items-center gap-8 md:gap-14 mb-10">
            <motion.img
              src={collegeLogo}
              alt="Velammal Engineering College"
              className="h-24 w-24 md:h-32 md:w-32 object-contain"
              style={{ mixBlendMode: "screen", filter: "drop-shadow(0 0 22px rgba(255,140,40,0.55))" }}
              initial={{ opacity: 0, scale: 0.4, x: -80, rotate: -30 }}
              animate={{ opacity: 1, scale: 1, x: 0, rotate: 0 }}
              transition={{ delay: 0.2, duration: 1, ease: [0.22, 1, 0.36, 1] }}
            />

            <motion.div
              className="hidden md:block h-[2px] w-16 origin-left"
              style={{
                background: "linear-gradient(90deg, oklch(0.72 0.24 45), oklch(0.85 0.18 80))",
                boxShadow: "0 0 12px oklch(0.72 0.24 45)",
              }}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 1.1, duration: 0.5 }}
            />

            <motion.img
              src={sympoLogo.url}
              alt="Mech Symposium DXM 26"
              className="h-32 w-32 md:h-44 md:w-44 object-contain"
              style={{ mixBlendMode: "screen", filter: "drop-shadow(0 0 34px rgba(255,90,40,0.6))" }}
              initial={{ opacity: 0, scale: 2.2, filter: "blur(20px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              transition={{ delay: 1.2, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>

          {/* Text stack */}
          <div className="relative text-center px-6 max-w-3xl">
            <motion.h1
              custom={0}
              variants={line}
              initial="hidden"
              animate="show"
              className="font-display text-2xl md:text-4xl font-black tracking-[0.15em] text-transparent bg-clip-text"
              style={{
                backgroundImage:
                  "linear-gradient(90deg, oklch(0.85 0.18 80), oklch(0.72 0.24 45), oklch(0.65 0.27 25))",
              }}
            >
              VELAMMAL ENGINEERING COLLEGE
            </motion.h1>

            <motion.p
              custom={1}
              variants={line}
              initial="hidden"
              animate="show"
              className="mt-3 text-xs md:text-sm tracking-[0.3em] text-white/60 uppercase"
            >
              An Autonomous Institution, Affiliated to Anna University
            </motion.p>

            <motion.div
              custom={2}
              variants={line}
              initial="hidden"
              animate="show"
              className="mt-6 inline-block px-5 py-2 rounded-full border border-primary/40"
              style={{ background: "oklch(0.72 0.24 45 / 0.08)" }}
            >
              <span className="text-sm md:text-base font-semibold tracking-[0.2em] text-white">
                DEPARTMENT OF MECHANICAL ENGINEERING
              </span>
            </motion.div>

            <motion.p
              custom={3}
              variants={line}
              initial="hidden"
              animate="show"
              className="mt-8 font-display text-xl md:text-3xl font-bold tracking-[0.4em] text-white"
              style={{ textShadow: "0 0 20px oklch(0.72 0.24 45 / 0.6)" }}
            >
              PROUDLY PRESENTS
            </motion.p>

            <motion.div
              className="mx-auto mt-6 h-[3px] w-0 rounded-full"
              style={{
                background:
                  "linear-gradient(90deg, transparent, oklch(0.72 0.24 45), oklch(0.85 0.18 80), oklch(0.72 0.24 45), transparent)",
              }}
              animate={{ width: ["0%", "70%"] }}
              transition={{ delay: 3.6, duration: 0.9, ease: "easeOut" }}
            />
          </div>

          <button
            onClick={() => {
              setVisible(false);
              setTimeout(onDone, 500);
            }}
            className="absolute bottom-6 right-6 text-[10px] tracking-[0.3em] text-white/50 hover:text-primary transition-colors"
          >
            SKIP ▸
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
