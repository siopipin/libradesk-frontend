import { useState } from 'react';
import styles from './AddBookForm.module.css';

/**
 * Form terkontrol + validasi klien dasar sebelum menambah buku.
 */
function AddBookForm({ onAdd }) {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [error, setError] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    const t = title.trim();
    const a = author.trim();
    if (!t || !a) {
      setError('Judul dan penulis wajib diisi.');
      return;
    }
    if (t.length < 2) {
      setError('Judul minimal 2 karakter.');
      return;
    }
    setError('');
    onAdd({ title: t, author: a });
    setTitle('');
    setAuthor('');
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <label className={styles.field}>
        Judul
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Mis. Atomic Habits"
        />
      </label>
      <label className={styles.field}>
        Penulis
        <input
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          placeholder="Mis. James Clear"
        />
      </label>
      {error ? <p className={styles.error}>{error}</p> : null}
      <button type="submit">Tambah ke katalog</button>
    </form>
  );
}

export default AddBookForm;
