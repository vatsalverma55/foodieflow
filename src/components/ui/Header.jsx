import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';
import Cart from '../Cart';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navigationItems = [
    { name: 'Home', path: '/homepage', icon: 'Home' },
    { name: 'Menu', path: '/menu', icon: 'ChefHat' },
    { name: 'Orders', path: '/orders', icon: 'ShoppingBag' },
  ];

  const isActivePath = (path) => {
    return location.pathname === path;
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Icon name="UtensilsCrossed" size={24} className="text-primary mr-2" />
            <span className="font-accent text-xl font-semibold text-foreground">FastFoodie</span>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#home" className="text-foreground hover:text-primary appetite-transition">Home</a>
            <a href="#menu" className="text-foreground hover:text-primary appetite-transition">Menu</a>
            <a href="#restaurants" className="text-foreground hover:text-primary appetite-transition">Restaurants</a>
            <a href="#about" className="text-foreground hover:text-primary appetite-transition">About</a>
            <a href="#contact" className="text-foreground hover:text-primary appetite-transition">Contact</a>
          </nav>

          {/* Actions */}
          <div className="flex items-center space-x-4">
            <button className="text-foreground hover:text-primary appetite-transition">
              <Icon name="Search" size={20} />
            </button>
            
            <Cart />

            <Button variant="default">
              Sign In
            </Button>
          </div>

          {/* Mobile menu button */}
          <button className="md:hidden text-foreground">
            <Icon name="Menu" size={24} />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;