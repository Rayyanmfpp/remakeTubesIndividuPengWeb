import {
  Injectable,
  ServiceUnavailableException,
  UnauthorizedException,
} from '@nestjs/common';
import { createHmac, timingSafeEqual } from 'node:crypto';

@Injectable()
export class AuthService {
  private getSecret(): string {
    return process.env.AUTH_SECRET || process.env.AUTH_PASSWORD || '';
  }

  private sign(payload: string): string {
    return createHmac('sha256', this.getSecret()).update(payload).digest('hex');
  }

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

    const payload = Buffer.from(`${username}:${Date.now()}`).toString('base64url');
    const signature = this.sign(payload);
    return { token: `${payload}.${signature}`, username };
  }

  isValidToken(token: string): boolean {
    const secret = this.getSecret();
    if (!secret) return false;

    const parts = token.split('.');
    if (parts.length !== 2) return false;

    const [payload, sig] = parts;
    const expected = this.sign(payload);
    const sigBuf = Buffer.from(sig);
    const expBuf = Buffer.from(expected);

    if (sigBuf.length !== expBuf.length) return false;
    return timingSafeEqual(sigBuf, expBuf);
  }
}
