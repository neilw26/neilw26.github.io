import type { CSSProperties } from "react";
import { Star } from "./Doodles";
import type { Season } from "../season";

const INK = "#1d1714";
const SKIN = "#d39b74";
const SKIN_SHADE = "#b9805c";
const HAIR = "#191514";

/** Things that fall or drift inside the photo: [x, startY, size, duration s, delay s]. */
const FLAKES: [number, number, number, number, number][] = [
  [14, -10, 2.2, 7, 0],
  [36, -40, 1.6, 9, 2.5],
  [58, -20, 2.4, 8, 5],
  [82, -60, 1.4, 10, 1],
  [108, -30, 2, 7.5, 3.5],
  [134, -50, 1.8, 9.5, 6],
  [156, -15, 2.4, 8.5, 0.8],
  [178, -45, 1.6, 7, 4.2],
  [192, -25, 2, 10, 7],
  [24, -70, 1.8, 8, 6.5],
];

const delayed = (duration: number, delay: number): CSSProperties => ({
  animationDuration: `${duration}s`,
  animationDelay: `-${delay}s`,
});

function Flower({ x, y, r = 2.6, petal = "#f8bbd0", center = "#e75a8c" }: {
  x: number; y: number; r?: number; petal?: string; center?: string;
}) {
  const petals = [0, 72, 144, 216, 288].map((deg) => {
    const rad = (deg * Math.PI) / 180;
    return (
      <circle
        key={deg}
        cx={x + Math.cos(rad) * r * 1.05}
        cy={y + Math.sin(rad) * r * 1.05}
        r={r}
        fill={petal}
      />
    );
  });
  return (
    <g>
      {petals}
      <circle cx={x} cy={y} r={r * 0.62} fill={center} />
    </g>
  );
}

