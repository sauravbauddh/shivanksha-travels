'use client';

import { useEffect } from 'react';

/** Marks <html data-hydrated> once React is interactive; tests wait for it before clicking. */
export function Hydrated() {
  useEffect(() => {
    document.documentElement.dataset.hydrated = 'true';
  }, []);
  return null;
}
