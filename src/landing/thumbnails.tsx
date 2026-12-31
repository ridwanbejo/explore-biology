/** Lightweight SVG illustrations for gallery cards (no 3D needed on the landing page). */

export function HumanCellThumbnail() {
  return (
    <svg viewBox="0 0 320 200" role="img" aria-label="Illustration of a human cell">
      <defs>
        <radialGradient id="hc-cyto" cx="45%" cy="40%" r="70%">
          <stop offset="0" stopColor="#fff1cf" />
          <stop offset="1" stopColor="#f2c98c" />
        </radialGradient>
        <radialGradient id="hc-nuc" cx="40%" cy="35%" r="70%">
          <stop offset="0" stopColor="#c9b6f0" />
          <stop offset="1" stopColor="#6f84d4" />
        </radialGradient>
      </defs>
      <ellipse cx="160" cy="100" rx="140" ry="85" fill="url(#hc-cyto)" stroke="#d6a660" strokeWidth="3" />
      <path d="M70 60 Q100 30 140 45" fill="none" stroke="#7d8fd8" strokeWidth="5" strokeLinecap="round" />
      <path d="M62 75 Q95 40 150 52" fill="none" stroke="#7d8fd8" strokeWidth="5" strokeLinecap="round" />
      <circle cx="110" cy="100" r="42" fill="url(#hc-nuc)" />
      <circle cx="102" cy="104" r="13" fill="#4a1f5c" />
      <g fill="#ef8b3a" stroke="#b75f1c" strokeWidth="2">
        <rect x="190" y="38" width="56" height="24" rx="12" transform="rotate(15 218 50)" />
        <rect x="230" y="105" width="22" height="50" rx="11" />
        <rect x="175" y="130" width="50" height="22" rx="11" transform="rotate(-20 200 141)" />
      </g>
      <g fill="#f06292">
        <circle cx="262" cy="80" r="9" />
        <circle cx="200" cy="96" r="7" />
      </g>
      <g fill="#9ccc65">
        <circle cx="150" cy="165" r="8" />
        <circle cx="270" cy="140" r="6" />
      </g>
      <path d="M70 130 Q85 150 60 160 M80 140 Q95 160 75 168" fill="none" stroke="#e46f86" strokeWidth="5" strokeLinecap="round" />
    </svg>
  )
}

export function EuglenaThumbnail() {
  return (
    <svg viewBox="0 0 320 200" role="img" aria-label="Illustration of a Euglena cell">
      <defs>
        <linearGradient id="eu-body" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#f3cf63" />
          <stop offset="0.5" stopColor="#fbe7a6" />
          <stop offset="1" stopColor="#f3cf63" />
        </linearGradient>
      </defs>
      {/* flagellum */}
      <path
        d="M78 96 C60 80 50 50 70 40 C95 28 120 60 140 45 C160 30 175 55 195 40"
        fill="none"
        stroke="#7ea65a"
        strokeWidth="4"
        strokeLinecap="round"
        transform="translate(-40 10)"
      />
      {/* spindle body, anterior to the left */}
      <path d="M40 100 C60 55 140 52 200 70 C250 85 290 98 305 100 C290 102 250 115 200 130 C140 148 60 145 40 100 Z" fill="url(#eu-body)" stroke="#c9a23c" strokeWidth="3" />
      {/* pellicle stripes */}
      <g stroke="#d9b24b" strokeWidth="1.5" opacity="0.7">
        {[80, 110, 140, 170, 200, 230, 260].map((x) => (
          <path key={x} d={`M${x} 62 Q${x + 18} 100 ${x - 4} 140`} fill="none" />
        ))}
      </g>
      {/* reservoir + eyespot */}
      <ellipse cx="62" cy="100" rx="14" ry="9" fill="#c9a86a" opacity="0.8" />
      <circle cx="74" cy="88" r="6" fill="#d2452c" />
      <circle cx="78" cy="114" r="8" fill="#8cd3f5" />
      {/* nucleus */}
      <circle cx="150" cy="100" r="22" fill="#d9a35a" />
      <circle cx="151" cy="100" r="7" fill="#d4572a" />
      {/* chloroplasts */}
      <g fill="#6db35a" stroke="#2f7a2f" strokeWidth="2">
        <ellipse cx="110" cy="78" rx="16" ry="9" />
        <ellipse cx="110" cy="122" rx="16" ry="9" />
        <ellipse cx="195" cy="82" rx="15" ry="8" />
        <ellipse cx="195" cy="118" rx="15" ry="8" />
        <ellipse cx="240" cy="100" rx="13" ry="7" />
      </g>
      <g fill="#1f5e2a">
        <circle cx="110" cy="78" r="3.5" />
        <circle cx="110" cy="122" r="3.5" />
        <circle cx="195" cy="82" r="3" />
        <circle cx="195" cy="118" r="3" />
        <circle cx="240" cy="100" r="3" />
      </g>
      {/* paramylon */}
      <g fill="#f8f3dc" stroke="#d8cfa2">
        <ellipse cx="225" cy="70" rx="6" ry="3" />
        <ellipse cx="265" cy="110" rx="5" ry="3" />
        <ellipse cx="130" cy="138" rx="6" ry="3" />
      </g>
    </svg>
  )
}

