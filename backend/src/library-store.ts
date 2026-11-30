import { books as seededBooks, loans as seededLoans, users as seededUsers } from './seed-data.js';
import type { Book, Loan, LoanView, User } from './types.js';

const LOAN_PERIOD_DAYS = 14;
const MAX_ACTIVE_LOANS = 3;

export class LibraryStore {
  private users: User[] = [];
  private books: Book[] = [];
  private loans: Loan[] = [];

  reset(): void {
    this.users = structuredClone(seededUsers);
    this.books = structuredClone(seededBooks);
    this.loans = structuredClone(seededLoans);
  }

  getUsers(): User[] { return structuredClone(this.users); }

  getBooks(query = ''): Array<Book & { availableCopies: number }> {
    const needle = query.trim().toLowerCase();
    return this.books
      .filter((book) => !needle || `${book.title} ${book.author}`.toLowerCase().includes(needle))
      .map((book) => ({ ...book, availableCopies: book.totalCopies - this.activeLoansForBook(book.id).length }));
  }

  getLoans(memberId?: string): LoanView[] {
    return this.loans
      .filter((loan) => loan.returnedAt === null && (!memberId || loan.memberId === memberId))
      .map((loan) => this.toLoanView(loan));
  }

  borrow(bookId: string, memberId: string, now = new Date()): LoanView {
    const member = this.users.find((user) => user.id === memberId && user.role === 'MEMBER');
    if (!member) throw new LibraryError(400, 'Only a valid member can borrow books.');
    const book = this.books.find((candidate) => candidate.id === bookId);
    if (!book) throw new LibraryError(404, 'Book not found.');
    if (this.activeLoansForMember(memberId).length >= MAX_ACTIVE_LOANS) {
      throw new LibraryError(409, `Borrowing limit reached: a member may have at most ${MAX_ACTIVE_LOANS} active loans.`);
    }
    if (this.activeLoansForBook(bookId).length >= book.totalCopies) {
      throw new LibraryError(409, 'This book is no longer available.');
    }
    const borrowedAt = now.toISOString();
    const due = new Date(now);
    due.setUTCDate(due.getUTCDate() + LOAN_PERIOD_DAYS);
    const loan: Loan = { id: crypto.randomUUID(), bookId, memberId, borrowedAt, dueDate: due.toISOString(), returnedAt: null };
    this.loans.push(loan);
    return this.toLoanView(loan);
  }

  returnLoan(loanId: string, now = new Date()): LoanView {
    const loan = this.loans.find((candidate) => candidate.id === loanId);
    if (!loan) throw new LibraryError(404, 'Loan not found.');
    if (loan.returnedAt) throw new LibraryError(409, 'This loan has already been returned.');
    loan.returnedAt = now.toISOString();
    return this.toLoanView(loan);
  }

  private activeLoansForBook(bookId: string): Loan[] { return this.loans.filter((loan) => loan.bookId === bookId && !loan.returnedAt); }
  private activeLoansForMember(memberId: string): Loan[] { return this.loans.filter((loan) => loan.memberId === memberId && !loan.returnedAt); }
  private toLoanView(loan: Loan): LoanView {
    const book = this.books.find((item) => item.id === loan.bookId)!;
    const member = this.users.find((item) => item.id === loan.memberId)!;
    return { ...loan, book: { id: book.id, title: book.title, author: book.author }, member: { id: member.id, name: member.name }, overdue: !loan.returnedAt && new Date(loan.dueDate) < new Date() };
  }
}

export class LibraryError extends Error {
  constructor(public status: number, message: string) { super(message); }
}
