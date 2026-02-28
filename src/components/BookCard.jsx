import './BookCard.css';

function BookCard({ book }) {
    return (
        <div className="book-card">
            <div className="book-image-wrapper">
                <img
                    src={book.image_url}
                    alt={book.title}
                    className="book-image"
                    onError={(e) => {
                        e.target.src = 'https://via.placeholder.com/200x280?text=No+Image';
                    }}
                />
            </div>
            <div className="book-info">
                <h3 className="book-title">{book.title}</h3>
                <p className="book-author">by {book.author}</p>
                <p className="book-price">${Number(book.price).toFixed(2)}</p>
            </div>
        </div>
    );
}

export default BookCard;
