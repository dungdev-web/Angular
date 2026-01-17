import { Injectable, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { map, tap } from 'rxjs/operators';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);
  private router = inject(Router);
  private platformId = inject(PLATFORM_ID);

  private API = 'http://localhost:3000/users'; // json-server

  private isBrowser() {
    return isPlatformBrowser(this.platformId);
  }

  // =========================
  // LOGIN
  // =========================
  login(email: string, password: string) {
  return this.http
    .get<any[]>(`${this.API}?email=${email}&password=${password}`)
    .pipe(
      map(users => {
              console.log('API RETURN =', users); // 👈 BẮT BUỘC PHẢI LOG

        if (!users || users.length === 0) {
          throw new Error('Invalid credentials');
        }
        return users[0];
      })
    );
}



  saveUser(user: any) {
    if (this.isBrowser()) {
      localStorage.setItem('user', JSON.stringify(user));
    }
  }

  getUser() {
    if (!this.isBrowser()) return null;
    const data = localStorage.getItem('user');
    return data ? JSON.parse(data) : null;
  }

  isLoggedIn(): boolean {
    return !!this.getUser();
  }

  logout() {
    if (this.isBrowser()) {
      localStorage.removeItem('user');
    }
  }
}
