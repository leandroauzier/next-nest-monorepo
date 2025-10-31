import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { LoginDto } from './auth.dto';

@Injectable()
export class AuthService {
  constructor(private prisma: PrismaService) {}

  async login({ email, senha }: LoginDto) {
    const user = await this.prisma.usuario.findUnique({
      where: { email },
    });

    if (!user || user.senha !== senha) {
      throw new UnauthorizedException('Credenciais inválidas');
    }

    // Aqui você pode gerar o token JWT futuramente
    return {
      message: 'Login realizado com sucesso',
      user: {
        id: user.id,
        nome: user.nome,
        email: user.email,
        perfil: user.perfil,
      },
    };
  }
}
