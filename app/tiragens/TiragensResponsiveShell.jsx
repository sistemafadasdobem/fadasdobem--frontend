'use client';

import { useLayoutEffect, useState } from 'react';
import { TiragensDesktop } from '@/components/organisms/TiragensDesktop';
import { TiragensMobile } from '@/components/organisms/TiragensMobile';

const QUERY = '(max-width: 720px)';

/**
 * Monte só desktop ou só mobile conforme viewport — mesmo breakpoint do TiragensDesktop (720px).
 * Evita layout com largura 0 quando o sibling está oculto via CSS display:none.
 *
 * Estado inicial sempre desktop no SSR/primeira renderização cliente; sincronização imediata em useLayoutEffect
 * antes do paint minimiza flicker ao abrir já em viewport estreita.
 */
export function TiragensResponsiveShell() {
  const [mobile, setMobile] = useState(false);

  useLayoutEffect(() => {
    const mq = window.matchMedia(QUERY);
    const sync = () => setMobile(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  if (mobile) return <TiragensMobile />;
  return <TiragensDesktop />;
}
