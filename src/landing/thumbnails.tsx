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
  return (
    <svg viewBox="0 0 320 200" role="img" aria-label="Illustration of a multipolar neuron">
      <defs>
        <marker id="term" markerWidth="10" markerHeight="10" refX="5" refY="5">
          <circle cx="5" cy="5" r="3" fill="#d4b6c9" stroke="#a07aa0" strokeWidth="1" />
        </marker>
      </defs>
      {/* dendrites (left of soma) */}
      <g stroke="#a8c68a" strokeWidth="4" strokeLinecap="round" fill="none">
        <path d="M50 90 Q30 80 40 55 Q50 45 62 52" />
        <path d="M50 110 Q30 120 40 145 Q50 155 62 148" />
        <path d="M42 100 Q22 100 35 70 Q48 78 60 90" />
      </g>
      {/* cell body (soma) */}
      <circle cx="88" cy="100" r="28" fill="#c7a4d4" stroke="#8a5a9e" strokeWidth="3" />
      {/* nucleus */}
      <circle cx="88" cy="100" r="13" fill="#5b3a8a" />
      {/* axon */}
      <path
        d="M116 100 Q160 100 220 100 Q250 100 262 100"
        fill="none"
        stroke="#c9a86a"
        strokeWidth="5"
        strokeLinecap="round"
      />
      {/* telodendria fanning onto target cell */}
      <g stroke="#b9c6d4" strokeWidth="2.5" strokeLinecap="round" fill="none">
        <path d="M262 100 Q278 88 288 80" />
        <path d="M262 100 Q280 96 288 94" />
        <path d="M262 100 Q278 112 288 120" />
      </g>
      {/* target (postsynaptic) cell body */}
      <circle cx="290" cy="100" r="14" fill="#e8eef5" stroke="#9fb0c0" strokeWidth="2" />
      {/* synaptic terminals */}
      <g fill="#d4b6c9" stroke="#a07aa0" strokeWidth="1">
        <circle cx="287" cy="82" r="5" />
        <circle cx="291" cy="95" r="5" />
        <circle cx="289" cy="119" r="5" />
      </g>
      <g stroke="#a07aa0" strokeWidth="1" fill="none" opacity="0.6">
        <path d="M276 84 L287 82" />
        <path d="M274 98 L291 95" />
        <path d="M276 116 L289 119" />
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
  return (
    <svg viewBox="0 0 320 200" role="img" aria-label="Illustration of a rod and a cone">
      <rect x="78" y="18" width="26" height="78" rx="8" fill="#f2d48a" stroke="#c9a15a" strokeWidth="2" />
      <g stroke="#e08a3c" strokeWidth="2">
        <line x1="82" y1="30" x2="100" y2="30" />
        <line x1="82" y1="42" x2="100" y2="42" />
        <line x1="82" y1="54" x2="100" y2="54" />
        <line x1="82" y1="66" x2="100" y2="66" />
        <line x1="82" y1="78" x2="100" y2="78" />
      </g>
      <rect x="86" y="96" width="10" height="16" fill="#e7b15a" />
      <circle cx="91" cy="126" r="13" fill="#c98b5a" stroke="#a56a3a" strokeWidth="2" />
      <circle cx="91" cy="126" r="6" fill="#6a3f8f" />
      <line x1="91" y1="139" x2="91" y2="160" stroke="#b56b8a" strokeWidth="4" />
      <circle cx="91" cy="168" r="8" fill="#b56b8a" stroke="#8a4458" strokeWidth="2" />
      <path d="M214 18 L232 18 L227 92 L219 92 Z" fill="#7ec8e3" stroke="#3f8fbf" strokeWidth="2" />
      <g stroke="#3f8fbf" strokeWidth="2">
        <line x1="221" y1="32" x2="225" y2="32" />
        <line x1="220" y1="46" x2="226" y2="46" />
        <line x1="219" y1="60" x2="227" y2="60" />
        <line x1="218" y1="74" x2="228" y2="74" />
      </g>
      <rect x="216" y="92" width="14" height="16" fill="#5fb0d0" />
      <circle cx="223" cy="122" r="14" fill="#3f7fa8" stroke="#2c5e80" strokeWidth="2" />
      <circle cx="223" cy="122" r="6" fill="#6a3f8f" />
      <line x1="223" y1="136" x2="223" y2="156" stroke="#c45b78" strokeWidth="4" />
      <ellipse cx="223" cy="166" rx="20" ry="9" fill="#c45b78" stroke="#8a4458" strokeWidth="2" />
    </svg>
  )
}
