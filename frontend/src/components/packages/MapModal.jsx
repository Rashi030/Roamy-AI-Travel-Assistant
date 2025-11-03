import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiX, HiLocationMarker, HiMap } from 'react-icons/hi';

const MapModal = ({ isOpen, onClose, packageData }) => {
  const mapRef = useRef(null);
  const mapInstanceRef = useRef(null);

  useEffect(() => {
    if (isOpen && packageData?.coordinates && window.google) {
      initializeMap();
    }
  }, [isOpen, packageData]);

  const initializeMap = () => {
    if (mapInstanceRef.current) {
      mapInstanceRef.current = null;
    }

    const { lat, lng } = packageData.coordinates;
    
    const map = new window.google.maps.Map(mapRef.current, {
      zoom: 12,
      center: { lat, lng },
      mapTypeId: 'terrain',
      styles: [
        {
          featureType: 'poi',
          elementType: 'labels',
          stylers: [{ visibility: 'off' }]
        }
      ]
    });

    const marker = new window.google.maps.Marker({
      position: { lat, lng },
      map: map,
      title: packageData.name,
      icon: {
        url: 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(`
          <svg width="32" height="32" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
            <circle cx="16" cy="16" r="12" fill="#3B82F6" stroke="#ffffff" stroke-width="2"/>
            <circle cx="16" cy="16" r="6" fill="#ffffff"/>
          </svg>
        `),
        scaledSize: new window.google.maps.Size(32, 32),
        anchor: new window.google.maps.Point(16, 16)
      }
    });

    const infoWindow = new window.google.maps.InfoWindow({
      content: `
        <div style="padding: 10px; max-width: 200px;">
          <h3 style="margin: 0 0 5px 0; color: #1f2937; font-weight: bold;">${packageData.name}</h3>
          <p style="margin: 0; color: #6b7280; font-size: 14px;">${packageData.location}</p>
          <p style="margin: 5px 0 0 0; color: #6b7280; font-size: 12px;">${packageData.duration}</p>
        </div>
      `
    });

    marker.addListener('click', () => {
      infoWindow.open(map, marker);
    });

    mapInstanceRef.current = map;
  };

  if (!isOpen || !packageData) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl w-full max-w-4xl h-[80vh] flex flex-col"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
            <div className="flex items-center">
              <HiMap className="w-6 h-6 text-blue-500 mr-3" />
              <div>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                  {packageData.name}
                </h2>
                <p className="text-gray-600 dark:text-gray-400">
                  {packageData.location}
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors duration-200"
            >
              <HiX className="w-6 h-6 text-gray-500" />
            </button>
          </div>

          {/* Map Container */}
          <div className="flex-1 relative">
            <div
              ref={mapRef}
              className="w-full h-full rounded-b-2xl"
              style={{ minHeight: '400px' }}
            />
            
            {/* Loading Overlay */}
            {!window.google && (
              <div className="absolute inset-0 flex items-center justify-center bg-gray-100 dark:bg-gray-700 rounded-b-2xl">
                <div className="text-center">
                  <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500 mx-auto mb-4"></div>
                  <p className="text-gray-600 dark:text-gray-400">Loading map...</p>
                </div>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="p-6 border-t border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between">
              <div className="flex items-center text-gray-600 dark:text-gray-400">
                <HiLocationMarker className="w-4 h-4 mr-2" />
                <span className="text-sm">
                  Coordinates: {(parseFloat(packageData.coordinates?.lat) || 0).toFixed(4)}, {(parseFloat(packageData.coordinates?.lng) || 0).toFixed(4)}
                </span>
              </div>
              <div className="text-sm text-gray-500 dark:text-gray-400">
                Click marker for more details
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default MapModal;
