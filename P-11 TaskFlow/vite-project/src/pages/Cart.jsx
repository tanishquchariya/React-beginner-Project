import { Link } from "react-router-dom";

const Cart = ({
  cartItems,
  onIncrease,
  onDecrease,
  onRemove,
  onClear
}) => {

  // Calculate grand total
  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <div className="cart-container">

      <h1>Shopping Cart</h1>

      {cartItems.length === 0 ? (

        <div className="empty-cart">
          <p>Your cart is empty.</p>
          <Link to="/books">Continue Shopping</Link>
        </div>

      ) : (

        <>
          {cartItems.map((item) => (
            <div className="cart-item" key={item.id}>

              <h2>{item.title}</h2>

              <p>Author: {item.author}</p>

              <p>Price: ₹{item.price}</p>

              {/* Quantity controls */}
              <div className="quantity-controls">

                <button
                  type="button"
                  disabled={item.quantity === 1}
                  onClick={() => onDecrease(item.id)}
                >
                  -
                </button>

                <span>{item.quantity}</span>

                <button
                  type="button"
                  onClick={() => onIncrease(item.id)}
                >
                  +
                </button>

              </div>

              <p>Total: ₹{item.price * item.quantity}</p>

              {/* Remove individual book */}
              <button
                type="button"
                className="remove-btn"
                onClick={() => onRemove(item.id)}
              >
                Remove
              </button>

            </div>
          ))}

          {/* Cart summary */}
          <div className="cart-summary">

            <h2>Total Price: ₹{totalPrice}</h2>

            <button
              type="button"
              className="clear-cart-btn"
              onClick={onClear}
            >
              Clear Cart
            </button>

          </div>
        </>

      )}
    </div>
  );
};

export default Cart;