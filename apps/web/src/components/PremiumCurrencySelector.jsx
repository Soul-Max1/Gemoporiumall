import React from 'react';
import { ChevronDown, Check } from 'lucide-react';
import { useCurrencyContext } from '@/contexts/CurrencyContext.jsx';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";

export const CURRENCIES = [
  { code: 'INR', symbol: '₹', name: 'Indian Rupee' },
  { code: 'USD', symbol: '$', name: 'US Dollar' },
  { code: 'EUR', symbol: '€', name: 'Euro' },
  { code: 'GBP', symbol: '£', name: 'British Pound' },
  { code: 'AUD', symbol: 'A$', name: 'Australian Dollar' },
  { code: 'CAD', symbol: 'C$', name: 'Canadian Dollar' },
  { code: 'SGD', symbol: 'S$', name: 'Singapore Dollar' },
  { code: 'AED', symbol: 'د.إ', name: 'UAE Dirham' }
];

export default function PremiumCurrencySelector() {
  const { selectedCurrency, setSelectedCurrency } = useCurrencyContext();
  const currentCurrency = CURRENCIES.find(c => c.code === selectedCurrency) || CURRENCIES[0];

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="flex items-center gap-2 px-3 py-2 text-foreground font-medium hover:bg-secondary hover:text-primary transition-colors focus-visible:ring-1 focus-visible:ring-primary h-10">
          <span className="font-serif text-base">{currentCurrency.symbol}</span>
          <span className="text-sm tracking-wider hidden sm:inline-block">{currentCurrency.code}</span>
          <ChevronDown className="w-4 h-4 opacity-70" />
        </Button>
      </DropdownMenuTrigger>
      
      <DropdownMenuContent align="end" className="w-56 bg-popover border-border shadow-lg p-2 rounded-xl z-50">
        {CURRENCIES.map((currency) => {
          const isSelected = selectedCurrency === currency.code;
          return (
            <DropdownMenuItem
              key={currency.code}
              onClick={() => setSelectedCurrency(currency.code)}
              className={`flex items-center justify-between px-3 py-3 rounded-lg cursor-pointer transition-colors ${
                isSelected 
                  ? 'bg-primary/10 text-primary font-semibold' 
                  : 'text-popover-foreground hover:bg-secondary focus:bg-secondary'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className={`flex items-center justify-center w-8 h-8 rounded-full font-serif text-sm border ${
                  isSelected ? 'bg-primary text-primary-foreground border-primary' : 'bg-muted text-muted-foreground border-border'
                }`}>
                  {currency.symbol}
                </span>
                <div className="flex flex-col items-start">
                  <span className="text-sm leading-tight font-medium">{currency.code}</span>
                  <span className="text-xs text-muted-foreground mt-0.5">{currency.name}</span>
                </div>
              </div>
              {isSelected && <Check className="w-4 h-4 text-primary" />}
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}