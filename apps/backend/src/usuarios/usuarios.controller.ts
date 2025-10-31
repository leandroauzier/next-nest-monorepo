import { Controller, Get, Patch, Delete, Param, Body } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Controller('usuarios')
export class UsuariosController {
  constructor(private prisma: PrismaService) {}

  @Get()
  async listar() {
    return this.prisma.usuario.findMany();
  }

  @Patch(':id/disable')
  async desabilitar(@Param('id') id: string) {
    return this.prisma.usuario.update({
      where: { id },
      data: { deletadoEm: new Date() },
    });
  }

  @Patch(':id/restore')
  async restaurar(@Param('id') id: string) {
    return this.prisma.usuario.update({
      where: { id },
      data: { deletadoEm: null },
    });
  }

  @Delete(':id')
  async deletar(@Param('id') id: string) {
    return this.prisma.usuario.delete({ where: { id } });
  }
}
