import { useState } from "react";
import Navbar from "./components/Navbar";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Books from "./pages/Books";
import Cart from "./pages/Cart";
import Footer from "./components/Footer";
import BookDetails from "./pages/BookDetails";
import Register from "./pages/Register";
import Login from "./pages/Login";
import "./App.css";

const App = () => {
  // Search state
  const [search, setSearch] = useState("");

  // Shopping cart state
  const [cart, setCart] = useState([]);

  // Function to add a selected book to the cart
  const addToCart = (selectedBook, quantityToAdd = 1) => {
    setCart((prevCart) => {
      // Step 1: Find whether the selected book already exists
      const existingBook = prevCart.find((item) => item.id === selectedBook.id);

      // Step 2: If the book already exists
      if (existingBook) {
        return prevCart.map((item) => {
          // Check whether this is the selected book
          if (item.id === selectedBook.id) {
            // Copy the object and increase its quantity
            return {
              ...item,
              quantity: item.quantity + quantityToAdd,
            };
          } else {
            // Return other books without any changes
            return item;
          }
        });
      } else {
        // Step 3: Add a new book with quantity 1
        return [...prevCart, { ...selectedBook, quantity: quantityToAdd}];
      }
    });
  };
  const totalCartQuantity = cart.reduce(
    (total, item) => total + item.quantity,
    0,
  );
  const increaseQuantity = (bookId) => {
    setCart((prevCart) => {
      return prevCart.map((item) => {
        if (item.id === bookId) {
          return {
            ...item,
            quantity: item.quantity + 1,
          };
        } else {
          return item;
        }
      });
    });
  };
  const decreaseQuantity = (bookId) => {
    setCart((prevCart) => {
      return prevCart.map((item) => {
        if (item.id === bookId && item.quantity > 1) {
          return {
            ...item,
            quantity: item.quantity - 1,
          };
        } else {
          return item;
        }
      });
    });
  };
  const removeFromCart = (bookId) => {
    setCart((prevCart) => {
      return prevCart.filter((item) => item.id !== bookId);
    });
  };
  const clearCart = () => {
    setCart([]);
  };
  return (
    <div>
      <Navbar
        searchValue={search}
        onSearchChange={setSearch}
        cartCount={totalCartQuantity}
      />

      <Routes>
        <Route path="/" element={<Home onAddBook={addToCart} />} />

        <Route
          path="/books"
          element={<Books searchValue={search} onAddBook={addToCart} />}
        />
        <Route
          path="/cart"
          element={
            <Cart
              cartItems={cart}
              onIncrease={increaseQuantity}
              onDecrease={decreaseQuantity}
              onRemove={removeFromCart}
              onClear={clearCart}
            />
          }
        />
        <Route
          path="/books/:id"
          element={<BookDetails onAddBook={addToCart} />}
        />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
      </Routes>
      <Footer />
    </div>
  );
};

export default App;