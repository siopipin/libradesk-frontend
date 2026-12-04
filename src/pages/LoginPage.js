import { useState } from 'react';
import Panel from '../Panel';
import styles from './LoginPage.module.css';

/**
 * Kerangka login UI saja — JWT menyusul di bab autentikasi.
 */
function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [note, setNote] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    setNote(
      'Form siap. Autentikasi JWT belum dihubungkan—itu materi bab autentikasi nanti.'
    );
  }

  return (
    <Panel title="Login (kerangka)">
      <form className={styles.form} onSubmit={handleSubmit} noValidate>
        <label className={styles.field}>
          Email
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="mahasiswa@kampus.ac.id"
          />
        </label>
        <label className={styles.field}>
          Password
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
          />
        </label>
        <button type="submit">Masuk (mock)</button>
      </form>
      {note ? <p className={styles.note}>{note}</p> : null}
    </Panel>
  );
}

export default LoginPage;