export function ParameciumThumbnail() {
  return (
    <svg viewBox="0 0 320 200" role="img" aria-label="Illustration of a Paramecium cell">
      <defs>
        <linearGradient id="pa-body" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#7f9fdc" />
          <stop offset="1" stopColor="#dbe6fa" />
        </linearGradient>
      </defs>
      {/* cilia */}
      <path
        d="M40 95 C50 50 140 35 210 55 C255 68 290 85 296 100 C290 120 250 140 205 150 C175 156 165 125 140 128 C100 132 50 140 40 95 Z"
        fill="none"
        stroke="#5a6f8f"
        strokeWidth="10"
        strokeDasharray="1.5 4"
        opacity="0.8"
      />
      {/* slipper-shaped body with the oral groove on the lower edge */}
      <path
        d="M40 95 C50 50 140 35 210 55 C255 68 290 85 296 100 C290 120 250 140 205 150 C175 156 165 125 140 128 C100 132 50 140 40 95 Z"
        fill="url(#pa-body)"
        stroke="#5d7fb5"
        strokeWidth="3"
      />
      <path d="M150 128 C160 118 172 116 182 128" fill="none" stroke="#4f78b8" strokeWidth="3" />
      {/* contractile vacuoles with radiating canals */}
      {[
        [80, 90],
        [250, 100],
      ].map(([cx, cy]) => (
        <g key={cx} stroke="#33415c" strokeWidth="2" fill="none">
          {[0, 51, 103, 154, 206, 257, 309].map((a) => (
            <path
              key={a}
              d={`M${cx + 9 * Math.cos((a * Math.PI) / 180)} ${cy + 9 * Math.sin((a * Math.PI) / 180)} L${cx + 22 * Math.cos(((a + 12) * Math.PI) / 180)} ${cy + 22 * Math.sin(((a + 12) * Math.PI) / 180)}`}
            />
          ))}
          <circle cx={cx} cy={cy} r="8" fill="#eef4ff" />
        </g>
      ))}
      {/* macronucleus + micronucleus */}
      <ellipse cx="150" cy="78" rx="30" ry="18" fill="#9a8f86" stroke="#5c3a2e" strokeWidth="3" />
      <circle cx="185" cy="70" r="6" fill="#8a3b46" stroke="#5c3a2e" strokeWidth="2" />
      {/* food vacuoles */}
      <g fill="#a7d14f" stroke="#5f7d1f" strokeWidth="2">
        <circle cx="205" cy="120" r="11" />
        <circle cx="115" cy="112" r="9" />
        <circle cx="225" cy="80" r="8" />
      </g>
      <g fill="#f2e35a">
        <circle cx="203" cy="118" r="3" />
        <circle cx="117" cy="110" r="2.5" />
      </g>
    </svg>
  )
}

