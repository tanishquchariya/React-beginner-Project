import { ShoppingCart, Star } from "lucide-react";
import { Link } from "react-router-dom";

const BookCard = ({ book, onAddBook }) => {
  return (
    <div className="book-card">

      <Link
        to={`/books/${book.id}`}
        className="book-content"
      >
        <img
          className="book-image"
          src={book.image}
          alt={book.title}
        />

        <div className="book-info">
          <h2>{book.title}</h2>

          <p>by {book.author}</p>

          <div className="book-rating">
            <Star size={14} color="#f59e0b" fill="#f59e0b" />
            <span>{book.rating}</span>
          </div>

          <p className="book-price">₹{book.price}</p>
        </div>
      </Link>

      <button
        type="button"
        onClick={() => onAddBook(book)}
      >
        <ShoppingCart size={16} />
        Add to Cart
      </button>

    </div>
  );
};

export default BookCard;