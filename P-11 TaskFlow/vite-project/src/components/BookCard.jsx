const BookCard = ({ book, onAddBook }) => {
  return (
    <div className="book-card">

      <h2>{book.title}</h2>

      <p>Author: {book.author}</p>

      <p className="book-price">₹{book.price}</p>

      <p>Category: {book.category}</p>

      <p>Rating: ⭐ {book.rating}</p>

      <button
        type="button"
        onClick={() => onAddBook(book)}
      >
        Add to Cart
      </button>

    </div>
  );
};

export default BookCard;