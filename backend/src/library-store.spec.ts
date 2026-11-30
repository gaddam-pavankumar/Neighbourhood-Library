import assert from 'node:assert/strict';
import test from 'node:test';
import { LibraryError, LibraryStore } from './library-store.js';

function store(): LibraryStore { const result = new LibraryStore(); result.reset(); return result; }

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
