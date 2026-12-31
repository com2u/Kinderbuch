import { memo, useEffect, useRef, useState } from 'react';
import type { Personalisierung } from '../render';
import { useVorschauSrc } from './vorschau';

type Props = {
  objekt: string;
  P: Personalisierung;
  className?: string;
  params?: Record<string, unknown>;
};

function Bild({ objekt, P, className, params }: Required<Pick<Props, 'objekt' | 'P' | 'className'>> & Pick<Props, 'params'>) {
  const src = useVorschauSrc(objekt, P, params);
  return <img src={src} alt="" className={className} draggable={false} />;
}

/**
 * Vorschau eines Katalog-Objekts: freigegebene SVG-Version, sonst die Platzhaltergrafik.
 * Gezeichnet wird erst, wenn die Vorschau ins Bild kommt – lange Listen (Katalog mit hunderten Einträgen)
 * bleiben so schnell.
 */
export const ObjektVorschau = memo(function ObjektVorschau({ objekt, P, className = 'katalog__bild', params }: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const [sichtbar, setSichtbar] = useState(typeof IntersectionObserver === 'undefined');
  useEffect(() => {
    if (sichtbar || !ref.current) return;
    const beobachter = new IntersectionObserver(
      (eintraege) => {
        if (eintraege.some((e) => e.isIntersecting)) {
          setSichtbar(true);
          beobachter.disconnect();
        }
      },
      { rootMargin: '200px' },
    );
    beobachter.observe(ref.current);
    return () => beobachter.disconnect();
  }, [sichtbar]);
  if (sichtbar) return <Bild objekt={objekt} P={P} className={className} params={params} />;
  return <span ref={ref} className={className} style={{ display: 'inline-block' }} aria-hidden="true" />;
});
