import { Route, Routes } from 'react-router';
import { navigation } from './app/navigation.ts';
import { AppLayout } from './components/AppLayout.tsx';
import { CommandCenterPage } from './pages/CommandCenterPage.tsx';
import { ModulePlaceholderPage } from './pages/ModulePlaceholderPage.tsx';
import { NotFoundPage } from './pages/NotFoundPage.tsx';

export default function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<CommandCenterPage />} />
        {navigation.flatMap((section) =>
          section.items
            .filter((item) => item.path !== '/')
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
