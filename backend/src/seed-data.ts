import type { Book, Loan, User } from './types.js';

export const users: User[] = [
  { id: 'user-librarian', name: 'Avery Brooks', role: 'LIBRARIAN' },
  { id: 'user-member-1', name: 'Maya Patel', role: 'MEMBER' },
  { id: 'user-member-2', name: 'Noah Chen', role: 'MEMBER' }
];

export const books: Book[] = [
  { id: 'book-1', title: 'The Quiet Harbor', author: 'Elena Vale', totalCopies: 3 },
  { id: 'book-2', title: 'Orbit of Ash', author: 'D. R. Morrow', totalCopies: 1 },
  { id: 'book-3', title: 'Maps for Lost Days', author: 'June Arlen', totalCopies: 2 },
  { id: 'book-4', title: 'The Glass Garden', author: 'Sofia Renn', totalCopies: 4 },
  { id: 'book-5', title: 'A Small History of Rain', author: 'Ishan Bell', totalCopies: 1 },
  { id: 'book-6', title: 'Signal & Shore', author: 'Talia Winters', totalCopies: 2 },
  { id: 'book-7', title: 'The Paper Astronomer', author: 'K. L. Finch', totalCopies: 3 },
  { id: 'book-8', title: 'Under Copper Skies', author: 'Mina Reyes', totalCopies: 1 },
  { id: 'book-9', title: 'Field Notes on Wonder', author: 'Ravi Sen', totalCopies: 2 },
  { id: 'book-10', title: 'When the River Sleeps', author: 'Ada North', totalCopies: 3 }
];

// Includes one deliberately overdue loan so the UI can demonstrate the marker.
export const loans: Loan[] = [
  {
    id: 'loan-seed-1', bookId: 'book-8', memberId: 'user-member-2',
    borrowedAt: '2026-11-01T10:00:00.000Z', dueDate: '2026-11-15T10:00:00.000Z', returnedAt: null
  }
];
