import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

 private isAuthenticated$ = new BehaviorSubject<boolean>(!!localStorage.getItem('flex_print_token'));

  constructor(private router: Router) {}

  get isAuthenticated(): Observable<boolean> {
    return this.isAuthenticated$.asObservable();
  }

  login(credentials: { email: string; pass: string }): boolean {
    // Simple mock authentication validation
    if (credentials.email === 'admin@flexprint.com' && credentials.pass === 'admin123') {
      localStorage.setItem('flex_print_token', 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9');
      this.isAuthenticated$.next(true);
      this.router.navigate(['/dashboard']);
      return true;
    }
    return false;
  }

  logout(): void {
    localStorage.removeItem('flex_print_token');
    this.isAuthenticated$.next(false);
    this.router.navigate(['/auth/login']);
  }
}
