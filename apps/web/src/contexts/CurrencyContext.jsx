import React, { createContext, useContext, useState, useEffect } from 'react';

const CurrencyContext = createContext();

export const useCurrencyContext = () => useContext(CurrencyContext);

export const CurrencyProvider = ({ children }) => {
  const [selectedCurrency, setCurrencyState] = useState(() => {
    return localStorage.getItem('selectedCurrency') || 'INR';
  });
  
  // Show popup on every page refresh/new visit
  const [showCurrencyPopup, setShowCurrencyPopup] = useState(true);
  
  const [exchangeRates, setExchangeRates] = useState(() => {
    try {
      const cached = sessionStorage.getItem('exchangeRates');
      return cached ? JSON.parse(cached) : { INR: 1 };
    } catch (e) {
      return { INR: 1 };
    }
  });
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const setSelectedCurrency = (currencyCode) => {
    setCurrencyState(currencyCode);
    localStorage.setItem('selectedCurrency', currencyCode);
    setShowCurrencyPopup(false); // Hide popup after selection
  };

  return (
    <CurrencyContext.Provider value={{
      selectedCurrency,
      setSelectedCurrency,
      exchangeRates,
      setExchangeRates,
      loading,
      setLoading,
      error,
      setError,
      showCurrencyPopup,
      setShowCurrencyPopup
    }}>
      {children}
    </CurrencyContext.Provider>
  );
};