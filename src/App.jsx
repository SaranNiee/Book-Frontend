import './App.css';
import { useState, useEffect } from 'react';

const GENRES = ['All', 'Action', 'Romance', 'Fantasy', 'Horror', 'Mystery', 'Comedy'];

const GENRE_COLORS = {
  Action:  '#ef4444',
  Romance: '#ec4899',
  Fantasy: '#8b5cf6',
  Horror:  '#1f2937',
  Mystery: '#0ea5e9',
  Comedy:  '#f59e0b',
};

function BookCard({ book, index }) {
  const color = GENRE_COLORS[book.genre] || '#6366f1';
  const imgUrl = book.image_url;
  const [imgError, setImgError] = useState(false);

  return (
    <div className="book-card" style={{ '--accent': color, animationDelay: `${index * 0.07}s` }}>
      <div className="book-cover">
        {imgUrl && !imgError ? (
          <img
            src={imgUrl}
            alt={book.title}
            className="cover-img"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="cover-fallback" style={{ background: `linear-gradient(135deg, ${color}cc, ${color}44)` }}>
            <span className="book-icon">📖</span>
          </div>
        )}
        <div className="cover-overlay" />
        {book.genre && <span className="genre-badge">{book.genre}</span>}
      </div>
      <div className="book-info">
        <h3 className="book-title">{book.title}</h3>
        {book.author && <p className="book-author">✍️ {book.author}</p>}
        {book.description && <p className="book-desc">{book.description}</p>}
        {book.price != null && (
          <p className="book-price">${book.price.toFixed(2)}</p>
        )}
      </div>
    </div>
  );
}

function App() {
  const [books, setBooks]     = useState([]);
  const [error, setError]     = useState(null);
  const [loading, setLoading] = useState(true);
  const [search, setSearch]   = useState('');
  const [genre, setGenre]     = useState('All');

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const response = await fetch(
          'https://ominous-palm-tree-r4997546jwxq2q67-5001.app.github.dev/books'
        );
        if (!response.ok) throw new Error('Failed to fetch data');
        const data = await response.json();
        setBooks(data.books);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchBooks();
  }, []);

  const filtered = books.filter(b => {
    const matchSearch = b.title?.toLowerCase().includes(search.toLowerCase()) ||
                        b.author?.toLowerCase().includes(search.toLowerCase());
    const matchGenre  = genre === 'All' || b.genre === genre;
    return matchSearch && matchGenre;
  });

  return (
    <div className="app">
      {/* Floating background orbs */}
      <div className="bg-orb orb1" />
      <div className="bg-orb orb2" />
      <div className="bg-orb orb3" />

      <header className="hero">
        <div className="hero-badge">✨ Anime Collection</div>
        <h1 className="hero-title">
          <span className="gradient-text">Anime</span> Book Library
        </h1>
        <p className="hero-sub">Discover your next favourite manga &amp; light novel</p>

        <div className="search-bar">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            placeholder="Search by title or author…"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          {search && (
            <button className="clear-btn" onClick={() => setSearch('')}>✕</button>
          )}
        </div>

        <div className="genre-chips">
          {GENRES.map(g => (
            <button
              key={g}
              className={`chip ${genre === g ? 'chip-active' : ''}`}
              onClick={() => setGenre(g)}
            >{g}</button>
          ))}
        </div>
      </header>

      <main className="main">
        {loading && (
          <div className="state-box">
            <div className="spinner" />
            <p>Loading books…</p>
          </div>
        )}

        {error && (
          <div className="state-box error-box">
            <span className="state-icon">⚠️</span>
            <p>{error}</p>
          </div>
        )}

        {!loading && !error && filtered.length === 0 && (
          <div className="state-box">
            <span className="state-icon">📭</span>
            <p>No books found. Try a different search.</p>
          </div>
        )}

        {!loading && !error && (
          <>
            <p className="results-count">{filtered.length} book{filtered.length !== 1 ? 's' : ''} found</p>
            <div className="book-grid">
              {filtered.map((b, i) => <BookCard key={b.id} book={b} index={i} />)}
            </div>
          </>
        )}
      </main>

      <footer className="footer">
        <p>Made with <span className="heart">♥</span> for anime lovers • {new Date().getFullYear()}</p>
      </footer>
    </div>
  );
}

export default App;
