# Library Management System

A small full-stack library app . It uses an Angular TypeScript frontend and an Express TypeScript backend, with a seeded in-memory data store so there is no database setup.

## Run locally

Prerequisite: Node.js 20+.

```bash
npm run install:all
npm run seed
```

Use two terminals:

```bash
npm run dev:backend
npm run dev:frontend
```

Open `http://localhost:4200`. The frontend proxies API calls to the backend at `http://localhost:3000`.

Run the backend rules tests with:

```bash
npm test
```

The test suite verifies the seed data, title and author search, available-copy counts, 14-day due dates, three-loan limit, unavailable-copy rejection, returns, re-borrowing, and overdue loan details.

## Deploy the frontend to Vercel

Set the Vercel project's **Root Directory** to `frontend`. The Vercel configuration there builds the Angular app, publishes `dist/library-web/browser`, forwards `/api/*` requests to the Render backend, and rewrites client-side routes to the app. Redeploy after changing the Root Directory or adding the configuration.

## Mock users

- Avery Brooks - librarian
- Maya Patel - member
- Noah Chen - member

All seed names and book details are fictional. No real personal data is included.

## Data model

- **User**: `id`, `name`, `role` (`MEMBER` or `LIBRARIAN`)
- **Book**: `id`, `title`, `author`, `totalCopies`; availability is calculated from active loans
- **Loan**: `id`, `bookId`, `memberId`, `borrowedAt`, `dueDate`, `returnedAt`

The seed contains 10 books, one librarian, two members, and an active overdue loan. The in-memory store resets when the backend restarts.

## API

| Endpoint | Purpose |
| --- | --- |
| `GET /api/users` | Mock users for the role picker |
| `GET /api/books?search=` | Catalogue with computed `availableCopies` |
| `GET /api/loans?memberId=` | Active loans, optionally for a member |
| `POST /api/loans` | Borrow a book: `{ bookId, memberId }` |
| `POST /api/loans/:loanId/return` | Mark an active loan returned |

The backend, not the UI, enforces a 14-day due date, a maximum of three active loans per member, and copy availability. It also handles concurrent requests safely within its single in-memory process because the availability check and loan insertion are synchronous and atomic.

## Requirement coverage

- Members can browse/search the catalogue, see availability, borrow books, view their own active loans, and return them.
- Librarians see every active loan with member, book, due date, and overdue status, and can mark any loan returned.
- The Angular UI only presents the relevant member or librarian experience after selection in the mock-user dropdown.

## AI usage note

I used ChatGPT to help scaffold the project structure, draft implementation code, and create focused tests. I reviewed and adapted the output. For example, I rejected adding real authentication because the brief explicitly makes it out of scope; the app instead uses the required mock-user dropdown and enforces the selected role through the available UI flows.
