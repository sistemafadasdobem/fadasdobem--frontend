'use client';

import styles from './ActionButton.module.css';

const ICONS = {
  save: (
    <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
  ),
  share: (
    <>
      <circle cx="18" cy="5" r="3" />
      <circle cx="6" cy="12" r="3" />
      <circle cx="18" cy="19" r="3" />
      <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
      <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
    </>
  ),
};

export function ActionButton({
  icon = 'save',
  children,
  active = false,
  className = '',
  onClick,
  type = 'button',
  ...rest
}) {
  return (
    <button
      type={type}
      className={[styles.btn, active ? styles.active : '', className].filter(Boolean).join(' ')}
      onClick={onClick}
      {...rest}
    >
      <svg
        viewBox="0 0 24 24"
        fill={active && icon === 'save' ? 'currentColor' : 'none'}
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={styles.icon}
        aria-hidden="true"
      >
        {ICONS[icon]}
      </svg>
      {children}
    </button>
  );
}
