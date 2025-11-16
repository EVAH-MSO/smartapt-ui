import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink, RouterOutlet, Router } from '@angular/router';
import { AuthService } from '../../core/auth.service';
import { ApiService } from '../../core/api.service';

interface Bill {
  id: number;
  description: string;
  amount: number;
  dueDate: string;
  status: 'unpaid' | 'paid';
}

interface Issue {
  id: number;
  subject: string;
  message: string;
  status: 'open' | 'resolved';
}

@Component({
  selector: 'app-tenant-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, RouterOutlet],
  templateUrl: './tenant-dashboard.html',
  styleUrls: ['./tenant-dashboard.scss'],
})
export class TenantDashboard implements OnInit {
  bills: Bill[] = [];
  issues: Issue[] = [];
  newIssue: Partial<Issue> = { subject: '', message: '' };

  constructor(
    private api: ApiService,
    public auth: AuthService,
    private router: Router,
  ) {}

  ngOnInit() {
    // Redirect if not logged in
    if (!this.auth.isLoggedIn()) {
      this.router.navigate(['/login']);
      return;
    }

    this.loadBills();
    this.loadIssues();
  }

  // --- Bills ---
  loadBills() {
    this.api.get<Bill[]>('tenant/bills').subscribe({
      next: (res) => (this.bills = res),
      error: (err) => console.error('Error loading bills', err),
    });
  }

  payBill(bill: Bill) {
    if (!confirm(`Mark bill "${bill.description}" as paid?`)) return;

    this.api.put<Bill>(`tenant/bills/${bill.id}`, { ...bill, status: 'paid' }).subscribe({
      next: (res) => {
        const index = this.bills.findIndex((b) => b.id === res.id);
        if (index > -1) this.bills[index] = res;
      },
      error: (err) => console.error('Error paying bill', err),
    });
  }

  // --- Issues ---
  loadIssues() {
    this.api.get<Issue[]>('tenant/issues').subscribe({
      next: (res) => (this.issues = res),
      error: (err) => console.error('Error loading issues', err),
    });
  }

  submitIssue() {
    if (!this.newIssue.subject || !this.newIssue.message) return;

    this.api.post<Issue>('tenant/issues', this.newIssue).subscribe({
      next: (res) => {
        this.issues.push(res);
        this.newIssue = { subject: '', message: '' };
      },
      error: (err) => console.error('Error submitting issue', err),
    });
  }

  // --- Logout ---
  logout() {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}
