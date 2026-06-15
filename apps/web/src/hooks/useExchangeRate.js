import { useCallback, useEffect } from 'react';
import { useCurrencyContext } from '@/contexts/CurrencyContext.jsx';
import apiServerClient from '@/lib/apiServerClient';

export const convertPrice = (priceInINR, targetCurrency, exchangeRates) => {
  if (!priceInINR || isNaN(priceInINR)) return 0;
  
  // Base case: no conversion needed
  if (targetCurrency === 'INR') return Number(priceInINR);
  
  const rate = exchangeRates[targetCurrency];
  if (!rate) return Number(priceInINR); // Fallback to original if rate missing
  
  // Assuming rate is formatted as 1 INR = X Target Currency
  // If backend returns 1 Target = X INR, you would divide instead. 
  // We multiply based on typical exchange rate API formats where base is INR.
  return Number(priceInINR) * rate;
};

export const useExchangeRate = () => {
  const { 
    selectedCurrency, 
    setSelectedCurrency, 
    exchangeRates, 
    setExchangeRates, 
    loading, 
    setLoading, 
    error, 
    setError 
  } = useCurrencyContext();

  const getExchangeRates = useCallback(async () => {
    // If we already have multiple rates cached in session, avoid re-fetching
    if (Object.keys(exchangeRates).length > 1) {
      return exchangeRates;
    }
    
    setLoading(true);
    setError(null);
    
    const fallbackRates = { 
      INR: 1, 
      USD: 0.012, 
      EUR: 0.011, 
      GBP: 0.0095, 
      CAD: 0.016, 
      AUD: 0.018, 
      JPY: 1.8 
    };

    try {
      const res = await apiServerClient.fetch('/currency/rates');
      if (res.ok) {
        const data = await res.json();
        if (data.rates) {
          setExchangeRates(data.rates);
          sessionStorage.setItem('exchangeRates', JSON.stringify(data.rates));
          return data.rates;
        }
      }
      
      // Use fallback if API response is unexpected
      setExchangeRates(fallbackRates);
      sessionStorage.setItem('exchangeRates', JSON.stringify(fallbackRates));
      return fallbackRates;
    } catch (err) {
      console.error("Failed to fetch exchange rates:", err);
      setError("Unable to load live exchange rates.");
      
      // Use fallback on error
      setExchangeRates(fallbackRates);
      sessionStorage.setItem('exchangeRates', JSON.stringify(fallbackRates));
      return fallbackRates;
    } finally {
      setLoading(false);
    }
  }, [exchangeRates, setExchangeRates, setLoading, setError]);

  // Fetch on mount if needed
  useEffect(() => {
    getExchangeRates();
  }, [getExchangeRates]);

  return {
    convertPrice,
    getExchangeRates,
    selectedCurrency,
    setSelectedCurrency,
    exchangeRates,
    loading,
    error
  };
};