export function PlantCellThumbnail() {
  return (
    <svg viewBox="0 0 320 200" role="img" aria-label="Illustration of a plant cell">
      <defs>
        <linearGradient id="pc-cyto" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c6ecf7" />
          <stop offset="1" stopColor="#9fd6ea" />
        </linearGradient>
        <radialGradient id="pc-vac" cx="40%" cy="35%" r="75%">
          <stop offset="0" stopColor="#6f8be0" />
          <stop offset="1" stopColor="#3a56b8" />
        </radialGradient>
        <radialGradient id="pc-nuc" cx="40%" cy="35%" r="70%">
          <stop offset="0" stopColor="#c9b6f0" />
          <stop offset="1" stopColor="#6f84d4" />
        </radialGradient>
      </defs>
      {/* wall, membrane, cytoplasm */}
      <rect x="22" y="22" width="276" height="156" rx="26" fill="#3f9a45" />
      <rect x="34" y="34" width="252" height="132" rx="20" fill="#ffd83d" />
      <rect x="38" y="38" width="244" height="124" rx="17" fill="url(#pc-cyto)" />
      {/* vacuole */}
      <path d="M70 70 C80 48 150 46 168 66 C184 86 176 128 150 140 C120 150 76 140 66 112 C60 96 62 82 70 70 Z" fill="url(#pc-vac)" stroke="#8fa8f0" strokeWidth="3" />
      {/* nucleus + nucleolus */}
      <ellipse cx="226" cy="108" rx="34" ry="36" fill="url(#pc-nuc)" />
      <circle cx="230" cy="106" r="11" fill="#4a1f5c" />
      <path d="M262 80 C284 96 284 124 262 142" fill="none" stroke="#e0a63e" strokeWidth="5" strokeLinecap="round" />
      <path d="M270 72 C296 94 296 130 270 150" fill="none" stroke="#e0a63e" strokeWidth="4" strokeLinecap="round" opacity="0.7" />
      {/* chloroplasts */}
      <g fill="#4fae4f" stroke="#2b7a35" strokeWidth="2">
        <ellipse cx="62" cy="56" rx="22" ry="11" transform="rotate(30 62 56)" />
        <ellipse cx="148" cy="48" rx="20" ry="10" transform="rotate(-6 148 48)" />
        <ellipse cx="66" cy="148" rx="19" ry="10" transform="rotate(20 66 148)" />
      </g>
      <g stroke="#1b5e2a" strokeWidth="2" opacity="0.8">
        <path d="M52 58 L72 50 M54 63 L74 55" />
        <path d="M138 50 L158 46 M139 55 L159 51" />
        <path d="M58 150 L76 144" />
      </g>
      {/* golgi, mitochondria, peroxisome */}
      <g fill="none" stroke="#e46f86" strokeWidth="4" strokeLinecap="round">
        <path d="M118 152 Q140 142 164 152" />
        <path d="M120 158 Q140 149 162 158" />
      </g>
      <g fill="#ef8b3a" stroke="#b75f1c" strokeWidth="2">
        <rect x="176" y="44" width="30" height="13" rx="6.5" transform="rotate(8 191 50)" />
        <rect x="246" y="52" width="13" height="28" rx="6.5" />
      </g>
      <circle cx="50" cy="102" r="7" fill="#9ccc65" stroke="#5b8a2a" strokeWidth="2" />
      {/* plasmodesmata */}
      <g stroke="#e8a53a" strokeWidth="5" strokeLinecap="round">
        <path d="M110 22 L110 34 M120 22 L120 34 M200 22 L200 34" />
      </g>
    </svg>
  )
}

