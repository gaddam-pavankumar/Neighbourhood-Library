export type Role = 'MEMBER' | 'LIBRARIAN';
export interface User { id: string; name: string; role: Role; }
export interface Book { id: string; title: string; author: string; totalCopies: number; availableCopies: number; }
export interface Loan { id: string; dueDate: string; borrowedAt: string; returnedAt: string | null; overdue: boolean; book: { id: string; title: string; author: string }; member: { id: string; name: string }; }
