import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NgIf } from '@angular/common';
import { HttpClientModule } from '@angular/common/http'; // ✅ critical
import { AuthService } from './core/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NgIf, HttpClientModule], // ⚡ include HttpClientModule here
  templateUrl: './app.html',
  styleUrls: ['./app.scss'],
})
export class App {
  constructor(
    public auth: AuthService,
    private router: Router,
  ) {}

  title(): string {
    if (this.auth.getRole() === 'admin') return 'Admin Dashboard';
    if (this.auth.getRole() === 'tenant') return 'Tenant Dashboard';
    return 'Smart Apt';
  }

  logout(): void {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}
