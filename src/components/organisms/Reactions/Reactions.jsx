'use client';

import { useState } from 'react';
import styles from './Reactions.module.css';

const REACTIONS = [
  { id: 'amei', emoji: '❤️', label: 'Amei', count: 142 },
  { id: 'grata', emoji: '🙏', label: 'Grata', count: 89 },
  { id: 'iluminou', emoji: '💡', label: 'Iluminou', count: 56 },
  { id: 'ressoou', emoji: '✨', label: 'Ressoou', count: 71 },
];

export function Reactions() {
  const [active, setActive] = useState('amei');

  return (
    <div className={styles.root}>
      <div className={styles.lead}>
        <span className={styles.tick} aria-hidden="true" />
        <span className={styles.label}>O que você sentiu lendo</span>
      </div>
      <div className={styles.list}>
        {REACTIONS.map((r) => {
          const isActive = active === r.id;
          return (
            <button
              key={r.id}
              type="button"
              className={[styles.chip, isActive ? styles.chipActive : ''].filter(Boolean).join(' ')}
              onClick={() => setActive((a) => (a === r.id ? null : r.id))}
            >
              <span className={styles.emoji}>{r.emoji}</span>
              <span className={styles.chipLabel}>{r.label}</span>
              <span className={styles.count}>{r.count + (isActive ? 1 : 0)}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
