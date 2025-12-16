//src/database/database.service.ts
import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';

const postgres = require('postgres');
import { drizzle, PostgresJsDatabase } from 'drizzle-orm/postgres-js';
import { env } from '../config/env';

@Injectable()
export class DatabaseService implements OnModuleInit, OnModuleDestroy {
  public db: PostgresJsDatabase;
  private client: ReturnType<typeof postgres>;

  onModuleInit() {
    this.client = postgres(env.DATABASE_URL, {
      ssl: false,
    });
    this.db = drizzle(this.client);
    console.log('✅ Database connected');
  }

  onModuleDestroy() {
    this.client.end({ timeout: 5 });
    console.log('🔌 Database connection closed');
  }
}
