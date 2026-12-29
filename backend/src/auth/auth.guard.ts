import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { AuthService } from './auth.service';

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(private readonly authService: AuthService) {}

  canActivate(context: ExecutionContext): boolean {
    const req = context.switchToHttp().getRequest();
    const header = req.headers?.authorization;

    if (typeof header !== 'string' || !header.startsWith('Bearer ')) {
      throw new UnauthorizedException('Harus login dulu untuk memakai fitur AI');
    }

    const token = header.slice(7).trim();
    if (!token || !this.authService.isValidToken(token)) {
      throw new UnauthorizedException('Token autentikasi tidak valid');
    }

    return true;
  }
}