function Backdrop({ season }: { season: Season }) {
  if (season === "winter") {
    return (
      <>
        <defs>
          <linearGradient id="avatar-winter-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#86aed0" />
            <stop offset="1" stopColor="#dbe9f4" />
          </linearGradient>
        </defs>
        <rect width="200" height="200" fill="url(#avatar-winter-sky)" />
        <path
          d="M0 150 L34 104 L58 128 L94 88 L130 126 L160 98 L200 138 L200 200 L0 200 Z"
          fill="#eef5fa"
          stroke="#b5cde0"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path d="M94 88 L84 100 L94 97 L104 101 Z M160 98 L152 106 L160 104 L168 107 Z" fill="#ffffff" />
        {FLAKES.map(([x, y, r, d, delay], i) => (
          <circle key={i} className="avatar-fall" cx={x} cy={y} r={r} fill="#fff" style={delayed(d, delay)} />
        ))}
      </>
    );
  }

  if (season === "spring") {
    return (
      <>
        <defs>
          <linearGradient id="avatar-spring-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#bfe3ef" />
            <stop offset="1" stopColor="#eef6e2" />
          </linearGradient>
        </defs>
        <rect width="200" height="200" fill="url(#avatar-spring-sky)" />
        <path d="M0 158 C 40 138, 80 150, 112 158 C 142 146, 176 140, 200 150 L200 200 L0 200 Z" fill="#a5d36f" />
        <path d="M0 176 C 50 160, 110 172, 200 164 L200 200 L0 200 Z" fill="#82b84f" />
        {/* Blossom branches */}
        <path
          d="M-6 30 C 20 35, 40 26, 64 35 M30 31 C 36 21, 44 15, 54 12 M206 52 C 182 47, 166 56, 148 49"
          stroke="#6d4c41"
          strokeWidth="3.4"
          strokeLinecap="round"
          fill="none"
        />
        <Flower x={18} y={31} />
        <Flower x={44} y={25} r={3} />
        <Flower x={54} y={12} />
        <Flower x={64} y={35} r={3} />
        <Flower x={6} y={38} r={2.2} />
        <Flower x={186} y={47} r={3} />
        <Flower x={166} y={54} />
        <Flower x={150} y={48} r={2.4} />
        {FLAKES.map(([x, y, r, d, delay], i) => (
          <ellipse
            key={i}
            className="avatar-petal"
            cx={x}
            cy={y}
            rx={r * 1.3}
            ry={r * 0.8}
            fill={i % 2 ? "#f8bbd0" : "#f48fb1"}
            style={delayed(d + 2, delay)}
          />
        ))}
      </>
    );
  }

  if (season === "summer") {
    return (
      <>
        <defs>
          <linearGradient id="avatar-summer-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#4fc3f0" />
            <stop offset="0.6" stopColor="#c3effb" />
          </linearGradient>
        </defs>
        <rect width="200" height="200" fill="url(#avatar-summer-sky)" />
        {/* Sun */}
        <g className="avatar-sun-rays" stroke="#ffc94a" strokeWidth="2.4" strokeLinecap="round">
          <path d="M162 12 v6 M162 58 v6 M136 38 h6 M182 38 h6 M144 20 l4 4 M176 52 l4 4 M144 56 l4 -4 M176 24 l4 -4" />
        </g>
        <circle cx="162" cy="38" r="15" fill="#ffd166" stroke="#f4b740" strokeWidth="1.5" />
        {/* Gulls */}
        <path
          d="M24 40 q5 -5 10 0 q5 -5 10 0 M52 28 q3.5 -3.5 7 0 q3.5 -3.5 7 0"
          stroke="#2b3a3a"
          strokeWidth="1.6"
          strokeLinecap="round"
          fill="none"
        />
        {/* Sea */}
        <rect x="0" y="116" width="200" height="50" fill="#18a3b5" />
        <rect x="0" y="116" width="200" height="6" fill="#56c7d3" />
        <path
          className="avatar-wave"
          d="M-40 132 q10 -4 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 M-40 146 q10 -4 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0"
          stroke="#e6fbff"
          strokeWidth="1.8"
          strokeLinecap="round"
          fill="none"
          opacity="0.8"
        />
        {/* Sand */}
        <path d="M0 152 C 50 143, 150 148, 200 140 L200 200 L0 200 Z" fill="#f2d49b" />
        <path d="M0 152 C 50 143, 150 148, 200 140" stroke="#fff6e0" strokeWidth="2.5" fill="none" opacity="0.8" />
        {/* Palm */}
        <path d="M12 204 C 16 172, 19 150, 30 120" stroke="#8d6e63" strokeWidth="5" strokeLinecap="round" fill="none" />
        <g fill="#2e8b3e" stroke="#1f5f2a" strokeWidth="1" strokeLinejoin="round">
          <path d="M30 120 C 15 110, 5 115, -2 126 C 10 117, 20 116, 30 120 Z" />
          <path d="M30 120 C 40 104, 56 104, 64 113 C 52 108, 42 110, 30 120 Z" />
          <path d="M30 120 C 24 102, 13 96, 2 99 C 13 101, 22 108, 30 120 Z" />
          <path d="M30 120 C 45 117, 55 124, 59 135 C 50 127, 40 122, 30 120 Z" />
        </g>
      </>
    );
  }

  // Autumn: the original warm brick wall
  return (
    <>
      <rect width="200" height="200" fill="#a85a42" />
      <circle cx="30" cy="40" r="38" fill="#8f4a36" opacity="0.45" />
      <circle cx="172" cy="150" r="46" fill="#8f4a36" opacity="0.4" />
      <circle cx="160" cy="30" r="30" fill="#bd6c50" opacity="0.45" />
      <circle cx="40" cy="160" r="26" fill="#bd6c50" opacity="0.35" />
    </>
  );
}

/** Snow piled on the polaroid with icicles hanging down over the photo. */
const ICICLES: [number, number, number][] = [
  [12, 16, 4], [26, 28, 5], [40, 13, 4], [57, 23, 5], [74, 34, 5.5], [91, 15, 4],
  [109, 26, 5], [127, 19, 4.5], [145, 32, 5.5], [161, 14, 4], [177, 24, 5], [191, 15, 4],
];

function Icicles() {
  return (
    <svg className="portrait-icicles" viewBox="0 0 200 48" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="icicle-ice" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="1" stopColor="#a9d3f0" stopOpacity="0.85" />
        </linearGradient>
      </defs>
      {ICICLES.map(([x, len, w]) => (
        <path
          key={x}
          d={`M${x - w} 9 Q ${x - 0.6} ${9 + len * 0.55} ${x} ${9 + len} Q ${x + 0.6} ${9 + len * 0.55} ${x + w} 9 Z`}
          fill="url(#icicle-ice)"
          stroke="#8dbbdc"
          strokeWidth="0.8"
          strokeLinejoin="round"
        />
      ))}
      <circle className="icicle-drip" cx="74" cy="43" r="1.6" fill="#a9d3f0" />
      <circle className="icicle-drip late" cx="145" cy="41" r="1.5" fill="#a9d3f0" />
      <path
        d="M-2 7 C 8 0, 20 2, 30 4 C 42 -1, 56 2, 64 5 C 78 0, 92 3, 100 4 C 112 -1, 126 2, 136 5 C 150 0, 164 3, 172 4 C 184 0, 194 2, 202 7 L202 12 L-2 12 Z"
        fill="#ffffff"
        stroke="#a9c9e0"
        strokeWidth="1"
      />
    </svg>
  );
}

