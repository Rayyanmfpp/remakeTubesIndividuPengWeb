import { describe, it, expect } from 'vitest';
import { validateTask, getTaskSummary, filterTasks } from './taskUtils.js';

describe('validateTask', () => {
  it('lolos jika judul dan tenggat valid', () => {
    // Arrange
    const input = { judul: 'Beli galon', tenggat: '2026-12-22' };

    // Act
    const result = validateTask(input);

    // Assert
    expect(result).toEqual({ valid: true, error: '' });
  });

  it('gagal jika judul kosong atau hanya spasi', () => {
    // Arrange
    const input = { judul: '   ', tenggat: '2026-12-22' };

    // Act
    const result = validateTask(input);

    // Assert
    expect(result.valid).toBe(false);
    expect(result.error).toBe('Nama tugas tidak boleh kosong');
  });

  it('gagal jika format tenggat tidak valid', () => {
    // Arrange
    const input = { judul: 'Bayar wifi', tenggat: '25/12/2026' };

    // Act
    const result = validateTask(input);

    // Assert
    expect(result.valid).toBe(false);
    expect(result.error).toBe('Tenggat harus format YYYY-MM-DD');
  });
});

describe('getTaskSummary', () => {
  it('menghitung total, selesai, dan belumSelesai dengan benar', () => {
    // Arrange
    const tasks = [
      { id: 1, judul: 'Beli galon', status: 'Selesai' },
      { id: 2, judul: 'Rapihin kamar', status: 'Belum Selesai' },
      { id: 3, judul: 'Bayar wifi', status: 'Belum Selesai' },
    ];

    // Act
    const result = getTaskSummary(tasks);

    // Assert
    expect(result).toEqual({ total: 3, selesai: 1, belumSelesai: 2 });
  });

  it('mengembalikan 0 semua jika daftar kosong', () => {
    // Arrange
    const tasks = [];

    // Act
    const result = getTaskSummary(tasks);

    // Assert
    expect(result).toEqual({ total: 0, selesai: 0, belumSelesai: 0 });
  });

  it('aman mengembalikan 0 jika input bukan array', () => {
    // Arrange
    const input = null;

    // Act
    const result = getTaskSummary(input);

    // Assert
    expect(result).toEqual({ total: 0, selesai: 0, belumSelesai: 0 });
  });
});

describe('filterTasks', () => {
  it('memfilter tugas berdasarkan kata kunci tanpa peduli huruf besar kecil', () => {
    // Arrange
    const tasks = [
      { id: 1, judul: 'Beli galon' },
      { id: 2, judul: 'Rapihin kamar' },
      { id: 3, judul: 'Bayar wifi' },
    ];

    // Act
    const result = filterTasks(tasks, 'WIFI');

    // Assert
    expect(result).toHaveLength(1);
    expect(result[0].judul).toBe('Bayar wifi');
  });

  it('mengembalikan semua tugas jika keyword kosong', () => {
    // Arrange
    const tasks = [
      { id: 1, judul: 'Beli galon' },
      { id: 2, judul: 'Rapihin kamar' },
    ];

    // Act
    const result = filterTasks(tasks, '   ');

    // Assert
    expect(result).toHaveLength(2);
  });

  it('mengembalikan array kosong jika input tasks tidak valid', () => {
    // Arrange
    const tasks = undefined;

    // Act
    const result = filterTasks(tasks, 'galon');

    // Assert
    expect(result).toEqual([]);
  });
});
