// Eine Tooltip-Schicht für die ganze App (docs/03 Nr. 126): zeigt `data-tip` jedes Elements bei Maus-Hover,
// Tastatur-Fokus oder langem Tippen. Fest positioniert, damit scrollende Leisten nichts abschneiden.
import { useEffect, useState } from 'react';

interface Lage {
  text: string;
  x: number;
  y: number;
  unten: boolean;
}

const ziel = (e: Event) => (e.target instanceof Element ? e.target.closest<HTMLElement>('[data-tip]') : null);

function lageVon(el: HTMLElement): Lage | null {
  const text = el.dataset.tip;
  if (!text) return null;
  const r = el.getBoundingClientRect();
  const unten = r.top < 48;
  return { text, x: r.left + r.width / 2, y: unten ? r.bottom + 8 : r.top - 8, unten };
}

export function TooltipSchicht() {
  const [lage, setLage] = useState<Lage | null>(null);
  useEffect(() => {
    let timer: number | undefined;
    const zeigen = (e: Event) => {
      if (e instanceof PointerEvent && e.pointerType === 'touch') return; // Touch: nur langes Tippen
      const el = ziel(e);
      window.clearTimeout(timer);
      if (!el) return;
      timer = window.setTimeout(() => setLage(lageVon(el)), 350);
    };
    const weg = () => {
      window.clearTimeout(timer);
      setLage(null);
    };
    const druck = (e: PointerEvent) => {
      if (e.pointerType !== 'touch') return weg();
      const el = ziel(e);
      window.clearTimeout(timer);
      if (el) timer = window.setTimeout(() => setLage(lageVon(el)), 500);
    };
    const hoch = (e: PointerEvent) => {
      if (e.pointerType !== 'touch') return;
      window.clearTimeout(timer);
      timer = window.setTimeout(weg, 1500);
    };
    const raus = (e: Event) => {
      if (ziel(e)) weg();
    };
    document.addEventListener('pointerover', zeigen);
    document.addEventListener('pointerout', raus);
    document.addEventListener('focusin', zeigen);
    document.addEventListener('focusout', weg);
    document.addEventListener('pointerdown', druck);
    document.addEventListener('pointerup', hoch);
    window.addEventListener('scroll', weg, true);
    window.addEventListener('keydown', weg);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener('pointerover', zeigen);
      document.removeEventListener('pointerout', raus);
      document.removeEventListener('focusin', zeigen);
      document.removeEventListener('focusout', weg);
      document.removeEventListener('pointerdown', druck);
      document.removeEventListener('pointerup', hoch);
      window.removeEventListener('scroll', weg, true);
      window.removeEventListener('keydown', weg);
    };
  }, []);
  if (!lage) return null;
  return (
    <div
      className={`tooltip${lage.unten ? ' tooltip--unten' : ''}`}
      role="tooltip"
      style={{ left: lage.x, top: lage.y }}
    >
      {lage.text}
    </div>
  );
}
