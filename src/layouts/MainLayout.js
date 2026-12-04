import { NavLink, Outlet } from 'react-router-dom';
import styles from './MainLayout.module.css';

/**
 * Kerangka bersama: navigasi + Outlet untuk halaman anak.
 */
function MainLayout() {
  return (
    <div className={styles.shell}>
      <header className={styles.header}>
        <p className={styles.brand}>LibraDesk</p>
        <nav className={styles.nav} aria-label="Utama">
          <NavLink to="/" end className={navClass}>
            Beranda
          </NavLink>
          <NavLink to="/katalog" className={navClass}>
            Katalog
          </NavLink>
          <NavLink to="/login" className={navClass}>
            Login
          </NavLink>
        </nav>
      </header>
      <main className={styles.main}>
        <Outlet />
      </main>
    </div>
  );
}

function navClass({ isActive }) {
  return isActive ? `${styles.link} ${styles.active}` : styles.link;
}

export default MainLayout;
