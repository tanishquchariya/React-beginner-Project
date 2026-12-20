import { Link } from "react-router-dom";
import { BookOpen, ArrowRight } from "lucide-react";
import booksData from "../data/booksData";
import BookCard from "../components/BookCard";
import { Heart, Code, Landmark, Briefcase, Users, Truck, ShieldCheck, Star} from "lucide-react";
const categories = [
  { id: 1, name: "Fiction", icon: BookOpen, color: "#2563eb", bg: "#dbeafe" },
  { id: 2, name: "Self Help", icon: Heart, color: "#ea580c", bg: "#ffedd5" },
  { id: 3, name: "Tech", icon: Code, color: "#7c3aed", bg: "#ede9fe" },
  { id: 4, name: "History", icon: Landmark, color: "#15803d", bg: "#dcfce7" },
  { id: 5, name: "Business", icon: Briefcase, color: "#2563eb", bg: "#dbeafe" },
  { id: 6, name: "Kids", icon: Users, color: "#ea580c", bg: "#ffedd5" },
];
const Home = ({ onAddBook }) => {
  const featuredBooks = booksData.slice(0, 6);

  return (
    <div className="home-container">
      {/* Hero Section */}
      <section className="hero-section">
        {/* Left-side content */}
        <div className="hero-content">
          <div className="hero-welcome">
            <BookOpen size={16} />
            Welcome to BookHub
          </div>

          <h1>
            Discover Your Next Favorite <span>Book</span>
          </h1>

          <p>
            Explore a wide collection of books across different genres. Read,
            learn, and get inspired with BookHub.
          </p>

          <div className="hero-buttons">
            <Link to="/books" className="hero-btn">
              <BookOpen size={18} />
              Browse Books
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>

        {/* Right-side image */}
        <div className="hero-image">
          <img
            src="/images/illustrations/hero-books.png"
            alt="Collection of books"
          />
        </div>
      </section>

      {/* Featured Books Section */}
      <section className="featured-section">
        <div className="section-heading">
          <div>
            <h2>Featured Books</h2>
            <p>Handpicked books you'll love.</p>
          </div>

          <Link to="/books" className="view-all">
            View All Books
            <ArrowRight size={16} />
          </Link>
        </div>

        <div className="books-grid">
          {featuredBooks.map((item) => (
            <BookCard key={item.id} book={item} onAddBook={onAddBook} />
          ))}
        </div>
      </section>
      {/* Shop by Categories */}
      <section className="categories-section">
        <div className="section-heading">
          <div>
            <h2>Shop by Categories</h2>
            <p>Find books from your favorite genres.</p>
          </div>
        </div>

        <div className="categories-grid">
          {categories.map((item) => {
            // Get the icon component from the current object
            const CategoryIcon = item.icon;

            return (
              <Link
                key={item.id}
                to={`/books?category=${encodeURIComponent(item.name)}`}
                className="category-card"
              >
                <div
                  className="category-icon"
                  style={{ backgroundColor: item.bg }}
                >
                  <CategoryIcon size={24} color={item.color} />
                </div>

                <span>{item.name}</span>
              </Link>
            );
          })}
        </div>
      </section>
      {/* Benefits Section */}
<section className="benefits-section">

  <div className="benefit-item">
    <Truck size={32} />
    <div>
      <h3>Free Shipping</h3>
      <p>On orders over ₹999</p>
    </div>
  </div>

  <div className="benefit-item">
    <ShieldCheck size={32} />
    <div>
      <h3>Secure Checkout</h3>
      <p>Shop with confidence</p>
    </div>
  </div>

  <div className="benefit-item">
    <Star size={32} />
    <div>
      <h3>Curated Picks</h3>
      <p>Handpicked books for every reader</p>
    </div>
  </div>

</section>
    </div>
  );
};

export default Home;
