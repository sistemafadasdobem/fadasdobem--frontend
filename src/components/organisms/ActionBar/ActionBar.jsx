'use client';

import { useState, useCallback } from 'react';
import { ActionButton } from '@/components/atoms/ActionButton';
import styles from './ActionBar.module.css';

const SOCIAL = [
  { id: 'whatsapp', label: 'W', title: 'WhatsApp' },
  { id: 'facebook', label: 'F', title: 'Facebook' },
  { id: 'twitter', label: 'T', title: 'Twitter' },
];

export function ActionBar({ variant = 'inline', showSocial = false }) {
  const [saved, setSaved] = useState(false);

  const handleShare = useCallback(async () => {
    const shareData = {
      title: document.title,
      url: window.location.href,
    };
    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch {
        /* usuário cancelou */
      }
      return;
    }
    try {
      await navigator.clipboard.writeText(window.location.href);
    } catch {
      /* fallback silencioso */
    }
  }, []);

  return (
    <div
      className={[
        styles.root,
        variant === 'footer' ? styles.footer : '',
        showSocial ? styles.withSocial : '',
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <ActionButton icon="save" active={saved} onClick={() => setSaved((s) => !s)}>
        {saved ? 'Salvo' : 'Salvar'}
      </ActionButton>
      <ActionButton icon="share" onClick={handleShare}>
        Compartilhar
      </ActionButton>
      {showSocial ? (
        <>
          <span className={styles.spacer} aria-hidden="true" />
          <div className={styles.social}>
            {SOCIAL.map((s) => (
              <a
                key={s.id}
                href="#"
                className={styles.socialBtn}
                title={s.title}
                aria-label={`Compartilhar no ${s.title}`}
              >
                {s.label}
              </a>
            ))}
          </div>
        </>
      ) : null}
    </div>
  );
}
