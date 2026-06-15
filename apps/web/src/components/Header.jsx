import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ShoppingCart, User, Search, LogOut, Package, Heart, Menu, Shield } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext.jsx';
import { useCart } from '@/hooks/useCart.jsx';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import CompanyNameBranding from '@/components/CompanyNameBranding.jsx';
import PremiumCurrencySelector from '@/components/PremiumCurrencySelector.jsx';

export default function Header() {
  const { currentUser, logout, isAdmin } = useAuth();
  const { cart } = useCart();
  const location = useLocation();
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'Products', path: '/products' },
    { name: 'Gemstones', path: '/gemstones' },
    { name: 'About Us', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const NavLinks = ({ isMobile = false }) => (
    <>
      {navItems.map((item) => {
        const isActive = item.path === '/' 
          ? location.pathname === '/'
          : location.pathname.startsWith(item.path);

        return (
          <Link
            key={item.name}
            to={item.path}
            onClick={() => isMobile && setIsMobileMenuOpen(false)}
            className={`font-medium text-sm lg:text-base uppercase tracking-widest transition-colors duration-200 ${isMobile ? 'block py-4 border-b border-border' : 'relative group px-2 py-2'} ${
              isActive 
                ? 'text-primary font-bold' 
                : 'text-foreground hover:text-primary'
            }`}
          >
            {item.name}
            {!isMobile && (
              <span className={`absolute -bottom-1 left-0 h-[2px] transition-all duration-300 ${isActive ? 'w-full bg-primary' : 'w-0 bg-primary group-hover:w-full'}`} />
            )}
          </Link>
        );
      })}
    </>
  );

  return (
    <header className="sticky top-0 z-50 w-full bg-background border-b border-border shadow-sm transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        
        {/* Mobile Hamburger & Logo */}
        <div className="flex items-center gap-4 lg:hidden">
          <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="text-foreground hover:bg-secondary hover:text-primary">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle navigation menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-[300px] sm:w-[350px] bg-background">
              <SheetHeader className="mb-6 text-left border-b border-border pb-4">
                <SheetTitle className="font-serif text-primary tracking-widest uppercase">Gemporiumall</SheetTitle>
              </SheetHeader>
              <nav className="flex flex-col">
                <NavLinks isMobile={true} />
                {!currentUser && (
                  <Link to="/login" onClick={() => setIsMobileMenuOpen(false)} className="mt-6">
                    <Button className="w-full bg-primary text-primary-foreground">Sign In / Register</Button>
                  </Link>
                )}
              </nav>
            </SheetContent>
          </Sheet>
          
          <Link to="/" className="flex items-center shrink-0 group">
            <img 
              src="https://horizons-cdn.hostinger.com/a049ccb7-1579-4774-8370-9c89aa6c7020/91060879e4bc727aebab4abea6fa504e.jpg" 
              alt="GEMPORIUMALL Logo" 
              className="w-[40px] h-[40px] object-contain rounded-full border border-border"
            />
          </Link>
        </div>

        {/* Desktop Logo */}
        <Link to="/" className="hidden lg:flex items-center gap-3 shrink-0 group py-2">
          <img 
            src="https://horizons-cdn.hostinger.com/a049ccb7-1579-4774-8370-9c89aa6c7020/91060879e4bc727aebab4abea6fa504e.jpg" 
            alt="GEMPORIUMALL Logo" 
            className="w-[50px] h-[50px] object-contain transition-transform duration-300 group-hover:scale-105 border border-border rounded-full shadow-sm"
          />
          <CompanyNameBranding className="transition-transform duration-300 group-hover:scale-105 text-primary text-xl" />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center justify-center gap-8 flex-1 px-8">
          <NavLinks />
        </nav>

        {/* Actions (Both Mobile & Desktop) */}
        <div className="flex items-center justify-end gap-1 sm:gap-2 shrink-0">
          
          <PremiumCurrencySelector />

          <Button variant="ghost" size="icon" className="text-foreground hover:bg-secondary hover:text-primary rounded-full hidden sm:flex h-10 w-10">
            <Search className="w-5 h-5" />
            <span className="sr-only">Search</span>
          </Button>

          {/* User Account */}
          {currentUser ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="text-foreground hover:bg-secondary hover:text-primary rounded-full h-10 w-10">
                  <User className="w-5 h-5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56 bg-popover border-border mt-1">
                <div className="px-3 py-2 text-sm font-medium text-foreground truncate opacity-70">
                  {currentUser.email}
                </div>
                <DropdownMenuSeparator />
                {isAdmin && (
                  <DropdownMenuItem asChild className="cursor-pointer">
                    <Link to="/admin" className="flex items-center w-full"><Shield className="mr-2 h-4 w-4 text-primary" /> Admin Portal</Link>
                  </DropdownMenuItem>
                )}
                <DropdownMenuItem asChild className="cursor-pointer">
                  <Link to="/dashboard?tab=profile" className="flex items-center w-full"><User className="mr-2 h-4 w-4" /> Account</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild className="cursor-pointer">
                  <Link to="/dashboard?tab=orders" className="flex items-center w-full"><Package className="mr-2 h-4 w-4" /> Orders</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild className="cursor-pointer">
                  <Link to="/dashboard?tab=wishlist" className="flex items-center w-full"><Heart className="mr-2 h-4 w-4" /> Wishlist</Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleLogout} className="text-destructive focus:bg-destructive/10 focus:text-destructive cursor-pointer">
                  <LogOut className="mr-2 h-4 w-4" /> Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Link to="/login" className="hidden sm:block">
              <Button variant="ghost" className="text-foreground hover:bg-secondary hover:text-primary font-medium tracking-wide uppercase text-sm">
                Sign In
              </Button>
            </Link>
          )}

          {/* Shopping Cart */}
          <Link to="/cart">
            <Button variant="ghost" size="icon" className="relative text-foreground hover:bg-secondary hover:text-primary rounded-full h-10 w-10 ml-1">
              <ShoppingCart className="w-5 h-5" />
              <span className="sr-only">Cart</span>
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 h-5 w-5 rounded-full bg-primary text-primary-foreground text-[11px] font-bold flex items-center justify-center transform translate-x-1/4 -translate-y-1/4 shadow-sm border-2 border-background">
                  {cartCount}
                </span>
              )}
            </Button>
          </Link>
        </div>
      </div>
    </header>
  );
}