console.log("[main.js] Entry point loading...");
import { initRound } from "./game.js";
import { connectTikFinity } from "./tiktok.js";
import { startDemoMode } from "./demo.js";

function boot() {
  // OBS Browser Source đôi khi bắn `load` trước khi module gắn listener,
  // nên khởi động theo kiểu "ready + retry".
  console.log("[RimuruOverlay] boot()");
  if (!document.getElementById("timer-display")) {
    console.log("[RimuruOverlay] timer-display not ready, retry...");
    setTimeout(boot, 50);
    return;
  }

  console.log("[RimuruOverlay] DOM ready, starting initRound()");
  initRound();
  connectTikFinity();
  startDemoMode();
}

boot();