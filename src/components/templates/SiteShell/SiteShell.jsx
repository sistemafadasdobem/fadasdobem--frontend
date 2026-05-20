'use client';

import { useState } from 'react';
import { SiteHeader, SiteDrawer, SearchPanel, SiteFooter } from '@/components/organisms';
import styles from './SiteShell.module.css';

export function SiteShell({ children }) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <div className={styles.shell}>
      <SiteHeader
        onMenuOpen={() => setDrawerOpen(true)}
        onSearchOpen={() => setSearchOpen(true)}
      />
      <SiteDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />
      <SearchPanel open={searchOpen} onClose={() => setSearchOpen(false)} />
      <div className={styles.main}>{children}</div>
      <SiteFooter />
    </div>
  );
}
