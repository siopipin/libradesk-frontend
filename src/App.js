import './App.css';
import Welcome from './Welcome';
import Panel from './Panel';

/**
 * Root UI LibraDesk — props + children (Bab 5).
 */
function App() {
  return (
    <div className="App">
      <Welcome
        title="LibraDesk"
        tagline="Perpustakaan digital — frontend siap dikembangkan per bab."
      />
      <main className="App-main">
        <Panel title="Katalog (mock)">
          <p>Daftar buku akan muncul di sini pada bab berikutnya.</p>
          <p>Panel ini memakai children + CSS Modules.</p>
        </Panel>
      </main>
    </div>
  );
}

export default App;
