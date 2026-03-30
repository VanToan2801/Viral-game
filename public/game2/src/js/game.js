console.log("[game.js] Module loading...");
import { GAME, ROLE_MULTS, BASE_DMG } from "./state.js";
import { dom } from "./dom.js";
import { createCharacterElement } from "./sprites.js";
import {
  spawnDmgPopup,
  spawnParticles,
  screenFlash,
  screenShake,
  spawnEnergyShot,
  spawnHealPlus,
  spawnSlash,
  spawnClaw,
  spawnShield,
  spawnHolyPillar,
  spawnDarkVortex,
  spawnMagicCircle,
  spawnMegaBeam,
  spawnSpeechBubble
} from "./effects.js";
import { playSound, playVariedSound, preloadSounds, playBGM, toggleMute, getMuteState } from "./audio.js";

/* ===== UI HUD ===== */
export function showBanner(text, sub) {
  if (!dom.phaseText || !dom.phaseBan) return;
  dom.phaseText.textContent = text;
  dom.phaseSub.textContent = sub || `${GAME.bossTeam.leader} VS ${GAME.heroTeam.leader} • Wave ${GAME.currentWave + 1}`;
  dom.phaseBan.classList.add("active");
}

export function hideBanner() {
  if (dom.phaseBan) dom.phaseBan.classList.remove("active");
}

export function updateBars(teamName) {
  const team = teamName === "hero" ? GAME.heroTeam : GAME.bossTeam;
  const d = dom;

  const hpPct = Math.max(0, (team.hp / team.maxHp) * 100);
  const ragePct = Math.max(0, (team.rage / team.maxRage) * 100);

  if (teamName === "hero") {
    if (d.heroHpBar) d.heroHpBar.style.width = `${hpPct}%`;
    if (d.heroHpText) d.heroHpText.textContent = `HP: ${Math.floor(team.hp)}/${team.maxHp}`;
    if (d.heroRageBar) d.heroRageBar.style.width = `${ragePct}%`;
    if (d.heroRageText) d.heroRageText.textContent = `Nộ: ${Math.floor(ragePct)}%`;
  } else {
    if (d.bossHpBar) d.bossHpBar.style.width = `${hpPct}%`;
    if (d.bossHpText) d.bossHpText.textContent = `HP: ${Math.floor(team.hp)}/${team.maxHp}`;
    if (d.bossHpLabel) d.bossHpLabel.textContent = `${team.leader} HP`;
    if (d.bossRageBar) d.bossRageBar.style.width = `${ragePct}%`;
    if (d.bossRageText) d.bossRageText.textContent = `Nộ: ${Math.floor(ragePct)}%`;
  }
}

export function updateSpriteList(teamName) {
  console.log(`[game.js] updateSpriteList(${teamName}) start`);
  const team = teamName === "hero" ? GAME.heroTeam : GAME.bossTeam;
  const area = teamName === "hero" ? dom.heroSprites : dom.bossSprites;
  if (!area) {
    console.error(`[game.js] area not found for ${teamName}`);
    return;
  }

  area.innerHTML = "";

  try {
    const leader = createCharacterElement(team.leader, "leader", teamName);
    console.log(`[game.js] leader created for ${teamName}: ${team.leader}`);
    const minions = team.players.slice(0, 5).map(p => createCharacterElement(p.name, "minion", teamName));

    if (teamName === "boss") {
      minions.forEach(m => area.appendChild(m));
      area.appendChild(leader);
    } else {
      area.appendChild(leader);
      minions.forEach(m => area.appendChild(m));
    }
    console.log(`[game.js] updateSpriteList(${teamName}) done`);
  } catch (err) {
    console.error(`[game.js] ERROR in updateSpriteList(${teamName}):`, err);
  }
}

export function addChatMsg(user, text, type) {
  if (!dom.chatMsgs) return;
  const div = document.createElement("div");
  div.className = `chat-msg ${type || ""}`;
  div.innerHTML = `<span class="chat-user">${user}</span> <span class="chat-action">${text}</span>`;
  dom.chatMsgs.appendChild(div);
  while (dom.chatMsgs.children.length > 8) {
    dom.chatMsgs.removeChild(dom.chatMsgs.firstChild);
  }
}

