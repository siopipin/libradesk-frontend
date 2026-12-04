import { useState } from 'react';
import './App.css';
import Welcome from './Welcome';
import Panel from './Panel';
import BookList from './BookList';
import AddBookForm from './AddBookForm';
import { INITIAL_BOOKS } from './mockBooks';

/**
 * Root UI — state katalog mock (cari + tambah buku).
 */
function App() {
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
    setBooks((prev) => [...prev, { ...book, id: Date.now() }]);
  }

  return (
    <div className="App">
      <Welcome
        title="LibraDesk"
        tagline="Perpustakaan digital — frontend siap dikembangkan per bab."
      />
      <main className="App-main">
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
      </main>
    </div>
  );
}

export default App;
