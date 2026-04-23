import { useEffect, useRef } from 'react';

const RAW_TRACKS = [
  '/assets/sounds/pragmata1.mp3',
  '/assets/sounds/pragmata2.mp3',
  '/assets/sounds/pragmata3.mp3',
  '/assets/sounds/starfield1.mp3',
  '/assets/sounds/starfield2.mp3',
  '/assets/sounds/starfield3.mp3',
  '/assets/sounds/starfield4.mp3',
];

const shuffle = (arr) => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

const TARGET_VOLUME = 0.25;
const FADE_STEP = 0.015;
const FADE_INTERVAL = 50;

const BackgroundMusic = ({ isActive, isMuted }) => {
  const audioRef = useRef(null);
  const tracksRef = useRef(shuffle(RAW_TRACKS));
  const indexRef = useRef(0);
  const fadeTimerRef = useRef(null);

  const fadeTo = (targetVol) => {
    clearInterval(fadeTimerRef.current);
    const audio = audioRef.current;
    if (!audio) return;

    if (targetVol > 0 && audio.paused) {
      audio.play().catch(() => {});
    }

    fadeTimerRef.current = setInterval(() => {
      if (!audioRef.current) return;
      const curr = audioRef.current.volume;
      if (Math.abs(curr - targetVol) <= FADE_STEP) {
        audioRef.current.volume = targetVol;
        clearInterval(fadeTimerRef.current);
        if (targetVol === 0) audioRef.current.pause();
      } else {
        audioRef.current.volume = curr < targetVol
          ? Math.min(1, curr + FADE_STEP)
          : Math.max(0, curr - FADE_STEP);
      }
    }, FADE_INTERVAL);
  };

  // İlk kurulum: ses nesnesi oluştur, parça bitince sıradakine geç
  useEffect(() => {
    const audio = new Audio();
    audio.volume = 0;
    audio.src = tracksRef.current[0];
    audioRef.current = audio;

    const onEnded = () => {
      indexRef.current = (indexRef.current + 1) % tracksRef.current.length;
      audio.src = tracksRef.current[indexRef.current];
      audio.play().catch(() => {});
    };

    audio.addEventListener('ended', onEnded);
    return () => {
      audio.removeEventListener('ended', onEnded);
      clearInterval(fadeTimerRef.current);
      audio.pause();
    };
  }, []);

  // isActive veya isMuted değiştiğinde fade uygula
  useEffect(() => {
    fadeTo(isActive && !isMuted ? TARGET_VOLUME : 0);
  }, [isActive, isMuted]);

  return null;
};

export default BackgroundMusic;
