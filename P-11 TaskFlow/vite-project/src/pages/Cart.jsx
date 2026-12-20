import { Link } from "react-router-dom";
import {
  Trash2,
  Minus,
  Plus,
  ShoppingCart,
  ArrowLeft,
  ArrowRight,
} from "lucide-react";

const Cart = ({
  cartItems,
  onIncrease,
  onDecrease,
  onRemove,
  onClear,
}) => {
  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const totalQuantity = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <div className="shopping-cart">

      <h1>Shopping Cart</h1>

      {cartItems.length === 0 ? (
        <div className="empty-cart">
          <ShoppingCart size={65} />

          <h2>Your cart is empty</h2>

          <p>Explore our collection and find your next book.</p>

          <Link to="/books" className="continue-shopping">
            Browse Books
          </Link>
        </div>
      ) : (
        <div className="cart-layout">

          {/* Left side - Cart books */}
          <div className="cart-books">

            {cartItems.map((item) => (
              <div className="cart-book" key={item.id}>

                <Link to={`/books/${item.id}`}>
                  <img
                    src={item.image}
                    alt={item.title}
                    className="cart-book-image"
                  />
                </Link>

                <div className="cart-book-info">
                  <h2>{item.title}</h2>

                  <p>by {item.author}</p>

                  <h3>₹{item.price}</h3>

                  <div className="cart-quantity">
                    <button
                      type="button"
                      disabled={item.quantity === 1}
                      onClick={() => onDecrease(item.id)}
                      aria-label={`Decrease ${item.title} quantity`}
                    >
                      <Minus size={16} />
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      type="button"
                      onClick={() => onIncrease(item.id)}
                      aria-label={`Increase ${item.title} quantity`}
                    >
                      <Plus size={16} />
                    </button>
                  </div>
                </div>

                <div className="cart-book-actions">
                  <h3>₹{item.price * item.quantity}</h3>

                  <button
                    type="button"
                    onClick={() => onRemove(item.id)}
                  >
                    <Trash2 size={16} />
                    Remove
                  </button>
                </div>

              </div>
            ))}

            <div className="cart-bottom">
              <Link to="/books">
                <ArrowLeft size={16} />
                Continue Shopping
              </Link>

              <button type="button" onClick={onClear}>
                <Trash2 size={16} />
                Clear Cart
              </button>
            </div>

          </div>

          {/* Right side - Order summary */}
          <div className="order-summary">

            <h2>Order Summary</h2>

            <div className="summary-row">
              <span>Items</span>
              <span>{totalQuantity}</span>
            </div>

            <div className="summary-row">
              <span>Subtotal</span>
              <span>₹{totalPrice}</span>
            </div>

            <div className="summary-row">
              <span>Delivery</span>
              <span className="free-delivery">FREE</span>
            </div>

            <div className="summary-total">
              <span>Total Amount</span>
              <span>₹{totalPrice}</span>
            </div>

            <button
              type="button"
              className="checkout-btn"
              disabled
            >
              Proceed to Checkout
              <ArrowRight size={18} />
            </button>

          </div>

        </div>
      )}
    </div>
  );
};

export default Cart;