import './App.css';
import BookList from './components/BookList';

function App() {
  return (
    <div className="app">
      <header className="app-header">
        <h1 className="app-title">📚 Book Store</h1>
        <p className="app-subtitle">Discover your next great read</p>
      </header>
      <main className="app-main">
        <BookList />
      </main>
      <footer className="app-footer">
        <p>© {new Date().getFullYear()} Book Store</p>
      </footer>
    </div>
  );
}

export default App;
