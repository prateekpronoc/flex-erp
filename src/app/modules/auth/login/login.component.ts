import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})

export class LoginComponent {
  email = 'admin@flexprint.com'; // Pre-filled for development convenience
  password = 'admin123';
  errorMessage = '';

  constructor(private authService: AuthService, private router: Router) { }

  ngOnInit(): void { }

  onSubmit(): void {
    this.errorMessage = '';

    const success = this.authService.login({ email: this.email, pass: this.password });

    if (!success) {
      this.errorMessage = 'Invalid administrative credentials provided.';
    }
  }
}
