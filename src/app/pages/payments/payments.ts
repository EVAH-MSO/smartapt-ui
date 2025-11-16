import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../core/api.service';

interface Payment {
  id: number;
  tenantId: number;
  amount: number;
  date: string;
  billId?: number;
}

@Component({
  selector: 'app-payments',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './payments.html',
  styleUrls: ['./payments.scss'],
})
export class Payments implements OnInit {
  payments: Payment[] = [];
  newPayment: Partial<Payment> = { tenantId: 0, amount: 0, date: '' };

  constructor(private api: ApiService) {}

  ngOnInit() {
    this.loadPayments();
  }

  loadPayments() {
    this.api.get<Payment[]>('payments').subscribe((res) => (this.payments = res));
  }

  addPayment() {
    this.api.post<Payment>('payments', this.newPayment).subscribe((res) => {
      this.payments.push(res);
      this.newPayment = { tenantId: 0, amount: 0, date: '' };
    });
  }
}
