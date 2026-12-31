// Bearbeitungslogik des Admin-Editors (WP-06): Operationen und Verlauf.
import { describe, expect, it } from 'vitest';
import type { Seite } from '../src/render';
import {
  drehe,
  ebeneEinordnen,
  ebeneVerschieben,
  objekt,
  objektLoeschen,
  setzeWert,
  skaliere,
  sperreUmschalten,
  textHinzufuegen,
  textVerschieben,
  verschiebbar,
  verschiebe,
  vonVorneNachHinten,
  werte,
} from '../src/editor/operationen';
import { umsortieren } from '../src/components/sortieren';
import { VERLAUF_GRENZE, aendern, neuerVerlauf, rueckgaengig, vorschau, wiederholen } from '../src/editor/verlauf';
import { editorReducer, leererZustand, ungespeichert } from '../src/editor/zustand';

const seite = (): Seite => ({
  schema_version: 1,
  id: 't',
  objekte: [
    { id: 'bg', objekt: 'bg_titel', layer: 0 },
    { id: 'kind', objekt: 'kind', layer: 2, at: { x: 100, y: 200, s: 0.4 } },
    { id: 'zug', objekt: 'zug', layer: 2, start: { x: 0, y: 150 }, end: { x: 200, y: 150 } },
    { id: 'karte', objekt: 'ortsicon', layer: 3, at: { geo: '$wohnort' } },
  ],
  texte: [{ typ: 'blase', x: 10, y: 10, w: 50, h: 20, tail: [30, 60], text: 'Hallo' }],
});

