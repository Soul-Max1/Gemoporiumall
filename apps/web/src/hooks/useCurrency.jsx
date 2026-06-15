import { useState, useEffect, createContext, useContext, useCallback } from 'react';
import apiServerClient from '@/lib/apiServerClient';

const CurrencyContext = createContext();

export const SUPPORTED_CURRENCIES = [
  'INR', 'USD', 'EUR', 'GBP', 'AED', 'CAD', 'AUD', 
  'JPY', 'CNY', 'SGD', 'HKD', 'MXN', 'BRL', 'ZAR'
];

export const CurrencyProvider = ({ children }) => {
  const [currency, setCurrencyState] = useState('INR'); // Default to base
  const [rates, setRates] = useState({ INR: 1 });
  const [isDetecting, setIsDetecting] = useState(true);

  const setCurrency = useCallback((newCurrency) => {
    if (SUPPORTED_CURRENCIES.includes(newCurrency)) {
      setCurrencyState(newCurrency);
      try {
        localStorage.setItem('detectedCurrency', newCurrency);
      } catch (e) {
        console.warn('Failed to save currency to localStorage');
      }
    }
  }, []);

  useEffect(() => {
    const initCurrency = async () => {
      setIsDetecting(true);
      try {
        // Fetch rates
        const res = await apiServerClient.fetch('/currency/rates');
        if (res.ok) {
          const data = await res.json();
          if (data.rates) {
            setRates(data.rates);
          }
        }

        // Check local storage preference
        const cached = localStorage.getItem('detectedCurrency');
        if (cached && SUPPORTED_CURRENCIES.includes(cached)) {
          setCurrencyState(cached);
        } else {
          // Fallback to auto-detect if no preference
          const detectRes = await apiServerClient.fetch('/currency/detect');
          if (detectRes.ok) {
            const detectData = await detectRes.json();
            if (detectData.currency && SUPPORTED_CURRENCIES.includes(detectData.currency)) {
              setCurrencyState(detectData.currency);
            }
          }
        }
      } catch (error) {
        console.error('Currency initialization failed:', error);
      } finally {
        setIsDetecting(false);
      }
    };

    initCurrency();
  }, []);

  const convertPrice = useCallback((amountInINR, toCurrency = currency) => {
    const rate = rates[toCurrency] || 1;
    // Assuming backend returns how many INR makes 1 unit of foreign currency (e.g. USD: 83.5 means 1 USD = 83.5 INR)
    // If INR is 1, then amount / rate gives the foreign amount.
    return amountInINR / rate;
  }, [rates, currency]);

  const formatPrice = useCallback((amountInINR, toCurrency = currency) => {
    const converted = convertPrice(amountInINR, toCurrency);
    
    // Use Intl.NumberFormat for native localized currency formatting
    try {
      return new Intl.NumberFormat(undefined, {
        style: 'currency',
        currency: toCurrency,
        maximumFractionDigits: toCurrency === 'JPY' || toCurrency === 'INR' ? 0 : 2,
      }).format(converted);
    } catch (e) {
      // Fallback
      return `${toCurrency} ${converted.toFixed(2)}`;
    }
  }, [convertPrice, currency]);

  return (
    <CurrencyContext.Provider value={{ 
      currency, 
      setCurrency, 
      formatPrice, 
      convertPrice,
      isDetecting, 
      supportedCurrencies: SUPPORTED_CURRENCIES,
      rates
    }}>
      {children}
    </CurrencyContext.Provider>
  );
};

export const useCurrency = () => useContext(CurrencyContext);