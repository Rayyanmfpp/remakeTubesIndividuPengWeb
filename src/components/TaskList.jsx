import { memo } from 'react';
import TaskCard from './TaskCard.jsx';

function TaskList({ tasks, onToggleStatus, onDeleteTask }) {
  return (
    <section>
      <h2 className="h5 mb-3">Daftar Tugas</h2>

      {tasks.length === 0 ? (
        <div className="alert alert-secondary mb-0" role="status">
          Belum ada data Tugas
        </div>
      ) : (
        <div className="row g-3">
          {tasks.map((task) => (
            <div className="col-12 col-md-6" key={task.id}>
              <TaskCard
                task={task}
                onToggleStatus={onToggleStatus}
                onDeleteTask={onDeleteTask}
              />
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default memo(TaskList);
