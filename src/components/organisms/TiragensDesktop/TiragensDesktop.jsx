'use client';

import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';
import {
  TIRAGEM_INITIAL_INDEX,
  TIRAGEM_ROTATE_INTERVAL_MS,
  TIRAGENS_HEADER,
  TIRAGENS_ITEMS,
} from '@/content/tiragens';
import styles from './TiragensDesktop.module.css';

const TOTAL = TIRAGENS_ITEMS.length;

function cn(...parts) {
  return parts.filter(Boolean).join(' ');
}

export function TiragensDesktop() {
  const [selectedIndex, setSelectedIndex] = useState(TIRAGEM_INITIAL_INDEX);
  const [featuredIndex, setFeaturedIndex] = useState(TIRAGEM_INITIAL_INDEX);
  const [featuredPhase, setFeaturedPhase] = useState(null);
  const [pauseOnList, setPauseOnList] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const selectedRef = useRef(TIRAGEM_INITIAL_INDEX);
  const animTimer1Ref = useRef(null);
  const animTimer2Ref = useRef(null);

  const clearAnimTimers = useCallback(() => {
    if (animTimer1Ref.current != null) {
      clearTimeout(animTimer1Ref.current);
      animTimer1Ref.current = null;
    }
    if (animTimer2Ref.current != null) {
      clearTimeout(animTimer2Ref.current);
      animTimer2Ref.current = null;
    }
  }, []);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const apply = () => setPrefersReducedMotion(mq.matches);
    apply();
    mq.addEventListener('change', apply);
    return () => mq.removeEventListener('change', apply);
  }, []);

  const goTo = useCallback(
    (nextIndex, animate) => {
      if (nextIndex < 0 || nextIndex >= TOTAL) return;

      const skipFadeSameRow = animate && selectedRef.current === nextIndex;

      clearAnimTimers();

      selectedRef.current = nextIndex;
      setSelectedIndex(nextIndex);

      if (!animate || prefersReducedMotion) {
        setFeaturedIndex(nextIndex);
        setFeaturedPhase(null);
        return;
      }

      /** Evita piscada ao clicar de novo na linha já ativa — mantém o timer do intervalo vivo */
      if (skipFadeSameRow) {
        setFeaturedPhase(null);
        return;
      }

      setFeaturedPhase('out');
      animTimer1Ref.current = window.setTimeout(() => {
        setFeaturedIndex(nextIndex);
        setFeaturedPhase('in');
        animTimer1Ref.current = null;
        animTimer2Ref.current = window.setTimeout(() => {
          setFeaturedPhase(null);
          animTimer2Ref.current = null;
        }, 550);
      }, 420);
    },
    [clearAnimTimers, prefersReducedMotion]
  );

  useEffect(() => () => clearAnimTimers(), [clearAnimTimers]);

  useEffect(() => {
    if (prefersReducedMotion || pauseOnList) return;
    const id = window.setInterval(() => {
      const cur = selectedRef.current;
      const next = (cur + 1) % TOTAL;
      goTo(next, true);
    }, TIRAGEM_ROTATE_INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [prefersReducedMotion, pauseOnList, goTo]);

  const featuredItem = TIRAGENS_ITEMS[featuredIndex];

  return (
    <div className={styles.section}>
      <header className={styles.sectionHeader}>
        <div className={styles.headerOrnament} aria-hidden />
        <h1 className={styles.sectionTitle}>
          Qual tiragem responde
          <br />
          melhor sua pergunta?
        </h1>
        <p className={styles.sectionSubtitle}>{TIRAGENS_HEADER.subtitle}</p>
      </header>

      <div className={styles.layout}>
        <section
          className={cn(
            styles.featuredCard,
            featuredPhase === 'out' && styles.featuredFadeOut,
            featuredPhase === 'in' && styles.featuredFadeIn
          )}
          aria-labelledby="tiragem-destaque-titulo"
        >
          <div
            className={cn(
              styles.featuredImg,
              featuredItem.imageSrc && styles.featuredImgHasImage
            )}
          >
            {featuredItem.imageSrc ? (
              <Image
                src={featuredItem.imageSrc}
                alt=""
                fill
                className={styles.featuredImgEl}
                sizes="(max-width: 720px) 100vw, 45vw"
                priority={featuredIndex === TIRAGEM_INITIAL_INDEX}
              />
            ) : null}
          </div>
          <div className={styles.featuredBody} aria-live="polite" aria-atomic="true">
            <span className={styles.featuredLabel}>tiragem em destaque</span>
            <h2 id="tiragem-destaque-titulo" className={styles.featuredName}>
              {featuredItem.name}
            </h2>
            <p className={styles.featuredDesc}>{featuredItem.description}</p>
            <span className={styles.miniDivider}>
              <span className={styles.miniDividerStar} aria-hidden>
                ✦
              </span>
            </span>
            <button type="button" className={styles.ctaPrimary}>
              <span className={styles.ctaLeading} aria-hidden>
                ✦
              </span>
              Escolher leitura
            </button>
            <button type="button" className={styles.ctaLink}>
              Ver detalhes →
            </button>
          </div>
        </section>

        <div
          className={styles.listWrap}
          onMouseEnter={() => setPauseOnList(true)}
          onMouseLeave={() => setPauseOnList(false)}
        >
          <ul className={styles.list} aria-label="Tipos de tiragem">
            {TIRAGENS_ITEMS.map((item, index) => (
              <li key={item.slug} className={styles.listItem}>
                <button
                  type="button"
                  className={cn(styles.row, index === selectedIndex && styles.active)}
                  onClick={() => goTo(index, true)}
                  aria-pressed={index === selectedIndex}
                >
                  <div
                    className={cn(
                      styles.rowThumb,
                      item.thumbnailSrc && styles.rowThumbHasImage
                    )}
                  >
                    {item.thumbnailSrc ? (
                      <Image
                        src={item.thumbnailSrc}
                        alt=""
                        fill
                        className={styles.rowThumbImg}
                        sizes="64px"
                      />
                    ) : null}
                  </div>
                  <div className={styles.rowInfo}>
                    <p className={styles.rowName}>{item.name}</p>
                    <p className={styles.rowDesc}>{item.description}</p>
                  </div>
                  <span className={styles.rowArrow} aria-hidden>
                    →
                  </span>
                </button>
              </li>
            ))}
          </ul>

          <div className={styles.listDots}>
            {TIRAGENS_ITEMS.map((item, index) => (
              <button
                key={item.slug}
                type="button"
                className={cn(styles.dot, index === selectedIndex && styles.dotActive)}
                aria-label={`Destacar ${item.name}`}
                aria-pressed={index === selectedIndex}
                onClick={() => goTo(index, true)}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
