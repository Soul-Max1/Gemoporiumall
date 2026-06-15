export const detectCountryFromLanguage = () => {
  const lang = navigator.language || navigator.languages[0];
  if (!lang) return 'IN';
  const parts = lang.split('-');
  return parts.length > 1 ? parts[1].toUpperCase() : 'IN';
};

export const detectCountryFromGeolocation = () => {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('Geolocation not supported'));
      return;
    }
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          // Using a free reverse geocoding API that doesn't require an API key for client-side
          const res = await fetch(`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${position.coords.latitude}&longitude=${position.coords.longitude}&localityLanguage=en`);
          const data = await res.json();
          resolve(data.countryCode || 'IN');
        } catch (err) {
          resolve('IN');
        }
      },
      (err) => {
        reject(err);
      },
      { timeout: 5000 }
    );
  });
};

export const mapCountryToCurrency = (countryCode) => {
  const map = {
    'IN': 'INR',
    'US': 'USD',
    'GB': 'GBP',
    'CA': 'CAD',
    'AU': 'AUD',
    'JP': 'JPY',
    'DE': 'EUR', 'FR': 'EUR', 'IT': 'EUR', 'ES': 'EUR', 'NL': 'EUR', 'BE': 'EUR', 'AT': 'EUR'
  };
  return map[countryCode] || 'INR';
};

export const detectUserCurrency = async () => {
  try {
    const countryCode = await detectCountryFromGeolocation();
    return { currency: mapCountryToCurrency(countryCode), country: countryCode };
  } catch (err) {
    const countryCode = detectCountryFromLanguage();
    return { currency: mapCountryToCurrency(countryCode), country: countryCode };
  }
};