'use client';

import { useEffect } from 'react';
import { POPULAR_SEARCHES, FEATURED_READERS, THEME_SEARCHES } from './searchData';
import styles from './SearchPanel.module.css';

function ChevronLeftIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <polyline points="15 18 9 12 15 6" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  );
}

export function SearchPanel({ open, onClose }) {
  useEffect(() => {
    if (!open) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  return (
    <>
      <div
        className={[styles.overlay, open ? styles.open : ''].filter(Boolean).join(' ')}
        aria-hidden={!open}
        onClick={onClose}
      />

      <div
        className={[styles.panel, open ? styles.open : ''].filter(Boolean).join(' ')}
        role="dialog"
        aria-modal="true"
        aria-hidden={!open}
        aria-label="Buscar no site"
      >
        <header className={styles.header}>
          <button
            type="button"
            className={styles.back}
            onClick={onClose}
            aria-label="Voltar"
          >
            <ChevronLeftIcon />
          </button>
          <div className={styles.inputWrap}>
            <SearchIcon />
            <input
              type="search"
              className={styles.input}
              placeholder="O que você procura?"
              autoComplete="off"
              autoFocus={open}
            />
          </div>
        </header>

        <div className={styles.body}>
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Buscas populares</h2>
            <div className={styles.pillRow}>
              {POPULAR_SEARCHES.map((term) => (
                <button key={term} type="button" className={styles.pill}>
                  {term}
                </button>
              ))}
            </div>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Tarólogas em destaque</h2>
            <ul className={styles.suggestList}>
              {FEATURED_READERS.map((reader) => (
                <li key={reader.id}>
                  <button type="button" className={styles.suggest}>
                    <span className={styles.suggestIcon} aria-hidden="true">
                      {reader.emoji}
                    </span>
                    <span className={styles.suggestInfo}>
                      <span className={styles.suggestTitle}>{reader.name}</span>
                      <span className={styles.suggestMeta}>{reader.meta}</span>
                    </span>
                    <span className={styles.suggestArrow} aria-hidden="true">
                      ›
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Por tema</h2>
            <div className={styles.pillRow}>
              {THEME_SEARCHES.map((theme) => (
                <button key={theme.label} type="button" className={styles.pill}>
                  <span aria-hidden="true">{theme.emoji}</span> {theme.label}
                </button>
              ))}
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
