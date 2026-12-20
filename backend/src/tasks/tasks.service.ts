import { Injectable } from '@nestjs/common';
import { DatabaseService } from '../database/database.service';

export interface TaskRow {
  id: number;
  judul: string;
  tenggat: string;
  status: string;
}

@Injectable()
export class TasksService {
  constructor(private readonly databaseService: DatabaseService) {}

  async findAll(): Promise<TaskRow[]> {
    const result = await this.databaseService.query<TaskRow>(
      `SELECT id, judul, TO_CHAR(tenggat, 'YYYY-MM-DD') AS tenggat, status
       FROM tasks
       ORDER BY id ASC`,
    );
    return result.rows;
  }
}
