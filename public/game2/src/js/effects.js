import { dom } from "./dom.js";

function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}

function rand(min, max) {
  return min + Math.random() * (max - min);
}

export function spawnDmgPopup(x, y, text, cls) {
  const el = document.createElement("div");
  el.className = `dmg-popup ${cls}`;
  el.textContent = text;
  el.style.left = `${x}px`;
  el.style.top = `${y}px`;
  dom.effects.appendChild(el);
  setTimeout(() => el.remove(), 1500);
}

export function spawnParticles(cx, cy, color, count) {
  for (let i = 0; i < count; i += 1) {
    const el = document.createElement("div");
    el.className = "particle";
    const size = 6 + Math.random() * 12;
    const angle = Math.random() * Math.PI * 2;
    const dist = 120 + Math.random() * 200;
    el.style.cssText = `
      width:${size}px; height:${size}px;
      background:${color};
      left:${cx}px; top:${cy}px;
      box-shadow: 0 0 ${size * 2}px ${color};
      --dx: ${Math.cos(angle) * dist}px;
      --dy: ${Math.sin(angle) * dist}px;
      animation-duration: ${0.6 + Math.random() * 1.0}s;
    `;
    dom.effects.appendChild(el);
    setTimeout(() => el.remove(), 1600);
  }
}

export function screenFlash(color) {
  dom.flash.style.background = color || "white";
  dom.flash.style.opacity = "1";
  setTimeout(() => {
    dom.flash.style.opacity = "0";
  }, 120);
}

export function screenShake() {
  dom.shakeContainer.style.animation = "none";
  dom.shakeContainer.offsetHeight;
  dom.shakeContainer.style.animation = "shake 0.6s cubic-bezier(.36,.07,.19,.97) both";
}

export function spawnHealPlus(x, y, count = 2) {
  for (let i = 0; i < count; i += 1) {
    const el = document.createElement("div");
    el.className = "heal-plus";
    el.textContent = "++";
    el.style.left = `${x + (Math.random() - 0.5) * 120}px`;
    el.style.top = `${y + (Math.random() - 0.5) * 80}px`;
    el.style.animationDelay = `${i * 0.1}s`;
    dom.effects.appendChild(el);
    setTimeout(() => el.remove(), 1200);
  }
}

export function spawnEnergyShot(fromX, fromY, toX, toY, type) {
  const count = type === "crit" ? 5 : 3; // Barrage of 3 to 5 missiles!
  
  for (let i = 0; i < count; i++) {
    setTimeout(() => {
      const el = document.createElement("div");
      // Add missile and missile-curve classes for the homing effect
      el.className = `energy-shot missile missile-curve ${type || "attack"}`;
      
      // Calculate control point for a dynamic randomized curve per missile
      const midX = (fromX + toX) / 2;
      const dir = fromX < toX ? 1 : -1;
      const ctrlX = midX - dir * (50 + Math.random() * 200);
      const ctrlY = Math.min(fromY, toY) - (50 + Math.random() * 300); // Varied heights
      
      el.style.left = "0px";
      el.style.top = "0px";
      
      // Dynamic offset path for curve
      el.style.offsetPath = `path('M ${fromX} ${fromY} Q ${ctrlX} ${ctrlY} ${toX} ${toY}')`;
      
      const duration = 300 + Math.random() * 300;
      el.style.animationDuration = `${duration}ms`;
      
      dom.effects.appendChild(el);
      
      // Impact explosion at destination
      setTimeout(() => {
        spawnParticles(toX, toY, type === "attack" ? "#00e5ff" : "#ff3366", 10);
        if (i === 0) spawnElementalExplosion(toX, toY, type === "attack" ? "#00e5ff" : "#ff3366");
        el.remove();
      }, duration);
    }, i * 120); // Stagger the shots for a machine-gun effect
  }
}

export function spawnMegaBeam(fromX, fromY, toX, toY, color) {
  const beam = document.createElement("div");
  beam.className = "mega-beam";
  const dist = Math.hypot(toX - fromX, toY - fromY);
  const angle = Math.atan2(toY - fromY, toX - fromX) * (180 / Math.PI);

  beam.style.cssText = `
    position:absolute; left:${fromX}px; top:${fromY}px;
    width:${dist}px; height:60px;
    background: linear-gradient(to right, transparent, ${color}, white, ${color}, transparent);
    transform-origin: 0 50%;
    margin-top: -30px;
    box-shadow: 0 0 50px ${color};
    opacity: 0; animation: beam-surge 0.8s ease-out;
  `;
  beam.style.setProperty("--rot", `${angle}deg`);

  dom.effects.appendChild(beam);
  setTimeout(() => beam.remove(), 800);

  // Impact explosion
  setTimeout(() => {
    spawnElementalExplosion(toX, toY, color);
    screenShake();
  }, 200);
}