/* ===== ACTION HANDLING ===== */
export function handleAction(username, cmdName) {
  if (GAME.phase === "RESULT") return;

  const cmd = GAME.COMMANDS[cmdName];
  if (!cmd) return;

  const teamName = cmd.type;
  const team = teamName === "hero" ? GAME.heroTeam : GAME.bossTeam;
  const opponent = teamName === "hero" ? GAME.bossTeam : GAME.heroTeam;
  const oppTeamName = teamName === "hero" ? "boss" : "hero";

  // Add player to team if not present
  if (!team.players.find(p => p.name === username)) {
    team.players.push({ name: username });
    updateSpriteList(teamName);
    if (dom.pCount) dom.pCount.textContent = GAME.heroTeam.players.length + GAME.bossTeam.players.length;
  }


  // Threshold Check (Buffer)
  const now = Date.now();
  GAME.commandBuffer.push({ cmd: cmdName, user: username, team: teamName, time: now });
  GAME.commandBuffer = GAME.commandBuffer.filter(c => now - c.time < 2000);

  // Focus Logic
  let dmgMult = 1;
  if (cmdName === "focus") {
    const focusCount = GAME.commandBuffer.filter(c => c.cmd === "focus" && c.team === teamName).length;
    if (focusCount < GAME.THRESHOLDS.FOCUS) {
      addChatMsg(username, `đang tích tụ sức mạnh... (${focusCount}/${GAME.THRESHOLDS.FOCUS})`, teamName);
      return;
    } else {
      dmgMult = GAME.COMMANDS.focus.damage_mult;
      showBanner("🔥 FOCUS BURST! 🔥", "SÁT THƯƠNG X3 TRONG 2S!");
      setTimeout(hideBanner, 2000);
    }
  }

  // Apply Cost
  team.rage = Math.min(team.maxRage, team.rage + (cmd.rage || 0));

  // Sprite Animations (Recoil for ALL skills)
  const charId = `char-${username.replace(/\s+/g, '-')}`;
  const charEl = document.getElementById(charId);
  const oppArea = oppTeamName === "hero" ? dom.heroSprites : dom.bossSprites;
  if (charEl) {
    charEl.classList.add(teamName === "hero" ? "char-attack-l" : "char-attack-r");
    setTimeout(() => charEl.classList.remove("char-attack-l", "char-attack-r"), 500);

    spawnSpeechBubble(charEl, `/${cmdName.toUpperCase()}!`, teamName);
    
    // Trigger action sound
    if (["attack", "strike", "crush", "slash"].includes(cmdName)) {
      playVariedSound("slash", 0.4);
    } else {
      playVariedSound("magic", 0.4);
    }
  }

  // Apply Effect
  if (cmd.damage) {
    const base = cmd.damage[0] + Math.random() * (cmd.damage[1] - cmd.damage[0]);
    const finalDmg = Math.floor(base * dmgMult);

    opponent.hp = Math.max(0, opponent.hp - finalDmg);
    if (teamName === "hero") {
      GAME.totalDamage += finalDmg;
      if (dom.totalDmg) dom.totalDmg.textContent = GAME.totalDamage.toLocaleString();
    }

    // Shake all opponent sprites
    oppArea.querySelectorAll(".character-sprite").forEach(s => {
      s.classList.add("char-hit");
      setTimeout(() => s.classList.remove("char-hit"), 300);
    });

    const popupX = oppTeamName === "hero" ? 1100 : 800; // Opponent's position
    const popupY = 720 + (Math.random() - 0.5) * 100;
    spawnDmgPopup(popupX, popupY, `-${finalDmg}`, teamName === "hero" ? "dmg-boss" : "dmg-normal");
    screenShake();
    if (dmgMult > 1) {
      playSound("crit", 0.6);
    } else {
      playVariedSound("impact", 0.5);
    }

    // Attack Effects: Calculate specific origin from minion model
    const cRect = dom.gameContainer?.getBoundingClientRect() || { left: 0, top: 0 };
    let startX = teamName === "hero" ? 1100 : 800;
    let startY = 750;

    if (charEl) {
      const rect = charEl.getBoundingClientRect();
      // Convert screen coords to logical coords
      startX = (rect.left - cRect.left) / GAME.scale + (rect.width / GAME.scale) / 2;
      startY = (rect.top - cRect.top) / GAME.scale + (rect.height / GAME.scale) / 2 - 20;

      // Visual casting burst on the minion
      spawnParticles(startX, startY, teamName === "hero" ? "#00e5ff" : "#ff3366", 15);
    }

    const endX = oppTeamName === "hero" ? 1100 : 800;

    // ----- NEW HUGE VISUALS -----
    if (cmdName === "slash") {
      spawnSlash(endX, 750, "#00e5ff", Math.random() * 180);
    } else if (cmdName === "crush") {
      spawnClaw(endX, 750, "#ff3366");
      screenFlash("rgba(255, 0, 0, 0.2)");
    } else if (cmdName === "devour" || cmdName === "drain" || cmdName === "corrupt") {
      spawnDarkVortex(endX, 750);
    } else if (cmdName === "focus") {
      spawnMegaBeam(startX, startY, endX, 750, "#00e5ff");
    } else if (cmdName === "strike") {
      spawnEnergyShot(startX, startY, endX, 750, "crit"); // Fires red missiles for Boss!
    } else {
      spawnEnergyShot(startX, startY, endX, 750, teamName === "hero" ? "attack" : "crit");
    }
  }

  if (cmd.heal) {
    team.hp = Math.min(team.maxHp, team.hp + cmd.value);

    let healX = teamName === "hero" ? 1100 : 800;
    let healY = 750;

    // Minion casting burst
    if (charEl) {
      const rect = charEl.getBoundingClientRect();
      const castX = rect.left + rect.width / 2;
      const castY = rect.top + rect.height / 2;
      spawnParticles(castX, castY, "#22c55e", 15);
    }

    // Find Leader coordinates for the massive holy pillar
    const leaderEl = document.getElementById(`char-${team.leader.replace(/\s+/g, '-')}`);
    if (leaderEl) {
      const rect = leaderEl.getBoundingClientRect();
      const cRect = dom.gameContainer?.getBoundingClientRect() || { left: 0, top: 0 };
      healX = (rect.left - cRect.left) / GAME.scale + (rect.width / GAME.scale) / 2;
      healY = (rect.bottom - cRect.top) / GAME.scale; // Pillar from leader's feet
    }

    spawnHealPlus(healX, healY - 120, 5); // Huge plus signs float above
    spawnHolyPillar(healX, healY);
    spawnMagicCircle(healX, healY - 80, "#a855f7");
    spawnParticles(healX, healY - 60, "#22c55e", 30);
    playVariedSound("heal", 0.5);
  }

  // Defensive & Utility skills
  if (cmdName === "guard" || cmdName === "barrier" || cmdName === "shield" || cmdName === "summon") {
    let curX = teamName === "hero" ? 1100 : 800;
    let curY = 750;

    // Minion casting burst
    if (charEl) {
      const rect = charEl.getBoundingClientRect();
      const castX = rect.left + rect.width / 2;
      const castY = rect.top + rect.height / 2;
      spawnParticles(castX, castY, teamName === "hero" ? "#00e5ff" : "#ff3366", 15);
    }

    // Find Leader coordinates for the master shield
    const leaderEl = document.getElementById(`char-${team.leader.replace(/\s+/g, '-')}`);
    if (leaderEl) {
      const rect = leaderEl.getBoundingClientRect();
      const cRect = dom.gameContainer?.getBoundingClientRect() || { left: 0, top: 0 };
      curX = (rect.left - cRect.left) / GAME.scale + (rect.width / GAME.scale) / 2;
      curY = (rect.top - cRect.top) / GAME.scale + (rect.height / GAME.scale) / 2;
    }

    if (cmdName === "summon") {
      spawnMagicCircle(curX, curY + 60, "#ff3366");
      spawnParticles(curX, curY + 40, "#ffaa00", 40);
    } else {
      spawnShield(curX, curY, teamName === "hero" ? "#00e5ff" : "#ff3366");
    }
    playVariedSound("shield", 0.4);
  }

  // UI Updates
  updateBars("hero");
  updateBars("boss");
  addChatMsg(username, `→ ${cmdName.toUpperCase()}!`, teamName);

  if (GAME.heroTeam.hp <= 0) endBattle("BOSS WIN!");
  if (GAME.bossTeam.hp <= 0) endBattle("HERO WIN!");
}

