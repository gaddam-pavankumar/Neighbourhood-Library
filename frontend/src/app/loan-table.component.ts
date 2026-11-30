import { CommonModule, DatePipe } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { type Loan } from './models';

@Component({
  selector: 'app-loan-table', imports: [CommonModule, DatePipe],
  template: `<div *ngIf="loans.length; else noLoans" class="table-wrap"><table><thead><tr><th>Book</th><th *ngIf="showMember">Member</th><th>Due date</th><th>Status</th><th></th></tr></thead><tbody><tr *ngFor="let loan of loans"><td><strong>{{ loan.book.title }}</strong><small>{{ loan.book.author }}</small></td><td *ngIf="showMember">{{ loan.member.name }}</td><td>{{ loan.dueDate | date:'mediumDate' }}</td><td><span class="status" [class.overdue]="loan.overdue">{{ loan.overdue ? 'Overdue' : 'On loan' }}</span></td><td><button class="return" (click)="returnLoan.emit(loan.id)">Mark returned</button></td></tr></tbody></table></div><ng-template #noLoans><div class="empty compact"><h3>No active loans</h3><p>There are no books currently checked out here.</p></div></ng-template>`
})
export class LoanTableComponent { @Input() loans: Loan[] = []; @Input() showMember = false; @Output() returnLoan = new EventEmitter<string>(); }
