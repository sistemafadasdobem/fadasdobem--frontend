'use client';

import Image from 'next/image';
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import {
  TIRAGENS_HEADER,
  getTiragensForMobileCarousel,
  TIRAGEM_MOBILE_INITIAL_INDEX,
  TIRAGEM_MOBILE_PREVIEW_COUNT,
  TIRAGENS_ITEMS,
} from '@/content/tiragens';
import styles from './TiragensMobile.module.css';

function cn(...parts) {
  return parts.filter(Boolean).join(' ');
}

function centerTrackOnSlot(trackEl, slotEl, behavior) {
  if (!trackEl || !slotEl) return;
  const offset =
    slotEl.offsetLeft - (trackEl.clientWidth - slotEl.offsetWidth) / 2;
  trackEl.scrollTo({ left: Math.max(0, offset), behavior });
}

/** @param {HTMLElement} trackEl @param {(HTMLElement|null)[]} slotNodes */
function pickCenteredIndex(trackEl, slotNodes) {
  if (!trackEl || !slotNodes.length) return 0;
  const trackCenter = trackEl.scrollLeft + trackEl.clientWidth / 2;
  let bestI = 0;
  let bestDist = Infinity;
  slotNodes.forEach((s, i) => {
    if (!s) return;
    const c = s.offsetLeft + s.offsetWidth / 2;
    const dist = Math.abs(c - trackCenter);
    if (dist < bestDist) {
      bestDist = dist;
      bestI = i;
    }
  });
  return bestI;
}

function CardTitleMobile({ item }) {
  if (item.mobileNameLines && item.mobileNameLines.length > 0) {
    return (
      <>
        {item.mobileNameLines.map((line, i, arr) => (
          <span key={`${i}-${line}`}>
            {line}
            {i < arr.length - 1 ? <br /> : null}
          </span>
        ))}
      </>
    );
  }
  return item.name;
}

