import React, { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { useCurrencyContext } from '@/contexts/CurrencyContext.jsx';
import { Check, Globe } from 'lucide-react';

const SUPPORTED_CURRENCIES = [
  { code: 'INR', symbol: '₹', name: 'Indian Rupee' },
  { code: 'USD', symbol: '$', name: 'US Dollar' },
  { code: 'EUR', symbol: '€', name: 'Euro' },
  { code: 'GBP', symbol: '£', name: 'British Pound' },
  { code: 'CAD', symbol: '$', name: 'Canadian Dollar' },
  { code: 'AUD', symbol: '$', name: 'Australian Dollar' },
  { code: 'JPY', symbol: '¥', name: 'Japanese Yen' }
];

export default function CurrencyModal() {
  const [open, setOpen] = useState(false);
  const { selectedCurrency, setSelectedCurrency } = useCurrencyContext();

  useEffect(() => {
    // Open modal if user hasn't explicitly chosen or dismissed a currency before
    const hasChosen = localStorage.getItem('selectedCurrency');
    if (!hasChosen) {
      // Small delay to ensure smooth rendering
      const timer = setTimeout(() => setOpen(true), 1500);
      return () => clearTimeout(timer);
    }
    
    // Listen for custom event to open the modal from header/footer
    const handleOpenModal = () => setOpen(true);
    window.addEventListener('open-currency-modal', handleOpenModal);
    return () => window.removeEventListener('open-currency-modal', handleOpenModal);
  }, []);

  const handleSelectCurrency = (code) => {
    setSelectedCurrency(code);
    setOpen(false); // Close immediately
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="sm:max-w-md bg-background border-border shadow-2xl rounded-xl">
        <DialogHeader className="mb-4">
          <div className="mx-auto w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center mb-4">
            <Globe className="w-6 h-6" />
          </div>
          <DialogTitle className="font-serif text-2xl text-center text-foreground">Select Currency</DialogTitle>
          <DialogDescription className="text-center text-muted-foreground">
            Choose your preferred currency for shopping. Prices will update immediately.
          </DialogDescription>
        </DialogHeader>
        
        <div className="grid grid-cols-1 gap-2 max-h-[300px] overflow-y-auto pr-2">
          {SUPPORTED_CURRENCIES.map((currency) => {
            const isSelected = selectedCurrency === currency.code;
            
            return (
              <button
                key={currency.code}
                onClick={() => handleSelectCurrency(currency.code)}
                className={`flex items-center justify-between w-full p-4 rounded-xl text-left transition-all ${
                  isSelected 
                    ? 'bg-primary/10 border-primary text-primary border' 
                    : 'bg-card border-border border hover:bg-muted text-foreground'
                }`}
              >
                <div className="flex items-center gap-4">
                  <span className={`flex items-center justify-center w-10 h-10 rounded-full font-bold text-lg ${
                    isSelected ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
                  }`}>
                    {currency.symbol}
                  </span>
                  <div>
                    <span className="font-bold block">{currency.code}</span>
                    <span className={`text-sm ${isSelected ? 'text-primary/80' : 'text-muted-foreground'}`}>
                      {currency.name}
                    </span>
                  </div>
                </div>
                {isSelected && (
                  <Check className="w-5 h-5 text-primary" />
                )}
              </button>
            );
          })}
        </div>
      </DialogContent>
    </Dialog>
  );
}