describe('Operationen', () => {
  it('Startbild verschiebt für beide Bilder, Endbild erzeugt einen Morph', () => {
    let s = verschiebe(seite(), 'kind', 'start', 120.04, 190);
    expect(objekt(s, 'kind')).toMatchObject({ at: { x: 120, y: 190, s: 0.4 } });
    expect(objekt(s, 'kind')!.end).toBeUndefined();
    s = verschiebe(s, 'kind', 'ende', 150, 190);
    expect(objekt(s, 'kind')!.end).toEqual({ x: 150, y: 190 });
    expect(werte(objekt(s, 'kind')!, 'start').x).toBe(120);
    expect(werte(objekt(s, 'kind')!, 'ende').x).toBe(150);
  });

  it('vorhandene Startwerte werden im Startbild direkt geändert', () => {
    const s = verschiebe(seite(), 'zug', 'start', 10, 150);
    expect(objekt(s, 'zug')).toMatchObject({ start: { x: 10, y: 150 }, end: { x: 200 } });
  });

  it('skalieren und drehen mit Rundung, Mindestgröße', () => {
    expect(objekt(skaliere(seite(), 'kind', 'start', 0.4567), 'kind')!.at!.s).toBe(0.46);
    expect(objekt(skaliere(seite(), 'kind', 'start', -3), 'kind')!.at!.s).toBe(0.05);
    expect(objekt(drehe(seite(), 'kind', 'ende', 44.6), 'kind')!.end).toEqual({ r: 45 });
  });

  it('Eingabe bleibt unverändert', () => {
    const s = seite();
    const kopie = structuredClone(s);
    verschiebe(s, 'kind', 'ende', 1, 2);
    setzeWert(s.objekte[1], 'start', 'o', 0.5);
    expect(s).toEqual(kopie);
  });

  it('Ebenen hoch und runter', () => {
    let s = ebeneVerschieben(seite(), 'kind', 1);
    expect(objekt(s, 'kind')!.layer).toBe(2.01); // vor den Zug auf derselben Ebene
    s = ebeneVerschieben(s, 'kind', 1);
    expect(objekt(s, 'kind')!.layer).toBe(3.01);
    s = ebeneVerschieben(s, 'kind', 1);
    expect(objekt(s, 'kind')!.layer).toBe(3.01); // ganz vorne bleibt vorne
    s = ebeneVerschieben(s, 'bg', -1);
    expect(objekt(s, 'bg')!.layer).toBe(0);
  });

  it('Ebenen per Drag & Drop einordnen (Reihenfolge wie im Render-Kern)', () => {
    const ids = (s: Seite) => vonVorneNachHinten(s).map((o) => o.id);
    expect(ids(seite())).toEqual(['karte', 'zug', 'kind', 'bg']);
    let s = ebeneEinordnen(seite(), 'bg', 'karte', false); // ganz nach vorne
    expect(ids(s)).toEqual(['bg', 'karte', 'zug', 'kind']);
    s = ebeneEinordnen(seite(), 'karte', 'bg', true); // ganz nach hinten
    expect(ids(s)).toEqual(['zug', 'kind', 'bg', 'karte']);
    s = ebeneEinordnen(seite(), 'kind', 'zug', false); // vor den Zug auf derselben Ebene
    expect(ids(s)).toEqual(['karte', 'kind', 'zug', 'bg']);
    expect(objekt(s, 'kind')!.layer).toBe(2);
    s = ebeneEinordnen(seite(), 'bg', 'zug', true); // zwischen Zug und Kind
    expect(ids(s)).toEqual(['karte', 'zug', 'bg', 'kind']);
    expect(ebeneEinordnen(seite(), 'kind', 'kind', true)).toEqual(seite());
  });

  it('umsortieren (Seiten)', () => {
    expect(umsortieren([1, 2, 3, 4], 1, 3, true)).toEqual([2, 3, 1, 4]);
    expect(umsortieren([1, 2, 3, 4], 4, 1, false)).toEqual([4, 1, 2, 3]);
    expect(umsortieren([1, 2, 3], 2, 9, false)).toEqual([1, 2, 3]);
  });

  it('Sperre durchschalten; ganz gesperrte und Geo-Objekte sind nicht verschiebbar', () => {
    let s = sperreUmschalten(seite(), 'kind');
    expect(objekt(s, 'kind')!.lock).toBe('kunde');
    expect(verschiebbar(objekt(s, 'kind')!)).toBe(true);
    s = sperreUmschalten(s, 'kind');
    expect(verschiebbar(objekt(s, 'kind')!)).toBe(false);
    s = sperreUmschalten(s, 'kind');
    expect('lock' in objekt(s, 'kind')!).toBe(false);
    expect(verschiebbar(objekt(s, 'karte')!)).toBe(false);
  });

  it('Texte: hinzufügen, verschieben mit Zeiger', () => {
    const { seite: s, index } = textHinzufuegen(seite(), 'wissen');
    expect(index).toBe(1);
    expect(s.texte[1]).toMatchObject({ typ: 'wissen', x: 200 });
    const v = textVerschieben(s, 0, s.texte[0], 5, -2);
    expect(v.texte[0]).toMatchObject({ x: 15, y: 8, tail: [35, 58] });
    expect(objektLoeschen(s, 'kind').objekte.map((o) => o.id)).toEqual(['bg', 'zug', 'karte']);
  });
});

