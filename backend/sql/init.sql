CREATE TABLE IF NOT EXISTS tasks (
  id SERIAL PRIMARY KEY,
  judul VARCHAR(255) NOT NULL,
  tenggat DATE NOT NULL,
  status VARCHAR(50) NOT NULL DEFAULT 'Belum Selesai'
);

INSERT INTO tasks (judul, tenggat, status)
SELECT * FROM (
  VALUES
    ('Beli galon', DATE '2026-12-22', 'Selesai'),
    ('Rapihin kamar', DATE '2026-12-23', 'Belum Selesai'),
    ('Bayar wifi', DATE '2026-12-25', 'Belum Selesai')
) AS seed(judul, tenggat, status)
WHERE NOT EXISTS (SELECT 1 FROM tasks);
