# Library Management System

A small full-stack library app for the Software Engineer Intern assignment. It uses an Angular TypeScript frontend and an Express TypeScript backend, with a seeded in-memory data store so there is no database setup.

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

## AI usage note

I used OpenAI Codex to help scaffold the project structure, draft implementation code, and create focused tests. I reviewed and adapted the output. For example, I rejected adding real authentication because the brief explicitly makes it out of scope; the app instead uses the required mock-user dropdown and enforces the selected role through the available UI flows.
