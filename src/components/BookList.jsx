import { useState, useEffect } from 'react';
import BookCard from './BookCard';
import './BookList.css';

const API_URL = 'https://orange-invention-vw6g4gjw5g6f4wp-5001.app.github.dev/books';

function BookList() {
    const [books, setBooks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchBooks = async () => {
            try {
                setLoading(true);
                setError(null);
                const response = await fetch(API_URL);
                if (!response.ok) {
                    throw new Error(`Failed to fetch books (${response.status})`);
                }
                const data = await response.json();
                setBooks(data.books || []);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchBooks();
    }, []);

    if (loading) {
        return (
            <div className="state-container">
                <div className="spinner" />
                <p>Loading books...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="state-container error">
                <p>⚠️ {error}</p>
            </div>
        );
    }

    if (books.length === 0) {
        return (
            <div className="state-container">
                <p>No books found.</p>
            </div>
        );
    }

    return (
        <div className="book-grid">
            {books.map((book) => (
                <BookCard key={book.id} book={book} />
            ))}
        </div>
    );
}

export default BookList;
