import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly tokenKey = 'devfolio_token';
  private readonly userKey = 'devfolio_user';

  login(email: string, password: string): boolean {
    if (!email || !password) return false;

    const token = btoa(JSON.stringify({
      email,
      issuedAt: new Date().toISOString()
    }));

    localStorage.setItem(this.tokenKey, token);
    localStorage.setItem(this.userKey, email.split('@')[0]);
    return true;
  }

  register(name: string, email: string, password: string): boolean {
    if (!name || !email || !password) return false;
    localStorage.setItem('devfolio_registered_email', email);
    localStorage.setItem('devfolio_registered_name', name);
    return this.login(email, password);
  }

  logout(): void {
    localStorage.removeItem(this.tokenKey);
    localStorage.removeItem(this.userKey);
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem(this.tokenKey);
  }

  getUserName(): string {
    return localStorage.getItem(this.userKey) ?? 'Developer';
  }
}
