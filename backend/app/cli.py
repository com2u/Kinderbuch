"""Kommandozeile.

python -m app.cli import [--daten DIR]   Themen und Geschichten aus /data in die Datenbank laden
python -m app.cli export [--ziel DIR]    Geschichten aus der Datenbank nach DIR/stories/*.json schreiben
python -m app.cli ki-zeichnen …          Katalog-Grafik mit dem echten Grafik-Modell erzeugen (WP-11, kostet Cent)
python -m app.cli aufraeumen [--ausfuehren] …   Reste löschen (ohne --ausfuehren nur zählen), docs/03 Nr. 159
python -m app.cli stimmen-laden          Vorlese-Stimmen einmalig herunterladen (ca. 400 MB)
python -m app.cli vorlesen-test "Text"   Text mit jeder Stimme als MP3 erzeugen (Hörproben)
"""

import argparse
import sys
from pathlib import Path

from .config import get_settings
from .db import session_factory
from .services.seed import export_daten, import_daten


def _seit(text: str | None):
    from datetime import UTC, datetime

    if not text:
        return None
    z = datetime.fromisoformat(text)
    return z if z.tzinfo else z.replace(tzinfo=UTC)


def main(argv: list[str] | None = None) -> int:
    settings = get_settings()
    parser = argparse.ArgumentParser(prog="python -m app.cli")
    sub = parser.add_subparsers(dest="befehl", required=True)
    imp = sub.add_parser("import", help="Inhalte aus /data importieren")
    imp.add_argument("--daten", type=Path, default=settings.data_dir)
    imp.add_argument(
        "--aktualisieren",
        action="store_true",
        help="vorhandene Entwürfe mit dem Stand der Dateien überschreiben (Bearbeitungen gehen verloren)",
    )
    exp = sub.add_parser("export", help="Geschichten als JSON exportieren")
    exp.add_argument("--ziel", type=Path, default=settings.data_dir)
    sub.add_parser("ki-status", help="KI-Einstellungen anzeigen")
    test = sub.add_parser("ki-test", help="Verbindung zum KI-Dienst testen")
    test.add_argument("--aufgabe", default="operationen")
    sub.add_parser("ki-bewerten", help="Testliste Prompt → Operationen mit dem echten Modell prüfen")
    zeichnen = sub.add_parser("ki-zeichnen", help="Katalog-Grafik mit der KI erzeugen (Ergebnis als Entwurf)")
    zeichnen.add_argument("beschreibung")
    zeichnen.add_argument("--art", choices=["neu", "version", "variante", "kopie"], default="neu")
    zeichnen.add_argument("--objekt", help="vorhandenes Objekt (für version, variante, kopie)")
    zeichnen.add_argument("--name", help="Name des neuen Objekts bzw. der Kopie")
    zeichnen.add_argument("--kategorie", default="dinge")
    zeichnen.add_argument("--achse")
    zeichnen.add_argument("--wert")
    auf = sub.add_parser(
        "aufraeumen", help="Reste löschen: gelöschte Geschichten, alte Projekte, leere Profile, Test-Objekte"
    )
    auf.add_argument("--ausfuehren", action="store_true", help="wirklich löschen (sonst nur zählen); vorher sichern!")
    auf.add_argument("--keine-archivierten", action="store_true", help="gelöschte (archivierte) Geschichten behalten")
    auf.add_argument(
        "--projekte-tage", type=int, default=30, help="Projekte löschen, die so viele Tage nicht geöffnet wurden"
    )
    auf.add_argument(
        "--familien-tage", type=int, default=30, help="leere Profile ohne Besitzer löschen, die so alt sind"
    )
    auf.add_argument("--seit", help="nur Reste seit diesem Zeitpunkt (UTC, z. B. 2026-12-29T10:00:00), nach Tests")
    auf.add_argument(
        "--objekt-praefix", action="append", default=[], help="Katalog-Objekte mit diesem Anfang löschen (z. B. e2e_)"
    )
    sub.add_parser("stimmen-laden", help="Vorlese-Stimmen herunterladen")
    vt = sub.add_parser("vorlesen-test", help="Hörprobe mit jeder installierten Stimme erzeugen")
    vt.add_argument("text", nargs="?", default="Leise, leise schleicht Mia zur Küche. Bello tapst hinterher.")
    args = parser.parse_args(argv)

    if args.befehl in ("stimmen-laden", "vorlesen-test"):
        return _sprache(args)

    with session_factory()() as session:
        if args.befehl == "import":
            bericht = import_daten(session, args.daten, nur_neue=not args.aktualisieren)
            session.commit()
            print(bericht.text())
        elif args.befehl == "aufraeumen":
            from .services import aufraeumen

            p = aufraeumen.plan(
                session,
                archivierte=not args.keine_archivierten,
                projekte_tage=args.projekte_tage,
                familien_tage=args.familien_tage,
                objekt_praefixe=tuple(args.objekt_praefix),
                seit=_seit(args.seit),
            )
            print(p.text())
            if args.ausfuehren:
                aufraeumen.ausfuehren(session, p)
                session.commit()
                print("Gelöscht.")
            else:
                print("Nur gezählt. Zum Löschen --ausfuehren angeben (vorher die Datenbank sichern).")
        elif args.befehl == "ki-status":
            from .routers.ki import ki_status

            st = ki_status(session)
            print(f"Cloud ({st.cloud_adresse}): {'eingerichtet' if st.cloud_eingerichtet else 'Schlüssel fehlt'}")
            print(f"Lokal ({st.lokal_adresse}): {'an' if st.lokal_an else 'aus'}")
            for a in st.aufgaben:
                print(f"  {a.aufgabe:<18} → {a.anbieter}:{a.modell}")
            limit = f"{st.tageslimit:.2f}" if st.tageslimit else "kein Limit"
            print(f"Kosten heute: {st.heute_kosten:.4f} (Limit: {limit})")
        elif args.befehl == "ki-test":
            from .ai.anbieter import KiFehler
            from .ai.gateway import aufrufen
            from .models.typen import KiArt
            from .rollen import Rolle
            from .routers.ki import TEST_PROMPT

            try:
                e = aufrufen(
                    session,
                    KiArt(args.aufgabe),
                    [{"role": "user", "content": TEST_PROMPT}],
                    rolle=Rolle.admin,
                    max_tokens=10,
                )
            except KiFehler as exc:
                print(f"✘ {exc.meldung} {exc.technisch}")
                return 1
            print(f"✔ Antwort: {e.text!r} · Modell: {e.modell} · {e.dauer:.2f} s · Kosten: {e.kosten}")
        elif args.befehl == "ki-bewerten":
            return _ki_bewerten(session)
        elif args.befehl == "ki-zeichnen":
            return _ki_zeichnen(session, args)
        else:
            dateien = export_daten(session, args.ziel)
            print(f"{len(dateien)} Geschichten exportiert nach {args.ziel / 'stories'}")
    return 0


