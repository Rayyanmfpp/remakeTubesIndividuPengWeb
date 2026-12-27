import { memo } from 'react';

function TaskSummary({ total, selesai, belumSelesai }) {
  return (
    <section className="mb-4">
      <h1 className="h4 mb-2">Dashboard</h1>
      <p className="text-muted mb-3">
        Ringkasan daftar tugas harian.
      </p>

      <div className="row g-3">
        <div className="col-12 col-md-4">
          <div className="card">
            <div className="card-body">
              <h2 className="h6 text-muted">Total Tugas</h2>
              <p className="display-6 mb-0">{total}</p>
            </div>
          </div>
        </div>
        <div className="col-12 col-md-4">
          <div className="card">
            <div className="card-body">
              <h2 className="h6 text-muted">Selesai</h2>
              <p className="display-6 text-success mb-0">{selesai}</p>
            </div>
          </div>
        </div>
        <div className="col-12 col-md-4">
          <div className="card">
            <div className="card-body">
              <h2 className="h6 text-muted">Belum Selesai</h2>
              <p className="display-6 text-warning mb-0">{belumSelesai}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default memo(TaskSummary);
