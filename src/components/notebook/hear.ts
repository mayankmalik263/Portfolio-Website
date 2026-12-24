// Records one spoken order. It ends by itself after a short silence. It works in each browser that can record.

export type Ear = { done(): void; cancel(): void; sound: Promise<Blob | null> };
const LONGEST = 15_000;
const SILENCE = 2000; // People stop to think.

export const canRecord = () => typeof MediaRecorder !== "undefined" && !!navigator.mediaDevices?.getUserMedia;

/** `ready` runs when the microphone really records: before that, spoken words are lost. `level` gets the loudness (0 to 1) while the microphone is on. `nobody` is how long it waits for the first word. `sound` is null when there was nothing to hear. */
export function hear(ready: () => void, level: (n: number) => void, nobody = 7000): Ear {
  let end: "done" | "cancel" | undefined;
  const context = new AudioContext(); // Safari wants this directly in the click.

  async function record() {
    let mic: MediaStream | undefined;
    try {
      mic = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } });
      if (end) return null;
      const mimeType = ["audio/webm", "audio/mp4"].find((t) => MediaRecorder.isTypeSupported(t));
      const tape = new MediaRecorder(mic, { mimeType, audioBitsPerSecond: 32_000 });
      const parts: Blob[] = [];
      tape.ondataavailable = (e) => parts.push(e.data);
      const stopped = new Promise((ok) => (tape.onstop = ok));
      await context.resume();
      const meter = context.createAnalyser();
      context.createMediaStreamSource(mic).connect(meter);
      const wave = new Float32Array(meter.fftSize);
      tape.start();
      ready();

      const start = performance.now();
      let [last, loud, quiet] = [start, 0, Infinity]; // The last sound, how much speech so far, and the noise of the room.
      while (!end) {
        await new Promise((ok) => setTimeout(ok, 50));
        const now = performance.now();
        meter.getFloatTimeDomainData(wave);
        const power = Math.sqrt(wave.reduce((sum, x) => sum + x * x, 0) / wave.length);
        quiet = Math.min(quiet * 1.01, Math.max(power, 0.001));
        if (power > Math.max(0.01, quiet * 3)) [last, loud] = [now, loud + 1];
        level(Math.min(1, power * 8));
        if (now - start > LONGEST || now - last > (loud > 2 ? SILENCE : nobody)) break;
      }
      tape.stop();
      await stopped;
      return end === "cancel" || (!end && loud <= 2) ? null : new Blob(parts, { type: tape.mimeType });
    } finally {
      mic?.getTracks().forEach((t) => t.stop());
      void context.close();
      level(0);
    }
  }
  return { done: () => (end ??= "done"), cancel: () => (end ??= "cancel"), sound: record() };
}
