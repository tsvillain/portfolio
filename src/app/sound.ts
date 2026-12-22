// Small synthesised sounds, no audio files. Call play() only from something
// the visitor pressed: browsers block audio before that.
export type Sound = "key" | "tick" | "done" | "error" | "purr";

let ctx: AudioContext | undefined;

function tone(
  ac: AudioContext,
  type: OscillatorType,
  freq: number,
  at: number,
  length: number,
  volume: number,
) {
  const osc = ac.createOscillator();
  const gain = ac.createGain();
  const t = ac.currentTime + at;
  osc.type = type;
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(volume, t);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + length);
  osc.connect(gain).connect(ac.destination);
  osc.start(t);
  osc.stop(t + length);
}

// low rumble pulsing about 25 times a second, in two breaths
function purr(ac: AudioContext) {
  const length = 2.4;
  const t = ac.currentTime;
  const buffer = ac.createBuffer(1, ac.sampleRate * length, ac.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) {
    const s = i / ac.sampleRate;
    const pulse = Math.max(0, Math.sin(2 * Math.PI * 25 * s)) ** 2;
    const breath = Math.sin((Math.PI * (s % 1.2)) / 1.2);
    data[i] = (Math.random() * 2 - 1) * pulse * breath;
  }
  const noise = ac.createBufferSource();
  noise.buffer = buffer;
  const low = ac.createBiquadFilter();
  low.type = "lowpass";
  low.frequency.value = 420;
  const gain = ac.createGain();
  gain.gain.value = 0.5;
  noise.connect(low).connect(gain).connect(ac.destination);
  noise.start(t);
}

export function play(sound: Sound) {
  ctx ??= new AudioContext();
  const ac = ctx;
  void ac.resume();
  switch (sound) {
    case "key":
      tone(ac, "square", 170, 0, 0.03, 0.05);
      tone(ac, "triangle", 1400, 0, 0.015, 0.05);
      break;
    case "tick":
      tone(ac, "square", 880, 0, 0.02, 0.018);
      break;
    case "done":
      tone(ac, "triangle", 523, 0, 0.16, 0.09);
      tone(ac, "triangle", 784, 0.11, 0.35, 0.09);
      break;
    case "error":
      tone(ac, "square", 140, 0, 0.14, 0.05);
      tone(ac, "square", 105, 0.16, 0.24, 0.05);
      break;
    case "purr":
      // her collar bell, then the purr
      tone(ac, "sine", 3150, 0, 0.35, 0.025);
      tone(ac, "sine", 4230, 0.05, 0.3, 0.018);
      tone(ac, "sine", 3150, 0.14, 0.3, 0.014);
      purr(ac);
  }
}
