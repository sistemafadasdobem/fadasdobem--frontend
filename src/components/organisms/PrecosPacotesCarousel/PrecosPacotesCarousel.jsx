'use client';

import Link from 'next/link';
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
  PRECOS_CAROUSEL_INITIAL_INDEX,
  PRECOS_HEADER,
  PRECOS_MAIS_OPCOES,
  PRECOS_PACOTES,
} from '@/content/precos-pacotes';
import styles from './PrecosPacotesCarousel.module.css';

function cn(...parts) {
  return parts.filter(Boolean).join(' ');
}

const MQ_MOBILE = '(max-width: 760px)';

/** @param {string} minutesLabel */
function shortMinuteLabel(minutesLabel) {
  return minutesLabel.replace(/\s+minutos?$/i, ' min');
}

/** @param {string} pricePerMin */
function mobilePricePerMinLabel(pricePerMin) {
  if (/\bpor\b/i.test(pricePerMin)) return pricePerMin;
  return pricePerMin.replace(/\s*\/\s*/, ' por ');
}

function centerTrackOnSlot(trackEl, slotEl, behavior) {
  if (!trackEl || !slotEl) return;
  const offset =
    slotEl.offsetLeft - (trackEl.clientWidth - slotEl.offsetWidth) / 2;
  trackEl.scrollTo({ left: Math.max(0, offset), behavior });
}

/** @param {HTMLElement} trackEl @param {(HTMLElement | null)[]} slotNodes */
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

/** @param {number} index @param {number} activeIndex */
function getSlotModifier(index, activeIndex) {
  switch (index - activeIndex) {
    case 0:
      return 'slotActive';
    case -1:
      return 'slotPrev';
    case 1:
      return 'slotNext';
    case -2:
      return 'slotFarPrev';
    case 2:
      return 'slotFarNext';
    default:
      return null;
  }
}

function IconMicSolid() {
  return (
    <svg viewBox="0 0 24 24" fill="none" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z" stroke="currentColor" />
      <path d="M19 10v2a7 7 0 0 1-14 0v-2" stroke="currentColor" />
      <line x1="12" y1="19" x2="12" y2="22" stroke="currentColor" />
    </svg>
  );
}

function IconChatBubble() {
  return (
    <svg viewBox="0 0 24 24" fill="none" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <path
        stroke="currentColor"
        d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"
      />
    </svg>
  );
}

function IconClockTiny() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
      <circle cx="12" cy="12" r="10" strokeLinecap="round" strokeLinejoin="round" />
      <polyline points="12 6 12 12 16 14" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function IconVideoMore() {
  return (
    <svg viewBox="0 0 24 24" fill="none" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="6" width="14" height="12" rx="2" stroke="currentColor" />
      <path d="m22 8-6 4 6 4V8z" stroke="currentColor" />
    </svg>
  );
}

function IconGridMore() {
  return (
    <svg viewBox="0 0 24 24" fill="none" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
    </svg>
  );
}

/** @param {{ kind: string }} props */
function PackGlyph({ kind }) {
  const common = {
    className: styles.cardIconSvg,
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 2,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
  };

  switch (kind) {
    case 'hourglass':
      return (
        <svg viewBox="0 0 24 24" {...common}>
          <path d="M5 22h14" />
          <path d="M5 2h14" />
          <path d="M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12 7.586 16.414A2 2 0 0 0 7 17.828V22" />
          <path d="M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2" />
        </svg>
      );
    case 'sparkle':
      return (
        <svg viewBox="0 0 24 24" {...common}>
          <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275z" />
        </svg>
      );
    case 'moon-stars':
      return (
        <svg
          viewBox="0 0 24 24"
          className={styles.cardIconSvg}
          fill="currentColor"
          stroke="none"
          aria-hidden
        >
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 1 21 12.79z" />
        </svg>
      );
    case 'crown':
      return (
        <svg viewBox="0 0 24 24" {...common}>
          <path d="M11.562 3.267a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.957.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z" />
          <path d="M4 21h16" />
        </svg>
      );
    default:
      return null;
  }
}

/** @param {{ name: string }} props */
function MoreGlyph({ name }) {
  return name === 'video' ? <IconVideoMore /> : <IconGridMore />;
}

