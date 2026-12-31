// Welche Farbe einer Instanz lässt sich einstellen? (docs/03 Nr. 132)
// `f` = eigener Farbparameter der Grafik (z. B. Ballon, Geschenk), sonst `farbe` = ersetzt die Lieblingsfarbe.
import { DEFAULT_P, type Katalog, type Personalisierung } from '../render';

export type FarbSchluessel = 'f' | 'farbe';

export function farbSchluessel(
  katalog: Katalog,
  objekt: string,
  p: Record<string, unknown> = {},
): FarbSchluessel | null {
  let liestF = false;
  let liestFarbe = false;
  const params = new Proxy(
    { ...p, f: undefined, farbe: undefined },
    {
      get(ziel, k) {
        if (k === 'f') liestF = true;
        return Reflect.get(ziel, k);
      },
    },
  );
  const P = new Proxy(DEFAULT_P, {
    get(ziel, k) {
      if (k === 'farbe') liestFarbe = true;
      return Reflect.get(ziel, k);
    },
  }) as Personalisierung;
  try {
    katalog.zeichne(objekt, params, P, 1);
  } catch {
    return null;
  }
  return liestF ? 'f' : liestFarbe ? 'farbe' : null;
}
