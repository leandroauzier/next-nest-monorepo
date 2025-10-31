import { Module } from '@nestjs/common';
import { AuthModule } from './auth/auth.module';
import { PrismaService } from './prisma/prisma.service';
import { UsuariosController } from './usuarios/usuarios.controller';

@Module({
  imports: [AuthModule],
  controllers: [UsuariosController],
  providers: [PrismaService],
})
export class AppModule {}
