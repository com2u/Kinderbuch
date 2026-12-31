// Individuelle Figur aus einem Foto (docs/03 Nr. 150). Das Foto bleibt nur im Browser, bis es verschickt wird.
import { gespeicherteRolle } from '../app/rolle';
import type { IndividuellRolle, Pose } from '../render';

export const KOSTEN_ZEICHNUNG = 3;
export const KOSTEN_HALTUNG = 1;

const MAX_KANTE = 768;

/** Verkleinert auf höchstens 768 px und kodiert als JPEG; schlägt das fehl, geht das Original (der Server räumt auf). */
export async function fotoVerkleinern(datei: File): Promise<Blob> {
  try {
    const bild = await createImageBitmap(datei);
    const faktor = Math.min(1, MAX_KANTE / Math.max(bild.width, bild.height));
    const leinwand = document.createElement('canvas');
    leinwand.width = Math.round(bild.width * faktor);
    leinwand.height = Math.round(bild.height * faktor);
    const ctx = leinwand.getContext('2d');
    if (!ctx) return datei;
    ctx.drawImage(bild, 0, 0, leinwand.width, leinwand.height);
    const blob = await new Promise<Blob | null>((ok) => leinwand.toBlob(ok, 'image/jpeg', 0.85));
    return blob ?? datei;
  } catch {
    return datei;
  }
}

async function senden<T>(pfad: string, form: FormData): Promise<T> {
  const res = await fetch(`/api/ki/${pfad}`, {
    method: 'POST',
    body: form,
    headers: { 'X-Rolle': gespeicherteRolle() },
  });
  if (!res.ok) {
    const b = (await res.json().catch(() => ({}))) as { detail?: string; title?: string };
    throw new Error(b.detail || b.title || `HTTP ${res.status}`);
  }
  return (await res.json()) as T;
}

export async function figurBeschreibung(foto: Blob, figur: IndividuellRolle): Promise<string> {
  const form = new FormData();
  form.append('foto', foto, 'foto.jpg');
  form.append('figur', figur);
  form.append('einwilligung', 'true');
  return (await senden<{ beschreibung: string }>('figur-beschreibung', form)).beschreibung;
}

export async function figurZeichnen(a: {
  figur: IndividuellRolle;
  beschreibung: string;
  pose?: Pose;
  foto?: Blob | null;
  referenzSvg?: string;
}): Promise<string> {
  const form = new FormData();
  form.append('figur', a.figur);
  form.append('beschreibung', a.beschreibung);
  form.append('pose', a.pose ?? 'wave');
  if (a.referenzSvg) form.append('referenz_svg', a.referenzSvg);
  if (a.foto && !a.referenzSvg) {
    form.append('foto', a.foto, 'foto.jpg');
    form.append('einwilligung', 'true');
  }
  return (await senden<{ svg: string }>('figur-zeichnen', form)).svg;
}

/** SVG als Bild-Adresse; in <img> laufen keine Skripte. */
export const svgAlsBild = (svg: string) => `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
