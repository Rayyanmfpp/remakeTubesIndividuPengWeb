export default function Dashboard({ tasks }) {
  const total = tasks.length;
  const selesai = tasks.filter((t) => t.status === 'Selesai').length;
  const belum = total - selesai;

  return (
    <div className="container py-4">
      <h1 className="h4 mb-3">Dashboard</h1>
      <p className="text-muted mb-4">
        Ringkasan singkat daftar tugas harian pada aplikasi TugasKu.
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
              <p className="display-6 text-warning mb-0">{belum}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
