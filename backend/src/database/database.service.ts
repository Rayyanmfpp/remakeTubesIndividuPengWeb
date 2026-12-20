import { Injectable, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { Pool, QueryResult, QueryResultRow } from 'pg';

@Injectable()
export class DatabaseService implements OnModuleInit, OnModuleDestroy {
  private readonly pool: Pool;

  constructor() {
    this.pool = new Pool({
      host: process.env.DB_HOST || '127.0.0.1',
      port: Number(process.env.DB_PORT || 5432),
      user: process.env.DB_USER || 'postgres',
      password: process.env.DB_PASSWORD || '',
      database: process.env.DB_NAME || 'dailyTaskNote_db',
    });
  }

  async onModuleInit(): Promise<void> {
    await this.pool.query(`
      CREATE TABLE IF NOT EXISTS tasks (
        id SERIAL PRIMARY KEY,
        judul VARCHAR(255) NOT NULL,
        tenggat DATE NOT NULL,
        status VARCHAR(50) NOT NULL DEFAULT 'Belum Selesai'
      );
    `);

    const countResult = await this.pool.query<{ count: string }>(
      'SELECT COUNT(*) AS count FROM tasks',
    );
    if (Number(countResult.rows[0]?.count || 0) === 0) {
      await this.pool.query(`
        INSERT INTO tasks (judul, tenggat, status) VALUES
          ('Beli galon', '2026-12-22', 'Selesai'),
          ('Rapihin kamar', '2026-12-23', 'Belum Selesai'),
          ('Bayar wifi', '2026-12-25', 'Belum Selesai');
      `);
    }
  }

  async query<T extends QueryResultRow = QueryResultRow>(
    text: string,
    params?: unknown[],
  ): Promise<QueryResult<T>> {
    return this.pool.query<T>(text, params);
  }

  async onModuleDestroy(): Promise<void> {
    await this.pool.end();
  }
}
