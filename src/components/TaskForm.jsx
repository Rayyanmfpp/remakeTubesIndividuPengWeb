import { useState } from 'react';
import { validateTask } from '../utils/taskUtils.js';

export default function TaskForm({ onAddTask }) {
  const [judul, setJudul] = useState('');
  const [tenggat, setTenggat] = useState('');
  const [status, setStatus] = useState('Belum Selesai');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const check = validateTask({ judul, tenggat });
    if (!check.valid) {
      setError(check.error);
      return;
    }

    onAddTask({
      judul: judul.trim(),
      tenggat,
      status,
    });

    setJudul('');
    setTenggat('');
    setStatus('Belum Selesai');
    setError('');
  };

  return (
    <section className="card mb-4">
      <div className="card-body">
        <h2 className="h5 mb-3">Tambah Tugas Baru</h2>

        {error && (
          <div className="alert alert-danger py-2" role="alert">
            {error}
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
              placeholder="Masukkan nama tugas"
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
            Tambah
          </button>
        </form>
      </div>
    </section>
  );
}
