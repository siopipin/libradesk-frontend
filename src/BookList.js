import { Link } from 'react-router-dom';
import styles from './BookList.module.css';

/**
 * Daftar buku — judul menaut ke halaman detail.
 */
function BookList({ books }) {
  if (!books.length) {
    return <p className={styles.empty}>Tidak ada buku yang cocok.</p>;
  }

  return (
    <ul className={styles.list}>
      {books.map((book) => (
        <li key={book.id} className={styles.item}>
          <Link className={styles.title} to={`/katalog/${book.id}`}>
            {book.title}
          </Link>
          <span className={styles.author}>{book.author}</span>
        </li>
      ))}
    </ul>
  );
}

export default BookList;
