import React from 'react'
import Navbar from './components/Navbar';
import Hero from "./components/Hero";
import "./App.css";
import Services from './components/Services';
import Download from './components/Download';
import Healthcare from './components/Healthcare';
import Footer from './components/Footer';

const App = () => {
  return (
    <>
    <Navbar/>
    <main>
      <Hero/>
      <Services/>
      <Healthcare/>
      <Download/>
      <Footer/>
    </main>
    </>
  )
}

export default App