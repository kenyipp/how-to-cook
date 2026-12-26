let context: AudioContext | null = null;

// browsers only allow sound after a tap, so this runs on taps and the alarm can ring later
export function unlockAlarm() {
  context ??= new AudioContext();
  void context.resume();
}

export function ringAlarm() {
  if (context?.state !== 'running') {
    return;
  }
  for (const delay of [0, 0.25, 0.5]) {
    const start = context.currentTime + delay;
    const tone = context.createOscillator();
    const volume = context.createGain();
    tone.frequency.value = 880;
    volume.gain.setValueAtTime(0.4, start);
    volume.gain.exponentialRampToValueAtTime(0.001, start + 0.2);
    tone.connect(volume).connect(context.destination);
    tone.start(start);
    tone.stop(start + 0.2);
  }
}
