// Drag & Drop zum Umsortieren (Ebenen, Seiten) mit Pointer-Events – funktioniert mit Maus, Stift und Finger.
// Elemente der Liste tragen `data-sortier="<schlüssel>"`; das Ziel zeigt `data-ziel="vor|nach"`.
import type React from 'react';

export type Achse = 'x' | 'y';

/** Startet das Ziehen von `schluessel`. Erst ab 10 px Bewegung wird gezogen; sonst bleibt es ein normaler Klick. */
export function ziehenStarten(
  e: React.PointerEvent,
  schluessel: string,
  achse: Achse,
  onAblegen: (von: string, ziel: string, nach: boolean) => void,
) {
  if (e.button !== 0) return;
  const quelle = (e.currentTarget as HTMLElement).closest<HTMLElement>('[data-sortier]');
  const liste = quelle?.parentElement;
  if (!quelle || !liste) return;
  const x0 = e.clientX;
  const y0 = e.clientY;
  let aktiv = false;
  let ziel: HTMLElement | null = null;
  let nach = false;

  const markieren = (el: HTMLElement | null) => {
    liste.querySelectorAll('[data-ziel]').forEach((x) => x.removeAttribute('data-ziel'));
    if (el && el !== quelle) el.setAttribute('data-ziel', nach ? 'nach' : 'vor');
  };
  const bewegen = (ev: PointerEvent) => {
    if (!aktiv) {
      if (Math.hypot(ev.clientX - x0, ev.clientY - y0) < 10) return;
      aktiv = true;
      quelle.classList.add(quelle.classList.contains('miniatur') ? 'miniatur--zieht' : 'ebene--zieht');
    }
    ev.preventDefault();
    const unter = document.elementFromPoint?.(ev.clientX, ev.clientY);
    const el = unter?.closest<HTMLElement>('[data-sortier]') ?? null;
    if (el && el.parentElement === liste) {
      const r = el.getBoundingClientRect();
      nach = achse === 'y' ? ev.clientY > r.top + r.height / 2 : ev.clientX > r.left + r.width / 2;
      ziel = el;
    } else ziel = null;
    markieren(ziel);
  };
  const ende = () => {
    window.removeEventListener('pointermove', bewegen);
    window.removeEventListener('pointerup', ende);
    window.removeEventListener('pointercancel', ende);
    quelle.classList.remove('miniatur--zieht', 'ebene--zieht');
    markieren(null);
    if (!aktiv) return;
    // Klick nach dem Ziehen unterdrücken (sonst würde z. B. die Seite gewechselt)
    const stopp = (k: Event) => {
      k.stopPropagation();
      k.preventDefault();
    };
    window.addEventListener('click', stopp, { capture: true, once: true });
    window.setTimeout(() => window.removeEventListener('click', stopp, { capture: true }), 0);
    const zs = ziel?.dataset.sortier;
    if (zs !== undefined && zs !== schluessel) onAblegen(schluessel, zs, nach);
  };
  window.addEventListener('pointermove', bewegen, { passive: false });
  window.addEventListener('pointerup', ende);
  window.addEventListener('pointercancel', ende);
}

/** Neue Reihenfolge: `von` vor bzw. nach `ziel` einsortieren. */
export function umsortieren<T>(liste: T[], von: T, ziel: T, nach: boolean): T[] {
  const ohne = liste.filter((x) => x !== von);
  const i = ohne.indexOf(ziel);
  if (i < 0) return liste;
  ohne.splice(nach ? i + 1 : i, 0, von);
  return ohne;
}
