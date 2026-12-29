import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { AuthGuard } from '../auth/auth.guard';
import { AiService } from './ai.service';
import { validateParseTaskInput } from './parse-task.dto';

@Controller('ai')
export class AiController {
  constructor(private readonly aiService: AiService) {}

  @Post('parse-task')
  @UseGuards(AuthGuard)
  parseTask(@Body() body: unknown) {
    const dto = validateParseTaskInput(body);
    return this.aiService.parseTask(dto.text);
  }
}
