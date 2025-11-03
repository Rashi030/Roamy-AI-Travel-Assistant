import React, { createContext, useContext, useState, useEffect } from 'react';
import apiService from '../services/api';

const PackageContext = createContext();

export const usePackages = () => {
  const context = useContext(PackageContext);
  if (!context) {
    throw new Error('usePackages must be used within a PackageProvider');
  }
  return context;
};

export const PackageProvider = ({ children }) => {
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(null);

  // Fetch packages from API
  const fetchPackages = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await apiService.getPackages();
      if (response.success) {
        setPackages(response.data || []);
        setLastUpdated(new Date());
      } else {
        setError('Failed to fetch packages');
      }
    } catch (err) {
      console.error('Error fetching packages:', err);
      setError('Error fetching packages');
    } finally {
      setLoading(false);
    }
  };

  // Add new package
  const addPackage = async (packageData) => {
    try {
      const response = await apiService.createAdminPackage(packageData);
      if (response.success) {
        // Add to local state
        setPackages(prev => [response.data, ...prev]);
        setLastUpdated(new Date());
        return { success: true, data: response.data };
      } else {
        return { success: false, message: response.message };
      }
    } catch (err) {
      console.error('Error adding package:', err);
      return { success: false, message: 'Error adding package' };
    }
  };

  // Update existing package
  const updatePackage = async (packageId, packageData) => {
    try {
      const response = await apiService.updateAdminPackage(packageId, packageData);
      if (response.success) {
        // Update local state
        setPackages(prev => 
          prev.map(pkg => pkg.id === packageId ? response.data : pkg)
        );
        setLastUpdated(new Date());
        return { success: true, data: response.data };
      } else {
        return { success: false, message: response.message };
      }
    } catch (err) {
      console.error('Error updating package:', err);
      return { success: false, message: 'Error updating package' };
    }
  };

  // Delete package
  const deletePackage = async (packageId) => {
    try {
      const response = await apiService.deleteAdminPackage(packageId);
      if (response.success) {
        // Remove from local state
        setPackages(prev => prev.filter(pkg => pkg.id !== packageId));
        setLastUpdated(new Date());
        return { success: true };
      } else {
        return { success: false, message: response.message };
      }
    } catch (err) {
      console.error('Error deleting package:', err);
      return { success: false, message: 'Error deleting package' };
    }
  };

  // Get packages by category
  const getPackagesByCategory = (category) => {
    if (category === 'All') return packages;
    return packages.filter(pkg => pkg.category?.toLowerCase() === category.toLowerCase());
  };

  // Get featured packages
  const getFeaturedPackages = () => {
    return packages.filter(pkg => pkg.isFeatured);
  };

  // Get popular packages (high rating)
  const getPopularPackages = () => {
    return packages
      .filter(pkg => pkg.ratings_average >= 4.5)
      .sort((a, b) => b.ratings_average - a.ratings_average);
  };

  // Get packages with discounts
  const getDiscountedPackages = () => {
    return packages.filter(pkg => pkg.discount > 0);
  };

  // Search packages
  const searchPackages = (query) => {
    if (!query) return packages;
    const lowercaseQuery = query.toLowerCase();
    return packages.filter(pkg => 
      pkg.name?.toLowerCase().includes(lowercaseQuery) ||
      pkg.description?.toLowerCase().includes(lowercaseQuery) ||
      pkg.location_city?.toLowerCase().includes(lowercaseQuery) ||
      pkg.location_country?.toLowerCase().includes(lowercaseQuery)
    );
  };

  // Refresh packages (force fetch from server)
  const refreshPackages = () => {
    return fetchPackages();
  };

  // Universal sync function - updates all package displays
  const updatePackagesGlobally = () => {
    return fetchPackages();
  };

  useEffect(() => {
    fetchPackages();
  }, []);

  const value = {
    packages,
    loading,
    error,
    lastUpdated,
    fetchPackages,
    addPackage,
    updatePackage,
    deletePackage,
    getPackagesByCategory,
    getFeaturedPackages,
    getPopularPackages,
    getDiscountedPackages,
    searchPackages,
    refreshPackages,
    updatePackagesGlobally
  };

  return (
    <PackageContext.Provider value={value}>
      {children}
    </PackageContext.Provider>
  );
};

export default PackageContext;

