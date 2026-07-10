import gearChrome from "@/assets/gear-chrome.png";
import gearDark from "@/assets/gear-dark.png";
import tools from "@/assets/tools-glow.png";
import blueprint from "@/assets/mech-blueprint.jpg";

/**
 * Site-wide decorative mechanical backdrop.
 * Renders multi-colored neon glow orbs (red/pink/blue/green),
 * rotating gear silhouettes, blueprint overlay, and floating tools.
 * Fixed, pointer-events-none, z-0 — sits behind all page content.
 */
export function MechBackdrop() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-0 overflow-hidden">
      {/* Blueprint texture */}
      <div
        className="absolute inset-0 opacity-[0.07] mix-blend-screen"
        style={{ backgroundImage: `url(${blueprint})`, backgroundSize: "700px 700px", backgroundRepeat: "repeat" }}
      />

      {/* Grid overlay */}
      <div className="absolute inset-0 bg-blueprint opacity-40" />

      {/* Multi-color neon glow orbs */}
      <div className="absolute -top-40 -left-40 h-[520px] w-[520px] rounded-full blur-3xl opacity-60"
           style={{ background: "radial-gradient(circle, oklch(0.65 0.26 25 / 0.55), transparent 65%)" }} />
      <div className="absolute top-1/3 -right-52 h-[600px] w-[600px] rounded-full blur-3xl opacity-55"
           style={{ background: "radial-gradient(circle, oklch(0.7 0.28 340 / 0.5), transparent 65%)" }} />
      <div className="absolute bottom-[-160px] left-1/4 h-[560px] w-[560px] rounded-full blur-3xl opacity-50"
           style={{ background: "radial-gradient(circle, oklch(0.72 0.18 240 / 0.5), transparent 65%)" }} />
      <div className="absolute top-2/3 left-[-120px] h-[420px] w-[420px] rounded-full blur-3xl opacity-45"
           style={{ background: "radial-gradient(circle, oklch(0.78 0.22 150 / 0.45), transparent 65%)" }} />
      <div className="absolute top-10 left-1/2 h-[380px] w-[380px] rounded-full blur-3xl opacity-40"
           style={{ background: "radial-gradient(circle, oklch(0.75 0.22 50 / 0.4), transparent 65%)" }} />

      {/* Rotating gears */}
      <img
        src={gearChrome}
        alt=""
        loading="lazy"
        className="absolute -left-24 top-24 h-72 w-72 opacity-25 animate-spin-slow drop-glow-red"
      />
      <img
        src={gearDark}
        alt=""
        loading="lazy"
        className="absolute right-[-90px] top-1/2 h-96 w-96 opacity-20 animate-spin-slower drop-glow-blue"
      />
      <img
        src={gearChrome}
        alt=""
        loading="lazy"
        className="absolute left-1/3 bottom-10 h-56 w-56 opacity-20 animate-spin-slower drop-glow-green"
      />
      <img
        src={gearDark}
        alt=""
        loading="lazy"
        className="absolute right-1/4 top-10 h-40 w-40 opacity-15 animate-spin-slow drop-glow-pink"
      />

      {/* Floating tools accent */}
      <img
        src={tools}
        alt=""
        loading="lazy"
        className="absolute bottom-20 right-16 h-40 w-40 opacity-30 animate-float drop-glow-red"
      />

      {/* Fire ember dots */}
      {Array.from({ length: 18 }).map((_, i) => {
        const colors = [
          "oklch(0.75 0.22 50)",
          "oklch(0.7 0.28 340)",
          "oklch(0.72 0.18 240)",
          "oklch(0.78 0.22 150)",
          "oklch(0.65 0.26 25)",
        ];
        const c = colors[i % colors.length];
        return (
          <span
            key={i}
            className="absolute rounded-full animate-pulse-glow"
            style={{
              top: `${(i * 53) % 100}%`,
              left: `${(i * 37) % 100}%`,
              width: 4 + (i % 4),
              height: 4 + (i % 4),
              background: c,
              boxShadow: `0 0 12px ${c}, 0 0 28px ${c}`,
              animationDelay: `${(i % 6) * 0.4}s`,
            }}
          />
        );
      })}

      {/* Vignette top/bottom */}
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-background to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-background to-transparent" />
    </div>
  );
}
