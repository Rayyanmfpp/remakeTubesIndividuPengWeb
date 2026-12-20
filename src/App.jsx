import { useEffect, useState } from 'react';
import Navbar from './components/Navbar.jsx';
import TaskSummary from './components/TaskSummary.jsx';
import TaskForm from './components/TaskForm.jsx';
import TaskList from './components/TaskList.jsx';

const INITIAL_TASKS = [
  {
    id: 1,
    judul: 'Menyelesaikan Tugas 6 React Dasar',
    tenggat: '2026-12-22',
    status: 'Selesai',
  },
  {
    id: 2,
    judul: 'Merapikan komponen UI dengan Bootstrap',
    tenggat: '2026-12-23',
    status: 'Belum Selesai',
  },
  {
    id: 3,
    judul: 'Mempersiapkan presentasi progres proyek',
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

  useEffect(() => {
    const onHashChange = () => setPage(getPageFromHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = (nextPage) => {
    window.location.hash = nextPage;
    setPage(nextPage);
  };

  const handleAddTask = ({ judul, tenggat, status }) => {
    const newTask = {
      id: Date.now(),
      judul,
      tenggat,
      status,
    };
    setTasks((prev) => [newTask, ...prev]);
  };

  const handleToggleStatus = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id
          ? { ...task, status: task.status === 'Selesai' ? 'Belum Selesai' : 'Selesai' }
          : task
      )
    );
  };

  const handleDeleteTask = (id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  const total = tasks.length;
  const selesai = tasks.filter((t) => t.status === 'Selesai').length;
  const belumSelesai = total - selesai;

  return (
    <div className="min-vh-100 d-flex flex-column">
      <Navbar title="TugasKu" activePage={page} onNavigate={handleNavigate} />

      <main className="container py-4 flex-grow-1">
        {page === 'dashboard' && (
          <>
            <TaskSummary total={total} selesai={selesai} belumSelesai={belumSelesai} />
            <div className="row g-4">
              <div className="col-12 col-lg-4">
                <TaskForm onAddTask={handleAddTask} />
              </div>
              <div className="col-12 col-lg-8">
                <TaskList
                  tasks={tasks}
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
