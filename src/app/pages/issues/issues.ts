import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../core/api.service';

interface Issue {
  id: number;
  tenantId: number;
  subject: string;
  message: string;
  status: 'open' | 'resolved';
}

@Component({
  selector: 'app-issues',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './issues.html',
  styleUrls: ['./issues.scss'],
})
export class Issues implements OnInit {
  issues: Issue[] = [];
  newIssue: Partial<Issue> = { tenantId: 0, subject: '', message: '' };

  constructor(private api: ApiService) {}

  ngOnInit() {
    this.loadIssues();
  }

  loadIssues() {
    this.api.get<Issue[]>('issues').subscribe((res) => (this.issues = res));
  }

  submitIssue() {
    this.api.post<Issue>('issues', this.newIssue).subscribe((res) => {
      this.issues.push(res);
      this.newIssue = { tenantId: 0, subject: '', message: '' };
    });
  }

  resolveIssue(issue: Issue) {
    this.api.put<Issue>(`issues/${issue.id}`, { ...issue, status: 'resolved' }).subscribe((res) => {
      const idx = this.issues.findIndex((i) => i.id === res.id);
      this.issues[idx] = res;
    });
  }
}