export function spawnElementalExplosion(x, y, color) {
  for (let i = 0; i < 3; i++) {
    const ring = document.createElement("div");
    ring.className = "explosion-ring";
    ring.style.cssText = `
      position:absolute; left:${x}px; top:${y}px;
      width:20px; height:20px; border:4px solid ${color};
      border-radius:50%; transform:translate(-50%, -50%);
      animation: explode-ring 0.6s ease-out ${i * 0.1}s forwards;
    `;
    dom.effects.appendChild(ring);
    setTimeout(() => ring.remove(), 1000);
  }
}

/* ===== NEW INTENSE VITAL EFFECTS ===== */

export function spawnSlash(x, y, color = "#00e5ff", angle = 45) {
  const el = document.createElement("div");
  el.className = "effect-slash";
  el.style.cssText = `
    left: ${x}px; top: ${y}px;
    background: linear-gradient(90deg, transparent, white, ${color}, transparent);
    transform: translate(-50%, -50%) rotate(${angle}deg);
    box-shadow: 0 0 40px ${color}, 0 0 80px ${color};
  `;
  dom.effects.appendChild(el);
  setTimeout(() => el.remove(), 600);
}

export function spawnClaw(x, y, color = "#ff3366") {
  for (let i = -1; i <= 1; i++) {
    const el = document.createElement("div");
    el.className = "effect-claw";
    el.style.cssText = `
      left: ${x + i * 40}px; top: ${y}px;
      background: linear-gradient(180deg, transparent, white, ${color}, transparent);
      box-shadow: 0 0 30px ${color};
      animation-delay: ${Math.abs(i) * 0.05}s;
    `;
    dom.effects.appendChild(el);
    setTimeout(() => el.remove(), 700);
  }
}

export function spawnShield(x, y, color = "#00e5ff") {
  const el = document.createElement("div");
  el.className = "effect-shield";
  el.style.cssText = `
    left: ${x}px; top: ${y}px;
    border: 4px solid ${color};
    background: radial-gradient(circle, rgba(255,255,255,0.3) 0%, transparent 70%);
    box-shadow: inset 0 0 60px ${color}, 0 0 80px ${color};
  `;
  
  // Add internal glowing shield icon
  el.innerHTML = `
    <svg width="150" height="200" viewBox="0 0 100 120" style="position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); filter: drop-shadow(0 0 15px ${color});">
      <path d="M 50 5 L 90 20 L 90 60 Q 90 100 50 115 Q 10 100 10 60 L 10 20 Z" fill="rgba(255,255,255,0.2)" stroke="${color}" stroke-width="4" stroke-linejoin="round" />
      <path d="M 50 16 L 80 28 L 80 58 Q 80 88 50 100 Q 20 88 20 58 L 20 28 Z" fill="none" stroke="#fff" stroke-width="2" opacity="0.6" stroke-dasharray="4,4" />
      <!-- Star/Gleam in center -->
      <path d="M 50 40 L 53 52 L 65 55 L 53 58 L 50 70 L 47 58 L 35 55 L 47 52 Z" fill="#fff" />
    </svg>
  `;
  
  dom.effects.appendChild(el);
  setTimeout(() => el.remove(), 1500);
}

export function spawnHolyPillar(x, y) {
  const el = document.createElement("div");
  el.className = "effect-holy-pillar";
  el.style.cssText = `
    left: ${x}px; bottom: 0;
  `;
  dom.effects.appendChild(el);
  setTimeout(() => el.remove(), 1200);
}

export function spawnDarkVortex(x, y) {
  const el = document.createElement("div");
  el.className = "effect-dark-vortex";
  el.style.cssText = `
    left: ${x}px; top: ${y}px;
  `;
  dom.effects.appendChild(el);
  setTimeout(() => el.remove(), 2000);
}

export function spawnMagicCircle(x, y, color = "#a855f7") {
  const el = document.createElement("div");
  el.className = "effect-magic-circle";
  el.style.cssText = `
    left: ${x}px; top: ${y + 60}px;
    border: 6px dashed ${color};
    box-shadow: 0 0 40px ${color}, inset 0 0 40px ${color};
  `;
  dom.effects.appendChild(el);
  setTimeout(() => el.remove(), 2000);
}

export function spawnSpeechBubble(parentEl, text, type = "hero") {
  if (!parentEl) return;
  const bubble = document.createElement("div");
  bubble.className = `speech-bubble ${type}`;
  bubble.textContent = text;
  parentEl.appendChild(bubble);
  setTimeout(() => bubble.remove(), 1500);
}