/** Hand-drawn, gently animated portrait for the hero. Dresses for the season. */
export default function Portrait({ season }: { season: Season }) {
  return (
    <figure className={`hero-portrait portrait-${season}`}>
      <span className="portrait-tape" aria-hidden="true" />
      {season === "winter" ? <Icicles /> : null}
      <svg
        className="avatar"
        viewBox="0 0 200 200"
        role="img"
        aria-label={`Illustrated portrait of Neil, smiling, in a ${season} scene`}
      >
        <defs>
          <clipPath id="avatar-frame">
            <rect width="200" height="200" />
          </clipPath>
          <clipPath id="avatar-lenses">
            <rect x="66" y="76" width="30" height="24" rx="11" />
            <rect x="104" y="76" width="30" height="24" rx="11" />
          </clipPath>
        </defs>

        <g clipPath="url(#avatar-frame)">
          <Backdrop season={season} />

          <g className="avatar-figure">
            {/* Neck */}
            <path
              d="M86 126 L86 152 C 92 158, 108 158, 114 152 L114 126 Z"
              fill={SKIN_SHADE}
              stroke={INK}
              strokeWidth="2"
            />

            {/* Suit */}
            <path
              d="M12 204 C 16 170, 48 150, 100 148 C 152 150, 184 170, 188 204 Z"
              fill="#25252b"
              stroke={INK}
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            {/* Shirt */}
            <path d="M80 150 L100 188 L120 150 C 112 145, 88 145, 80 150 Z" fill="#f4efe6" />
            {/* Tie */}
            <path d="M94 151 L106 151 L104 161 L96 161 Z" fill="#2b3a67" />
            <path d="M96 161 L104 161 L108 192 L100 202 L92 192 Z" fill="#2b3a67" />
            <path
              d="M95 170 L105 166 M94 180 L106 175 M93 190 L107 184"
              stroke="#c9d1e6"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            {/* Lapels */}
            <path
              d="M78 149 L100 190 L92 204 L66 168 Z"
              fill="#1b1b20"
              stroke={INK}
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <path
              d="M122 149 L100 190 L108 204 L134 168 Z"
              fill="#1b1b20"
              stroke={INK}
              strokeWidth="2"
              strokeLinejoin="round"
            />

            {season === "winter" ? (
              /* Knit scarf */
              <g stroke={INK} strokeWidth="1.8" strokeLinejoin="round">
                <path d="M104 157 L115 156 L119 190 L108 192 Z" fill="#c0392b" />
                <path d="M107 168 L117 167 M108 178 L118 177" stroke="#f3d9d4" strokeWidth="1.6" />
                <path d="M79 143 C 90 153, 110 153, 121 143 L124 154 C 111 166, 89 166, 76 154 Z" fill="#d64535" />
                <path d="M84 155 C 94 160, 106 160, 116 155" stroke="#f3d9d4" strokeWidth="1.6" fill="none" />
              </g>
            ) : null}

            {season === "spring" ? <Flower x={128} y={172} r={2.8} petal="#fbd3e1" center="#e75a8c" /> : null}

            {season === "summer" ? (
              /* Flower lei */
              <g stroke={INK} strokeWidth="0.8">
                {[
                  [78, 150], [83.5, 157], [89, 162], [94.5, 165], [100, 166],
                  [105.5, 165], [111, 162], [116.5, 157], [122, 150],
                ].map(([x, y], i) => (
                  <circle key={i} cx={x} cy={y} r="4.4" fill={["#ff6b6b", "#ffd166", "#f78fb3"][i % 3]} />
                ))}
              </g>
            ) : null}

            <g className="avatar-head">
              {/* Ears */}
              <ellipse cx="59" cy="98" rx="7" ry="11" fill={SKIN} stroke={INK} strokeWidth="2.2" />
              <ellipse cx="141" cy="98" rx="7" ry="11" fill={SKIN} stroke={INK} strokeWidth="2.2" />

              {/* Face */}
              <path
                d="M60 88 C 60 56, 78 42, 100 42 C 122 42, 140 56, 140 88 C 140 116, 124 138, 100 140 C 76 138, 60 116, 60 88 Z"
                fill={SKIN}
                stroke={INK}
                strokeWidth="2.5"
              />
              {/* Light stubble */}
              <path
                d="M65 106 C 72 128, 86 138, 100 139 C 114 138, 128 128, 135 106 C 127 121, 114 128, 100 128 C 86 128, 73 121, 65 106 Z"
                fill="#3a2a22"
                opacity="0.13"
              />
              {/* Cheeks: rosier in the cold */}
              <ellipse cx="72" cy="108" rx="7" ry="4" fill="#e07a5f" opacity={season === "winter" ? 0.5 : 0.28} />
              <ellipse cx="128" cy="108" rx="7" ry="4" fill="#e07a5f" opacity={season === "winter" ? 0.5 : 0.28} />

              {/* Hair */}
              <path
                d="M56 94 C 49 60, 62 31, 92 27 C 113 23, 137 30, 145 50 C 151 65, 147 82, 143 94 C 141 77, 137 67, 129 62 C 112 67, 91 64, 75 55 C 69 66, 63 77, 60 95 Z"
                fill={HAIR}
                stroke={INK}
                strokeWidth="2"
                strokeLinejoin="round"
              />
              <path
                d="M82 40 C 97 33, 116 35, 129 44 M92 32 C 104 29, 116 30, 124 34"
                stroke="#3d3431"
                strokeWidth="2"
                strokeLinecap="round"
                fill="none"
              />
              {season === "winter" ? (
                <path
                  d="M64 54 C 72 30, 124 24, 138 46 C 132 42, 126 44, 120 40 C 110 45, 98 38, 88 43 C 81 40, 72 46, 64 54 Z"
                  fill="#ffffff"
                  stroke="#a9c9e0"
                  strokeWidth="1.2"
                  strokeLinejoin="round"
                />
              ) : null}

              {/* Eyebrows */}
              <g className="avatar-brows">
                <path
                  d="M70 73 C 76 68, 86 68, 92 71 M108 71 C 114 68, 124 68, 130 73"
                  stroke={HAIR}
                  strokeWidth="4.5"
                  strokeLinecap="round"
                  fill="none"
                />
              </g>

              {/* Eyes */}
              <g className="avatar-eyes">
                <ellipse cx="81" cy="88" rx="4.2" ry="4.6" fill={INK} />
                <ellipse cx="119" cy="88" rx="4.2" ry="4.6" fill={INK} />
                <circle cx="82.6" cy="86.4" r="1.3" fill="#fff" />
                <circle cx="120.6" cy="86.4" r="1.3" fill="#fff" />
              </g>
              {/* Smile crinkles */}
              <path
                d="M74 95 C 79 98, 85 98, 89 95 M111 95 C 115 98, 121 98, 126 95"
                stroke={INK}
                strokeWidth="1.4"
                strokeLinecap="round"
                fill="none"
                opacity="0.35"
              />

              {/* Glasses */}
              <g fill="none" stroke="#120f0e" strokeLinecap="round">
                <rect x="66" y="76" width="30" height="24" rx="11" strokeWidth="3.4" fill="rgba(255,255,255,0.07)" />
                <rect x="104" y="76" width="30" height="24" rx="11" strokeWidth="3.4" fill="rgba(255,255,255,0.07)" />
                <path d="M96 86 C 98 82.5, 102 82.5, 104 86" strokeWidth="2.6" />
                <path d="M66 84 L58 81 M134 84 L142 81" strokeWidth="2.6" />
              </g>
              <g clipPath="url(#avatar-lenses)">
                <rect className="avatar-glint" x="40" y="60" width="9" height="60" fill="#fff" opacity="0.55" />
              </g>

              {/* Nose */}
              <path
                d="M100 91 C 98 100, 96 105, 98 108.5 C 100 110.5, 103 110, 105 108"
                stroke="#94593e"
                strokeWidth="2"
                strokeLinecap="round"
                fill="none"
              />

              {/* Big smile */}
              <path
                d="M83 115 C 89 129, 111 129, 117 115 C 106 118.5, 94 118.5, 83 115 Z"
                fill="#6b2a22"
                stroke={INK}
                strokeWidth="2"
                strokeLinejoin="round"
              />
              <path
                d="M86 116.6 C 95 119.4, 105 119.4, 114 116.6 L112.4 120.4 C 104 122.4, 96 122.4, 87.6 120.4 Z"
                fill="#fffaf1"
              />
              <path
                d="M81 113.5 C 82 115, 83 116, 84.5 116.5 M119 113.5 C 118 115, 117 116, 115.5 116.5"
                stroke={INK}
                strokeWidth="1.6"
                strokeLinecap="round"
                fill="none"
              />
            </g>
          </g>
        </g>
      </svg>

      <figcaption className="portrait-caption">
        <Star />
        <span>full-stack dev @ Ford</span>
      </figcaption>
    </figure>
  );
}
