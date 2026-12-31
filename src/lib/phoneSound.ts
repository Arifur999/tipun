import { MAX_SECONDS, MIN_SECONDS } from "@/zod/voice.validation";

/** What a phone line carries: one channel, 8,000 samples a second, two bytes each */
const RATE = 8000;
const HEADER = 44;
/** A whole song would only fill up the memory of a phone */
const MAX_CHOSEN = 20 * 1024 * 1024;
/** Below this there is nothing but the hiss of a microphone */
const SILENCE = 0.02;

export type SoundProblem = "unreadable" | "tooShort" | "tooLong" | "silent";
export type PhoneSound = { file: File } | { problem: SoundProblem };

/** A WAV file with these samples in it, each one between -1 and 1. */
export function writeWav(samples: Float32Array) {
  const size = samples.length * 2;
  const file = new DataView(new ArrayBuffer(HEADER + size));
  const write = (at: number, text: string) => [...text].forEach((letter, index) => file.setUint8(at + index, letter.charCodeAt(0)));
  write(0, "RIFF");
  file.setUint32(4, HEADER - 8 + size, true);
  write(8, "WAVEfmt ");
  file.setUint32(16, 16, true);
  file.setUint16(20, 1, true);
  file.setUint16(22, 1, true);
  file.setUint32(24, RATE, true);
  file.setUint32(28, RATE * 2, true);
  file.setUint16(32, 2, true);
  file.setUint16(34, 16, true);
  write(36, "data");
  file.setUint32(40, size, true);
  samples.forEach((sample, index) => file.setInt16(HEADER + index * 2, Math.round(Math.max(-1, Math.min(1, sample)) * 32767), true));
  return file.buffer;
}

/** The first seconds of a sound, with left and right mixed into one */
function mixDown(sound: AudioBuffer) {
  const channels = Array.from({ length: sound.numberOfChannels }, (_, index) => sound.getChannelData(index));
  const length = Math.min(sound.length, MAX_SECONDS * RATE);
  return Float32Array.from({ length }, (_, at) => channels.reduce((sum, channel) => sum + (channel[at] ?? 0), 0) / channels.length);
}

/** Turns a recording or a sound file into what a phone line carries, so the customer hears it here the way people will hear it in a call. */
export async function toPhoneSound(chosen: Blob): Promise<PhoneSound> {
  if (chosen.size > MAX_CHOSEN) return { problem: "tooLong" };
  const sound = await chosen
    .arrayBuffer()
    // Opened for so few samples a second, the browser also brings the sound down to that
    .then((bytes) => new OfflineAudioContext(1, 1, RATE).decodeAudioData(bytes))
    .catch(() => null);
  if (!sound) return { problem: "unreadable" };
  if (sound.duration < MIN_SECONDS) return { problem: "tooShort" };
  // Our own recorder stops at the limit, but never to the exact moment
  if (sound.duration > MAX_SECONDS + 1) return { problem: "tooLong" };
  const samples = mixDown(sound);
  if (!samples.some((sample) => Math.abs(sample) > SILENCE)) return { problem: "silent" };
  return { file: new File([writeWav(samples)], "recording.wav", { type: "audio/wav" }) };
}
