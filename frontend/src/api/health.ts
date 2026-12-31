export type Zustand = 'ok' | 'fehler';

export interface Health {
  status: 'ok' | 'eingeschraenkt';
  version: string;
  db: Zustand;
  redis: Zustand;
  worker: Zustand;
}

export async function fetchHealth(signal?: AbortSignal): Promise<Health> {
  const res = await fetch('/api/health', { signal, headers: { Accept: 'application/json' } });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return (await res.json()) as Health;
}
