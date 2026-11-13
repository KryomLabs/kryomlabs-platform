import { Route, Routes } from 'react-router';
import { navigation } from './app/navigation.ts';
import { AppLayout } from './components/AppLayout.tsx';
import { ResearchWorkspaceLayout } from './components/research/ResearchWorkspaceLayout.tsx';
import { CommandCenterPage } from './pages/CommandCenterPage.tsx';
import { ModulePlaceholderPage } from './pages/ModulePlaceholderPage.tsx';
import { NotFoundPage } from './pages/NotFoundPage.tsx';
import { EvidenceCollectionPage } from './pages/research/EvidenceCollectionPage.tsx';
import { HypothesisWorkspacePage } from './pages/research/HypothesisWorkspacePage.tsx';
import { InvestigationPlansPage } from './pages/research/InvestigationPlansPage.tsx';
import { ResearchBriefsPage } from './pages/research/ResearchBriefsPage.tsx';
import { ResearchNotesPage } from './pages/research/ResearchNotesPage.tsx';
import { ResearchOverviewPage } from './pages/research/ResearchOverviewPage.tsx';
import { ResearchQuestionsPage } from './pages/research/ResearchQuestionsPage.tsx';
import { SourceDiscoveryPage } from './pages/research/SourceDiscoveryPage.tsx';

export default function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<CommandCenterPage />} />
        <Route path="research" element={<ResearchWorkspaceLayout />}>
          <Route index element={<ResearchOverviewPage />} />
          <Route path="questions" element={<ResearchQuestionsPage />} />
          <Route path="sources" element={<SourceDiscoveryPage />} />
          <Route path="evidence" element={<EvidenceCollectionPage />} />
          <Route path="notes" element={<ResearchNotesPage />} />
          <Route path="hypotheses" element={<HypothesisWorkspacePage />} />
          <Route path="investigations" element={<InvestigationPlansPage />} />
          <Route path="briefs" element={<ResearchBriefsPage />} />
        </Route>
        {navigation.flatMap((section) =>
          section.items
            .filter((item) => item.path !== '/' && item.path !== '/research')
            .map((item) => (
              <Route
                key={item.path}
                path={item.path.slice(1)}
                element={<ModulePlaceholderPage item={item} />}
              />
            )),
        )}
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
