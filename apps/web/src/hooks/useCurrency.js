import { useState, useEffect, createContext, useContext } from 'react';
import apiServerClient from '@/lib/apiServerClient';

const CurrencyContext = createContext();

export const CurrencyProvider = ({ children }) => {
  const [currency, setCurrency] = useState('USD');
  const [symbol, setSymbol] = useState('$');
  const [rates, setRates] = useState({});

  useEffect(() => {
    const initCurrency = async () => {
      try {
        const res = await apiServerClient.fetch('/currency/detect');
        if (res.ok) {
          const data = await res.json();
          setCurrency(data.currency || 'USD');
          setSymbol(data.currencySymbol || '$');
        }
      } catch (error) {
        console.error('Failed to detect currency:', error);
      }
    };
    initCurrency();
  }, []);

  const formatPrice = (amountInUSD) => {
    // Simplified conversion for demo purposes if rates aren't fully loaded
    // In a real app, you'd fetch the exact rate or use the /currency/convert endpoint
    return `${symbol}${(amountInUSD).toFixed(2)}`;
  };

  return (
    <CurrencyContext.Provider value={{ currency, symbol, setCurrency, formatPrice }}>
      {children}
    </CurrencyContext.Provider>
  );
};

export const useCurrency = () => useContext(CurrencyContext);