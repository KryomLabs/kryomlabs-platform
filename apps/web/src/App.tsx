import { Moon, Sun } from 'lucide-react';
import { Route, Routes } from 'react-router';
import { Badge, Button, Card, PageHeader, useTheme } from '@kryomlabs/ui';

function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const Icon = theme === 'dark' ? Sun : Moon;
  return (
    <Button
      variant="secondary"
      size="sm"
      onClick={toggleTheme}
      aria-label={
        theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'
      }
    >
      <Icon aria-hidden="true" className="h-4 w-4" />
      {theme === 'dark' ? 'Light' : 'Dark'}
    </Button>
  );
}

function Home() {
  return (
    <main className="mx-auto max-w-2xl px-6 py-16">
      <PageHeader
        title="Research Platform"
        description="Design system foundation for v0.1.0. Product screens arrive in later milestones."
        actions={<ThemeToggle />}
      >
        <Badge variant="teal">KryomLabs</Badge>
      </PageHeader>
      <Card>
        <p className="text-sm text-secondary">
          Kryom tokens, dark and light themes, and shared primitives are ready.
          Toggle the theme to preview both.
        </p>
      </Card>
    </main>
  );
}

export default function App() {
  return (
    <Routes>
      <Route index element={<Home />} />
    </Routes>
  );
}
