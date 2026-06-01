const audioCache = new Map<string, HTMLAudioElement>();

const soundFiles = import.meta.glob<string>('../assets/sounds/*.mp3', {
  eager: true,
  query: '?url',
  import: 'default',
});

const nameToUrl: Record<string, string> = {};
for (const [path, url] of Object.entries(soundFiles)) {
  const name = path.split('/').pop()!;
  nameToUrl[name] = url;
}

let globalVolume = 0.7;
let globalMuted = false;

export function setVolume(v: number) {
  globalVolume = Math.max(0, Math.min(1, v));
  for (const audio of audioCache.values()) {
    audio.volume = globalMuted ? 0 : globalVolume;
  }
}

export function setMuted(m: boolean) {
  globalMuted = m;
  for (const audio of audioCache.values()) {
    audio.volume = m ? 0 : globalVolume;
  }
}

export function getVolume() { return globalVolume; }
export function isMuted() { return globalMuted; }

function getAudio(name: string): HTMLAudioElement {
  if (!audioCache.has(name)) {
    const url = nameToUrl[name];
    if (!url) {
      audioCache.set(name, new Audio());
      return audioCache.get(name)!;
    }
    audioCache.set(name, new Audio(url));
  }
  const audio = audioCache.get(name)!;
  audio.currentTime = 0;
  audio.volume = globalMuted ? 0 : globalVolume;
  return audio;
}

export function playSound(name: string) {
  try {
    const audio = getAudio(name);
    audio.play().catch(() => {});
  } catch {}
}

export function stopSound(name: string) {
  try {
    const audio = audioCache.get(name);
    if (audio) {
      audio.pause();
      audio.currentTime = 0;
    }
  } catch {}
}

export function stopAllSounds() {
  for (const name of audioCache.keys()) {
    stopSound(name);
  }
}

export const availableSounds = Object.keys(nameToUrl).sort();
