import { memo } from 'react';

function TaskCard({ task, onToggleStatus, onDeleteTask }) {
  const isDone = task.status === 'Selesai';

  return (
    <div className="card h-100">
      <div className="card-body d-flex flex-column justify-content-between gap-2">
        <div>
          <div className="d-flex justify-content-between align-items-start gap-2 mb-1">
            <h3 className="h6 mb-0">{task.judul}</h3>
            <span className={`badge ${isDone ? 'text-bg-success' : 'text-bg-warning'}`}>
              {task.status}
            </span>
          </div>
          <p className="text-muted small mb-0">Tenggat: {task.tenggat}</p>
        </div>

        <div className="d-flex gap-2 pt-2">
          <button
            type="button"
            className="btn btn-sm btn-outline-secondary"
            onClick={() => onToggleStatus(task.id)}
          >
            {isDone ? 'Tandai Belum' : 'Tandai Selesai'}
          </button>
          <button
            type="button"
            className="btn btn-sm btn-outline-danger"
            onClick={() => onDeleteTask(task.id)}
          >
            Hapus
          </button>
        </div>
      </div>
    </div>
  );
}

export default memo(TaskCard);
