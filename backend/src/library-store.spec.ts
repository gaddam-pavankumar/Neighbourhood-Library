import assert from 'node:assert/strict';
import test from 'node:test';
import { LibraryError, LibraryStore } from './library-store.js';

function store(): LibraryStore { const result = new LibraryStore(); result.reset(); return result; }

test('loads the required fake seed catalogue and mock users', () => {
  const result = store();
  assert.equal(result.getBooks().length, 10);
  assert.equal(result.getUsers().filter((user) => user.role === 'LIBRARIAN').length, 1);
  assert.equal(result.getUsers().filter((user) => user.role === 'MEMBER').length, 2);
  assert.equal(result.getBooks().filter((book) => book.totalCopies === 1).length, 3);
});

test('searches catalogue titles and authors and reports live availability', () => {
  const result = store();
  assert.deepEqual(result.getBooks('quiet').map((book) => book.id), ['book-1']);
  assert.deepEqual(result.getBooks('elena vale').map((book) => book.id), ['book-1']);
  const checkedOutBook = result.getBooks().find((book) => book.id === 'book-8');
  assert.equal(checkedOutBook?.availableCopies, 0);
});

test('creates a loan due exactly 14 days after borrowing', () => {
  const result = store().borrow('book-1', 'user-member-1', new Date('2026-01-10T12:00:00.000Z'));
  assert.equal(result.dueDate, '2026-01-24T12:00:00.000Z');
});

test('prevents a fourth active loan for a member', () => {
  const result = store();
  result.borrow('book-1', 'user-member-1');
  result.borrow('book-3', 'user-member-1');
  result.borrow('book-4', 'user-member-1');
  assert.throws(() => result.borrow('book-6', 'user-member-1'), (error: unknown) => error instanceof LibraryError && error.status === 409);
});

test('prevents lending more than the available copies', () => {
  const result = store();
  result.borrow('book-2', 'user-member-1');
  assert.throws(() => result.borrow('book-2', 'user-member-2'), (error: unknown) => error instanceof LibraryError && error.status === 409);
});

test('returned loan becomes unavailable from active-loan lists', () => {
  const result = store();
  const loan = result.borrow('book-2', 'user-member-1');
  result.returnLoan(loan.id);
  assert.equal(result.getLoans('user-member-1').length, 0);
  assert.equal(result.getBooks().find((book) => book.id === 'book-2')?.availableCopies, 1);
});

test('allows borrowing again after a returned book is available', () => {
  const result = store();
  const firstLoan = result.borrow('book-2', 'user-member-1');
  result.returnLoan(firstLoan.id);
  const secondLoan = result.borrow('book-2', 'user-member-2');
  assert.equal(secondLoan.member.id, 'user-member-2');
  assert.equal(result.getBooks().find((book) => book.id === 'book-2')?.availableCopies, 0);
});

test('exposes seed overdue loans with member and book details', () => {
  const loans = store().getLoans();
  assert.equal(loans.length, 1);
  assert.equal(loans[0].overdue, true);
  assert.equal(loans[0].member.name, 'Noah Chen');
  assert.equal(loans[0].book.title, 'Under Copper Skies');
});
