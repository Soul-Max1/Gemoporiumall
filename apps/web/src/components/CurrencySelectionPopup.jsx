import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { useCurrencyContext } from '@/contexts/CurrencyContext.jsx';
import { Globe, Check, X } from 'lucide-react';
import { CURRENCIES } from './PremiumCurrencySelector.jsx';

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.05, delayChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
};

export default function CurrencySelectionPopup() {
  const { showCurrencyPopup, setShowCurrencyPopup, selectedCurrency, setSelectedCurrency } = useCurrencyContext();
  const [isSelecting, setIsSelecting] = useState(false);

  const handleSelect = (code) => {
    setIsSelecting(true);
    setSelectedCurrency(code);
    // Small delay to show the selection animation before closing
    setTimeout(() => {
      setShowCurrencyPopup(false);
      setIsSelecting(false);
    }, 600);
  };

  return (
    <Dialog open={showCurrencyPopup} onOpenChange={setShowCurrencyPopup}>
      <DialogContent 
        className="w-[95vw] max-w-sm sm:max-w-md lg:max-w-lg p-0 bg-transparent border-none shadow-none [&>button]:hidden flex flex-col max-h-[90vh] z-[100]"
        onInteractOutside={(e) => e.preventDefault()}
        onEscapeKeyDown={(e) => e.preventDefault()}
      >
        <AnimatePresence>
          {showCurrencyPopup && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: "spring", duration: 0.6, bounce: 0.3 }}
              className="relative w-full bg-card border-2 border-primary/20 premium-shadow rounded-2xl overflow-hidden flex flex-col"
            >
              {/* Decorative Corner Accents */}
              <div className="absolute top-0 left-0 w-16 h-16 border-t-2 border-l-2 border-primary/30 rounded-tl-2xl pointer-events-none"></div>
              <div className="absolute top-0 right-0 w-16 h-16 border-t-2 border-r-2 border-primary/30 rounded-tr-2xl pointer-events-none"></div>
              <div className="absolute bottom-0 left-0 w-16 h-16 border-b-2 border-l-2 border-primary/30 rounded-bl-2xl pointer-events-none"></div>
              <div className="absolute bottom-0 right-0 w-16 h-16 border-b-2 border-r-2 border-primary/30 rounded-br-2xl pointer-events-none"></div>

              {/* Close Button */}
              <button 
                onClick={() => setShowCurrencyPopup(false)}
                className="absolute top-4 right-4 p-2 rounded-full text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors z-20"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="px-6 pt-8 pb-4 md:px-8 md:pt-10 md:pb-6 text-center shrink-0 relative z-10 bg-gradient-to-b from-secondary/50 to-transparent">
                <motion.div 
                  initial={{ rotate: -180, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  transition={{ duration: 0.8, type: "spring" }}
                  className="mx-auto w-14 h-14 md:w-16 md:h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4 border border-primary/30 premium-glow"
                >
                  <Globe className="w-7 h-7 md:w-8 md:h-8 text-primary" />
                </motion.div>
                
                <DialogTitle className="font-serif text-2xl md:text-3xl lg:text-4xl text-foreground tracking-wide mb-2 font-bold">
                  Select Currency
                </DialogTitle>
                <DialogDescription className="text-muted-foreground font-medium text-sm md:text-base max-w-[300px] mx-auto">
                  Choose your preferred currency for a tailored luxury shopping experience.
                </DialogDescription>
              </div>
              
              <motion.div 
                variants={containerVariants}
                initial="hidden"
                animate="show"
                className="grid grid-cols-1 sm:grid-cols-2 gap-3 overflow-y-auto px-6 pb-8 md:px-8 md:pb-10 flex-grow no-scrollbar relative z-10 max-h-[50vh]"
              >
                {CURRENCIES.map((currency) => {
                  const isSelected = selectedCurrency === currency.code;
                  
                  return (
                    <motion.button
                      variants={itemVariants}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      key={currency.code}
                      onClick={() => handleSelect(currency.code)}
                      disabled={isSelecting}
                      className={`relative flex items-center justify-between w-full p-3 md:p-4 rounded-xl text-left transition-all duration-300 group overflow-hidden border ${
                        isSelected 
                          ? 'bg-primary text-primary-foreground border-primary shadow-md' 
                          : 'bg-card border-border hover:border-primary/50 hover:bg-secondary'
                      }`}
                      aria-label={`Select ${currency.name}`}
                    >
                      <div className="flex items-center gap-3 relative z-10">
                        <span className={`flex items-center justify-center w-10 h-10 rounded-full font-serif text-lg shrink-0 transition-colors duration-300 border ${
                          isSelected 
                            ? 'bg-primary-foreground/20 text-primary-foreground border-primary-foreground/30' 
                            : 'bg-secondary text-foreground border-border group-hover:bg-background group-hover:text-primary'
                        }`}>
                          {currency.symbol}
                        </span>
                        <div className="flex flex-col">
                          <span className={`font-bold block text-sm md:text-base tracking-wide leading-tight transition-colors duration-300 ${
                            isSelected ? 'text-primary-foreground' : 'text-foreground group-hover:text-primary'
                          }`}>
                            {currency.code}
                          </span>
                          <span className={`text-xs transition-colors duration-300 ${
                            isSelected ? 'text-primary-foreground/80' : 'text-muted-foreground'
                          }`}>
                            {currency.name}
                          </span>
                        </div>
                      </div>
                      
                      <div className="relative z-10 shrink-0 ml-2">
                        {isSelected ? (
                          <motion.div
                            initial={{ scale: 0, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ type: "spring", stiffness: 400, damping: 25 }}
                          >
                            <Check className="w-5 h-5 text-primary-foreground" />
                          </motion.div>
                        ) : (
                          <div className="w-5 h-5 rounded-full border border-border group-hover:border-primary/50 transition-colors duration-300" />
                        )}
                      </div>
                    </motion.button>
                  );
                })}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </DialogContent>
    </Dialog>
  );
}