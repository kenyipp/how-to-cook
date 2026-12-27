import { createAudioPlayer, setAudioModeAsync } from 'expo-audio';
import { useEffect, useState } from 'react';
import { AppState, Vibration } from 'react-native';

import { isDone } from '@shared/timers';

import sound from '@assets/timer.wav';

import { timerStore, useTimers } from './store';

const RING_EVERY = 2000;
const MAX_RINGS = 60;

export function useTimerAlarm(): void {
  const { timers, now } = useTimers();
  const [isActive, setActive] = useState(AppState.currentState === 'active');
  const [player] = useState(() => createAudioPlayer(sound));
  // a change here means another timer finished, which rings afresh
  const finished = timers.filter((timer) => isDone({ timer, now })).map(({ id }) => id).join(' ');

  useEffect(() => {
    // the person has just asked for this sound, so it plays with the phone on silent
    void setAudioModeAsync({ playsInSilentMode: true, interruptionMode: 'mixWithOthers' });
    const subscription = AppState.addEventListener('change', (state) => {
      setActive(state === 'active');
      if (state === 'active') {
        timerStore.prune();
      }
    });
    return () => subscription.remove();
  }, []);

  useEffect(() => {
    if (!finished || !isActive) {
      return;
    }
    let rings = 0;
    const ring = () => {
      void player.seekTo(0).then(() => player.play());
      Vibration.vibrate();
      rings += 1;
      if (rings >= MAX_RINGS) {
        clearInterval(interval);
      }
    };
    const interval = setInterval(ring, RING_EVERY);
    ring();
    return () => clearInterval(interval);
  }, [finished, isActive, player]);
}