/* ===== LOOP & TIMER ===== */
function tickTimer() {
  if (GAME.phase === "RESULT") return;
  GAME.timer -= 1;
  const m = Math.floor(GAME.timer / 60);
  const s = GAME.timer % 60;
  if (dom.timer) {
    dom.timer.textContent = `${m}:${s.toString().padStart(2, "0")}`;
    // Warning at 20s, Danger at 10s
    dom.timer.parentElement.className = `status-pill timer ${GAME.timer <= 10 ? "danger" : GAME.timer <= 20 ? "warning" : ""}`;
  }
  if (GAME.timer <= 0) {
    GAME.timer = 0;
    endBattle("TIME UP! BOSS WIN!");
  }
}

export function initRound() {
  console.log("[game.js] initRound() called");
  GAME.phase = "BATTLE";

  // Load Wave Data
  const wave = GAME.WAVES[GAME.currentWave] || GAME.WAVES[0];
  GAME.bossTeam.leader = wave.boss;
  GAME.heroTeam.leader = wave.hero;
  GAME.bossTeam.maxHp = wave.hp;
  GAME.heroTeam.maxHp = 3000; // Hero HP remains consistent or can be scaled

  GAME.heroTeam.hp = GAME.heroTeam.maxHp;
  GAME.heroTeam.players = [];

  GAME.bossTeam.hp = GAME.bossTeam.maxHp;
  GAME.bossTeam.players = [];

  if (dom.roundInd) {
    dom.roundInd.textContent = `RAID BATTLE • WAVE ${GAME.currentWave + 1}`;
  }

  updateAdminButtons();

  console.log("[game.js] Initializing UI bars and sprites");
  updateBars("hero");
  updateBars("boss");
  updateSpriteList("hero");
  updateSpriteList("boss");

  showBanner(`⚔ WAVE ${GAME.currentWave + 1} START ⚔`, `${GAME.heroTeam.leader} VS ${GAME.bossTeam.leader}`);
  setTimeout(hideBanner, 3000);
  playSound("start", 0.6);
  // Also play the arcade sound for extra impact on wave start
  setTimeout(() => playSound("arcade", 0.4), 500);

  GAME.timer = GAME.ROUND_DURATION;
  if (GAME.timerInterval) clearInterval(GAME.timerInterval);
  GAME.timerInterval = setInterval(tickTimer, 1000);
  console.log("[game.js] initRound() complete, timer started");
  
  preloadSounds();
}

