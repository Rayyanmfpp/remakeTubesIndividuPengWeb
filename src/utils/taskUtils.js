export function validateTask({ judul, tenggat } = {}) {
  const cleanTitle = typeof judul === 'string' ? judul.trim() : '';
  if (!cleanTitle) {
    return { valid: false, error: 'Nama tugas tidak boleh kosong' };
  }

  const datePattern = /^\d{4}-\d{2}-\d{2}$/;
  if (typeof tenggat !== 'string' || !datePattern.test(tenggat)) {
    return { valid: false, error: 'Tenggat harus format YYYY-MM-DD' };
  }

  return { valid: true, error: '' };
}

export function getTaskSummary(tasks) {
  if (!Array.isArray(tasks)) {
    return { total: 0, selesai: 0, belumSelesai: 0 };
  }

  const total = tasks.length;
  const selesai = tasks.filter((t) => t && t.status === 'Selesai').length;
  return {
    total,
    selesai,
    belumSelesai: total - selesai,
  };
}

export function filterTasks(tasks, keyword) {
  if (!Array.isArray(tasks)) {
    return [];
  }

  const q = typeof keyword === 'string' ? keyword.trim().toLowerCase() : '';
  if (!q) {
    return tasks;
  }

  return tasks.filter(
    (t) => typeof t?.judul === 'string' && t.judul.toLowerCase().includes(q)
  );
}
