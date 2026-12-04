import { useState } from 'react';
import Panel from '../Panel';
import BookList from '../BookList';
import AddBookForm from '../AddBookForm';
import { INITIAL_BOOKS } from '../mockBooks';

/**
 * Katalog mock: cari, tambah lokal, daftar dengan tautan detail.
 */
function CatalogPage() {
  const [books, setBooks] = useState(INITIAL_BOOKS);
  const [query, setQuery] = useState('');

  const filtered = books.filter((book) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      book.title.toLowerCase().includes(q) ||
      book.author.toLowerCase().includes(q)
    );
  });

  function handleAddBook(book) {
    setBooks((prev) => [
      ...prev,
      { ...book, id: Date.now(), synopsis: 'Ditambah dari form mock.' },
    ]);
  }

  return (
    <Panel title="Katalog (mock)">
      <label className="App-search">
        Cari buku
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Judul atau penulis"
        />
      </label>
      <AddBookForm onAdd={handleAddBook} />
      <BookList books={filtered} />
    </Panel>
  );
}

export default CatalogPage;
