import { GAME } from "./state.js";
import { handleAction, addChatMsg } from "./game.js";
import { dom } from "./dom.js";

export function startDemoMode() {
  const heroUsers = ["SlimeKing", "DarkHero", "MagePro", "TankBoi", "HealerSan"];
  const bossUsers = ["GoblinBoss", "OrcKing", "DemonEye", "CorruptSoul", "VoidWraith"];

  const heroActions = ["attack", "attack", "attack", "attack", "slash", "focus", "guard", "heal", "barrier"];
  const bossActions = ["strike", "strike", "strike", "strike", "crush", "devour", "corrupt", "shield", "summon", "drain"];

  // Random Actions Loop (Massive Spam Simulation)
  setInterval(() => {
    if (GAME.phase !== "BATTLE") return;

    // Simulate 3 to 6 users typing commands at the exact same moment
    const burstCount = Math.floor(Math.random() * 4) + 3;

    for (let i = 0; i < burstCount; i++) {
      // Small random stagger between 0-200ms so it looks organic but dense
      setTimeout(() => {
        const isHero = Math.random() > 0.3; // 70% chance hero attacks (more raiders)
        const userList = isHero ? heroUsers : bossUsers;
        const actionList = isHero ? heroActions : bossActions;

        const user = userList[Math.floor(Math.random() * userList.length)];
        const action = actionList[Math.floor(Math.random() * actionList.length)];

        handleAction(user, action);
      }, Math.random() * 200);
    }
  }, 400);

  // Focus Burst Simulation (multiple users)
  setInterval(() => {
    if (GAME.phase !== "BATTLE") return;
    addChatMsg("SYSTEM", "HERO TEAM CO-ORD: FOCUS!", "info");
    heroUsers.forEach((user, i) => {
      setTimeout(() => handleAction(user, "focus"), i * 200);
    });
  }, 15000);
}
