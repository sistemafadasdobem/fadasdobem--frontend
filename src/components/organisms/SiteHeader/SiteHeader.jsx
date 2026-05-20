'use client';

import Image from 'next/image';
import Link from 'next/link';
import { OutlineIcon } from '@/components/atoms';
import styles from './SiteHeader.module.css';

export function SiteHeader({ onMenuOpen, onSearchOpen, notifications = true }) {
  return (
    <header className={styles.topbar}>
      <div className={styles.inner}>
        <div className={styles.side}>
          <button type="button" className={styles.iconBtn} onClick={onMenuOpen} aria-label="Abrir menu">
            <OutlineIcon name="menu" />
          </button>
          <button type="button" className={styles.iconBtn} onClick={onSearchOpen} aria-label="Buscar">
            <OutlineIcon name="search" />
          </button>
        </div>
        <Link href="/" className={styles.logo}>
          <Image
            src="/assets/logo/logo_fadas_do_bem.svg"
            alt="Fadas do Bem"
            width={180}
            height={48}
            className={styles.logoImg}
            priority
          />
        </Link>
        <div className={styles.side}>
          <button type="button" className={styles.iconBtn} aria-label="Notificações">
            <OutlineIcon name="bell" />
            {notifications ? <span className={styles.badge} /> : null}
          </button>
          <button type="button" className={styles.iconBtn} aria-label="Carrinho">
            <OutlineIcon name="cart" />
          </button>
          <button type="button" className={styles.iconBtn} aria-label="Minha conta">
            <OutlineIcon name="user" />
          </button>
        </div>
      </div>
    </header>
  );
}
