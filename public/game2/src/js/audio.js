/**
 * Audio Manager for Rimuru Raid Overlay
 * Handles preloading and polyphonic playback of sound effects.
 */

const SOUND_URLS = {
  impact: "https://assets.mixkit.co/active_storage/sfx/2188/2188-preview.mp3",
  magic: "https://assets.mixkit.co/active_storage/sfx/2658/2658-preview.mp3",
  heal: "https://www.soundjay.com/human/sounds/chime-1.mp3",
  shield: "https://www.soundjay.com/buttons/sounds/button-7.mp3",
  win: "https://assets.mixkit.co/active_storage/sfx/1435/1435-preview.mp3",
  lose: "https://assets.mixkit.co/active_storage/sfx/2009/2009-preview.mp3",
  start: "https://assets.mixkit.co/active_storage/sfx/2770/2770-preview.mp3",
  arcade: "assets/sounds/freesoundsxx-arcade-collection-333342.mp3",
  slash: "https://assets.mixkit.co/active_storage/sfx/2099/2099-preview.mp3",
  crit: "https://assets.mixkit.co/active_storage/sfx/2121/2121-preview.mp3",
  
  // Background Music
  bgm: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3" // Temporary working BGM for testing
};

const audioCache = {};
let currentBGM = null;
let isMuted = false;

/**
 * Preload all sounds to avoid lag during combat.
 * Must be called after user interaction.
 */
export function preloadSounds() {
  console.log("[Audio] Preloading sounds...");
  Object.entries(SOUND_URLS).forEach(([name, url]) => {
    if (audioCache[name]) return;
    
    try {
      const audio = new Audio(url);
      audio.crossOrigin = "anonymous";
      audio.preload = "auto";
      audio.load();
      audioCache[name] = audio;
      console.log(`[Audio] Cached: ${name} (${url})`);
    } catch (e) {
      console.error(`[Audio] Failed to preload: ${name}`, e);
    }
  });
}

/**
 * Play a sound effect.
 */
export function playSound(name, volume = 0.5) {
  if (isMuted) return;

  const cachedAudio = audioCache[name];
  const url = cachedAudio ? cachedAudio.src : SOUND_URLS[name];
  
  if (!url) {
    console.warn(`[Audio] Sound not found: ${name}`);
    return;
  }

  try {
    const audio = new Audio(url);
    audio.crossOrigin = "anonymous";
    audio.volume = volume;
    audio.play().catch(e => {
      console.warn(`[Audio] Playback failed for ${name}:`, e.message);
    });
  } catch (err) {
    console.error(`[Audio] Critical Error playing ${name}:`, err);
  }
}

/**
 * Play a sound effect with a slight random pitch variation.
 * Helps prevent repetitive "machine gun" sound on rapid clicks.
 */
export function playVariedSound(name, volume = 0.5, variation = 0.1) {
  if (isMuted) return;

  const cachedAudio = audioCache[name];
  const url = cachedAudio ? cachedAudio.src : SOUND_URLS[name];
  
  if (!url) {
    console.warn(`[Audio] Sound not found: ${name}`);
    return;
  }

  try {
    const audio = new Audio(url);
    audio.crossOrigin = "anonymous";
    audio.volume = volume;
    // Randomize playback rate slightly (pitch)
    audio.playbackRate = 1 + (Math.random() * variation * 2 - variation);
    audio.play().catch(e => {
      console.warn(`[Audio] Varied playback failed for ${name}:`, e.message);
    });
  } catch (err) {
    console.error(`[Audio] Critical Error playing varied ${name}:`, err);
  }
}

/**
 * Play Background Music (Looped)
 */
export function playBGM(name = "bgm", volume = 0.3) {
  const url = SOUND_URLS[name];
  if (!url) return;

  if (currentBGM) {
    currentBGM.pause();
  }

  try {
    currentBGM = new Audio(url);
    currentBGM.crossOrigin = "anonymous";
    currentBGM.volume = isMuted ? 0 : volume;
    currentBGM.loop = true;
    currentBGM.play().catch(e => {
      console.warn("[Audio] BGM Playback failed:", e.message);
    });
    console.log(`[Audio] BGM Started: ${name}`);
  } catch (err) {
    console.error("[Audio] BGM Error:", err);
  }
}

/**
 * Stop currently playing BGM
 */
export function stopBGM() {
  if (currentBGM) {
    currentBGM.pause();
    currentBGM = null;
  }
}

/**
 * Toggle global mute state
 */
export function toggleMute() {
  isMuted = !isMuted;
  console.log(`[Audio] Mute Toggled: ${isMuted}`);
  
  if (currentBGM) {
    if (isMuted) {
      currentBGM.pause();
    } else {
      currentBGM.volume = 0.3;
      currentBGM.play().catch(e => console.warn("[Audio] Resume BGM failed", e));
    }
  }
  return isMuted;
}

export function getMuteState() {
  return isMuted;
}
