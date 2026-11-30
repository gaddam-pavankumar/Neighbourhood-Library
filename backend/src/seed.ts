import { LibraryStore } from './library-store.js';

const store = new LibraryStore();
store.reset();
console.log(`Seed data loaded: ${store.getUsers().length} users and ${store.getBooks().length} books.`);
console.log('The in-memory data is automatically re-seeded whenever the API starts.');
