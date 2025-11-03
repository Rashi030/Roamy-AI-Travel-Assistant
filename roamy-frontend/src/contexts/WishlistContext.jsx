import React, { createContext, useContext, useReducer, useEffect } from 'react';
import toast from 'react-hot-toast';
import { useAuth } from './AuthContext';
import apiService from '../services/api';

const WishlistContext = createContext();

const initialState = {
  items: [],
  loading: false,
  error: null
};

const wishlistReducer = (state, action) => {
  switch (action.type) {
    case 'WISHLIST_START':
      return {
        ...state,
        loading: true,
        error: null
      };
    case 'WISHLIST_SUCCESS':
      return {
        ...state,
        items: action.payload,
        loading: false,
        error: null
      };
    case 'WISHLIST_FAILURE':
      return {
        ...state,
        loading: false,
        error: action.payload
      };
    case 'ADD_TO_WISHLIST':
      return {
        ...state,
        items: [...state.items, action.payload],
        loading: false
      };
    case 'REMOVE_FROM_WISHLIST':
      return {
        ...state,
        items: state.items.filter(item => item._id !== action.payload),
        loading: false
      };
    case 'CLEAR_WISHLIST':
      return {
        ...state,
        items: [],
        loading: false
      };
    default:
      return state;
  }
};

export const WishlistProvider = ({ children }) => {
  const [state, dispatch] = useReducer(wishlistReducer, initialState);
  const { isAuthenticated, user } = useAuth();

  // Load wishlist from API when user is authenticated
  useEffect(() => {
    if (isAuthenticated && user) {
      loadWishlist();
    } else {
      dispatch({ type: 'CLEAR_WISHLIST' });
    }
  }, [isAuthenticated, user]);

  // Load wishlist from API
  const loadWishlist = async () => {
    if (!isAuthenticated) return;

    dispatch({ type: 'WISHLIST_START' });
    try {
      const response = await apiService.request('/user/wishlist');
      dispatch({
        type: 'WISHLIST_SUCCESS',
        payload: response.data
      });
    } catch (error) {
      const message = error.message || 'Failed to load wishlist';
      dispatch({
        type: 'WISHLIST_FAILURE',
        payload: message
      });
      // Don't show toast for wishlist errors as they're not critical
      console.error('Wishlist error:', message);
    }
  };

  // Add package to wishlist
  const addToWishlist = async (packageData) => {
    if (!isAuthenticated) {
      toast.error('Please login to add items to wishlist');
      return false;
    }

    dispatch({ type: 'WISHLIST_START' });
    try {
      const response = await apiService.request('/user/wishlist', {
        method: 'PUT',
        body: JSON.stringify({
          packageId: packageData.id || packageData._id,
          action: 'add'
        })
      });

      dispatch({
        type: 'ADD_TO_WISHLIST',
        payload: packageData
      });

      toast.success(`${packageData.name} added to wishlist!`);
      return true;
    } catch (error) {
      const message = error.message || 'Failed to add to wishlist';
      dispatch({
        type: 'WISHLIST_FAILURE',
        payload: message
      });
      toast.error(message);
      return false;
    }
  };

  // Remove package from wishlist
  const removeFromWishlist = async (packageId) => {
    if (!isAuthenticated) return false;

    dispatch({ type: 'WISHLIST_START' });
    try {
      await apiService.request('/user/wishlist', {
        method: 'PUT',
        body: JSON.stringify({
          packageId,
          action: 'remove'
        })
      });

      dispatch({
        type: 'REMOVE_FROM_WISHLIST',
        payload: packageId
      });

      toast.success('Item removed from wishlist');
      return true;
    } catch (error) {
      const message = error.message || 'Failed to remove from wishlist';
      dispatch({
        type: 'WISHLIST_FAILURE',
        payload: message
      });
      toast.error(message);
      return false;
    }
  };

  // Check if package is in wishlist
  const isInWishlist = (packageId) => {
    return state.items.some(item => item._id === packageId);
  };

  // Get wishlist count
  const getWishlistCount = () => {
    return state.items.length;
  };

  // Clear wishlist
  const clearWishlist = () => {
    dispatch({ type: 'CLEAR_WISHLIST' });
  };

  // Toggle wishlist item (add if not present, remove if present)
  const toggleWishlist = async (packageData) => {
    if (isInWishlist(packageData._id)) {
      return await removeFromWishlist(packageData._id);
    } else {
      return await addToWishlist(packageData);
    }
  };

  const value = {
    ...state,
    addToWishlist,
    removeFromWishlist,
    isInWishlist,
    getWishlistCount,
    clearWishlist,
    toggleWishlist,
    loadWishlist
  };

  return (
    <WishlistContext.Provider value={value}>
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => {
  const context = useContext(WishlistContext);
  if (!context) {
    throw new Error('useWishlist must be used within a WishlistProvider');
  }
  return context;
};