export function LeafTissueThumbnail() {
  return (
    <svg viewBox="0 0 320 200" role="img" aria-label="Illustration of a leaf cross-section">
      <defs>
        <linearGradient id="lt-top" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#b4e3a2" />
          <stop offset="1" stopColor="#8ccf7a" />
        </linearGradient>
      </defs>
      {/* top surface + cuticle */}
      <path d="M30 70 L210 20 L300 52 L120 104 Z" fill="url(#lt-top)" stroke="#5aa04a" strokeWidth="2" />
      {/* front face */}
      <path d="M30 70 L120 104 L120 186 L30 150 Z" fill="#2d8a3b" />
      <path d="M120 104 L300 52 L300 134 L120 186 Z" fill="#4aa44f" />
      {/* epidermis */}
      <path d="M126 112 L296 63 L296 76 L126 126 Z" fill="#cfe9ee" stroke="#2d8a3b" strokeWidth="2" />
      <path d="M126 168 L296 118 L296 128 L126 178 Z" fill="#cfe9ee" stroke="#2d8a3b" strokeWidth="2" />
      {/* palisade cells */}
      <g fill="#a9def0" stroke="#1f6e2e" strokeWidth="2">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <rect key={i} x={134 + i * 27} y={118 - i * 7.6} width="21" height="30" rx="7" />
        ))}
      </g>
      <g fill="#dfe3e8">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <rect key={i} x={140 + i * 27} y={123 - i * 7.6} width="9" height="19" rx="4" />
        ))}
      </g>
      <g fill="#7cc043">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <g key={i}>
            <rect x={136 + i * 27} y={124 - i * 7.6} width="4" height="8" rx="2" />
            <rect x={148 + i * 27} y={133 - i * 7.6} width="4" height="8" rx="2" />
          </g>
        ))}
      </g>
      {/* spongy cells */}
      <g fill="#a9def0" stroke="#1f6e2e" strokeWidth="2">
        <circle cx="152" cy="158" r="10" />
        <circle cx="200" cy="146" r="11" />
        <circle cx="244" cy="134" r="10" />
        <circle cx="274" cy="126" r="8" />
      </g>
      {/* guard cells around a stoma */}
      <g fill="#a9def0" stroke="#1f7a30" strokeWidth="2.5">
        <circle cx="158" cy="176" r="5" />
        <circle cx="172" cy="172" r="5" />
      </g>
    </svg>
  )
}

