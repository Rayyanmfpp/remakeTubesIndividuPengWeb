import { BadRequestException } from '@nestjs/common';

export interface ParseTaskDto {
  text: string;
}

export function validateParseTaskInput(body: unknown): ParseTaskDto {
  if (!body || typeof body !== 'object') {
    throw new BadRequestException('Body request tidak valid');
  }

  const rawText = (body as { text?: unknown }).text;
  if (typeof rawText !== 'string') {
    throw new BadRequestException('Field text harus berupa teks');
  }

  const text = rawText.trim();
  if (text.length < 3) {
    throw new BadRequestException('Teks minimal 3 karakter');
  }

  if (text.length > 300) {
    throw new BadRequestException('Teks maksimal 300 karakter');
  }

  return { text };
}
