'use client';

import { useEffect, useState } from 'react';
import styles from './AudioPlayer.module.css';

export function AudioPlayer({ duration = '6:42' }) {
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(35);
  const [speed, setSpeed] = useState(1);
  const speeds = [1, 1.25, 1.5, 2];

  useEffect(() => {
    if (!playing) return undefined;
    const t = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          setPlaying(false);
          return 0;
        }
        return p + 0.5;
      });
    }, 100);
    return () => clearInterval(t);
  }, [playing]);

  return (
    <div className={styles.root}>
      <div className={styles.orb} aria-hidden="true" />
      <button
        type="button"
        className={styles.play}
        onClick={() => setPlaying((p) => !p)}
        aria-label={playing ? 'Pausar áudio' : 'Tocar áudio'}
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          {playing ? (
            <path d="M6 5h4v14H6zm8 0h4v14h-4z" />
          ) : (
            <path d="M8 5v14l11-7z" />
          )}
        </svg>
      </button>
      <div className={styles.content}>
        <div className={styles.label}>Ouvir o artigo</div>
        <div className={styles.meta}>
          {duration} ● narrado por IA ● voz feminina
        </div>
        <div className={styles.track}>
          <div className={styles.fill} style={{ width: `${progress}%` }} />
        </div>
      </div>
      <button
        type="button"
        className={styles.speed}
        onClick={() => setSpeed((s) => speeds[(speeds.indexOf(s) + 1) % speeds.length])}
      >
        {speed}x
      </button>
    </div>
  );
}
