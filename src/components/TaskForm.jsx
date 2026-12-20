import { useState } from 'react';

export default function TaskForm({ onAddTask }) {
  const [judul, setJudul] = useState('');
  const [tenggat, setTenggat] = useState('');
  const [status, setStatus] = useState('Belum Selesai');

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedJudul = judul.trim();
    if (!trimmedJudul || !tenggat) return;

    onAddTask({
      judul: trimmedJudul,
      tenggat,
      status,
    });

    setJudul('');
    setTenggat('');
    setStatus('Belum Selesai');
  };

  return (
    <section className="card mb-4">
      <div className="card-body">
        <h2 className="h5 mb-3">Tambah Tugas Baru</h2>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="judul" className="form-label">
              Nama Tugas
            </label>
            <input
              id="judul"
              type="text"
              className="form-control"
              placeholder="Contoh: Kerjakan Tugas React Dasar"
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
