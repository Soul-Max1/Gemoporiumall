import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs) {
	return twMerge(clsx(inputs));
}

export function formatIndianPrice(amount) {
  if (amount === null || amount === undefined || isNaN(amount)) {
    return 'Price not available';
  }
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 2,
  }).format(amount);
}

export function formatCurrencyPrice(price, currencyCode = 'INR') {
  if (price === null || price === undefined || isNaN(price)) {
    return 'Price not available';
  }
  
  try {
    // Some currencies typically don't display decimal places
    const noDecimals = ['JPY', 'KRW', 'IDR'].includes(currencyCode) 
      || (currencyCode === 'INR' && price % 1 === 0);
      
    const options = {
      style: 'currency',
      currency: currencyCode,
      maximumFractionDigits: noDecimals ? 0 : 2,
      minimumFractionDigits: noDecimals ? 0 : 2,
    };
    
    // For INR, ensure we use the Indian numbering system (e.g., 1,00,000)
    if (currencyCode === 'INR') {
      return new Intl.NumberFormat('en-IN', options).format(price);
    }
    
    return new Intl.NumberFormat(undefined, options).format(price);
  } catch (error) {
    // Fallback if formatting fails
    return `${currencyCode} ${Number(price).toFixed(2)}`;
  }
}