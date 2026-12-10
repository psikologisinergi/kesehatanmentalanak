import { motion } from "framer-motion";

const SKIN = "#f4cfa6";
const INK = "#1f2a3a";
const LINE = "#cfe1f5";

const enter = (delay) => ({
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] },
});

function Face({ cx, cy, mouthY = 11 }) {
  return (
    <>
      <g className="anim-blink">
        <circle cx={cx - 9} cy={cy} r="3" fill={INK} />
        <circle cx={cx + 9} cy={cy} r="3" fill={INK} />
      </g>
      <path
        d={`M${cx - 9} ${cy + mouthY} Q${cx} ${cy + mouthY + 9} ${cx + 9} ${
          cy + mouthY
        }`}
        stroke={INK}
        strokeWidth="2.5"
        fill="none"
        strokeLinecap="round"
      />
      <circle cx={cx - 16} cy={cy + 9} r="4" fill="#f2a9a0" opacity=".5" />
      <circle cx={cx + 16} cy={cy + 9} r="4" fill="#f2a9a0" opacity=".5" />
    </>
  );
}

export default function Students() {
  return (
    <svg
      viewBox="0 0 400 400"
      className="absolute inset-0 h-full w-full"
      role="img"
      aria-label="Ilustrasi siswa SMP dan SMA"
    >
      <ellipse
        cx="200"
        cy="336"
        rx="155"
        ry="14"
        fill="#abcaed"
        opacity=".55"
      />

      {/* dekorasi */}
      <circle
        className="anim-float"
        cx="58"
        cy="86"
        r="7"
        fill="#80abde"
        opacity=".55"
      />
      <circle className="anim-float2" cx="346" cy="118" r="10" fill="#abcaed" />
      <circle
        className="anim-float2"
        cx="40"
        cy="250"
        r="5"
        fill="#5b8fcc"
        opacity=".4"
      />
      <path
        className="anim-twinkle"
        d="M332 48v22M321 59h22"
        stroke="#5b8fcc"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <path
        className="anim-twinkle"
        style={{ animationDelay: "-1.4s" }}
        d="M70 150v14M63 157h14"
        stroke="#4073b1"
        strokeWidth="3"
        strokeLinecap="round"
      />

      {/* SMP: siswa laki-laki */}
      <motion.g {...enter(0.2)}>
        <g className="anim-float">
          <rect x="108" y="292" width="12" height="36" rx="5" fill={SKIN} />
          <rect x="130" y="292" width="12" height="36" rx="5" fill={SKIN} />
          <rect x="108" y="312" width="12" height="14" fill="#fff" />
          <rect x="130" y="312" width="12" height="14" fill="#fff" />
          <ellipse cx="113" cy="328" rx="12" ry="6" fill="#1f3552" />
          <ellipse cx="137" cy="328" rx="12" ry="6" fill="#1f3552" />
          <rect x="104" y="252" width="42" height="44" rx="8" fill="#2c4c75" />
          <rect
            x="100"
            y="182"
            width="50"
            height="78"
            rx="14"
            fill="#fff"
            stroke={LINE}
            strokeWidth="2"
          />
          <path d="M117 182 L125 197 L133 182Z" fill="#e4eefa" />
          <rect x="132" y="212" width="10" height="10" rx="2" fill="#e4eefa" />
          <rect
            x="88"
            y="188"
            width="14"
            height="24"
            rx="7"
            fill="#fff"
            stroke={LINE}
            strokeWidth="2"
          />
          <rect x="91" y="206" width="9" height="38" rx="4.5" fill={SKIN} />
          <g className="anim-wave">
            <rect x="145" y="140" width="10" height="46" rx="5" fill={SKIN} />
            <circle cx="150" cy="138" r="8" fill={SKIN} />
            <rect
              x="142"
              y="178"
              width="16"
              height="22"
              rx="7"
              fill="#fff"
              stroke={LINE}
              strokeWidth="2"
            />
          </g>
          <circle cx="125" cy="152" r="28" fill={SKIN} />
          <path
            d="M96 150 Q94 118 125 118 Q156 118 154 150 Q146 133 125 134 Q104 133 96 150Z"
            fill={INK}
          />
          <Face cx={125} cy={154} />
          <g className="anim-twinkle" style={{ animationDuration: "4s" }}>
            <rect
              x="162"
              y="88"
              width="64"
              height="32"
              rx="16"
              fill="#fff"
              stroke={LINE}
              strokeWidth="2"
            />
            <path
              d="M172 118 L168 130 L184 119Z"
              fill="#fff"
              stroke={LINE}
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <text
              x="194"
              y="109"
              textAnchor="middle"
              fontSize="15"
              fontWeight="800"
              fill="#345d91"
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              Halo!
            </text>
          </g>
        </g>
        <rect x="94" y="354" width="62" height="24" rx="12" fill="#345d91" />
        <text
          x="125"
          y="371"
          textAnchor="middle"
          fontSize="13"
          fontWeight="800"
          fill="#fff"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          SMP
        </text>
      </motion.g>

      {/* SMA: siswi berhijab */}
      <motion.g {...enter(0.45)}>
        <g className="anim-float2">
          <rect x="262" y="298" width="10" height="30" rx="4" fill={SKIN} />
          <rect x="279" y="298" width="10" height="30" rx="4" fill={SKIN} />
          <rect x="262" y="314" width="10" height="12" fill="#fff" />
          <rect x="279" y="314" width="10" height="12" fill="#fff" />
          <ellipse cx="267" cy="329" rx="11" ry="6" fill="#1f3552" />
          <ellipse cx="284" cy="329" rx="11" ry="6" fill="#1f3552" />
          <path d="M250 256 L302 256 L311 306 L241 306Z" fill="#8d9bb0" />
          <path
            d="M262 258 L258 305M276 258 L276 305M290 258 L294 305"
            stroke="#7a889e"
            strokeWidth="1.5"
          />
          <rect
            x="247"
            y="188"
            width="58"
            height="74"
            rx="14"
            fill="#fff"
            stroke={LINE}
            strokeWidth="2"
          />
          <path
            d="M236 160 Q236 126 276 124 Q316 126 316 160 Q318 190 302 206 L250 206 Q234 190 236 160Z"
            fill="#fff"
            stroke={LINE}
            strokeWidth="2"
          />
          <ellipse cx="276" cy="158" rx="22" ry="25" fill={SKIN} />
          <Face cx={276} cy={158} mouthY={10} />
          <rect
            x="241"
            y="204"
            width="14"
            height="24"
            rx="7"
            fill="#fff"
            stroke={LINE}
            strokeWidth="2"
          />
          <rect
            x="297"
            y="204"
            width="14"
            height="24"
            rx="7"
            fill="#fff"
            stroke={LINE}
            strokeWidth="2"
          />
          <rect x="248" y="222" width="10" height="22" rx="5" fill={SKIN} />
          <rect x="294" y="222" width="10" height="22" rx="5" fill={SKIN} />
          <rect x="251" y="224" width="50" height="13" rx="3" fill="#4073b1" />
          <rect x="253" y="214" width="46" height="11" rx="3" fill="#80abde" />
          <circle cx="256" cy="238" r="6" fill={SKIN} />
          <circle cx="296" cy="238" r="6" fill={SKIN} />
        </g>
        <rect x="245" y="354" width="62" height="24" rx="12" fill="#4073b1" />
        <text
          x="276"
          y="371"
          textAnchor="middle"
          fontSize="13"
          fontWeight="800"
          fill="#fff"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          SMA
        </text>
      </motion.g>
    </svg>
  );
}
