import { useEffect, useRef, useState } from "react";

const stopAll = (stream: MediaStream) => stream.getTracks().forEach((track) => track.stop());

interface RecorderOptions {
  maxSeconds: number;
  onSound: (sound: Blob) => void;
  /** Nobody allowed the microphone, or there is none */
  onProblem: () => void;
}

/** Records from the microphone until `stop`, or until the time is over. The microphone is off again as soon as someone leaves the page. */
export function useRecorder({ maxSeconds, onSound, onProblem }: RecorderOptions) {
  const [recorder, setRecorder] = useState<MediaRecorder | null>(null);
  const [asking, setAsking] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const isHere = useRef(false);

  useEffect(() => {
    isHere.current = true;
    return () => {
      isHere.current = false;
    };
  }, []);

  useEffect(() => {
    if (!recorder) return;
    const startedAt = Date.now();
    const timer = setInterval(() => {
      const passed = Math.floor((Date.now() - startedAt) / 1000);
      setSeconds(passed);
      if (passed >= maxSeconds && recorder.state === "recording") recorder.stop();
    }, 250);
    return () => {
      clearInterval(timer);
      stopAll(recorder.stream);
    };
  }, [recorder, maxSeconds]);

  const start = async () => {
    setAsking(true);
    let stream: MediaStream | null = null;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      // They may have left while the browser was still asking them
      if (!isHere.current) return stopAll(stream);
      const machine = new MediaRecorder(stream);
      const parts: Blob[] = [];
      machine.ondataavailable = ({ data }) => parts.push(data);
      machine.onstop = () => {
        setRecorder(null);
        onSound(new Blob(parts, { type: machine.mimeType }));
      };
      machine.start();
      setSeconds(0);
      setRecorder(machine);
    } catch {
      if (stream) stopAll(stream);
      onProblem();
    } finally {
      setAsking(false);
    }
  };

  return { asking, recording: recorder !== null, seconds, start, stop: () => recorder?.stop() };
}
