/**
 * Komponen sapaan — teks dari props (Bab 5).
 */
function Welcome({ title, tagline }) {
  return (
    <header className="App-header">
      <h1>{title}</h1>
      <p>{tagline}</p>
    </header>
  );
}

export default Welcome;