export function PrecosPacotesCarousel() {
  const len = PRECOS_PACOTES.length;
  const [activeIndex, setActiveIndex] = useState(() =>
    Math.min(Math.max(PRECOS_CAROUSEL_INITIAL_INDEX, 0), len - 1)
  );
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const mobileTrackRef = useRef(/** @type {HTMLDivElement | null} */ (null));
  /** @type {React.MutableRefObject<(HTMLElement | null)[]>} */
  const mobileSlotRefs = useRef([]);
  const scrollRafRef = useRef(/** @type {number | null} */ (null));
  const isDraggingRef = useRef(false);
  const dragMovedRef = useRef(0);
  const startPageXRef = useRef(0);
  const startScrollLeftRef = useRef(0);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const apply = () => setPrefersReducedMotion(mq.matches);
    apply();
    mq.addEventListener('change', apply);
    return () => mq.removeEventListener('change', apply);
  }, []);

  const goTo = useCallback(
    (i, scrollBehaviorPreference) => {
      const next = Math.max(0, Math.min(len - 1, i));
      setActiveIndex(next);
      const track = mobileTrackRef.current;
      const slot = mobileSlotRefs.current[next];
      if (!track || !slot || !window.matchMedia(MQ_MOBILE).matches) return;
      const behavior =
        scrollBehaviorPreference ??
        (prefersReducedMotion ? 'auto' : 'smooth');
      requestAnimationFrame(() => {
        centerTrackOnSlot(track, slot, behavior);
      });
    },
    [len, prefersReducedMotion]
  );

  useEffect(() => {
    function onKey(e) {
      if (e.key === 'ArrowLeft') goTo(activeIndex - 1);
      if (e.key === 'ArrowRight') goTo(activeIndex + 1);
    }

    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [activeIndex, goTo]);

  /** Centraliza o índice inicial (30 min — Figma/HTML). */
  useLayoutEffect(() => {
    if (typeof window === 'undefined') return;
    let cancelled = false;

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        if (cancelled) return;
        if (!window.matchMedia(MQ_MOBILE).matches) return;
        const track = mobileTrackRef.current;
        const initial = Math.min(Math.max(PRECOS_CAROUSEL_INITIAL_INDEX, 0), len - 1);
        const slot = mobileSlotRefs.current[initial];
        if (track && slot) {
          centerTrackOnSlot(track, slot, 'auto');
          setActiveIndex(initial);
        }
      });
    });

    return () => {
      cancelled = true;
    };
  }, [len]);

  /** Scroll horizontal → slug ativo mais próximo do centro. */
  const onMobileScroll = useCallback(() => {
    const track = mobileTrackRef.current;
    if (!track) return;
    if (scrollRafRef.current != null) return;
    scrollRafRef.current = requestAnimationFrame(() => {
      scrollRafRef.current = null;
      const next = pickCenteredIndex(track, mobileSlotRefs.current);
      setActiveIndex(next);
    });
  }, []);

  useEffect(() => {
    function onMouseMove(e) {
      if (!isDraggingRef.current || !mobileTrackRef.current) return;
      e.preventDefault();
      const walk = e.pageX - startPageXRef.current;
      dragMovedRef.current = Math.abs(walk);
      mobileTrackRef.current.scrollLeft = startScrollLeftRef.current - walk;
    }

    function onMouseUp() {
      if (!isDraggingRef.current) return;
      isDraggingRef.current = false;
      const track = mobileTrackRef.current;
      track?.classList.remove(styles.mobileTrackDragging);
      if (dragMovedRef.current > 5 && track) {
        const best = pickCenteredIndex(track, mobileSlotRefs.current);
        goTo(best, prefersReducedMotion ? 'auto' : 'smooth');
      }
    }

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
    };
  }, [goTo, prefersReducedMotion]);

  const onMouseDownMobileTrack = useCallback((e) => {
    if (/** @type {HTMLElement} */ (e.target).closest?.('button, a')) return;
    isDraggingRef.current = true;
    dragMovedRef.current = 0;
    startPageXRef.current = e.pageX;
    if (mobileTrackRef.current) {
      startScrollLeftRef.current = mobileTrackRef.current.scrollLeft;
    }
    mobileTrackRef.current?.classList.add(styles.mobileTrackDragging);
    e.preventDefault();
  }, []);

  const onCaptureTrackClick = useCallback((e) => {
    if (dragMovedRef.current > 5) {
      e.preventDefault();
      e.stopPropagation();
    }
    dragMovedRef.current = 0;
  }, []);

  return (
    <div className={styles.section}>
      <header className={styles.sectionHeader}>
        <span className={styles.overline}>{PRECOS_HEADER.overline}</span>
        <h1 className={styles.sectionTitle}>
          {PRECOS_HEADER.titleLine1}
          <br />
          {PRECOS_HEADER.titleLine2BeforeEm}
          <em>{PRECOS_HEADER.titleEm}</em>
        </h1>
        <p className={styles.sectionSubtitle}>{PRECOS_HEADER.subtitle}</p>
      </header>

      <div className={styles.desktopOnly}>
        <div
          className={styles.carouselStage}
          id="pacotes-carousel"
          role="region"
          aria-roledescription="carrossel"
          aria-label="Pacotes por duração"
        >
          {PRECOS_PACOTES.map((pack, index) => {
            const modifier = getSlotModifier(index, activeIndex);
            return (
              <div
                key={pack.slug}
                data-i={index}
                className={cn(styles.cardSlot, modifier && styles[modifier])}
                role="presentation"
                onClick={(e) => {
                  if (/** @type {HTMLElement} */ (e.target).closest?.('button')) return;
                  if (modifier !== 'slotActive') goTo(index);
                }}
              >
                {pack.badge ? (
                  <span className={styles.badgeDestaque}>{pack.badge}</span>
                ) : null}

                <div className={cn(styles.card, pack.featured && styles.featured)}>
                  <div className={styles.cardIcon}>
                    <PackGlyph kind={pack.iconKind} />
                  </div>

                  <p className={styles.cardDuration}>{pack.minutesLabel}</p>

                  <div className={styles.cardModality}>
                    <span className={styles.modItem}>
                      <IconMicSolid /> voz
                    </span>
                    <span className={styles.modSep}>ou</span>
                    <span className={styles.modItem}>
                      <IconChatBubble /> texto
                    </span>
                  </div>

                  <div className={styles.priceBlock}>
                    <span className={styles.priceCurrency}>R$</span>
                    <span className={styles.priceValue}>{pack.priceMain}</span>
                    <span className={styles.priceCents}>{pack.priceCents}</span>
                  </div>
                  <p className={styles.pricePerMin}>{pack.pricePerMin}</p>

                  <div className={styles.cardDivider} aria-hidden />

                  <p className={styles.cardCopy}>{pack.copy}</p>

                  <div className={styles.sessaoUnica}>
                    <IconClockTiny />
                    Uso numa única consulta
                  </div>

                  <button type="button" className={styles.cardCta}>
                    Quero esse <span className={styles.arrow}>→</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <div className={styles.carouselDots}>
          {PRECOS_PACOTES.map((pack, index) => (
            <button
              key={pack.slug}
              type="button"
              className={cn(styles.carouselDot, index === activeIndex && styles.carouselDotActive)}
              aria-label={`Pacote ${pack.minutesLabel}`}
              aria-current={index === activeIndex ? 'step' : undefined}
              data-i={index}
              onClick={() => goTo(index)}
            />
          ))}
        </div>
      </div>

      {/* Mobile: scroll horizontal + dots — espelho de html/tabela_precos_mobile.html */}
      <div className={styles.carouselMobile}>
        <div className={styles.carouselMobileBackdrop} aria-hidden />
        <div
          ref={mobileTrackRef}
          className={styles.mobileTrack}
          role="region"
          aria-roledescription="carrossel"
          aria-label="Pacotes por duração"
          onScroll={onMobileScroll}
          onMouseDown={onMouseDownMobileTrack}
          onClickCapture={onCaptureTrackClick}
        >
          {PRECOS_PACOTES.map((pack, index) => (
            <div
              key={pack.slug}
              className={cn(styles.mobileSlot, index === activeIndex && styles.mobileSlotActive)}
              data-i={String(index)}
              ref={(el) => {
                mobileSlotRefs.current[index] = el;
              }}
            >
              {pack.badge ? (
                <span className={cn(styles.badgeDestaque, styles.badgeMobile)}>{pack.badge}</span>
              ) : null}
              <div className={cn(styles.mobilePackCard, pack.featured && styles.featured)}>
                <div className={styles.mobileCardHead}>
                  <div className={styles.mobileCardHeadIconWrap}>
                    <div className={styles.cardIcon}>
                      <PackGlyph kind={pack.iconKind} />
                    </div>
                  </div>
                  <div className={styles.mobileCardHeadInfo}>
                    <p className={styles.mobileCardMinutes}>{shortMinuteLabel(pack.minutesLabel)}</p>
                    <p className={styles.mobileCardModality}>voz ou texto</p>
                  </div>
                </div>

                <div className={styles.priceBlock}>
                  <span className={styles.priceCurrency}>R$</span>
                  <span className={styles.priceValue}>{pack.priceMain}</span>
                  <span className={styles.priceCents}>{pack.priceCents}</span>
                </div>
                <p className={cn(styles.pricePerMin, styles.mobilePricePerMin)}>
                  {mobilePricePerMinLabel(pack.pricePerMin)}
                </p>

                <p className={cn(styles.cardCopy, styles.mobileCardCopy)}>{pack.copy}</p>

                <div className={styles.sessaoUnica}>
                  <IconClockTiny />
                  Uso numa única consulta
                </div>

                <button type="button" className={cn(styles.cardCta, styles.mobilePackCta)}>
                  Quero esse <span className={styles.arrow}>→</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className={styles.mobileDots}>
          {PRECOS_PACOTES.map((pack, index) => (
            <button
              key={`m-${pack.slug}`}
              type="button"
              className={cn(styles.mobileDot, index === activeIndex && styles.mobileDotActive)}
              aria-label={`Pacote ${pack.minutesLabel}`}
              aria-current={index === activeIndex ? 'step' : undefined}
              data-i={index}
              onClick={() =>
                goTo(index, prefersReducedMotion ? 'auto' : 'smooth')
              }
            />
          ))}
        </div>
      </div>

      <div className={styles.moreOptions}>
        <p className={styles.moreOuLabel}>— ou —</p>
        {PRECOS_MAIS_OPCOES.map((opt) => (
          <Link key={opt.slug} href={opt.href} className={styles.moreCard}>
            <span className={styles.moreIcon}>
              <MoreGlyph name={opt.icon} />
            </span>
            <span className={styles.moreContent}>
              <span className={styles.moreTitle}>{opt.title}</span>
              <p className={styles.moreDesc}>{opt.description}</p>
            </span>
            <span className={styles.moreArrow}>→</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
