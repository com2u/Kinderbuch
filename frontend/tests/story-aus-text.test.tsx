import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { RolleProvider } from '../src/app/RolleProvider';
import { StoryAusTextDialog } from '../src/components/StoryAusText';
import { FamilieProvider } from '../src/personalisierung/FamilieProvider';

const json = (body: unknown, status = 200) =>
  Promise.resolve(new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } }));

afterEach(() => vi.unstubAllGlobals());

describe('Geschichte aus Text', () => {
  it('Text → Vorschlag ändern → anlegen', async () => {
    const gesendet: Record<string, unknown> = {};
    vi.stubGlobal(
      'fetch',
      vi.fn((url: string, init?: RequestInit) => {
        if (url.includes('story-vorschlag'))
          return json({
            titel: 'Der Mond',
            hinweise: [],
            seiten: [
              {
                name: 'Start',
                texte: { '4-5': 'Es war einmal.', '6-8': 'Es war einmal ein Mond.' },
                szene: 'Nacht',
                hintergrund: null,
              },
            ],
          });
        if (url.includes('aus-vorschlag')) {
          gesendet.body = JSON.parse(String(init?.body));
          return json({ id: 7 });
        }
        return json({});
      }),
    );
    render(
      <MemoryRouter>
        <RolleProvider>
          <FamilieProvider>
            <StoryAusTextDialog onSchliessen={() => {}} />
          </FamilieProvider>
        </RolleProvider>
      </MemoryRouter>,
    );
    const vorschlagen = screen.getByRole('button', { name: /Seiten vorschlagen/ });
    expect(vorschlagen).toBeDisabled();
    fireEvent.change(screen.getByLabelText('Dein Text'), {
      target: { value: 'Ein kleiner Mond reist durch die Nacht. '.repeat(3) },
    });
    fireEvent.click(vorschlagen);
    const titel = await screen.findByDisplayValue('Der Mond');
    fireEvent.change(titel, { target: { value: 'Mond Max' } });
    fireEvent.click(screen.getByRole('button', { name: /Geschichte anlegen/ }));
    await waitFor(() => expect(gesendet.body).toBeTruthy());
    expect((gesendet.body as { titel: string }).titel).toBe('Mond Max');
  });
});
