'use client';

import Image from 'next/image';
import Link from 'next/link';
import { OutlineIcon } from '@/components/atoms';
import styles from './SiteDrawer.module.css';

const GROUPS = [
  [
    ['sparkle', 'Consultas', false],
    ['users', 'Tarólogas', false],
    ['diamonds-four', 'Tiragens', false],
    ['gift', 'Ofertas', true],
  ],
  [
    ['moon-stars', 'Oráculos', false],
    ['currency-circle-dollar', 'Preço', false],
  ],
  [
    ['signpost', 'Como se consultar?', false],
    ['question', 'Perguntas frequentes', false],
    ['book-open', 'Blog', false],
  ],
  [
    ['seal-check', 'Sobre nós', false],
    ['chat-circle-dots', 'Contato', false],
    ['handshake', 'Trabalhe conosco', false],
  ],
];

export function SiteDrawer({ open, onClose }) {
  return (
    <>
      <button
        type="button"
        className={[styles.overlay, open ? styles.overlayOpen : ''].filter(Boolean).join(' ')}
        aria-label="Fechar menu"
        onClick={onClose}
      />
      <aside className={[styles.drawer, open ? styles.drawerOpen : ''].filter(Boolean).join(' ')}>
        <div className={styles.header}>
          <Image
            src="/assets/logo/logo_fadas_do_bem.svg"
            alt="Fadas do Bem"
            width={140}
            height={38}
            className={styles.logo}
          />
          <button type="button" className={styles.close} onClick={onClose} aria-label="Fechar">
            <OutlineIcon name="close" size={20} />
          </button>
        </div>
        <div className={styles.auth}>
          <button type="button" className={styles.btnLogin}>
            Entrar
          </button>
          <button type="button" className={styles.btnCad}>
            Cadastrar
          </button>
        </div>
        <nav className={styles.scroll}>
          {GROUPS.map((group, gi) => (
            <div key={gi}>
              {gi > 0 ? <div className={styles.divider} /> : null}
              {group.map(([icon, label, highlight]) => (
                <Link
                  key={icon}
                  href={
                    icon === 'diamonds-four'
                      ? '/tiragens'
                      : icon === 'currency-circle-dollar'
                        ? '/precos'
                        : '#'
                  }
                  className={[styles.item, 'drawer-item', highlight ? styles.highlight : ''].filter(Boolean).join(' ')}
                  onClick={onClose}
                >
                  <img src={`/assets/icons/${icon}.svg`} alt="" className="drawer-icon" />
                  {label}
                </Link>
              ))}
            </div>
          ))}
        </nav>
        <div className={styles.footer}>
          <span>
            <strong className={styles.brandAccent}>Fadas</strong> do Bem · tarot e oráculos on-line
          </span>
        </div>
      </aside>
    </>
  );
}
