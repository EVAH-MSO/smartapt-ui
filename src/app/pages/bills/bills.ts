import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../core/api.service';

interface Bill {
  id: number;
  tenantId?: number;
  description: string;
  amount: number;
  dueDate: string;
  status: 'unpaid' | 'paid';
}

@Component({
  selector: 'app-bills',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './bills.html',
  styleUrls: ['./bills.scss'],
})
export class Bills implements OnInit {
  bills: Bill[] = [];

  constructor(private api: ApiService) {}

  ngOnInit() {
    this.loadBills();
  }

  loadBills() {
    this.api.get<Bill[]>('bills').subscribe((res) => (this.bills = res));
  }

  markAsPaid(bill: Bill) {
    if (!confirm(`Mark bill #${bill.id} as paid?`)) return;
    this.api.put<Bill>(`bills/${bill.id}`, { ...bill, status: 'paid' }).subscribe((res) => {
      const index = this.bills.findIndex((b) => b.id === res.id);
      this.bills[index] = res;
    });
  }

  deleteBill(bill: Bill) {
    if (!confirm(`Delete bill #${bill.id}?`)) return;
    this.api.delete(`bills/${bill.id}`).subscribe(() => {
      this.bills = this.bills.filter((b) => b.id !== bill.id);
    });
  }
}
