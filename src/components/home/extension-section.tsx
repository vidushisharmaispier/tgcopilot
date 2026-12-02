'use client';

import { useRef } from 'react';
import { ExtensionUI } from '@/components/illustrations/extension-ui';

/** The extension interface in a 3D-tilted browser that follows the pointer. Sample data. */
export function BrowserScene({ autoplay = false }: { autoplay?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  function onMove(e: React.PointerEvent) {
    if (e.pointerType === 'touch' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    if (ref.current) ref.current.style.transform = `rotateY(${-10 + x * 10}deg) rotateX(${6 - y * 8}deg)`;
  }
  return (
    <div className="relative [perspective:1600px]" onPointerMove={onMove} onPointerLeave={() => ref.current && (ref.current.style.transform = '')} role="img" aria-label="Illustration: the TG Copilot extension panel with bulk channel adding, automatically fetched channel links, similar-channel expansion, cloud saving and a views report">
      <div ref={ref} className="relative transition-transform duration-500 ease-out [transform-style:preserve-3d] [transform:rotateY(-10deg)_rotateX(6deg)]">
        <ExtensionUI autoplay={autoplay} />
      </div>
    </div>
  );
}
