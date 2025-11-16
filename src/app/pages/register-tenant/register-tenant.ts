import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../core/api.service';

interface Tenant {
  id: number;
  fullName: string;
  email: string;
}

@Component({
  selector: 'app-register-tenant',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './register-tenant.html',
  styleUrls: ['./register-tenant.scss'],
})
export class RegisterTenant implements OnInit {
  tenants: Tenant[] = [];
  newTenant: Partial<Tenant> = {};
  editTenantId: number | null = null;
  editTenant: Partial<Tenant> = {};

  constructor(private api: ApiService) {}

  ngOnInit() {
    this.loadTenants();
  }

  loadTenants() {
    this.api.get<Tenant[]>('tenants').subscribe((res) => (this.tenants = res));
  }

  addTenant() {
    this.api.post<Tenant>('tenants', this.newTenant).subscribe((res) => {
      this.tenants.push(res);
      this.newTenant = {};
    });
  }

  startEditTenant(t: Tenant) {
    this.editTenantId = t.id;
    this.editTenant = { ...t };
  }

  updateTenant() {
    if (this.editTenantId === null) return;
    this.api.put<Tenant>(`tenants/${this.editTenantId}`, this.editTenant).subscribe((res) => {
      const idx = this.tenants.findIndex((t) => t.id === res.id);
      this.tenants[idx] = res;
      this.cancelEditTenant();
    });
  }

  cancelEditTenant() {
    this.editTenantId = null;
    this.editTenant = {};
  }

  deleteTenant(t: Tenant) {
    if (!confirm(`Delete tenant ${t.fullName}?`)) return;
    this.api.delete(`tenants/${t.id}`).subscribe(() => {
      this.tenants = this.tenants.filter((te) => te.id !== t.id);
    });
  }
}
