import { Link, useParams } from 'react-router-dom';
import Panel from '../Panel';
import { findBookById } from '../mockBooks';
import styles from './BookDetailPage.module.css';

/**
 * Detail buku dari param URL (data mock).
 */
function BookDetailPage() {
  const { bookId } = useParams();
  const book = findBookById(bookId);

  if (!book) {
    return (
      <Panel title="Buku tidak ditemukan">
        <p>Id <code>{bookId}</code> tidak ada di data mock.</p>
        <p>
          <Link to="/katalog">Kembali ke katalog</Link>
        </p>
      </Panel>
    );
  }

  return (
    <Panel title={book.title}>
      <p className={styles.meta}>
        <span className={styles.label}>Penulis</span> {book.author}
      </p>
      <p className={styles.synopsis}>{book.synopsis}</p>
      <p>
        <Link to="/katalog">← Katalog</Link>
      </p>
    </Panel>
  );
}

export default BookDetailPage;
