import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { AuthenticationService } from '../services/authentication';
import { User } from '../models/user';

@Component({
  selector: 'app-login',
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  credentials: User = new User();
  password = '';
  message = '';
  submitted = false;

  constructor(
    private authenticationService: AuthenticationService,
    private router: Router
  ) {}

  public onLoginSubmit(): void {
    this.submitted = true;
    this.message = '';

    if (!this.credentials.email || !this.password) {
      this.message = 'Email and password are required.';
      return;
    }

    this.authenticationService.login(this.credentials, this.password)
      .subscribe({
        next: () => {
          this.router.navigate(['']).then(() => {
            window.location.reload();
          });
        },
        error: (error: unknown) => {
          this.message = 'Login failed. Check the email and password.';
          console.log('Login error: ' + error);
        }
      });
  }

  public onCancel(): void {
    this.router.navigate(['']);
  }
}