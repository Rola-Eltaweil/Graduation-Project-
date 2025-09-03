import React from 'react'
import Navbar from '../components/Navbar';
import Header from './Header/Header';
import Service from '../services/Service';
import Instructions from './Instructions/Instructions';
import Footer from '../components/Footer';

const Home = () => {
  return (
    <div>
      <Navbar />
      <Header />
      <Service />
      <Instructions />
      <Footer />
    </div>
  );
}

export default Home
