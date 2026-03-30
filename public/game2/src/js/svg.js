export function getSlimeSVG() {
  return `<svg width="220" height="220" viewBox="0 0 220 220" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <radialGradient id="sg1" cx="40%" cy="35%" r="60%">
      <stop offset="0%" stop-color="#80ffff"/>
      <stop offset="40%" stop-color="#00e5ff"/>
      <stop offset="100%" stop-color="#0088aa"/>
    </radialGradient>
    <filter id="sglow"><feGaussianBlur stdDeviation="4" result="b"/><feComposite in="SourceGraphic" in2="b" operator="over"/></filter>
  </defs>
  <g class="slime-body" filter="url(#sglow)">
    <ellipse cx="110" cy="188" rx="55" ry="10" fill="rgba(0,0,0,0.3)"/>
    <path d="M110,40 C145,40 175,65 180,95 C188,130 185,165 175,175 C160,188 140,192 110,192 C80,192 60,188 45,175 C35,165 32,130 40,95 C45,65 75,40 110,40 Z" fill="url(#sg1)"/>
    <path d="M90,55 C105,48 125,48 140,58 C150,65 155,78 150,85 C140,78 120,72 100,72 C85,72 72,78 68,85 C64,78 70,60 90,55 Z" fill="rgba(255,255,255,0.5)" opacity="0.8"/>
    <ellipse cx="85" cy="115" rx="18" ry="20" fill="#e0f8ff"/>
    <ellipse cx="85" cy="115" rx="11" ry="13" fill="#001a33"/>
    <ellipse cx="80" cy="109" rx="4" ry="5" fill="white" opacity="0.9"/>
    <ellipse cx="135" cy="115" rx="18" ry="20" fill="#e0f8ff"/>
    <ellipse cx="135" cy="115" rx="11" ry="13" fill="#001a33"/>
    <ellipse cx="130" cy="109" rx="4" ry="5" fill="white" opacity="0.9"/>
    <path d="M90,145 Q110,162 130,145" stroke="#004466" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    <ellipse cx="70" cy="138" rx="10" ry="6" fill="rgba(255,150,150,0.35)"/>
    <ellipse cx="150" cy="138" rx="10" ry="6" fill="rgba(255,150,150,0.35)"/>
    <path d="M45,100 C30,90 25,70 40,60 C35,75 42,88 55,95 Z" fill="url(#sg1)" opacity="0.7"/>
    <path d="M175,100 C190,90 195,70 180,60 C185,75 178,88 165,95 Z" fill="url(#sg1)" opacity="0.7"/>
    <circle cx="55" cy="60" r="8" fill="rgba(0,229,255,0.4)" stroke="rgba(0,229,255,0.6)" stroke-width="1"><animateTransform attributeName="transform" type="translate" values="0,0;-4,-12;0,0" dur="2.5s" repeatCount="indefinite"/></circle>
    <circle cx="165" cy="65" r="6" fill="rgba(0,229,255,0.35)" stroke="rgba(0,229,255,0.5)" stroke-width="1"><animateTransform attributeName="transform" type="translate" values="0,0;5,-15;0,0" dur="3s" repeatCount="indefinite"/></circle>
    <circle cx="110" cy="45" r="5" fill="rgba(128,255,255,0.4)" stroke="rgba(128,255,255,0.6)" stroke-width="1"><animateTransform attributeName="transform" type="translate" values="0,0;0,-18;0,0" dur="2s" repeatCount="indefinite"/></circle>
  </g></svg>`;
}

