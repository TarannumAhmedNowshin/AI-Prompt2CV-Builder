'use client';

import React, { useLayoutEffect, useRef, useState } from 'react';

const PAGE_WIDTH = 850;

/**
 * Scales the fixed-width CV page down to fit the available pane width so the
 * whole document is always visible (never clipped). The scaled element keeps
 * id="cv-preview"; PDF export neutralises its transform to capture full size.
 */
export default function CVPreviewFrame({ children }: { children: React.ReactNode }) {
  const outerRef = useRef<HTMLDivElement>(null);
  const pageRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const [height, setHeight] = useState(0);

  useLayoutEffect(() => {
    const outer = outerRef.current;
    const page = pageRef.current;
    if (!outer || !page) return;

    const update = () => {
      const available = outer.clientWidth;
      const next = Math.min(available / PAGE_WIDTH, 1);
      setScale(next);
      setHeight(page.offsetHeight * next);
    };

    update();
    const ro = new ResizeObserver(update);
    ro.observe(outer);
    ro.observe(page);
    return () => ro.disconnect();
  }, []);

  return (
    <div ref={outerRef} className="w-full overflow-hidden">
      <div style={{ height }}>
        <div
          id="cv-preview"
          ref={pageRef}
          style={{ width: PAGE_WIDTH, transform: `scale(${scale})`, transformOrigin: 'top left' }}
        >
          {children}
        </div>
      </div>
    </div>
  );
}