def _ki_bewerten(session) -> int:
    from .ai.anbieter import KiFehler
    from .ai.bewertung import P_STANDARD, bewerten
    from .ai.gateway import aufrufen
    from .ai.schutz import namen_aus_personalisierung
    from .models.typen import KiArt
    from .rollen import Rolle

    def echt(nachrichten, fall):
        try:
            e = aufrufen(
                session,
                KiArt.operationen,
                nachrichten,
                rolle=Rolle.admin,
                namen=namen_aus_personalisierung(P_STANDARD),
                wunsch=fall["prompt"],
                json_antwort=True,
                temperatur=0.2,
            )
        except KiFehler as exc:
            raise RuntimeError(f"{exc.meldung} {exc.technisch}") from None
        return e.json

    ergebnisse = bewerten(session, echt)
    for e in ergebnisse:
        zeichen = "✔" if e.ok else "✘"
        print(f"{zeichen} {e.prompt}")
        if not e.ok:
            print(f"    erhalten: {e.operationen or '–'}  {e.fehler}")
            if e.abgelehnt:
                print(f"    abgelehnt: {[a['grund'] for a in e.abgelehnt]}")
            print(f"    erwartet: {e.fehlend}")
    ok = sum(e.ok for e in ergebnisse)
    print(f"\n{ok} von {len(ergebnisse)} Wünschen ergeben die erwarteten Operationen.")
    return 0 if ok == len(ergebnisse) else 1


def _ki_zeichnen(session, args) -> int:
    from .ai.anbieter import KiFehler
    from .ai.svg_erzeugung import Auftrag, erzeugen
    from .rollen import Rolle

    auftrag = Auftrag(
        art=args.art,
        beschreibung=args.beschreibung,
        objekt_id=args.objekt,
        name=args.name,
        kategorie=args.kategorie if args.art == "neu" else None,
        achse=args.achse,
        wert=args.wert,
    )
    try:
        e = erzeugen(session, auftrag, Rolle.admin)
    except KiFehler as exc:
        print(f"✘ {exc.meldung} {exc.technisch}")
        return 1
    if e.ok:
        print(f"✔ {e.objekt_id}: Entwurf (Version {e.version_id}) nach {e.versuche} Versuch(en) · {e.variante_url}")
        for h in e.bericht.get("hinweise", []):
            print(f"    ℹ {h}")
    else:
        abgelehnt = e.bericht.get("abgelehnt", {})
        print(f"✘ {e.objekt_id}: nach 2 Versuchen abgelehnt (Version {e.version_id})")
        for m in abgelehnt.get("fehler", []) + abgelehnt.get("stil", []):
            print(f"    – {m}")
    return 0 if e.ok else 2


def _sprache(args) -> int:
    import time

    from .services import sprache

    if args.befehl == "stimmen-laden":
        neu = sprache.stimmen_laden()
        print("Neu geladen: " + (", ".join(neu) if neu else "nichts – alle Stimmen sind da"))
        return 0
    stimmen = sprache.verfuegbare()
    if not stimmen:
        print("Keine Stimme installiert: zuerst `python -m app.cli stimmen-laden`.")
        return 1
    for s in stimmen:
        t0 = time.perf_counter()
        meta = sprache.erzeugen(args.text, s)
        print(
            f"{s.id:<16} {meta['dauer']:5.1f} s Audio in {time.perf_counter() - t0:4.1f} s → storage/vorlesen/{meta['datei']}"
        )
    return 0


if __name__ == "__main__":
    sys.exit(main())