export function getDemonSVG() {
  return `<svg width="220" height="240" viewBox="0 0 220 240" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <radialGradient id="dg1" cx="50%" cy="30%" r="60%">
      <stop offset="0%" stop-color="#e8d5ff"/>
      <stop offset="50%" stop-color="#b8a0e0"/>
      <stop offset="100%" stop-color="#5b2d8e"/>
    </radialGradient>
    <filter id="dglow"><feGaussianBlur stdDeviation="5" result="b"/><feComposite in="SourceGraphic" in2="b" operator="over"/></filter>
    <linearGradient id="cloak" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#1a0a30"/>
      <stop offset="50%" stop-color="#2d1054"/>
      <stop offset="100%" stop-color="#0d0520"/>
    </linearGradient>
  </defs>
  <g filter="url(#dglow)">
    <path d="M60,130 C50,145 40,170 35,200 C45,195 55,188 65,182 C70,195 80,210 110,220 C140,210 150,195 155,182 C165,188 175,195 185,200 C180,170 170,145 160,130 Z" fill="url(#cloak)" opacity="0.95"/>
    <ellipse cx="110" cy="175" rx="70" ry="20" fill="none" stroke="rgba(124,58,237,0.3)" stroke-width="2" opacity="0.6"><animate attributeName="rx" values="70;80;70" dur="2s" repeatCount="indefinite"/></ellipse>
    <ellipse cx="110" cy="90" rx="40" ry="45" fill="url(#dg1)"/>
    <path d="M70,80 C65,55 72,35 85,28 C78,50 80,70 82,85 Z" fill="#a0d0e8" opacity="0.9"/>
    <path d="M150,80 C155,55 148,35 135,28 C142,50 140,70 138,85 Z" fill="#a0d0e8" opacity="0.9"/>
    <path d="M80,45 C85,25 100,18 110,20 C115,18 130,22 138,38 C125,28 110,28 95,32 Z" fill="#c0e8f8"/>
    <ellipse cx="93" cy="95" rx="12" ry="10" fill="#200040"/>
    <ellipse cx="93" cy="95" rx="7" ry="8" fill="#6600cc"/>
    <ellipse cx="90" cy="91" rx="3" ry="3" fill="white" opacity="0.8"/>
    <ellipse cx="127" cy="95" rx="12" ry="10" fill="#200040"/>
    <ellipse cx="127" cy="95" rx="7" ry="8" fill="#6600cc"/>
    <ellipse cx="124" cy="91" rx="3" ry="3" fill="white" opacity="0.8"/>
    <path d="M97,115 Q110,124 123,115" stroke="#5b2d8e" stroke-width="2" fill="none" stroke-linecap="round"/>
    <rect x="148" y="100" width="5" height="80" rx="2" fill="#a0c0e0" opacity="0.8"/>
    <path d="M146,100 L153,90 L160,100 Z" fill="#c0d8f0" opacity="0.9"/>
    <rect x="140" y="140" width="21" height="5" rx="2" fill="#8090b0" opacity="0.8"/>
    <circle cx="78" cy="130" r="4" fill="rgba(124,58,237,0.6)"><animate attributeName="cy" values="130;118;130" dur="1.8s" repeatCount="indefinite"/><animate attributeName="opacity" values="0.6;1;0.6" dur="1.8s" repeatCount="indefinite"/></circle>
    <circle cx="142" cy="140" r="3" fill="rgba(168,85,247,0.7)"><animate attributeName="cy" values="140;126;140" dur="2.2s" repeatCount="indefinite"/><animate attributeName="opacity" values="0.5;1;0.5" dur="2.2s" repeatCount="indefinite"/></circle>
  </g></svg>`;
}

