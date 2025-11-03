import React from 'react';
import { Helmet } from 'react-helmet-async';
import Hero from '../components/home/Hero';
import FeaturedPackages from '../components/home/FeaturedPackages';
import Services from '../components/home/Services';
import Testimonials from '../components/home/Testimonials';
import Stats from '../components/home/Stats';
import CallToAction from '../components/home/CallToAction';

const Home = () => {
  return (
    <>
      <Helmet>
        <title>Roamy - Your Ultimate Travel & E-commerce Destination</title>
        <meta 
          name="description" 
          content="Discover amazing travel packages, book your next adventure, and explore the world with Roamy. Your trusted travel companion for unforgettable experiences." 
        />
        <meta name="keywords" content="travel, tourism, packages, adventure, booking, e-commerce" />
      </Helmet>

      <div className="pt-16 lg:pt-20">
        {/* Hero Section */}
        <Hero />

        {/* Featured Packages */}
        <FeaturedPackages />

        {/* Services */}
        <Services />

        {/* Stats */}
        <Stats />

        {/* Testimonials */}
        <Testimonials />

        {/* Call to Action */}
        <CallToAction />
      </div>
    </>
  );
};

export default Home;








