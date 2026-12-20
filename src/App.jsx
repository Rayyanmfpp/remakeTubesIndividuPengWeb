import { useEffect, useState } from 'react';
import Navbar from './components/Navbar.jsx';
import Dashboard from './pages/Dashboard.jsx';
import TaskList from './pages/TaskList.jsx';
import TaskForm from './pages/TaskForm.jsx';

const SAMPLE_TASKS = [
  { id: 1, judul: 'Buat kerangka tampilan Tugas 4', tenggat: '2026-12-22', status: 'Selesai' },
  { id: 2, judul: 'Uji tampilan mobile dan desktop', tenggat: '2026-12-23', status: 'Belum Selesai' },
  { id: 3, judul: 'Upload proyek ke GitHub', tenggat: '2026-12-24', status: 'Belum Selesai' },
];

const VALID_PAGES = ['dashboard', 'daftar', 'tambah'];

function getPageFromHash() {
  const hash = window.location.hash.replace('#', '');
  return VALID_PAGES.includes(hash) ? hash : 'dashboard';
}

export default function App() {
  const [page, setPage] = useState(getPageFromHash);

  useEffect(() => {
    const onHashChange = () => setPage(getPageFromHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = (nextPage) => {
    window.location.hash = nextPage;
    setPage(nextPage);
  };

  return (
    <div className="min-vh-100 d-flex flex-column">
      <Navbar activePage={page} onNavigate={handleNavigate} />
      <main className="flex-grow-1">
        {page === 'dashboard' && <Dashboard tasks={SAMPLE_TASKS} />}
        {page === 'daftar' && <TaskList tasks={SAMPLE_TASKS} />}
        {page === 'tambah' && <TaskForm />}
      </main>
    </div>
  );
}
