import { useState } from 'react';

export default function TaskForm() {
  const [judul, setJudul] = useState('');
  const [tenggat, setTenggat] = useState('');
  const [status, setStatus] = useState('Belum Selesai');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="container py-4">
      <h1 className="h4 mb-3">Tambah Tugas</h1>

      <div className="row">
        <div className="col-12 col-md-8 col-lg-6">
          <div className="card">
            <div className="card-body">
              {submitted && (
                <div className="alert alert-info py-2" role="alert">
                  Form tersubmit (kerangka frontend, belum terhubung ke backend).
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label htmlFor="judul" className="form-label">
                    Nama Tugas
                  </label>
                  <input
                    id="judul"
                    type="text"
                    className="form-control"
                    placeholder="Contoh: Kerjakan Tugas Pemrograman Web"
                    value={judul}
                    onChange={(e) => setJudul(e.target.value)}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="tenggat" className="form-label">
                    Tenggat
                  </label>
                  <input
                    id="tenggat"
                    type="date"
                    className="form-control"
                    value={tenggat}
                    onChange={(e) => setTenggat(e.target.value)}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="status" className="form-label">
                    Status
                  </label>
                  <select
                    id="status"
                    className="form-select"
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                  >
                    <option value="Belum Selesai">Belum Selesai</option>
                    <option value="Selesai">Selesai</option>
                  </select>
                </div>

                <button type="submit" className="btn btn-primary">
                  Simpan Tugas
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
