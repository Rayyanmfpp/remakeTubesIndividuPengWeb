import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

export interface CreateTaskDto {
  judul: string;
  tenggat: string;
  status?: string;
}

export interface UpdateTaskDto {
  judul?: string;
  tenggat?: string;
  status?: string;
}

@Injectable()
export class TasksService {
  constructor(private readonly prisma: PrismaService) {}

  findAll() {
    return this.prisma.task.findMany({
      orderBy: { id: 'asc' },
    });
  }

  async findOne(id: number) {
    const task = await this.prisma.task.findUnique({ where: { id } });
    if (!task) {
      throw new NotFoundException(`Task ${id} tidak ditemukan`);
    }
    return task;
  }

  create(data: CreateTaskDto) {
    return this.prisma.task.create({
      data: {
        judul: data.judul,
        tenggat: data.tenggat,
        status: data.status || 'Belum Selesai',
      },
    });
  }

  async update(id: number, data: UpdateTaskDto) {
    await this.findOne(id);
    return this.prisma.task.update({
      where: { id },
      data,
    });
  }

  async remove(id: number) {
    await this.findOne(id);
    return this.prisma.task.delete({
      where: { id },
    });
  }
}
