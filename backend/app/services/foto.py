"""Fotos für den Avatar (WP-15, docs/03 Nr. 148): prüfen und von Metadaten befreien. Gespeichert wird nie etwas."""

import struct

MAX_BYTES = 8 * 1024 * 1024


class FotoFehler(Exception):
    def __init__(self, meldung: str):
        super().__init__(meldung)
        self.meldung = meldung


def _jpeg_ohne_metadaten(daten: bytes) -> bytes:
    """Entfernt EXIF (GPS!), XMP, IPTC und Kommentare; Bilddaten bleiben unverändert."""
    aus = bytearray(b"\xff\xd8")
    i = 2
    while i + 4 <= len(daten):
        if daten[i] != 0xFF:
            raise FotoFehler("Das Foto ist beschädigt.")
        marker = daten[i + 1]
        if marker == 0xFF:  # Füllbytes
            i += 1
            continue
        if marker == 0xDA:  # Start der Bilddaten: Rest unverändert übernehmen
            aus += daten[i:]
            return bytes(aus)
        if marker in (0xD8, 0x01) or 0xD0 <= marker <= 0xD7:
            aus += daten[i : i + 2]
            i += 2
            continue
        (laenge,) = struct.unpack(">H", daten[i + 2 : i + 4])
        if laenge < 2 or i + 2 + laenge > len(daten):
            raise FotoFehler("Das Foto ist beschädigt.")
        segment = daten[i : i + 2 + laenge]
        # APP1 (EXIF/XMP), APP2 (ICC-Profile mit Geräteangaben), APP13 (IPTC), COM (Kommentar) weglassen; APP0 bleibt
        if not (marker in (0xE1, 0xE2, 0xED, 0xFE) or 0xE3 <= marker <= 0xEC or marker == 0xEF):
            aus += segment
        i += 2 + laenge
    raise FotoFehler("Das Foto ist beschädigt.")


def _png_ohne_metadaten(daten: bytes) -> bytes:
    behalten = {b"IHDR", b"PLTE", b"IDAT", b"IEND", b"tRNS", b"gAMA", b"sRGB", b"cHRM"}
    aus = bytearray(daten[:8])
    i = 8
    while i + 12 <= len(daten):
        (laenge,) = struct.unpack(">I", daten[i : i + 4])
        art = daten[i + 4 : i + 8]
        ende = i + 12 + laenge
        if ende > len(daten):
            raise FotoFehler("Das Foto ist beschädigt.")
        if art in behalten:
            aus += daten[i:ende]
        i = ende
    return bytes(aus)


def pruefen_und_bereinigen(daten: bytes) -> tuple[bytes, str]:
    """→ (bereinigte Bytes, MIME-Typ). Nur JPEG und PNG bis 8 MB."""
    if not daten:
        raise FotoFehler("Es wurde kein Foto gesendet.")
    if len(daten) > MAX_BYTES:
        raise FotoFehler("Das Foto ist zu groß (höchstens 8 MB).")
    if daten.startswith(b"\xff\xd8\xff"):
        return _jpeg_ohne_metadaten(daten), "image/jpeg"
    if daten.startswith(b"\x89PNG\r\n\x1a\n"):
        return _png_ohne_metadaten(daten), "image/png"
    raise FotoFehler("Bitte nimm ein Foto als JPEG oder PNG.")
