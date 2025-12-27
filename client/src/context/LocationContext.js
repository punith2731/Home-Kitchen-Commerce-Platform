import React, { createContext, useState, useCallback } from 'react';

export const LocationContext = createContext();

export const LocationProvider = ({ children }) => {
  const [location, setLocation] = useState({
    latitude: 28.6139,
    longitude: 77.209,
    address: 'New Delhi, India',
    city: 'New Delhi',
  });

  const updateLocation = useCallback((newLocation) => {
    setLocation(newLocation);
    localStorage.setItem('location', JSON.stringify(newLocation));
  }, []);

  const value = {
    location,
    updateLocation,
  };

  return (
    <LocationContext.Provider value={value}>{children}</LocationContext.Provider>
  );
};
