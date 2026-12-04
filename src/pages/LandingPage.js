import { Link } from 'react-router-dom';
import styles from './LandingPage.module.css';

/**
 * Landing publik singkat (P1).
 */
function LandingPage() {
  return (
    <section className={styles.hero}>
      <h1>LibraDesk</h1>
      <p>
        Perpustakaan digital kampus—jelajahi katalog mock dulu; API dan
        autentikasi menyusul di bab-bab berikutnya.
      </p>
      <p className={styles.actions}>
        <Link to="/katalog">Lihat katalog</Link>
        <Link to="/login">Kerangka login</Link>
      </p>
    </section>
  );
}

export default LandingPage;
