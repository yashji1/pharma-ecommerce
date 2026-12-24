import heartHolo from "../../assets/images/hero/heart-holo.webp";

// Tints the render (background already keyed to transparent) into a cyan hologram.
const HOLO_FILTER = "grayscale(1) contrast(1.3) brightness(1.2) sepia(1) hue-rotate(145deg) saturate(2.8)";

// One ECG beat: flat, P wave, sharp QRS spike, T wave, flat. Repeated across the line.
const BEAT = "l40 0 l8 -6 l8 6 l14 0 l6 10 l8 -62 l9 76 l7 -24 l18 0 l10 -10 l12 10 l60 0";
const ECG_PATH = `M0 60 ${Array.from({ length: 6 }, () => BEAT).join(" ")} L1400 60`;

// Fixed positions so the particles look scattered but render identically every time.
const PARTICLES = [
  [8, 22, 0], [16, 70, 1.4], [24, 38, 2.6], [31, 84, 0.8], [38, 12, 3.4], [46, 62, 1.9],
  [55, 28, 4.1], [62, 78, 0.4], [70, 16, 2.2], [77, 54, 3.8], [84, 32, 1.1], [91, 72, 2.9],
  [12, 50, 4.6], [50, 90, 3.1], [88, 8, 0.6], [66, 44, 5.2],
];

export default function HoloHeart() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Hexagon grid, strongest around the heart */}
      <svg
        className="absolute inset-0 h-full w-full opacity-[0.16]"
        style={{ maskImage: "radial-gradient(circle at 72% 50%, #000 0%, transparent 60%)", WebkitMaskImage: "radial-gradient(circle at 72% 50%, #000 0%, transparent 60%)" }}
      >
        <defs>
          <pattern id="hex" width="56" height="97" patternUnits="userSpaceOnUse" patternTransform="scale(0.9)">
            <path d="M28 0 L56 16 L56 48 L28 64 L0 48 L0 16 Z M28 64 L28 97" fill="none" stroke="#5eead4" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#hex)" />
      </svg>

      {/* ECG trace: faint baseline plus a bright pulse sweeping across */}
      <svg
        className="absolute right-0 top-[56%] hidden h-32 w-[58%] -translate-y-1/2 lg:block"
        viewBox="0 0 1400 120"
        preserveAspectRatio="none"
        style={{ maskImage: "linear-gradient(90deg, transparent, #000 18%, #000 85%, transparent)", WebkitMaskImage: "linear-gradient(90deg, transparent, #000 18%, #000 85%, transparent)" }}
      >
        <path d={ECG_PATH} fill="none" stroke="#2dd4bf" strokeOpacity="0.18" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
        <path
          d={ECG_PATH}
          fill="none"
          stroke="#99f6e4"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
          className="animate-ecg-sweep"
          style={{ strokeDasharray: "220 2400", filter: "drop-shadow(0 0 6px #2dd4bf)" }}
        />
      </svg>

      {/* Particles */}
      {PARTICLES.map(([left, top, delay]) => (
        <span
          key={`${left}-${top}`}
          className="animate-particle absolute h-1 w-1 rounded-full bg-teal-200 shadow-[0_0_10px_3px_rgba(94,234,212,0.6)]"
          style={{ left: `${left}%`, top: `${top}%`, animationDelay: `${delay}s` }}
        />
      ))}

      {/* The heart, on the right */}
      <div className="absolute right-[4%] top-1/2 hidden aspect-[4/5] h-[min(74vh,38rem)] -translate-y-[52%] lg:block xl:right-[8%]">
        {/* Scanner rings */}
        <div className="animate-spin-slow absolute inset-[6%] rounded-full border border-dashed border-teal-300/25" />
        <div className="animate-spin-slower absolute inset-[14%] rounded-full border border-teal-300/15" />
        <div className="animate-holo-glow absolute inset-[18%] rounded-full bg-[radial-gradient(circle,rgba(45,212,191,0.45),rgba(14,116,144,0.15)_45%,transparent_70%)] blur-2xl" />

        <div className="animate-holo-beat absolute inset-0">
          {/* Bloom */}
          <img
            src={heartHolo}
            alt=""
            className="absolute inset-0 h-full w-full object-contain opacity-80"
            style={{ filter: `${HOLO_FILTER} blur(24px)` }}
          />
          {/* Sharp heart */}
          <img
            src={heartHolo}
            alt=""
            className="absolute inset-0 h-full w-full object-contain"
            style={{ filter: `${HOLO_FILTER} drop-shadow(0 0 18px rgba(45,212,191,0.55))` }}
          />
        </div>
      </div>
    </div>
  );
}