export function NeuronThumbnail() {
  const dendrites = [
    'M70 90 Q50 76 36 56 Q30 46 26 36',
    'M44 66 Q34 62 18 64',
    'M36 56 Q46 40 52 28',
    'M68 98 Q46 100 28 96 Q18 94 10 88',
    'M28 96 Q22 108 14 118',
    'M72 112 Q58 134 46 150 Q40 160 36 172',
    'M46 150 Q32 148 20 152',
    'M82 78 Q82 56 90 40 Q94 30 96 20',
    'M90 40 Q104 34 112 24',
  ]
  const spines: [number, number][] = [[50, 74], [40, 60], [33, 44], [58, 100], [34, 98], [52, 138], [44, 156], [84, 58], [92, 34], [20, 64], [100, 34]]
  const nissl: [number, number][] = [[80, 108], [86, 114], [108, 112], [114, 104], [78, 94], [112, 90], [92, 86]]
  return (
    <svg viewBox="0 0 320 200" role="img" aria-label="Illustration of a myelinated multipolar neuron">
      <defs>
        <radialGradient id="nr-soma" cx="42%" cy="38%" r="70%">
          <stop offset="0" stopColor="#dde3f6" />
          <stop offset="1" stopColor="#a9b8e6" />
        </radialGradient>
        <radialGradient id="nr-nuc" cx="40%" cy="35%" r="70%">
          <stop offset="0" stopColor="#b3a2d6" />
          <stop offset="1" stopColor="#8f7bb5" />
        </radialGradient>
      </defs>
      {/* dendritic tree */}
      <g stroke="#9fb3e3" strokeWidth="3.5" strokeLinecap="round" fill="none">
        {dendrites.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
      <g fill="#f0a4c4">
        {spines.map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="2.4" />
        ))}
      </g>
      {/* axon hillock and axon */}
      <path d="M118 88 Q136 96 150 98 L150 102 Q136 104 118 112 Z" fill="#b9a3e0" />
      <line x1="150" y1="100" x2="256" y2="100" stroke="#d9c88a" strokeWidth="4" strokeLinecap="round" />
      {/* myelin sheaths with nodes of Ranvier between them */}
      <g fill="#f6efe0" stroke="#d8c9a8" strokeWidth="1.5">
        <rect x="156" y="90" width="30" height="20" rx="10" />
        <rect x="192" y="90" width="30" height="20" rx="10" />
        <rect x="228" y="90" width="24" height="20" rx="10" />
      </g>
      <g fill="#e05a6e">
        <circle cx="189" cy="100" r="2.6" />
        <circle cx="225" cy="100" r="2.6" />
      </g>
      {/* soma, nucleus and organelles */}
      <ellipse cx="96" cy="100" rx="30" ry="26" fill="url(#nr-soma)" stroke="#8d9bd0" strokeWidth="2.5" />
      <circle cx="100" cy="100" r="13" fill="url(#nr-nuc)" stroke="#6f5a95" strokeWidth="1.5" />
      <circle cx="104" cy="102" r="4.5" fill="#4a2d6c" />
      <g fill="#4f63a8">
        {nissl.map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="1.8" />
        ))}
      </g>
      <g fill="#ef8b3a">
        <ellipse cx="78" cy="112" rx="5" ry="2.4" transform="rotate(-25 78 112)" />
        <ellipse cx="116" cy="94" rx="4.5" ry="2.2" transform="rotate(30 116 94)" />
      </g>
      <path d="M80 86 q5 -4 10 0 M80 90 q5 -4 10 0 M80 94 q5 -4 10 0" stroke="#e6c34a" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      {/* terminal branches with synaptic boutons and vesicles */}
      <g stroke="#c9a8d8" strokeWidth="3" strokeLinecap="round" fill="none">
        <path d="M252 100 Q268 86 282 74" />
        <path d="M252 100 L284 100" />
        <path d="M252 100 Q268 114 282 126" />
      </g>
      <g fill="#c58bd6" stroke="#9a62ad" strokeWidth="1.5">
        <circle cx="290" cy="68" r="10" />
        <circle cx="298" cy="100" r="10" />
        <circle cx="290" cy="132" r="10" />
      </g>
      <g fill="#52d0c4">
        <circle cx="287" cy="66" r="2" />
        <circle cx="293" cy="70" r="2" />
        <circle cx="295" cy="98" r="2" />
        <circle cx="301" cy="102" r="2" />
        <circle cx="287" cy="130" r="2" />
        <circle cx="293" cy="134" r="2" />
      </g>
    </svg>
  )
}

