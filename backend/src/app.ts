import cors from 'cors';
import express, { type NextFunction, type Request, type Response } from 'express';
import { LibraryError, LibraryStore } from './library-store.js';

export function createApp(store = new LibraryStore()) {
  if (store.getUsers().length === 0) store.reset();
  const app = express();
  app.use(cors());
  app.use(express.json());

  app.get('/api/health', (_req, res) => res.json({ ok: true }));
  app.get('/api/users', (_req, res) => res.json(store.getUsers()));
  app.get('/api/books', (req, res) => res.json(store.getBooks(String(req.query.search ?? ''))));
  app.get('/api/loans', (req, res) => res.json(store.getLoans(req.query.memberId ? String(req.query.memberId) : undefined)));
  app.post('/api/loans', (req, res) => {
    const { bookId, memberId } = req.body ?? {};
    if (typeof bookId !== 'string' || typeof memberId !== 'string') throw new LibraryError(400, 'bookId and memberId are required.');
    res.status(201).json(store.borrow(bookId, memberId));
  });
  app.post('/api/loans/:loanId/return', (req, res) => res.json(store.returnLoan(req.params.loanId)));
  app.use((error: unknown, _req: Request, res: Response, _next: NextFunction) => {
    if (error instanceof LibraryError) return res.status(error.status).json({ message: error.message });
    console.error(error);
    return res.status(500).json({ message: 'Unexpected server error.' });
  });
  return app;
}
