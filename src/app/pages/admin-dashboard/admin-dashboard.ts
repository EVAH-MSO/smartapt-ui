import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink, RouterOutlet, Router } from '@angular/router';
import { AuthService } from '../../core/auth.service';
import { ApiService } from '../../core/api.service';

interface Tenant {
  id: number;
  fullName: string;
  email: string;
}

interface Bill {
  id: number;
  tenantId: number;
  description: string;
  amount: number;
  dueDate: string;
  status: 'unpaid' | 'paid';
}

interface Issue {
  id: number;
  tenantId: number;
  subject: string;
  message: string;
  status: 'open' | 'resolved';
}

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, RouterOutlet],
  templateUrl: './admin-dashboard.html',
  styleUrls: ['./admin-dashboard.scss'],
})
export class AdminDashboard implements OnInit {
  // Tenants
  tenants: Tenant[] = [];
  newTenant: Partial<Tenant> = { fullName: '', email: '' };
  editTenantId: number | null = null;
  editTenant: Partial<Tenant> = {};

  // Bills
  bills: Bill[] = [];
  newBill: Partial<Bill> = {
    tenantId: 0,
    description: '',
    amount: 0,
    dueDate: '',
    status: 'unpaid',
  };
  editBillId: number | null = null;
  editBill: Partial<Bill> = {};

  // Issues
  issues: Issue[] = [];

  constructor(
    public auth: AuthService,
    private api: ApiService,
    private router: Router,
  ) {}

  ngOnInit() {
    // redirect if not logged in or not admin
    if (!this.auth.isLoggedIn() || !this.auth.isAdmin()) {
      this.router.navigate(['/login']);
      return;
    }

    this.loadTenants();
    this.loadBills();
    this.loadIssues();
  }

  // ---------- TENANTS ----------
  loadTenants() {
    this.api.get<Tenant[]>('tenants').subscribe({
      next: (res) => (this.tenants = res),
      error: (err) => console.error('Error loading tenants', err),
    });
  }

  addTenant() {
    if (!this.newTenant.fullName || !this.newTenant.email) return;

    this.api.post<Tenant>('tenants', this.newTenant).subscribe({
      next: (res) => {
        this.tenants.push(res);
        this.newTenant = { fullName: '', email: '' };
      },
      error: (err) => console.error('Error adding tenant', err),
    });
  }

  startEditTenant(tenant: Tenant) {
    this.editTenantId = tenant.id;
    this.editTenant = { fullName: tenant.fullName, email: tenant.email };
  }

  updateTenant() {
    if (this.editTenantId == null) return;

    this.api.put<Tenant>(`tenants/${this.editTenantId}`, this.editTenant).subscribe({
      next: (res) => {
        const index = this.tenants.findIndex((t) => t.id === res.id);
        if (index > -1) this.tenants[index] = res;
        this.cancelEditTenant();
      },
      error: (err) => console.error('Error updating tenant', err),
    });
  }

  cancelEditTenant() {
    this.editTenantId = null;
    this.editTenant = {};
  }

  deleteTenant(tenant: Tenant) {
    if (!confirm(`Delete tenant "${tenant.fullName}"?`)) return;

    this.api.delete(`tenants/${tenant.id}`).subscribe({
      next: () => (this.tenants = this.tenants.filter((t) => t.id !== tenant.id)),
      error: (err) => console.error('Error deleting tenant', err),
    });
  }

  // ---------- BILLS ----------
  loadBills() {
    this.api.get<Bill[]>('bills').subscribe({
      next: (res) => (this.bills = res),
      error: (err) => console.error('Error loading bills', err),
    });
  }

  addBill() {
    if (
      !this.newBill.tenantId ||
      !this.newBill.description ||
      !this.newBill.amount ||
      !this.newBill.dueDate
    )
      return;

    this.api.post<Bill>('bills', this.newBill).subscribe({
      next: (res) => {
        this.bills.push(res);
        this.newBill = { tenantId: 0, description: '', amount: 0, dueDate: '', status: 'unpaid' };
      },
      error: (err) => console.error('Error adding bill', err),
    });
  }

  startEditBill(bill: Bill) {
    this.editBillId = bill.id;
    this.editBill = { ...bill };
  }

  updateBill() {
    if (this.editBillId == null) return;

    this.api.put<Bill>(`bills/${this.editBillId}`, this.editBill).subscribe({
      next: (res) => {
        const index = this.bills.findIndex((b) => b.id === res.id);
        if (index > -1) this.bills[index] = res;
        this.cancelEditBill();
      },
      error: (err) => console.error('Error updating bill', err),
    });
  }

  cancelEditBill() {
    this.editBillId = null;
    this.editBill = {};
  }

  deleteBill(bill: Bill) {
    if (!confirm(`Delete bill "${bill.description}"?`)) return;

    this.api.delete(`bills/${bill.id}`).subscribe({
      next: () => (this.bills = this.bills.filter((b) => b.id !== bill.id)),
      error: (err) => console.error('Error deleting bill', err),
    });
  }

  // ---------- ISSUES ----------
  loadIssues() {
    this.api.get<Issue[]>('issues').subscribe({
      next: (res) => (this.issues = res),
      error: (err) => console.error('Error loading issues', err),
    });
  }

  resolveIssue(issue: Issue) {
    this.api.put<Issue>(`issues/${issue.id}`, { ...issue, status: 'resolved' }).subscribe({
      next: (res) => {
        const index = this.issues.findIndex((i) => i.id === res.id);
        if (index > -1) this.issues[index] = res;
      },
      error: (err) => console.error('Error resolving issue', err),
    });
  }

  // ---------- LOGOUT ----------
  logout() {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}