export function AmoebaThumbnail() {
  return (
    <svg viewBox="0 0 320 200" role="img" aria-label="Illustration of an amoeba">
      <defs>
        <radialGradient id="am-body" cx="45%" cy="40%" r="70%">
          <stop offset="0" stopColor="#e4ebf0" />
          <stop offset="1" stopColor="#b4c6d4" />
        </radialGradient>
      </defs>
      {/* outline with pseudopods */}
      <path
        d="M118 22 C138 14 150 32 148 52 C158 66 176 54 190 62 C214 56 236 66 246 78 C268 78 292 86 286 108 C290 128 262 138 248 138 C240 156 218 168 196 160 C186 176 160 186 140 176 C124 170 120 156 124 142 C108 150 86 150 76 136 C62 142 40 132 52 116 C36 106 40 84 62 82 C58 66 78 56 96 62 C98 44 104 30 118 22 Z"
        fill="url(#am-body)"
        stroke="#7f98ab"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      {/* ectoplasm rim */}
      <path
        d="M120 32 C134 28 140 40 138 54 C150 72 172 62 188 70 C208 66 228 72 238 84 C256 84 274 90 272 106 C274 120 256 126 244 126 C236 144 218 156 200 150 C190 164 164 172 146 166 C134 160 132 150 136 138 C120 144 100 142 92 130 C78 134 62 128 68 118 C54 108 56 94 72 94 C68 78 86 70 106 74 C106 56 108 40 120 32 Z"
        fill="none"
        stroke="#ffffff"
        strokeWidth="2"
        opacity="0.7"
      />
      {/* nucleus */}
      <ellipse cx="146" cy="108" rx="20" ry="18" fill="#9a8fb8" opacity="0.8" />
      <g fill="#40365c">
        {[[138, 100], [148, 98], [156, 106], [140, 112], [150, 114], [160, 114], [134, 108], [146, 106], [154, 120], [142, 120]].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="2.4" />
        ))}
      </g>
      {/* contractile vacuole */}
      <circle cx="196" cy="94" r="12" fill="#e6f4fb" stroke="#8fb6cc" strokeWidth="2" />
      {/* food vacuoles */}
      <g stroke="#7aa05a" strokeWidth="2" fill="#dfeccb">
        <circle cx="112" cy="94" r="8" />
        <circle cx="226" cy="100" r="10" />
        <circle cx="190" cy="132" r="12" />
      </g>
      <g fill="#4a3b2b">
        <circle cx="226" cy="100" r="4" />
        <circle cx="188" cy="131" r="6" />
        <circle cx="193" cy="136" r="3" />
      </g>
      <circle cx="112" cy="94" r="3.5" fill="#4f9a3a" />
      {/* granules */}
      <g fill="#8b8670">
        {[[84, 108], [100, 124], [168, 80], [206, 114], [128, 74], [120, 132], [166, 138], [240, 112], [88, 96]].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="1.8" />
        ))}
      </g>
    </svg>
  )
}

