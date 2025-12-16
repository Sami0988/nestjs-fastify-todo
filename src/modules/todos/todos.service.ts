import { Injectable } from '@nestjs/common';
import { todos } from './entities/todo.entity';
import { CreateTodoDto } from './dto/create-todo.dto';
import { eq } from 'drizzle-orm';
import { db } from 'src/database';
import { PinoLogger } from 'nestjs-pino';

@Injectable()
export class TodosService {
  constructor(private readonly logger: PinoLogger) {
    this.logger.setContext(TodosService.name);
  }

  async create(data: CreateTodoDto) {
    this.logger.debug({ data }, 'Creating a new todo');
    return db.insert(todos).values(data).returning();
  }

  async findAll() {
    return db.select().from(todos);
  }

  async findOne(id: number) {
    const results = await db.select().from(todos).where(eq(todos.id, id));
    return results[0];
  }

  async update(id: number, data: Partial<CreateTodoDto>) {
    return db.update(todos).set(data).where(eq(todos.id, id)).returning();
  }

  async delete(id: number) {
    return db.delete(todos).where(eq(todos.id, id)).returning();
  }
}
