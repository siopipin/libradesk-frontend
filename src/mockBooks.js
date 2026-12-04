/** Data lokal mock — belum dari API (Bab 9+). */
export const INITIAL_BOOKS = [
  {
    id: 1,
    title: 'Clean Code',
    author: 'Robert C. Martin',
    synopsis: 'Praktik menulis kode yang mudah dibaca dan dirawat.',
  },
  {
    id: 2,
    title: 'Eloquent JavaScript',
    author: 'Marijn Haverbeke',
    synopsis: 'Pengantar JavaScript modern, dari dasar hingga DOM.',
  },
  {
    id: 3,
    title: 'Designing Data-Intensive Applications',
    author: 'Martin Kleppmann',
    synopsis: 'Fondasi sistem data: reliabilitas, skalabilitas, maintainability.',
  },
];

export function findBookById(id) {
  const n = Number(id);
  return INITIAL_BOOKS.find((b) => b.id === n) || null;
}
