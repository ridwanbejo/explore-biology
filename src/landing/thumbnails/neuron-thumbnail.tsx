export function NeuronThumbnail() {
  return (
    <svg viewBox="0 0 320 200">
      <defs>
        <linearGradient id="nc-axon" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#5b3a7c" />
          <stop offset="100%" stopColor="#4a2d6c" />
        </linearGradient>
      </defs>
      
      {/* Cell background/soma main body */}
      <ellipse cx="160" cy="95" rx="120" ry="70" fill="#d9e2f4" stroke="#8ba3c4" strokeWidth="3" />
      
      {/* Nucleus inside soma */}
      <circle cx="130" cy="95" r="28" fill="#e8d8f0" stroke="#a3b0d6" />
      
      {/* Dendrites (branching tree-like structures on left) */}
      <path d="M140 95 L120 70 L130 60 L145 75 L160 60 L180 80" fill="none" stroke="#8ba3c4" strokeWidth="4" />
      <path d="M145 95 L125 120 L135 130 L150 115 L165 125 L185 105" fill="none" stroke="#7d9ac9" strokeWidth="4" />
      
      {/* Axon extending to right */}
      <path d="M230 95 L280 95" fill="none" stroke="url(#nc-axon)" strokeWidth="6" />
      
      {/* Myelin sheath (white segments on axon) */}
      <rect x="240" y="89" width="12" height="12" rx="2" fill="#e8f0ff" opacity="0.9" />
      <rect x="268" y="87" width="8" height="16" rx="1" fill="#dce6f5" opacity="0.85" />
      
      {/* Synaptic terminals (boutons) at end */}
      <circle cx="290" cy="93" r="4" fill="#4a2d6c" opacity="0.95" />
    </svg>
  )
}