function endBattle(result) {
  GAME.phase = "RESULT";
  clearInterval(GAME.timerInterval);
  showBanner(result, "TRẬN ĐẤU KẾT THÚC!");
  spawnParticles(960, 540, result.includes("HERO") ? "#00e5ff" : "#ff3366", 120);
  
  if (result.includes("WIN") || result.includes("CHIẾN THẮNG") || result.includes("HERO WIN")) {
    playSound("win", 0.6);
    // If Hero wins, check for next wave
    if (GAME.currentWave < GAME.WAVES.length - 1) {
      setTimeout(() => {
        GAME.currentWave++;
        initRound();
      }, 5000); // 5s transition
    } else {
      setTimeout(() => {
        showBanner("🏆 GRAND VICTORY! 🏆", "TẤT CẢ BOSS ĐÃ BỊ TIÊU DIỆT!");
      }, 3000);
    }
  } else {
    playSound("lose", 0.6);
    // Game Over or Restart logic
    setTimeout(() => {
      GAME.currentWave = 0; // Restart from Wave 1
      initRound();
    }, 5000);
  }
}

// Global Controls for Admin Panel
window.gameControls = {
  setWave: (index) => {
    console.log(`[game.js] setWave(${index}) called manually`);
    if (index >= 0 && index < GAME.WAVES.length) {
      GAME.currentWave = index;
      initRound();
    } else {
      console.warn(`[game.js] Invalid wave index: ${index}`);
    }
  }
};

// Audio Interaction Trigger
document.addEventListener("app-start", () => {
  console.log("[game.js] Interaction detected, starting audio...");
  preloadSounds();
  if (GAME.phase === "BATTLE") {
    playBGM();
    playSound("arcade", 0.6);
  }
});

// Sound Toggle Logic
if (dom.soundToggle) {
  dom.soundToggle.addEventListener("click", () => {
    const isMuted = toggleMute();
    dom.soundToggle.textContent = isMuted ? "🔇" : "🔊";
    dom.soundToggle.classList.toggle("muted", isMuted);
  });
}

function updateAdminButtons() {
  const btns = document.querySelectorAll(".admin-btn");
  btns.forEach(btn => btn.classList.remove("active"));
  const activeBtn = document.getElementById(`btn-wave-${GAME.currentWave}`);
  if (activeBtn) activeBtn.classList.add("active");
}
