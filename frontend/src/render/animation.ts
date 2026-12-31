// Animierte SVG (docs/03 Nr. 160): Direkt ins Dokument geschriebene SVG-Seiten starten ihre SMIL-Animationen im
// Browser nicht von allein (die Zeit läuft, die Animation bleibt aber auf dem ersten Bild stehen). Mit
// setCurrentTime(0) beginnt sie. CSS-Animationen brauchen das nicht. Als Bild (<img>) laufen beide ohnehin.
const SMIL = 'animate, animateTransform, animateMotion, set';

function jetzt(wurzel: ParentNode): void {
  wurzel.querySelectorAll('svg').forEach((svg) => {
    try {
      svg.setCurrentTime(0);
      svg.unpauseAnimations();
    } catch {
      /* ältere Browser ohne SMIL: dort bleibt die Grafik einfach stehen */
    }
  });
}

/** Direkt nach dem Einsetzen reicht es nicht (das Bild ist noch nicht gezeichnet): darum noch einmal nach dem ersten Bild. */
export function starteAnimationen(wurzel: ParentNode | null | undefined): void {
  if (!wurzel || !wurzel.querySelector(SMIL)) return;
  jetzt(wurzel);
  if (typeof requestAnimationFrame === 'function')
    requestAnimationFrame(() => requestAnimationFrame(() => wurzel.isConnected !== false && jetzt(wurzel)));
}

const BEWEGT = 'animate, animateTransform, animateMotion, set, style';
const istBewegt = (knoten: Element): boolean => !!knoten.querySelector(BEWEGT);

/** Auswahl und Wirkung eines Objekts ändern sich im Übergang: nur Lage und Deckkraft nachführen, Inhalt bleibt. */
function lageUebernehmen(alt: Element, neu: Element): void {
  for (const name of ['transform', 'opacity']) {
    const wert = neu.getAttribute(name);
    if (wert === null) alt.removeAttribute(name);
    else if (alt.getAttribute(name) !== wert) alt.setAttribute(name, wert);
  }
}

/**
 * Gleicht die Kinder der alten Seite mit der neuen ab. null = Aufbau hat sich geändert, dann neu einsetzen;
 * sonst: wurde dabei ein animiertes Objekt neu eingesetzt (dann müssen die Animationen anlaufen)?
 */
function abgleichen(alt: Element, neu: Element): { neuBewegt: boolean } | null {
  const a = Array.from(alt.children);
  const b = Array.from(neu.children);
  let neuBewegt = false;
  if (a.length !== b.length) return null;
  for (let i = 0; i < a.length; i++) {
    if (a[i].tagName !== b[i].tagName || a[i].getAttribute('data-oid') !== b[i].getAttribute('data-oid')) return null;
  }
  for (let i = 0; i < a.length; i++) {
    const x = a[i];
    const y = b[i];
    if (y.getAttribute('data-oid') && istBewegt(x)) lageUebernehmen(x, y);
    else if (!x.isEqualNode(y)) {
      if (istBewegt(y)) neuBewegt = true;
      x.replaceWith(y);
    }
  }
  return { neuBewegt };
}

/**
 * Zeichnet eine Seite (SVG als Text) in ein Element. Ist dort schon dieselbe Seite, werden bewegte (animierte)
 * Objekte NICHT neu aufgebaut, sondern nur an die neue Lage gesetzt: So läuft ihre Animation auch während des
 * Übergangs von Start- zu Endbild weiter. Liefert true, wenn die Seite neu eingesetzt wurde (dann muss
 * `starteAnimationen` folgen). Voraussetzung: `renderPage` mit `ids: true` (data-oid an den Objekten).
 */
export function zeichneAbgleichend(el: Element, html: string): boolean {
  const vorlage = document.createElement('template');
  vorlage.innerHTML = html;
  const neu = vorlage.content.firstElementChild;
  const alt = el.firstElementChild;
  const abgleich = neu && alt ? abgleichen(alt, neu) : null;
  if (abgleich) return abgleich.neuBewegt;
  el.innerHTML = html;
  return true;
}
