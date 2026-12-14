import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import RecentPosts from "./components/RecentPosts";
import FeaturedWorks from "./components/FeaturedWorks";
import Footer from "./components/Footer";
import "./App.css";
const App = () => {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <RecentPosts />
        <FeaturedWorks />
      </main>
      <Footer/>
    </>
  );
};

export default App;
