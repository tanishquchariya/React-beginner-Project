import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Star, ShoppingCart, Minus, Plus } from "lucide-react";
import booksData from "../data/booksData";

const BookDetails = ({ onAddBook }) => {
  // Local quantity state
  const [quantity, setQuantity] = useState(1);

  // Retrieve book ID from URL
  const { id } = useParams();

  // Find selected book
  const selectedBook = booksData.find(
    (item) => item.id === Number(id)
  );

  // Handle invalid book IDs
  if (!selectedBook) {
    return (
      <div className="book-not-found">
        <h2>Book not found</h2>
        <Link to="/books">Back to Books</Link>
      </div>
    );
  }

  return (
    <div className="book-details-container">

      {/* Breadcrumb navigation */}
      <div className="breadcrumb">
        <Link to="/">Home</Link>
        <span>/</span>
        <Link to="/books">Books</Link>
        <span>/</span>
        <span>{selectedBook.title}</span>
      </div>

      <div className="book-details-content">

        {/* Book image */}
        <div className="book-details-image">
          <img
            src={selectedBook.image}
            alt={selectedBook.title}
          />
        </div>

        {/* Book information */}
        <div className="book-details-info">

          <p className="details-category">
            {selectedBook.category}
          </p>

          <h1>{selectedBook.title}</h1>

          <p className="details-author">
            by {selectedBook.author}
          </p>

          <div className="book-rating">
            <Star size={18} color="#f59e0b" fill="#f59e0b" />
            <span>{selectedBook.rating} / 5</span>
          </div>

          <p className="book-price">
            ₹{selectedBook.price}
          </p>

          {/* Quantity selection */}
          <h3>Quantity</h3>

          <div className="quantity-controls">

            <button
              type="button"
              aria-label="Decrease quantity"
              disabled={quantity === 1}
              onClick={() =>
                setQuantity((prev) => prev - 1)
              }
            >
              <Minus size={16} />
            </button>

            <span>{quantity}</span>

            <button
              type="button"
              aria-label="Increase quantity"
              onClick={() =>
                setQuantity((prev) => prev + 1)
              }
            >
              <Plus size={16} />
            </button>

          </div>

          {/* Calculated price */}
          <p className="details-total">
            Total: ₹{selectedBook.price * quantity}
          </p>

          {/* Add selected quantity to cart */}
          <button
            type="button"
            className="details-add-btn"
            onClick={() =>
              onAddBook(selectedBook, quantity)
            }
          >
            <ShoppingCart size={20} />
            Add to Cart
          </button>

        </div>
      </div>
    </div>
  );
};

export default BookDetails;