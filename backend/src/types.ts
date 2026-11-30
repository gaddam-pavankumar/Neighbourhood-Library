export type Role = 'MEMBER' | 'LIBRARIAN';

export interface User {
  id: string;
  name: string;
  role: Role;
}

export interface Book {
  id: string;
  title: string;
  author: string;
  totalCopies: number;
}

export interface Loan {
  id: string;
  bookId: string;
  memberId: string;
  borrowedAt: string;
  dueDate: string;
  returnedAt: string | null;
}

export interface LoanView extends Loan {
  book: Pick<Book, 'id' | 'title' | 'author'>;
  member: Pick<User, 'id' | 'name'>;
  overdue: boolean;
}
