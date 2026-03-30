import { GAME } from "./state.js";
import { handleAction, addChatMsg } from "./game.js";
import { dom } from "./dom.js";

let tikfinityWS = null;

function handleTikFinityEvent(data) {
  const user = data.uniqueId || data.nickname || "viewer";
  if (data.type === "comment") {
    const msg = (data.comment || "").toLowerCase().trim();
    // HERO COMMANDS
    const heroCmds = ["attack", "slash", "focus", "guard", "heal", "barrier"];
    // BOSS COMMANDS
    const bossCmds = ["crush", "devour", "corrupt", "shield", "summon", "drain"];

    if (heroCmds.includes(msg) || bossCmds.includes(msg)) {
      handleAction(user, msg);
    }
  }
  if (data.type === "gift") {
    const giftName = (data.giftName || "").toLowerCase();
    if (giftName.includes("rose")) handleAction(user, "attack"); // Map gifts to base actions for now
    else if (giftName.includes("lion")) handleAction(user, "slash");
    else if (giftName.includes("universe")) handleAction(user, "focus");
  }
}

export function connectTikFinity() {
  try {
    tikfinityWS = new WebSocket("ws://localhost:21213");
    tikfinityWS.onopen = () => console.log("[TikFinity] Connected");
    tikfinityWS.onmessage = (e) => {
      try {
        handleTikFinityEvent(JSON.parse(e.data));
      } catch (err) {
        console.error("[TikFinity] parse error", err);
      }
    };
    tikfinityWS.onerror = () => console.log("[TikFinity] Not connected - demo mode");
    tikfinityWS.onclose = () => setTimeout(connectTikFinity, 5000);
  } catch (e) {
    console.log("[TikFinity] WebSocket unavailable - demo mode");
  }
}
