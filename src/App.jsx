import React from 'react';
import './index.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Works from './components/Works';
import Connect from './components/Connect';
import Footer from './components/Footer';

const App = () => {
  return (
    <div className="App">
      <Navbar />
      <Hero />
      <Services />
      <Works />
      <Connect />
      <Footer />
    </div>
  );
};

export default App;
