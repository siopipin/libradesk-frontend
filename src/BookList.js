import styles from './BookList.module.css';

/**
 * Daftar buku dari props (hasil filter / state di App).
 */
function BookList({ books }) {
  if (!books.length) {
    return <p className={styles.empty}>Tidak ada buku yang cocok.</p>;
  }

  return (
    <ul className={styles.list}>
      {books.map((book) => (
        <li key={book.id} className={styles.item}>
          <strong>{book.title}</strong>
          <span className={styles.author}>{book.author}</span>
        </li>
      ))}
    </ul>
  );
}

export default BookList;
