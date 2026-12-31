import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { EditorPage } from '../editor/EditorPage';
import { BildPage } from '../pages/BildPage';
import { FamiliePage } from '../pages/FamiliePage';
import { KatalogPage } from '../pages/KatalogPage';
import { KiProtokollPage } from '../pages/KiProtokollPage';
import { MusikPage } from '../pages/MusikPage';
import { BilderPage } from '../pages/BilderPage';
import { GeschichtenPage } from '../pages/GeschichtenPage';
import { HilfePage } from '../hilfe/HilfePage';
import { KontoPage } from '../pages/KontoPage';
import { NutzerPage } from '../pages/NutzerPage';
import { StartPage } from '../pages/StartPage';
import { PlayerPage } from '../player/PlayerPage';
import { DruckPage } from '../pages/DruckPage';
import { FamilieProvider } from '../personalisierung/FamilieProvider';
import { KatalogProvider } from './KatalogProvider';
import { AnmeldungAbgleich, RolleProvider } from './RolleProvider';
import { TooltipSchicht } from '../components/Tooltip';

export function App() {
  return (
    <RolleProvider>
      <AnmeldungAbgleich />
      <FamilieProvider>
        <KatalogProvider>
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<StartPage />} />
              <Route path="/geschichten" element={<GeschichtenPage />} />
              <Route path="/geschichten/:id" element={<PlayerPage />} />
              <Route path="/geschichten/:id/seite/:nr" element={<PlayerPage />} />
              <Route path="/druck/:id" element={<DruckPage />} />
              <Route path="/familie" element={<FamiliePage />} />
              <Route path="/admin/ki" element={<KiProtokollPage />} />
              <Route path="/admin/katalog" element={<KatalogPage />} />
              <Route path="/admin/musik" element={<MusikPage />} />
              <Route path="/bilder" element={<BilderPage />} />
              <Route path="/bilder/:id" element={<BildPage />} />
              <Route path="/bilder/:id/bearbeiten" element={<EditorPage art="bild" />} />
              <Route path="/editor/:id" element={<EditorPage />} />
              <Route path="/editor/:id/seite/:nr" element={<EditorPage />} />
              <Route path="/konto" element={<KontoPage />} />
              <Route path="/admin/nutzer" element={<NutzerPage />} />
              <Route path="/hilfe" element={<HilfePage ansicht="schnellstart" />} />
              <Route path="/hilfe/handbuch" element={<HilfePage ansicht="handbuch" />} />
              <Route path="/hilfe/handbuch/:thema" element={<HilfePage ansicht="handbuch" />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </BrowserRouter>
          <TooltipSchicht />
        </KatalogProvider>
      </FamilieProvider>
    </RolleProvider>
  );
}
