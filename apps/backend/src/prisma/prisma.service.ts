import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { PrismaClient } from '../../../../packages/prisma/generated/client';
import * as dotenv from 'dotenv';
import * as path from 'path';

console.log('🔍 Diretório atual:', process.cwd());
console.log('🔍 Tentando carregar .env de:', path.resolve(process.cwd(), '../../.env'));


// 🧩 força carregar o .env da raiz do monorepo
dotenv.config({ path: path.resolve(process.cwd(), '../../.env') });

@Injectable()
export class PrismaService
  extends PrismaClient
  implements OnModuleInit, OnModuleDestroy
{
  async onModuleInit() {
    try {
      await this.$connect();
      console.log('✅ Prisma conectado com sucesso em:', process.env.DATABASE_URL);
    } catch (error) {
      console.error('❌ Erro ao conectar ao Prisma:', error);
    }
  }

  async onModuleDestroy() {
    await this.$disconnect();
    console.log('🧹 Prisma desconectado.');
  }
}
