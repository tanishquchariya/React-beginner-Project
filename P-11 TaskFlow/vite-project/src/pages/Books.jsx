import booksData from "../data/booksData";
import BookCard from "../components/BookCard";
import { useState } from "react";

const Books = ({ searchValue, onAddBook }) => {

  // Local state for category and sorting
  const [category, setCategory] = useState("All");
  const [sortBy, setSortBy] = useState("default");

  // STEP 1: Filter books
  const filteredBooks = booksData.filter((item) => {

    const matchesSearch =
      item.title.toLowerCase().includes(searchValue.toLowerCase()) ||
      item.author.toLowerCase().includes(searchValue.toLowerCase());

    const matchesCategory =
      category === "All" || item.category === category;

    return matchesSearch && matchesCategory;
  });

  // STEP 2: Copy the filtered array
  const sortedBooks = [...filteredBooks];

  // STEP 3: Apply sorting
  if (sortBy === "price-low") {
    sortedBooks.sort((a, b) => a.price - b.price);

  } else if (sortBy === "price-high") {
    sortedBooks.sort((a, b) => b.price - a.price);

  } else if (sortBy === "rating") {
    sortedBooks.sort((a, b) => b.rating - a.rating);

  } else if (sortBy === "name") {
    sortedBooks.sort((a, b) => a.title.localeCompare(b.title));
  }

  // STEP 4: Render the UI
  return (
    <div className="books-container">
      <h1>Explore Our Books</h1>

      <div className="books-filters">

        {/* Category filter */}
        <select
          value={category}
          onChange={(event) =>
            setCategory(event.target.value)
          }
        >
          <option value="All">All Categories</option>
          <option value="Fiction">Fiction</option>
          <option value="Self Help">Self Help</option>
          <option value="Tech">Tech</option>
          <option value="History">History</option>
          <option value="Business">Business</option>
          <option value="Kids">Kids</option>
        </select>

        {/* Sorting filter */}
        <select
          value={sortBy}
          onChange={(event) =>
            setSortBy(event.target.value)
          }
        >
          <option value="default">Default Sorting</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
          <option value="rating">Highest Rating</option>
          <option value="name">Name: A-Z</option>
        </select>

      </div>

      {/* Display matching books */}
      <div className="books-grid">

        {sortedBooks.length === 0 ? (
          <p className="no-results">No books found</p>
        ) : 
        (
          sortedBooks.map((item) => (
            <BookCard
              key={item.id}
              book={item}
              onAddBook={onAddBook}
            />
          ))
        )}

      </div>
    </div>
  );
};

export default Books;