export function TiragensMobile() {
  const [previewExpanded, setPreviewExpanded] = useState(false);
  const items = useMemo(() => getTiragensForMobileCarousel(previewExpanded), [previewExpanded]);

  const [activeIndex, setActiveIndex] = useState(() =>
    Math.min(TIRAGEM_MOBILE_INITIAL_INDEX, TIRAGEM_MOBILE_PREVIEW_COUNT - 1)
  );
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const trackRef = useRef(/** @type {HTMLDivElement | null} */ (null));
  /** @type {React.MutableRefObject<(HTMLElement | null)[]>} */
  const slotRefs = useRef([]);
  const isDraggingRef = useRef(false);
  /** movimento desde o mousedown atual (html/tiragem_mobile.html) */
  const dragMovedRef = useRef(0);
  const startPageXRef = useRef(0);
  const startScrollLeftRef = useRef(0);
  const suppressInnerClickRef = useRef(false);

  const scrollRafRef = useRef(/** @type {number | null} */ (null));

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const apply = () => setPrefersReducedMotion(mq.matches);
    apply();
    mq.addEventListener('change', apply);
    return () => mq.removeEventListener('change', apply);
  }, []);

  const goToIndex = useCallback(
    (i, behaviorPreference) => {
      const track = trackRef.current;
      const slot = slotRefs.current[i];
      const behavior =
        behaviorPreference ??
        (prefersReducedMotion ? 'auto' : 'smooth');
      centerTrackOnSlot(track, slot, behavior);
      setActiveIndex(i);
    },
    [prefersReducedMotion]
  );

  /** Centraliza cartão inicial (protótipo: índice 1 — Jogo do Relacionamento). */
  useLayoutEffect(() => {
    let cancelled = false;
    requestAnimationFrame(() => {
      if (cancelled) return;
      requestAnimationFrame(() => {
        if (cancelled) return;
        const track = trackRef.current;
        const previewLen = Math.max(TIRAGEM_MOBILE_PREVIEW_COUNT, 1);
        const initial = Math.min(TIRAGEM_MOBILE_INITIAL_INDEX, previewLen - 1);
        const slot = slotRefs.current[initial];
        if (track && slot) {
          centerTrackOnSlot(track, slot, 'auto');
          setActiveIndex(initial);
        }
      });
    });
    return () => {
      cancelled = true;
    };
  }, []);

  /** "Ver todas" — primeira tiragem fora do preview (índice 4) */
  useLayoutEffect(() => {
    if (!previewExpanded) return;
    window.requestAnimationFrame(() => {
      const track = trackRef.current;
      const slot = slotRefs.current[TIRAGEM_MOBILE_PREVIEW_COUNT];
      if (track && slot) {
        centerTrackOnSlot(
          track,
          slot,
          prefersReducedMotion ? 'auto' : 'smooth'
        );
        setActiveIndex(TIRAGEM_MOBILE_PREVIEW_COUNT);
      }
    });
  }, [previewExpanded, prefersReducedMotion]);

  /** Scroll → índice ativo (closest center) */
  const onScrollTrack = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    if (scrollRafRef.current != null) return;
    scrollRafRef.current = requestAnimationFrame(() => {
      scrollRafRef.current = null;
      const next = pickCenteredIndex(track, slotRefs.current);
      setActiveIndex(next);
    });
  }, []);

  useEffect(() => {
    function onMouseMove(e) {
      if (!isDraggingRef.current || !trackRef.current) return;
      e.preventDefault();
      const walk = e.pageX - startPageXRef.current;
      dragMovedRef.current = Math.abs(walk);
      trackRef.current.scrollLeft = startScrollLeftRef.current - walk;
    }

    function onMouseUp() {
      if (!isDraggingRef.current) return;
      isDraggingRef.current = false;
      const track = trackRef.current;
      track?.classList.remove(styles.trackDragging);
      const moved = dragMovedRef.current;
      if (moved > 5 && track) {
        const best = pickCenteredIndex(track, slotRefs.current);
        goToIndex(best, prefersReducedMotion ? 'auto' : 'smooth');
        suppressInnerClickRef.current = true;
        window.setTimeout(() => {
          suppressInnerClickRef.current = false;
        }, 0);
      }
    }

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
    };
  }, [goToIndex, prefersReducedMotion, styles.trackDragging]);

  const onMouseDownTrack = useCallback(
    (e) => {
      if (/** @type {HTMLElement} */ (e.target).closest?.('button, a')) return;
      isDraggingRef.current = true;
      dragMovedRef.current = 0;
      suppressInnerClickRef.current = false;
      startPageXRef.current = e.pageX;
      if (trackRef.current) startScrollLeftRef.current = trackRef.current.scrollLeft;
      trackRef.current?.classList.add(styles.trackDragging);
      e.preventDefault();
    },
    [styles.trackDragging]
  );

  const onTrackClickCapture = useCallback((e) => {
    if (suppressInnerClickRef.current) {
      e.stopPropagation();
    }
    dragMovedRef.current = 0;
  }, []);

  useEffect(() => {
    setActiveIndex((prev) => Math.min(prev, Math.max(items.length - 1, 0)));
  }, [items.length]);

  const safeIndex = Math.min(activeIndex, Math.max(items.length - 1, 0));
  const showSeeAll = !previewExpanded && TIRAGENS_ITEMS.length > TIRAGEM_MOBILE_PREVIEW_COUNT;

  return (
    <div className={styles.section}>
      <header className={styles.header}>
        <div className={styles.headerOrnament} aria-hidden />
        <h1 className={styles.title}>
          Qual tiragem responde
          <br />
          melhor sua pergunta?
        </h1>
        <p className={styles.subtitle}>{TIRAGENS_HEADER.subtitle}</p>
      </header>

      <div className={styles.carousel}>
        <div className={styles.carouselBackdrop} aria-hidden />
        <div
          ref={trackRef}
          className={styles.track}
          role="region"
          aria-roledescription="carrossel"
          aria-label="Tiragens em destaque"
          onScroll={onScrollTrack}
          onMouseDown={onMouseDownTrack}
          onClickCapture={onTrackClickCapture}
        >
          {items.map((item, i) => (
            <div
              key={item.slug}
              className={cn(styles.slot, i === safeIndex && styles.slotActive)}
              data-i={String(i)}
              ref={(el) => {
                slotRefs.current[i] = el;
              }}
            >
              <article className={styles.card}>
                <div
                  className={cn(
                    styles.cardImg,
                    item.imageSrc && styles.cardImgHasAsset
                  )}
                >
                  {item.imageSrc ? (
                    <Image
                      src={item.imageSrc}
                      alt=""
                      fill
                      className={styles.cardImgEl}
                      sizes="240px"
                      priority={
                        i ===
                        Math.min(
                          TIRAGEM_MOBILE_INITIAL_INDEX,
                          items.length - 1
                        )
                      }
                    />
                  ) : null}
                </div>
                <div className={styles.cardBody}>
                  <h2 className={styles.cardName}>
                    <CardTitleMobile item={item} />
                  </h2>
                  <div className={styles.cardDivider} aria-hidden />
                  <p className={styles.cardDesc}>{item.description}</p>
                  <div className={styles.cardActions}>
                    <button type="button" className={styles.ctaPrimary}>
                      Escolher leitura
                    </button>
                    <button type="button" className={styles.ctaLink}>
                      Ver detalhes →
                    </button>
                  </div>
                </div>
              </article>
            </div>
          ))}
        </div>

        <div className={styles.dots}>
          {items.map((item, i) => (
            <button
              key={item.slug}
              type="button"
              className={cn(styles.dot, i === safeIndex && styles.dotActive)}
              aria-label={`Ir para ${item.name}`}
              aria-pressed={i === safeIndex}
              onClick={() => goToIndex(i, prefersReducedMotion ? 'auto' : 'smooth')}
            />
          ))}
        </div>
      </div>

      <div className={cn(styles.seeAll, !showSeeAll && styles.seeAllHidden)}>
        <button
          type="button"
          className={styles.seeAllBtn}
          onClick={() => setPreviewExpanded(true)}
        >
          Ver todas as tiragens →
        </button>
      </div>
    </div>
  );
}
