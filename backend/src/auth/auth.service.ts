import {
  Injectable,
  ServiceUnavailableException,
  UnauthorizedException,
} from '@nestjs/common';
import { randomBytes } from 'node:crypto';

@Injectable()
export class AuthService {
  private readonly activeTokens = new Set<string>();

  login(username: string, password: string) {
    const validUser = (process.env.AUTH_USERNAME || '').trim();
    const validPass = process.env.AUTH_PASSWORD || '';

    if (!validUser || !validPass) {
      throw new ServiceUnavailableException(
        'AUTH_USERNAME dan AUTH_PASSWORD belum diatur di server',
      );
    }

    if (username !== validUser || password !== validPass) {
      throw new UnauthorizedException('Username atau password salah');
    }

    const token = randomBytes(24).toString('hex');
    this.activeTokens.add(token);
    return { token, username };
  }

  isValidToken(token: string): boolean {
    return this.activeTokens.has(token);
  }
}
