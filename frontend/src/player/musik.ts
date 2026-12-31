// Hintergrundmusik im Player (WP-16, docs/03 Nr. 125, 135): Ein-/Ausblenden, Lautstärke, leiser beim Vorlesen.
import { useEffect, useRef } from 'react';
import { apiUrl } from '../api/basis';
import type { Seite } from '../render';

export const BLENDE_MS = 1200;
/** Anteil der Lautstärke, solange vorgelesen wird */
export const LEISE_BEIM_VORLESEN = 0.35;

/** Welches Stück gilt auf dieser Seite? Seite (Zahl oder „aus“) vor Geschichte. */
export function musikDerSeite(seite: Seite | undefined, steckbrief: Record<string, unknown>): number | null {
  const s = seite?.musik;
  if (s === 'aus') return null;
  if (typeof s === 'number') return s;
  return typeof steckbrief.musik === 'number' ? steckbrief.musik : null;
}

export const musikUrl = (id: number) => `/api/musik/${id}/datei`;

function blende(audio: HTMLAudioElement, ziel: number, ms: number, fertig?: () => void): () => void {
  const start = audio.volume;
  const t0 = performance.now();
  let frame = 0;
  const schritt = (jetzt: number) => {
    const k = Math.min(1, (jetzt - t0) / ms);
    audio.volume = Math.max(0, Math.min(1, start + (ziel - start) * k));
    if (k < 1) frame = requestAnimationFrame(schritt);
    else fertig?.();
  };
  frame = requestAnimationFrame(schritt);
  return () => cancelAnimationFrame(frame);
}

/**
 * Spielt `id` in Schleife. Wechselt das Stück, wird das alte aus- und das neue eingeblendet.
 * Browser erlauben Ton oft erst nach einer Berührung: dann startet die Musik beim ersten Antippen.
 */
export function useHintergrundMusik(id: number | null, an: boolean, lautstaerke: number, leise: boolean) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const zielRef = useRef(0);
  const blendeRef = useRef<() => void>(() => {});
  const ziel = an && id !== null ? (lautstaerke / 100) * (leise ? LEISE_BEIM_VORLESEN : 1) : 0;

  // Stück wechseln
  useEffect(() => {
    if (!an || id === null || typeof Audio === 'undefined') return;
    const audio = new Audio(apiUrl(musikUrl(id)));
    audio.loop = true;
    audio.volume = 0;
    audioRef.current = audio;
    let weg = false;
    const starten = () => {
      if (weg) return;
      audio.play().then(
        () => {
          blendeRef.current();
          blendeRef.current = blende(audio, zielRef.current, BLENDE_MS);
        },
        () => {
          // Ton noch nicht erlaubt: beim ersten Antippen oder Tastendruck erneut versuchen
          const einmal = () => {
            window.removeEventListener('pointerdown', einmal);
            window.removeEventListener('keydown', einmal);
            starten();
          };
          window.addEventListener('pointerdown', einmal, { once: true });
          window.addEventListener('keydown', einmal, { once: true });
        },
      );
    };
    starten();
    return () => {
      weg = true;
      blendeRef.current();
      if (audioRef.current === audio) audioRef.current = null;
      // ausblenden, dann anhalten
      blende(audio, 0, BLENDE_MS / 2, () => {
        audio.pause();
        audio.src = '';
      });
    };
  }, [id, an]);

  // Lautstärke und Leiser-beim-Vorlesen weich nachführen
  useEffect(() => {
    zielRef.current = ziel;
    const audio = audioRef.current;
    if (!audio || audio.paused) return;
    blendeRef.current();
    blendeRef.current = blende(audio, ziel, 400);
  }, [ziel]);
}
