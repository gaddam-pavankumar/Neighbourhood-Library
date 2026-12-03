import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { LibraryApiService } from './library-api.service';
import { LoanTableComponent } from './loan-table.component';
import { type Book, type Loan, type User } from './models';

@Component({ selector: 'app-root', imports: [CommonModule, FormsModule, LoanTableComponent], template: `
<main class="shell"><header><div><p class="eyebrow">Neighbourhood Library</p><h1>Library desk</h1></div><label class="user-picker">Viewing as<select [(ngModel)]="selectedUserId" (ngModelChange)="onUserChange()"><option value="">Choose a mock user</option><option *ngFor="let user of users" [value]="user.id">{{ user.name }} - {{ user.role | titlecase }}</option></select></label></header>
<p *ngIf="message" class="notice" [class.error]="isError">{{ message }}</p><section *ngIf="!selectedUser" class="empty"><h2>Select a user to begin</h2><p>Members can borrow and return books. Librarians can see and manage every active loan.</p></section>
<ng-container *ngIf="selectedUser?.role === 'MEMBER'"><nav><button [class.active]="memberView === 'catalogue'" (click)="memberView = 'catalogue'">Catalogue</button><button [class.active]="memberView === 'loans'" (click)="memberView = 'loans'">My borrowed books <span>{{ memberLoans.length }}</span></button></nav><section *ngIf="memberView === 'catalogue'" class="panel"><div class="section-heading"><div><h2>Browse catalogue</h2><p>Search by title or author.</p></div><input [(ngModel)]="search" (ngModelChange)="loadBooks()" placeholder="Search books" aria-label="Search books"></div><div class="book-grid"><article *ngFor="let book of books" class="book-card"><h3>{{ book.title }}</h3><p>{{ book.author }}</p><strong [class.unavailable]="book.availableCopies === 0">{{ book.availableCopies }} of {{ book.totalCopies }} available</strong><button [disabled]="book.availableCopies === 0" (click)="borrow(book)">Borrow book</button></article></div></section><section *ngIf="memberView === 'loans'" class="panel"><div class="section-heading"><div><h2>My borrowed books</h2><p>Return a book once it is back at the library.</p></div></div><app-loan-table [loans]="memberLoans" [showMember]="false" (returnLoan)="returnLoan($event)"></app-loan-table></section></ng-container>
<section *ngIf="selectedUser?.role === 'LIBRARIAN'" class="panel"><div class="section-heading"><div><h2>All active loans</h2><p>Manage loans on behalf of every member.</p></div><span class="count">{{ allLoans.length }} active</span></div><app-loan-table [loans]="allLoans" [showMember]="true" (returnLoan)="returnLoan($event)"></app-loan-table></section></main>` })
export class AppComponent implements OnInit {
  users: User[] = []; books: Book[] = []; memberLoans: Loan[] = []; allLoans: Loan[] = []; selectedUserId = ''; memberView: 'catalogue' | 'loans' = 'catalogue'; search = ''; message = ''; isError = false;
  constructor(private api: LibraryApiService) {}
  get selectedUser() { return this.users.find((user) => user.id === this.selectedUserId); }
  ngOnInit() { this.api.users().subscribe({ next: (users) => this.users = users, error: () => this.setMessage('Could not connect to the library API. Please try again later.', true) }); this.loadBooks(); }
  onUserChange() { this.message = ''; this.memberView = 'catalogue'; this.loadLoans(); }
  loadBooks() { this.api.books(this.search).subscribe((books) => this.books = books); }
  loadLoans() { if (!this.selectedUser) return; this.api.loans(this.selectedUser.role === 'MEMBER' ? this.selectedUser.id : undefined).subscribe((loans) => { if (this.selectedUser?.role === 'MEMBER') this.memberLoans = loans; else this.allLoans = loans; }); }
  borrow(book: Book) { if (!this.selectedUser) return; this.api.borrow(book.id, this.selectedUser.id).subscribe({ next: () => { this.setMessage(`“${book.title}” is checked out and due in 14 days.`); this.loadBooks(); this.loadLoans(); }, error: (error) => this.setMessage(error.error?.message ?? 'Unable to borrow this book.', true) }); }
  returnLoan(loanId: string) { this.api.returnLoan(loanId).subscribe({ next: () => { this.setMessage('Book marked as returned.'); this.loadBooks(); this.loadLoans(); }, error: (error) => this.setMessage(error.error?.message ?? 'Unable to return this loan.', true) }); }
  private setMessage(message: string, isError = false) { this.message = message; this.isError = isError; }
}
