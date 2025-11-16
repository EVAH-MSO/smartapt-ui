import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { AdminDashboard } from './pages/admin-dashboard/admin-dashboard';
import { TenantDashboard } from './pages/tenant-dashboard/tenant-dashboard';
import { RegisterTenant } from './pages/register-tenant/register-tenant';
import { Bills } from './pages/bills/bills';
import { Payments } from './pages/payments/payments';
import { Issues } from './pages/issues/issues';

import { AuthGuard } from './core/auth.guard';
import { AdminGuard } from './core/admin.guard';
import { TenantGuard } from './core/tenant.guard';

export const routes: Routes = [
  // Default
  { path: '', redirectTo: 'login', pathMatch: 'full' },

  // Public
  { path: 'login', component: Login },

  // Admin Section (dashboard with child routes)
  {
    path: 'admin',
    component: AdminDashboard,
    canActivate: [AdminGuard],
    children: [
      { path: '', redirectTo: 'register-tenant', pathMatch: 'full' },
      { path: 'register-tenant', component: RegisterTenant, canActivate: [AdminGuard] },
      { path: 'bills', component: Bills, canActivate: [AdminGuard] },
      { path: 'payments', component: Payments, canActivate: [AdminGuard] },
      { path: 'issues', component: Issues, canActivate: [AdminGuard] },
    ],
  },

  // Tenant Section (dashboard with child routes)
  {
    path: 'tenant',
    component: TenantDashboard,
    canActivate: [TenantGuard],
    children: [
      { path: '', redirectTo: 'bills', pathMatch: 'full' },
      { path: 'bills', component: Bills, canActivate: [AuthGuard] },
      { path: 'payments', component: Payments, canActivate: [AuthGuard] },
      { path: 'issues', component: Issues, canActivate: [AuthGuard] },
    ],
  },

  // Fallback
  { path: '**', redirectTo: 'login' },
];
