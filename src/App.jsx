import { useCallback, useEffect, useMemo, useState } from 'react';
import Navbar from './components/Navbar.jsx';
import TaskSummary from './components/TaskSummary.jsx';
import TaskForm from './components/TaskForm.jsx';
import TaskList from './components/TaskList.jsx';
import { filterTasks, getTaskSummary } from './utils/taskUtils.js';

const API_BASE = (import.meta.env.VITE_API_URL || 'http://localhost:3000').replace(/\/+$/, '');

const INITIAL_TASKS = [
  {
    id: 1,
    judul: 'Beli galon',
    tenggat: '2026-12-22',
    status: 'Selesai',
  },
  {
    id: 2,
    judul: 'Rapihin kamar',
    tenggat: '2026-12-23',
    status: 'Belum Selesai',
  },
  {
    id: 3,
    judul: 'Bayar wifi',
    tenggat: '2026-12-25',
    status: 'Belum Selesai',
  },
];

const VALID_PAGES = ['dashboard', 'daftar', 'tambah'];

function getPageFromHash() {
  const hash = window.location.hash.replace('#', '');
  return VALID_PAGES.includes(hash) ? hash : 'dashboard';
}

export default function App() {
  const [page, setPage] = useState(getPageFromHash);
  const [tasks, setTasks] = useState(INITIAL_TASKS);
  const [keyword, setKeyword] = useState('');
  const [debouncedKeyword, setDebouncedKeyword] = useState('');

  const [authToken, setAuthToken] = useState(() => sessionStorage.getItem('authToken') || '');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');

  useEffect(() => {
    const onHashChange = () => setPage(getPageFromHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    let active = true;
    fetch(`${API_BASE}/tasks`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && Array.isArray(data)) {
          setTasks(data);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedKeyword(keyword);
    }, 300);
    return () => clearTimeout(timer);
  }, [keyword]);

  const handleNavigate = useCallback((nextPage) => {
    window.location.hash = nextPage;
    setPage(nextPage);
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();
    setAuthError('');
    try {
      const res = await fetch(`${API_BASE}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || 'Login gagal');
      }
      sessionStorage.setItem('authToken', data.token);
      setAuthToken(data.token);
    } catch (err) {
      setAuthError(err.message || 'Tidak bisa menghubungi server login');
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem('authToken');
    setAuthToken('');
  };

  const handleGenerateDraft = useCallback(
    async (text) => {
      const res = await fetch(`${API_BASE}/ai/parse-task`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(authToken ? { Authorization: `Bearer ${authToken}` } : {}),
        },
        body: JSON.stringify({ text }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.message || `Request gagal (${res.status})`);
      }
      return data;
    },
    [authToken]
  );

  const handleAddTask = useCallback(async ({ judul, tenggat, status }) => {
    try {
      const res = await fetch(`${API_BASE}/tasks`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ judul, tenggat, status }),
      });
      if (res.ok) {
        const created = await res.json();
        setTasks((prev) => [created, ...prev]);
        return;
      }
    } catch {}

    const fallbackTask = { id: Date.now(), judul, tenggat, status };
    setTasks((prev) => [fallbackTask, ...prev]);
  }, []);

  const handleToggleStatus = useCallback(async (id) => {
    let nextStatus = 'Selesai';
    setTasks((prev) =>
      prev.map((task) => {
        if (task.id === id) {
          nextStatus = task.status === 'Selesai' ? 'Belum Selesai' : 'Selesai';
          return { ...task, status: nextStatus };
        }
        return task;
      })
    );

    try {
      await fetch(`${API_BASE}/tasks/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: nextStatus }),
      });
    } catch {}
  }, []);

  const handleDeleteTask = useCallback(async (id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
    try {
      await fetch(`${API_BASE}/tasks/${id}`, { method: 'DELETE' });
    } catch {}
  }, []);

  const { total, selesai, belumSelesai } = useMemo(
    () => getTaskSummary(tasks),
    [tasks]
  );

  const visibleTasks = useMemo(
    () => filterTasks(tasks, debouncedKeyword),
    [tasks, debouncedKeyword]
  );

  return (
    <div className="min-vh-100 d-flex flex-column">
      <Navbar title="dailyTaskNote" activePage={page} onNavigate={handleNavigate} />

      <div className="bg-white border-bottom py-2">
        <div className="container d-flex flex-wrap align-items-center justify-content-between gap-2">
          {authToken ? (
            <>
              <span className="small text-success fw-semibold">
                Login aktif (fitur AI siap dipakai)
              </span>
              <button type="button" className="btn btn-sm btn-outline-secondary" onClick={handleLogout}>
                Keluar
              </button>
            </>
          ) : (
            <form className="d-flex flex-wrap align-items-center gap-2" onSubmit={handleLogin}>
              <span className="small text-muted">Login untuk fitur AI:</span>
              <input
                type="text"
                className="form-control form-control-sm"
                style={{ width: 120 }}
                placeholder="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                aria-label="Username"
              />
              <input
                type="password"
                className="form-control form-control-sm"
                style={{ width: 120 }}
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                aria-label="Password"
              />
              <button type="submit" className="btn btn-sm btn-primary">
                Masuk
              </button>
              {authError && <span className="small text-danger">{authError}</span>}
            </form>
          )}
        </div>
      </div>

      <main className="container py-4 flex-grow-1">
        {page === 'dashboard' && (
          <>
            <TaskSummary total={total} selesai={selesai} belumSelesai={belumSelesai} />
            <div className="row g-4">
              <div className="col-12 col-lg-4">
                <TaskForm
                  onAddTask={handleAddTask}
                  onGenerateDraft={handleGenerateDraft}
                  authToken={authToken}
                />
              </div>
              <div className="col-12 col-lg-8">
                <div className="mb-3">
                  <input
                    type="search"
                    className="form-control"
                    placeholder="Cari tugas..."
                    aria-label="Cari tugas"
                    value={keyword}
                    onChange={(e) => setKeyword(e.target.value)}
                  />
                </div>
                <TaskList
                  tasks={visibleTasks}
                  onToggleStatus={handleToggleStatus}
                  onDeleteTask={handleDeleteTask}
                />
              </div>
            </div>
          </>
        )}

        {page === 'daftar' && (
          <TaskList
            tasks={tasks}
            onToggleStatus={handleToggleStatus}
            onDeleteTask={handleDeleteTask}
          />
        )}

        {page === 'tambah' && (
          <div className="row">
            <div className="col-12 col-md-8 col-lg-6">
              <TaskForm
                onAddTask={async (data) => {
                  await handleAddTask(data);
                  handleNavigate('daftar');
                }}
                onGenerateDraft={handleGenerateDraft}
                authToken={authToken}
              />
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
