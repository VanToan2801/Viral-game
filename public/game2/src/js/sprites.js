import { getSlimeSVG, getDemonSVG, getMaVuongSVG } from "./svg.js";

export const SPRITES = {
  hero: {
    leader: (name) => {
      // Custom color slimes for different heroes
      if (name === "SHUNA") return getSlimeSVG().replace("#00fbff", "#ff99cc").replace("#0080ff", "#ff3399"); 
      if (name === "BENIMARU") return getSlimeSVG().replace("#00fbff", "#ff4400").replace("#0080ff", "#990000");
      if (name === "SOUEI") return getSlimeSVG().replace("#00fbff", "#0044cc").replace("#0080ff", "#001144");
      if (name === "MILIM") return getSlimeSVG().replace("#00fbff", "#ff007f").replace("#0080ff", "#660033");
      return getSlimeSVG();
    },
    minion: (name) => `
      <svg width="80" height="100" viewBox="0 0 80 100">
        <filter id="minionGlow"><feGaussianBlur stdDeviation="2" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
        <g class="body-bounce">
          <ellipse cx="40" cy="95" rx="25" ry="6" fill="rgba(0,0,0,0.3)"/>
          <path d="M20 90 Q20 45 40 45 Q60 45 60 90 Q60 105 40 105 Q20 105 20 90" fill="#00a2ff" stroke="#fff" stroke-width="1.5" filter="url(#minionGlow)"/>
          <circle cx="33" cy="72" r="4" fill="#000"/>
          <circle cx="47" cy="72" r="4" fill="#000"/>
          <path d="M30 46 L40 30 L50 46" fill="#666" stroke="#00fbff" stroke-width="1.5" filter="url(#minionGlow)"/>
        </g>
      </svg>`
  },
  boss: {
    leader: (name) => {
      if (name === "DEMON LORD") return getDemonSVG();
      if (name === "MA VUONG") return getMaVuongSVG();
      if (name === "VOID WRAITH") return getDemonSVG().replace("#b8a0e0", "#330066").replace("#5b2d8e", "#000000").replace("#1a0a30","#000000"); // Darker Demon
      if (name === "DRAGON KING") return getMaVuongSVG().replace("#c8b0f0", "#ffcc00").replace("#3d1060", "#660000").replace("#1a0838","#330000"); // Golden/Red Ma Vuong
      
      // Default VEGA SVG
      return `
      <svg width="150" height="190" viewBox="0 0 150 190">
        <defs>
          <linearGradient id="bossHeadGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#9d50bb"/><stop offset="100%" stop-color="#400080"/>
          </linearGradient>
          <filter id="bossBloom">
            <feGaussianBlur in="SourceAlpha" stdDeviation="5" result="blur1"/>
            <feFlood flood-color="#ff00ff" result="color"/>
            <feComposite in="color" in2="blur1" operator="in" result="glow"/>
            <feMerge>
              <feMergeNode in="glow"/><feMergeNode in="glow"/><feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
        <g class="body-bounce">
          <path d="M40 170 L50 85 Q75 65 100 85 L110 170 Q75 185 40 170" fill="#0c0c1a" stroke="#6e48aa" stroke-width="2" filter="url(#bossBloom)"/>
          <ellipse cx="75" cy="150" rx="55" ry="15" fill="none" stroke="#ff00ff" stroke-width="4" filter="url(#bossBloom)" class="ring-pulse"/>
          <circle cx="75" cy="75" r="38" fill="url(#bossHeadGrad)" stroke="#fff" stroke-width="1.5" filter="url(#bossBloom)"/>
          <g class="eye-glow-pulse"><circle cx="62" cy="82" r="7" fill="#000"/><circle cx="62" cy="82" r="4" fill="#ff00ff" filter="url(#bossBloom)"/><circle cx="88" cy="82" r="7" fill="#000"/><circle cx="88" cy="82" r="4" fill="#ff00ff" filter="url(#bossBloom)"/></g>
          <g class="weapon-bob-heavy">
            <path d="M25 175 L25 35" stroke="#333" stroke-width="7" stroke-linecap="round"/>
            <path d="M30 40 Q-30 65 15 110" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round" filter="url(#bossBloom)"/>
            <path d="M30 40 Q-30 65 15 110" fill="none" stroke="#ff00ff" stroke-width="4" stroke-linecap="round" opacity="0.8"/>
          </g>
        </g>
      </svg>`;
    },
    minion: (name) => `
      <svg width="85" height="110" viewBox="0 0 85 110">
        <filter id="minionBloomBoss">
          <feGaussianBlur stdDeviation="1.5" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
        <g class="body-bounce">
          <ellipse cx="42" cy="100" rx="25" ry="6" fill="rgba(0,0,0,0.4)"/>
          <path d="M20 95 Q20 50 42 50 Q65 50 65 95 Q65 110 42 110 Q20 110 20 95" fill="#6e48aa" stroke="#ff00ff" stroke-width="1.5" filter="url(#minionBloomBoss)"/>
          <g class="eye-glow-pulse"><circle cx="35" cy="78" r="4" fill="#000"/><circle cx="35" cy="78" r="1.5" fill="#ff00ff"/><circle cx="50" cy="78" r="4" fill="#000"/><circle cx="50" cy="78" r="1.5" fill="#ff00ff"/></g>
        </g>
      </svg>`
  }
};

export function createCharacterElement(name, type, team) {
  const container = document.createElement("div");
  container.className = `character-sprite`;
  container.id = `char-${name.replace(/\s+/g, '-')}`;

  container.setAttribute("data-role", type);

  const model = document.createElement("div");
  model.className = "sprite-model";
  model.innerHTML = type === 'leader' ? SPRITES[team].leader(name) : SPRITES[team].minion(name);

  const nameLabel = document.createElement("div");
  nameLabel.className = "sprite-name";
  nameLabel.textContent = name;

  container.appendChild(model);
  container.appendChild(nameLabel);

  return container;
}
