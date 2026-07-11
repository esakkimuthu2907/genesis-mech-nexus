import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import collegeLogo from "@/assets/logo.png";
import sympoLogo from "@/assets/sympo-logo.png.asset.json";

/**
 * Cinematic splash screen. Shows once per session.
 * Sequence:
 *  1) College logo zoom + orbit gears
 *  2) Symposium (DXM 26) logo slam-in with sparks
 *  3) Text reveal — VELAMMAL / Autonomous / Dept of Mechanical Engineering / PROUDLY PRESENTS
 */
export function SplashScreen({ onDone }: { onDone: () => void }) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => {
      setVisible(false);
      // let exit animation play
      setTimeout(onDone, 900);
    }, 5200);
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
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden"
          style={{
            background:
              "radial-gradient(ellipse at center, #0a1224 0%, #05070d 55%, #000 100%)",
          }}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.08, filter: "blur(12px)" }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
        >
          {/* Rotating orbit rings */}
          {[280, 400, 540].map((size, i) => (
            <motion.div
              key={size}
              className="absolute rounded-full border border-primary/20"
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

          {/* Sparks */}
          {Array.from({ length: 24 }).map((_, i) => (
            <motion.span
              key={i}
              className="absolute h-1 w-1 rounded-full"
              style={{
                background: i % 2 ? "oklch(0.82 0.2 60)" : "oklch(0.65 0.27 25)",
                boxShadow: "0 0 10px currentColor",
                left: "50%",
                top: "50%",
              }}
              initial={{ x: 0, y: 0, opacity: 0 }}
              animate={{
                x: Math.cos((i / 24) * Math.PI * 2) * (180 + Math.random() * 220),
                y: Math.sin((i / 24) * Math.PI * 2) * (180 + Math.random() * 220),
                opacity: [0, 1, 0],
              }}
              transition={{ delay: 1.4 + (i % 6) * 0.05, duration: 1.6, ease: "easeOut" }}
            />
          ))}

          {/* Logos */}
          <div className="relative flex items-center gap-8 md:gap-14 mb-10">
            <motion.img
              src={collegeLogo}
              alt="Velammal Engineering College"
              className="h-24 w-24 md:h-32 md:w-32 object-contain drop-shadow-[0_0_30px_oklch(0.72_0.24_45/0.6)]"
              initial={{ opacity: 0, scale: 0.4, x: -80, rotate: -30 }}
              animate={{ opacity: 1, scale: 1, x: 0, rotate: 0 }}
              transition={{ delay: 0.2, duration: 1, ease: [0.22, 1, 0.36, 1] }}
            />

            {/* Connector spark */}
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
              className="h-32 w-32 md:h-44 md:w-44 object-contain drop-shadow-[0_0_40px_oklch(0.65_0.27_25/0.7)]"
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
              className="mt-3 text-xs md:text-sm tracking-[0.3em] text-muted-foreground uppercase"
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
              <span className="text-sm md:text-base font-semibold tracking-[0.2em] text-foreground">
                DEPARTMENT OF MECHANICAL ENGINEERING
              </span>
            </motion.div>

            <motion.p
              custom={3}
              variants={line}
              initial="hidden"
              animate="show"
              className="mt-8 font-display text-xl md:text-3xl font-bold tracking-[0.4em]"
              style={{
                color: "oklch(0.9 0.02 260)",
                textShadow: "0 0 20px oklch(0.72 0.24 45 / 0.6)",
              }}
            >
              PROUDLY PRESENTS
            </motion.p>

            {/* Scanline underline */}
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

          {/* Skip */}
          <button
            onClick={() => {
              setVisible(false);
              setTimeout(onDone, 500);
            }}
            className="absolute bottom-6 right-6 text-[10px] tracking-[0.3em] text-muted-foreground hover:text-primary transition-colors"
          >
            SKIP ▸
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
