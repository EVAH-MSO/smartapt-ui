import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../core/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrls: ['./login.scss'],
})
export class Login {
  email = '';
  password = '';
  loading = false;
  error = '';

  constructor(
    private auth: AuthService,
    private router: Router,
  ) {}

  login() {
  this.loading = true;
  this.error = '';

  this.auth.login(this.email, this.password).subscribe({
    next: (res) => {
      const role = res.role;

      if (role === 'admin') {
        this.router.navigate(['/admin']);
      } else {
        this.router.navigate(['/tenant']);
      }

      this.loading = false;
    },
    error: () => {
      this.error = 'Login failed. Please check your credentials.';
      this.loading = false;
    },
  });
}
}
