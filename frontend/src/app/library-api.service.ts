import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { type Book, type Loan, type User } from './models';

@Injectable({ providedIn: 'root' })
export class LibraryApiService {
  constructor(private http: HttpClient) {}
  users() { return this.http.get<User[]>('/api/users'); }
  books(search = '') { return this.http.get<Book[]>('/api/books', { params: search ? { search } : {} }); }
  loans(memberId?: string) { return this.http.get<Loan[]>('/api/loans', { params: memberId ? { memberId } : {} }); }
  borrow(bookId: string, memberId: string) { return this.http.post<Loan>('/api/loans', { bookId, memberId }); }
  returnLoan(loanId: string) { return this.http.post<Loan>(`/api/loans/${loanId}/return`, {}); }
}
