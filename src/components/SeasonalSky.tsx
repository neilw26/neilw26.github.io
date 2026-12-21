import type { CSSProperties } from "react";
import type { Season } from "../season";

const COUNT = 18;

/** Deterministic pseudo-random in [0, 1) so the layout is stable across renders. */
function rand(i: number, salt: number) {
  const x = Math.sin(i * 127.1 + salt * 311.7) * 43758.5453;
  return x - Math.floor(x);
}

/** Autumn leaf outlines and veins, drawn in a 40×40 box with the stem at the bottom. */
const LEAF_SHAPES = [
  {
    // Maple
    body: "M20 2 L23 10 L28 7 L27 15 L35 13 L31 20 L38 23 L29 26 L31 31 L23 29 L21 36 L19 36 L17 29 L9 31 L11 26 L2 23 L9 20 L5 13 L13 15 L12 7 L17 10 Z",
    veins: "M20 35 L20 7 M20 24 L31 15 M20 24 L9 15 M20 28 L30 25 M20 28 L10 25",
  },
  {
    // Oak
    body: "M20 3 C 24 4, 25 8, 23 10 C 27 9, 29 12, 26 15 C 31 15, 32 19, 28 21 C 32 23, 31 27, 26 27 C 28 31, 25 34, 21 32 L20.6 36 L19.4 36 L19 32 C 15 34, 12 31, 14 27 C 9 27, 8 23, 12 21 C 8 19, 9 15, 14 15 C 11 12, 13 9, 17 10 C 15 8, 16 4, 20 3 Z",
    veins: "M20 35 L20 6 M20 13 L25 11 M20 13 L15 11 M20 20 L27 18 M20 20 L13 18 M20 26 L25 26 M20 26 L15 26",
  },
  {
    // Elm / birch
    body: "M20 3 C 26 7, 32 14, 31 22 C 30 29, 25 33, 20 36 C 15 33, 10 29, 9 22 C 8 14, 14 7, 20 3 Z",
    veins: "M20 35 L20 6 M20 13 L26 10 M20 13 L14 10 M20 20 L28 16 M20 20 L12 16 M20 27 L27 23 M20 27 L13 23",
  },
];

/** [leaf color, vein / outline color] */
const LEAF_COLORS = [
  ["#c0392b", "#7a1f14"], // crimson
  ["#e0701f", "#8f3d0f"], // pumpkin
  ["#e3a521", "#94650c"], // gold
  ["#a8532a", "#5e2c14"], // rust
  ["#d4512a", "#80270f"], // scarlet-orange
  ["#9c8a3c", "#5a4e1c"], // dry olive
];

function Leaf({ i }: { i: number }) {
  const shape = LEAF_SHAPES[i % LEAF_SHAPES.length];
  const [fill, vein] = LEAF_COLORS[Math.floor(rand(i, 8) * LEAF_COLORS.length)];
  return (
    <svg className="leaf" viewBox="0 0 40 40">
      <path d="M20 35 C 20.5 37, 21.5 38.5, 23 39.5" stroke={vein} strokeWidth="1.6" strokeLinecap="round" fill="none" />
      <path d={shape.body} fill={fill} stroke={vein} strokeWidth="1" strokeLinejoin="round" />
      {/* Soft light patch for a little depth */}
      <path d={shape.body} fill="#fff" opacity="0.12" transform="translate(20 20) scale(0.55) translate(-24 -26)" />
      <path d={shape.veins} stroke={vein} strokeWidth="0.9" strokeLinecap="round" fill="none" opacity="0.75" />
    </svg>
  );
}

/** One arm of each snowflake design, pointing up from the center; drawn six times. */
const FLAKE_ARMS = [
  // Fern: feathery side branches
  "M0 0 V-17 M0 -5 L-4 -8.5 M0 -5 L4 -8.5 M0 -10 L-3.6 -13.4 M0 -10 L3.6 -13.4 M0 -14 L-2 -16 M0 -14 L2 -16",
  // Plate: broad V branches
  "M0 0 V-16 M0 -9 L-5.5 -12.5 M0 -9 L5.5 -12.5 M-2.4 -4.5 L0 -6 L2.4 -4.5",
  // Dendrite: diamond tip
  "M0 0 V-12.5 M0 -12.5 L-2.6 -15.2 L0 -18 L2.6 -15.2 Z M0 -6.5 L-4.2 -9.8 M0 -6.5 L4.2 -9.8",
];

function Snowflake({ i }: { i: number }) {
  const arm = FLAKE_ARMS[i % FLAKE_ARMS.length];
  return (
    <svg className="flake" viewBox="-20 -20 40 40">
      <g fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        {[0, 60, 120, 180, 240, 300].map((deg) => (
          <path key={deg} d={arm} transform={`rotate(${deg})`} />
        ))}
        <path d="M0 -3.4 L2.9 -1.7 L2.9 1.7 L0 3.4 L-2.9 1.7 L-2.9 -1.7 Z" strokeWidth="1.3" />
      </g>
    </svg>
  );
}

/**
 * A light ambient layer over the page: snowflakes in winter, blossom petals in spring,
 * sun sparkles drifting up in summer, tumbling leaves in autumn. Purely decorative.
 */
export default function SeasonalSky({ season }: { season: Season }) {
  const autumn = season === "autumn";
  const winter = season === "winter";

  const pieces = Array.from({ length: COUNT }, (_, i) => {
    const size = autumn
      ? 15 + rand(i, 1) * 13
      : winter
        ? 9 + rand(i, 1) * 15
        : 6 + rand(i, 1) * 9;
    const style = {
      left: `${(rand(i, 2) * 100).toFixed(2)}%`,
      "--size": `${size.toFixed(1)}px`,
      "--drift": `${((rand(i, 3) - 0.5) * (autumn ? 220 : 120)).toFixed(0)}px`,
      "--spin": `${(180 + rand(i, 4) * 360).toFixed(0)}deg`,
      "--flutter": `${(2.8 + rand(i, 9) * 2.6).toFixed(1)}s`,
      animationDuration: `${(11 + rand(i, 5) * 12).toFixed(1)}s`,
      animationDelay: `${(-rand(i, 6) * 22).toFixed(1)}s`,
      opacity: (0.45 + rand(i, 7) * 0.45).toFixed(2),
    } as CSSProperties;
    return (
      <span
        key={i}
        className={`sky-piece ${i % 3 === 0 ? "alt" : ""} ${winter && size < 14 ? "far" : ""}`}
        style={style}
      >
        {autumn ? <Leaf i={i} /> : null}
        {winter ? <Snowflake i={i} /> : null}
      </span>
    );
  });

  return (
    <div className={`seasonal-sky sky-${season}`} aria-hidden="true">
      {pieces}
    </div>
  );
}
