import React, { useEffect, useState } from 'react';
import { usePrefersReducedMotion } from '../../hooks/usePlatformMode';

export const TacticalCursor: React.FC = () => {
  const reducedMotion = usePrefersReducedMotion();
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [visible, setVisible] = useState(false);
  const [hoveringInteractive, setHoveringInteractive] = useState(false);
  const [finePointer, setFinePointer] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(pointer: fine)');
    setFinePointer(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setFinePointer(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (!finePointer || reducedMotion) return;

    const onMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      if (!visible) setVisible(true);
      const target = e.target as HTMLElement | null;
      const interactive = Boolean(target?.closest('a, button, input, textarea, [role="button"]'));
      setHoveringInteractive(interactive);
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [finePointer, reducedMotion, visible]);

  if (!finePointer || reducedMotion || !visible) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[80] transition-opacity duration-150"
      style={{
        transform: `translate3d(${pos.x}px, ${pos.y}px, 0)`,
      }}
    >
      <div
        className={`-translate-x-1/2 -translate-y-1/2 rounded-full border transition-all duration-150 ${
          hoveringInteractive
            ? 'h-8 w-8 border-[#FF4655] bg-[#FF4655]/10'
            : 'h-5 w-5 border-[#ECE8E1]/40'
        }`}
      />
      <div className="absolute top-0 left-0 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 bg-[#FF4655]" />
    </div>
  );
};