export function getMaVuongSVG() {
  return `<svg width="240" height="260" viewBox="0 0 240 260" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <radialGradient id="mg1" cx="50%" cy="30%" r="60%">
      <stop offset="0%" stop-color="#f0e8ff"/>
      <stop offset="40%" stop-color="#c8b0f0"/>
      <stop offset="100%" stop-color="#3d1060"/>
    </radialGradient>
    <filter id="mstrong"><feGaussianBlur stdDeviation="6" result="b"/><feComposite in="SourceGraphic" in2="b" operator="over"/></filter>
    <linearGradient id="mcloak" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#080010"/>
      <stop offset="50%" stop-color="#1a0838"/>
      <stop offset="100%" stop-color="#040008"/>
    </linearGradient>
  </defs>
  <g filter="url(#mstrong)">
    <path d="M120,110 C90,95 45,80 20,55 C15,48 18,38 28,40 C50,55 80,75 105,95 Z" fill="#1a0030" stroke="rgba(124,58,237,0.6)" stroke-width="1.5" opacity="0.9"/>
    <path d="M105,95 C80,80 42,72 28,58 C40,65 68,78 95,98 Z" fill="rgba(124,58,237,0.25)"/>
    <path d="M120,110 C150,95 195,80 220,55 C225,48 222,38 212,40 C190,55 160,75 135,95 Z" fill="#1a0030" stroke="rgba(124,58,237,0.6)" stroke-width="1.5" opacity="0.9"/>
    <path d="M135,95 C160,80 198,72 212,58 C200,65 172,78 145,98 Z" fill="rgba(124,58,237,0.25)"/>
    <path d="M65,140 C50,160 38,190 32,230 C50,220 68,208 80,200 C84,216 95,235 120,245 C145,235 156,216 160,200 C172,208 190,220 208,230 C202,190 190,160 175,140 Z" fill="url(#mcloak)" opacity="0.97"/>
    <ellipse cx="120" cy="190" rx="80" ry="22" fill="none" stroke="rgba(124,58,237,0.4)" stroke-width="2.5"><animate attributeName="rx" values="80;96;80" dur="1.5s" repeatCount="indefinite"/></ellipse>
    <ellipse cx="120" cy="190" rx="65" ry="16" fill="none" stroke="rgba(239,68,68,0.3)" stroke-width="1.5"><animate attributeName="rx" values="65;78;65" dur="1.8s" repeatCount="indefinite"/></ellipse>
    <ellipse cx="120" cy="88" rx="42" ry="46" fill="url(#mg1)"/>
    <path d="M95,55 C90,40 88,25 94,18 C98,30 98,43 100,55 Z" fill="#8060d0" opacity="0.9"/>
    <path d="M145,55 C150,40 152,25 146,18 C142,30 142,43 140,55 Z" fill="#8060d0" opacity="0.9"/>
    <path d="M115,48 C112,33 112,18 118,12 C121,22 122,38 122,48 Z" fill="#a080e8" opacity="0.85"/>
    <path d="M78,78 C60,60 55,35 65,22 C68,42 74,65 80,82 Z" fill="#c0d8f0" opacity="0.9"/>
    <path d="M162,78 C180,60 185,35 175,22 C172,42 166,65 160,82 Z" fill="#c0d8f0" opacity="0.9"/>
    <path d="M85,50 C90,30 108,18 120,18 C130,18 150,28 158,48 C142,34 120,30 100,36 Z" fill="#d0ecff"/>
    <ellipse cx="100" cy="94" rx="13" ry="11" fill="#0a001a"/>
    <ellipse cx="100" cy="94" rx="8" ry="9" fill="#8800ff"/>
    <ellipse cx="97" cy="90" rx="3" ry="3.5" fill="white" opacity="0.9"/>
    <ellipse cx="140" cy="94" rx="13" ry="11" fill="#0a001a"/>
    <ellipse cx="140" cy="94" rx="8" ry="9" fill="#8800ff"/>
    <ellipse cx="137" cy="90" rx="3" ry="3.5" fill="white" opacity="0.9"/>
    <path d="M103,118 Q120,130 137,118" stroke="#4a0080" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    <path d="M55,130 L50,148 L58,148 L52,168" stroke="#00e5ff" stroke-width="2" fill="none" opacity="0.7"><animate attributeName="opacity" values="0.7;0.2;0.7" dur="0.8s" repeatCount="indefinite"/></path>
    <path d="M185,125 L190,143 L182,143 L188,163" stroke="#a855f7" stroke-width="2" fill="none" opacity="0.7"><animate attributeName="opacity" values="0.7;0.1;0.7" dur="0.9s" repeatCount="indefinite"/></path>
    <circle cx="60" cy="120" r="8" fill="rgba(139,0,255,0.5)" stroke="rgba(168,85,247,0.8)" stroke-width="1.5"><animate attributeName="cy" values="120;106;120" dur="2s" repeatCount="indefinite"/><animate attributeName="r" values="8;10;8" dur="2s" repeatCount="indefinite"/></circle>
    <circle cx="180" cy="125" r="7" fill="rgba(239,68,68,0.45)" stroke="rgba(255,100,100,0.7)" stroke-width="1.5"><animate attributeName="cy" values="125;111;125" dur="2.5s" repeatCount="indefinite"/><animate attributeName="r" values="7;9;7" dur="2.5s" repeatCount="indefinite"/></circle>
    <circle cx="120" cy="58" r="5" fill="rgba(0,229,255,0.5)" stroke="rgba(0,229,255,0.8)" stroke-width="1"><animate attributeName="cy" values="58;44;58" dur="1.5s" repeatCount="indefinite"/></circle>
  </g></svg>`;
}