export function PhotoreceptorThumbnail() {
  const rods = [62, 82, 102, 170, 190, 256]
  const cones = [136, 222]
  const bipolars = [82, 136, 180, 236]
  const ganglia = [96, 176, 232]
  const melanin: [number, number][] = [[50, 34], [72, 36], [92, 33], [118, 35], [150, 33], [160, 36], [204, 34], [240, 35], [266, 33], [124, 31]]
  return (
    <svg viewBox="0 0 320 200" role="img" aria-label="Illustration of a retina cross-section with rods, cones, bipolar and ganglion cells">
      <defs>
        <linearGradient id="pr-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f1c4a6" />
          <stop offset="0.2" stopColor="#d6755f" />
          <stop offset="0.6" stopColor="#dc806a" />
          <stop offset="1" stopColor="#f0a58f" />
        </linearGradient>
        <linearGradient id="pr-arrow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f7dd96" />
          <stop offset="1" stopColor="#efc265" />
        </linearGradient>
      </defs>
      <rect x="40" y="20" width="240" height="160" fill="url(#pr-bg)" />
      {/* pigment epithelium with nuclei, melanin and villi */}
      <rect x="40" y="6" width="240" height="30" rx="5" fill="#f4cdb1" />
      <g fill="#eab394">
        {Array.from({ length: 18 }, (_, i) => (
          <path key={i} d={`M${48 + i * 13} 34 q2 12 4 0 z`} />
        ))}
      </g>
      <g fill="#a56cc0">
        {[85, 150, 205, 255].map((x) => (
          <ellipse key={x} cx={x} cy="17" rx="11" ry="6.5" />
        ))}
      </g>
      <g fill="#8c4f30">
        {melanin.map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="1.6" />
        ))}
      </g>
      {/* rods: outer segment, narrow stalk, body with nucleus, toothed foot */}
      {rods.map((x) => (
        <g key={x}>
          <rect x={x - 3.5} y="14" width="7" height="46" rx="3.5" fill="#9fca4d" stroke="#7fa83a" strokeWidth="1" />
          <g stroke="#d3e79a" strokeWidth="1">
            {[22, 30, 38, 46, 54].map((y) => (
              <line key={y} x1={x - 3} y1={y} x2={x + 3} y2={y} />
            ))}
          </g>
          <rect x={x - 1.5} y="60" width="3" height="8" fill="#b3d46a" />
          <ellipse cx={x} cy="84" rx="9" ry="17" fill="#a3c853" stroke="#7fa83a" strokeWidth="1" />
          <ellipse cx={x} cy="80" rx="4" ry="6" fill="#7d4aa3" />
          <path d={`M${x - 5} 104 L${x - 8} 110 M${x} 104 L${x} 111 M${x + 5} 104 L${x + 8} 110`} stroke="#8fb83e" strokeWidth="2" strokeLinecap="round" />
        </g>
      ))}
      {/* cones: pointed outer segment with striations, pale blue body */}
      {cones.map((x) => (
        <g key={x}>
          <path d={`M${x} 26 Q${x + 3} 30 ${x + 12} 62 L${x - 12} 62 Q${x - 3} 30 ${x} 26 Z`} fill="#b3d3e0" stroke="#7ea6b8" strokeWidth="1" />
          <g stroke="#7ea6b8" strokeWidth="1">
            {[36, 44, 52].map((y) => (
              <line key={y} x1={x - 2 - (y - 30) * 0.28} y1={y} x2={x + 2 + (y - 30) * 0.28} y2={y} />
            ))}
          </g>
          <rect x={x - 3.5} y="62" width="7" height="6" fill="#a9cfdd" />
          <ellipse cx={x} cy="84" rx="11" ry="17" fill="#b9d9e6" stroke="#7ea6b8" strokeWidth="1" />
          <ellipse cx={x} cy="80" rx="4.5" ry="6.5" fill="#7d4aa3" />
          <path d={`M${x - 8} 104 L${x - 12} 111 M${x - 3} 104 L${x - 4} 112 M${x + 3} 104 L${x + 4} 112 M${x + 8} 104 L${x + 12} 111`} stroke="#9fc6d6" strokeWidth="2" strokeLinecap="round" />
        </g>
      ))}
      {/* bipolar cells (yellow) */}
      <g stroke="#f1b83d" strokeWidth="2" fill="none" strokeLinecap="round">
        <path d="M62 112 Q70 118 82 122 M102 112 Q94 118 82 122 M82 112 L82 122" />
        <path d="M130 114 L136 122 M142 114 L136 122" />
        <path d="M170 112 Q176 118 180 122 M190 112 Q184 118 180 122" />
        <path d="M222 114 Q230 118 236 122 M256 112 Q246 118 236 122" />
      </g>
      {bipolars.map((x) => (
        <g key={x}>
          <ellipse cx={x} cy="134" rx="7" ry="17" fill="#f1b83d" />
          <ellipse cx={x} cy="132" rx="3.2" ry="4.6" fill="#7d4aa3" />
          <line x1={x} y1="150" x2={x} y2="156" stroke="#f1b83d" strokeWidth="2" />
        </g>
      ))}
      {/* ganglion cells (pale blue) */}
      <g stroke="#d2e2ec" strokeWidth="2" fill="none" strokeLinecap="round">
        <path d="M82 156 Q88 160 96 164 M136 156 Q160 160 176 164 M180 156 L176 164 M236 156 Q232 160 232 164" />
      </g>
      {ganglia.map((x) => (
        <g key={x}>
          <ellipse cx={x} cy="168" rx="13" ry="10" fill="#d2e2ec" stroke="#9fb6c6" strokeWidth="1" />
          <ellipse cx={x} cy="168" rx="4.4" ry="6" fill="#8a50a8" />
        </g>
      ))}
      {/* light enters from below */}
      <path d="M160 182 L174 192 L166 192 L166 200 L154 200 L154 192 L146 192 Z" fill="url(#pr-arrow)" />
    </svg>
  )
}
