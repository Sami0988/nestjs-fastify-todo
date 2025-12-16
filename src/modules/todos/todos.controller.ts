import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Put,
  Delete,
} from '@nestjs/common';
import { TodosService } from './todos.service';
import type { CreateTodoDto } from './dto/create-todo.dto';
import { createTodoSchema } from './dto/create-todo.dto';
import { ZodValidationPipe } from 'src/common/pipes/zod-validation.pipe';

@Controller('todos')
export class TodosController {
  constructor(private readonly todosService: TodosService) {}

  // ✅ Validate incoming POST body
  @Post()
  async create(
    @Body(new ZodValidationPipe(createTodoSchema)) body: CreateTodoDto,
  ) {
    return this.todosService.create(body);
  }

  @Get()
  async findAll() {
    return this.todosService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.todosService.findOne(Number(id));
  }

  // ✅ Optional: validate PUT body if you want
  @Put(':id')
  async update(
    @Param('id') id: string,
    @Body(new ZodValidationPipe(createTodoSchema)) body: Partial<CreateTodoDto>,
  ) {
    return this.todosService.update(Number(id), body);
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    return this.todosService.delete(Number(id));
  }
}
