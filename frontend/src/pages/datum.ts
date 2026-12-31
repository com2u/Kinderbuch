export const datumKurz = (iso: string | null) => (iso ? new Date(iso).toLocaleDateString('de-DE') : '');
