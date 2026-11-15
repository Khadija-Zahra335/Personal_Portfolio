/**
 * Decorative layer behind the page:
 *  teal glow from the top (dark mode only) + faint teal grid + shooting stars
 */

const STARS = [
  { left: "2%", top: "4%", delay: "0s" },
  { left: "30%", top: "10%", delay: "1s" },
  { left: "12%", top: "38%", delay: "2.5s" },
  { left: "45%", top: "24%", delay: "4s" },
  { left: "20%", top: "52%", delay: "7s" },
];

export default function BackgroundEffects() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      {/* Teal glow fading into the background (hidden in light mode via globals.css) */}
      <div className="nex-glow absolute inset-x-0 top-0 h-[1400px] bg-gradient-to-b from-highlight/25 via-highlight/10 to-transparent" />

      {/* Grid: 32px on mobile, 65px on desktop, faded towards the edges */}
      <div className="absolute inset-x-0 top-0 h-[1400px] bg-[linear-gradient(to_right,var(--color-highlight)_1px,transparent_1px),linear-gradient(to_bottom,var(--color-highlight)_1px,transparent_1px)] bg-size-[32px_32px] opacity-[0.12] [mask-image:radial-gradient(90%_90%_at_50%_0%,black_40%,transparent_100%)] md:bg-size-[65px_65px]" />

      {/* Shooting stars */}
      <div className="container-site relative h-[1065px]">
        {STARS.map((star, i) => (
          <span
            key={i}
            className="absolute h-px w-[100px] rotate-[5deg] overflow-hidden rounded-sm opacity-0 animate-shooting"
            style={{ left: star.left, top: star.top, animationDelay: star.delay }}
          >
            <span className="relative block h-full w-full rounded-sm bg-gradient-to-l from-highlight/70 to-transparent">
              <span className="absolute right-0 top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-highlight/40 shadow-[0_0_6px_1px_var(--color-highlight)]" />
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}