describe('Verlauf', () => {
  it('Rückgängig über 50 Schritte (Abnahme WP-06) und wiederholen', () => {
    const start = seite();
    let v = neuerVerlauf(start);
    const staende: Seite[] = [start];
    for (let i = 1; i <= 60; i++) {
      v = aendern(v, verschiebe(v.aktuell, 'kind', 'start', 100 + i, 200));
      staende.push(v.aktuell);
    }
    for (let i = 0; i < 50; i++) v = rueckgaengig(v);
    expect(v.aktuell).toBe(staende[10]);
    expect(werte(objekt(v.aktuell, 'kind')!, 'start').x).toBe(110);
    for (let i = 0; i < 50; i++) v = wiederholen(v);
    expect(v.aktuell).toBe(staende[60]);
    expect(VERLAUF_GRENZE).toBeGreaterThanOrEqual(50);
  });

  it('ältere Schritte fallen nach der Grenze weg', () => {
    let v = neuerVerlauf(seite());
    for (let i = 0; i < VERLAUF_GRENZE + 20; i++) v = aendern(v, verschiebe(v.aktuell, 'kind', 'start', i, 0));
    expect(v.zurueck).toHaveLength(VERLAUF_GRENZE);
  });

  it('schnelle Änderungen derselben Gruppe sind ein Schritt', () => {
    let v = neuerVerlauf(seite());
    v = aendern(v, verschiebe(v.aktuell, 'kind', 'start', 1, 0), { gruppe: 'x', jetzt: 1000 });
    v = aendern(v, verschiebe(v.aktuell, 'kind', 'start', 12, 0), { gruppe: 'x', jetzt: 1500 });
    v = aendern(v, verschiebe(v.aktuell, 'kind', 'start', 123, 0), { gruppe: 'x', jetzt: 1900 });
    expect(v.zurueck).toHaveLength(1);
    v = aendern(v, verschiebe(v.aktuell, 'kind', 'start', 5, 0), { gruppe: 'x', jetzt: 4000 });
    expect(v.zurueck).toHaveLength(2);
  });

  it('Ziehen: Vorschau ohne Eintrag, Loslassen als ein Schritt', () => {
    const start = seite();
    let z = editorReducer(leererZustand, { typ: 'laden', seiten: [{ nr: 1, daten: start }] });
    let live = start;
    for (let i = 0; i < 10; i++) {
      live = verschiebe(start, 'kind', 'start', 100 + i, 200);
      z = editorReducer(z, { typ: 'vorschau', nr: 1, neu: live });
    }
    expect(z.verlaeufe[1].zurueck).toHaveLength(0);
    z = editorReducer(z, { typ: 'aendern', nr: 1, neu: live, vorher: start });
    expect(z.verlaeufe[1].zurueck).toEqual([start]);
    expect(ungespeichert(z)).toEqual([1]);
    z = editorReducer(z, { typ: 'gespeichert', nr: 1, seite: live });
    expect(ungespeichert(z)).toEqual([]);
    z = editorReducer(z, { typ: 'rueck', nr: 1 });
    expect(z.verlaeufe[1].aktuell).toBe(start);
    expect(ungespeichert(z)).toEqual([1]);
    expect(vorschau(neuerVerlauf(start), live).zurueck).toEqual([]);
  });
});

describe('Katalog einfügen, kopieren, Varianten, Status (WP-07)', () => {
  it('fügt mit eindeutiger ID ein; Hintergründe auf Ebene 0, Figuren kleiner', async () => {
    const { instanzEinfuegen, instanzKopieren, varianteSetzen, seitenstatus } =
      await import('../src/editor/operationen');
    let s = seite();
    const a = instanzEinfuegen(s, 'ballon');
    const b = instanzEinfuegen(a.seite, 'ballon');
    expect([a.id, b.id]).toEqual(['ballon', 'ballon_2']);
    expect(objekt(b.seite, 'ballon')).toMatchObject({ layer: 3, at: { x: 148, y: 175, s: 1 }, neu: true });
    expect(objekt(instanzEinfuegen(s, 'kind').seite, 'kind_2')!.at!.s).toBe(0.44);
    expect(objekt(instanzEinfuegen(s, 'bg_park').seite, 'bg_park')).toMatchObject({ layer: 0 });

    const k = instanzKopieren(seite(), 'zug', 'ende')!;
    expect(k.id).toBe('zug_2');
    const kopie = objekt(k.seite, 'zug_2')!;
    expect(kopie.start).toBeUndefined();
    expect(kopie.end).toBeUndefined();
    expect(kopie.at).toMatchObject({ x: 212, y: 150 });

    s = varianteSetzen(seite(), 'kind', 'arms', 'up');
    expect(objekt(s, 'kind')!.p).toEqual({ arms: 'up' });

    expect(seitenstatus({ schema_version: 1, id: 'x', objekte: [], texte: [] })).toBe('text');
    expect(seitenstatus({ schema_version: 1, id: 'x', objekte: [{ id: 'b', objekt: 'bg_park' }], texte: [] })).toBe(
      'skizze',
    );
    expect(seitenstatus(seite())).toBe('animiert');
  });
});
