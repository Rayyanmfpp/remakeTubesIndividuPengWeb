import { useCallback, useEffect, useMemo, useState } from 'react';
import Navbar from './components/Navbar.jsx';
import TaskSummary from './components/TaskSummary.jsx';
import TaskForm from './components/TaskForm.jsx';
import TaskList from './components/TaskList.jsx';
import { filterTasks, getTaskSummary } from './utils/taskUtils.js';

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

  useEffect(() => {
    const onHashChange = () => setPage(getPageFromHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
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

  const handleAddTask = useCallback(({ judul, tenggat, status }) => {
    const newTask = {
      id: Date.now(),
      judul,
      tenggat,
      status,
    };
    setTasks((prev) => [newTask, ...prev]);
  }, []);

  const handleToggleStatus = useCallback((id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id
          ? { ...task, status: task.status === 'Selesai' ? 'Belum Selesai' : 'Selesai' }
          : task
      )
    );
  }, []);

  const handleDeleteTask = useCallback((id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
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

      <main className="container py-4 flex-grow-1">
        {page === 'dashboard' && (
          <>
            <TaskSummary total={total} selesai={selesai} belumSelesai={belumSelesai} />
            <div className="row g-4">
              <div className="col-12 col-lg-4">
                <TaskForm onAddTask={handleAddTask} />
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
                onAddTask={(data) => {
                  handleAddTask(data);
                  handleNavigate('daftar');
                }}
              />
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
