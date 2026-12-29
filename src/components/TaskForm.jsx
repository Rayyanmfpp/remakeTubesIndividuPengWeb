import { useState } from 'react';
import { validateTask } from '../utils/taskUtils.js';

export default function TaskForm({ onAddTask, onGenerateDraft, authToken }) {
  const [promptText, setPromptText] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState('');
  const [draftNotice, setDraftNotice] = useState('');

  const [judul, setJudul] = useState('');
  const [tenggat, setTenggat] = useState('');
  const [status, setStatus] = useState('Belum Selesai');
  const [error, setError] = useState('');

  const handleGenerate = async () => {
    setAiError('');
    setDraftNotice('');

    if (!promptText.trim()) {
      setAiError('Tulis teks tugas singkat dulu sebelum klik Buat Draf AI');
      return;
    }

    setAiLoading(true);
    try {
      const draft = await onGenerateDraft(promptText);
      setJudul(draft.judul);
      setTenggat(draft.tenggat);
      setStatus(draft.status);
      setDraftNotice(
        draft.fallbackUsed
          ? 'Output AI dinormalisasi ke nilai aman. Cek draf di bawah lalu klik Tambah jika ingin menyimpan.'
          : 'Draf dari AI sudah masuk ke form. Cek dulu lalu klik Tambah untuk menyimpan ke database.'
      );
    } catch (err) {
      setAiError(err.message || 'Gagal membuat draf AI');
    } finally {
      setAiLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const check = validateTask({ judul, tenggat });
    if (!check.valid) {
      setError(check.error);
      return;
    }

    setError('');
    try {
      await onAddTask({
        judul: judul.trim(),
        tenggat,
        status,
      });
      setJudul('');
      setTenggat('');
      setStatus('Belum Selesai');
      setPromptText('');
      setDraftNotice('');
    } catch (err) {
      setError(err.message || 'Gagal menyimpan tugas');
    }
  };

  return (
    <section className="card mb-4">
      <div className="card-body">
        <h2 className="h5 mb-3">Tambah Tugas Baru</h2>

        <div className="mb-3 p-2 bg-light border rounded">
          <label htmlFor="aiPrompt" className="form-label small fw-semibold mb-1">
            Bantu Isi Pakai AI (Draf)
          </label>
          <div className="d-flex gap-2">
            <input
              id="aiPrompt"
              type="text"
              className="form-control form-control-sm"
              placeholder="Misal: besok bayar listrik"
              value={promptText}
              onChange={(e) => setPromptText(e.target.value)}
            />
            <button
              type="button"
              className="btn btn-sm btn-outline-primary text-nowrap"
              onClick={handleGenerate}
              disabled={aiLoading}
            >
              {aiLoading ? 'Memproses...' : 'Buat Draf AI'}
            </button>
          </div>
          {!authToken && (
            <div className="form-text">Login dulu di bar atas untuk memakai endpoint AI.</div>
          )}
        </div>

        {aiError && (
          <div className="alert alert-danger py-2 small" role="alert">
            {aiError}
          </div>
        )}

        {draftNotice && (
          <div className="alert alert-info py-2 small" role="status">
            {draftNotice}
          </div>
        )}

        {error && (
          <div className="alert alert-danger py-2 small" role="alert">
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
