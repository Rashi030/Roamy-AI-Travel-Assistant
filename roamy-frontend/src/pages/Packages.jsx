import React from 'react';
import { Helmet } from 'react-helmet-async';
import EnhancedPackagesGrid from '../components/packages/EnhancedPackagesGrid';

const Packages = () => {
  return (
    <>
      <Helmet>
        <title>Travel Packages - Roamy</title>
        <meta name="description" content="Explore our amazing travel packages and find your next adventure" />
      </Helmet>
      <EnhancedPackagesGrid />
    </>
  );
};

export default Packages;





