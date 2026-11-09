import { FlaskConical } from 'lucide-react';
import { Route, Routes } from 'react-router';

function Home() {
  return (
    <main className="mx-auto max-w-2xl px-6 py-16">
      <div className="flex items-center gap-3">
        <FlaskConical className="h-6 w-6" aria-hidden="true" />
        <p className="text-sm font-medium">KryomLabs</p>
      </div>
      <h1 className="mt-6 text-3xl font-semibold">Research Platform</h1>
      <p className="mt-3">
        Foundation scaffold for v0.1.0. Product screens arrive in the design
        milestone.
      </p>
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
