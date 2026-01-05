import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Menu, X } from 'lucide-react';
import { useCart } from '../context/CartContext';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { getCartCount } = useCart();

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary-500 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-sm">A</span>
            </div>
            <span className="text-xl font-bold text-gray-800">Avahi Dryfruits</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-gray-700 hover:text-primary-600 transition">Home</Link>
            <Link to="/about" className="text-gray-700 hover:text-primary-600 transition">About Us</Link>
            <div className="relative group">
              <button className="text-gray-700 hover:text-primary-600 transition flex items-center space-x-1">
                <span>Shop</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <div className="absolute top-full left-0 mt-2 w-48 bg-white rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                <Link to="/products" className="block px-4 py-2 text-gray-700 hover:bg-primary-50 hover:text-primary-600">All Products</Link>
                <Link to="/products?category=Nuts" className="block px-4 py-2 text-gray-700 hover:bg-primary-50 hover:text-primary-600">Nuts</Link>
                <Link to="/products?category=Dates" className="block px-4 py-2 text-gray-700 hover:bg-primary-50 hover:text-primary-600">Dates</Link>
                <Link to="/products?category=Berries" className="block px-4 py-2 text-gray-700 hover:bg-primary-50 hover:text-primary-600">Berries</Link>
                <Link to="/products?category=Mixes" className="block px-4 py-2 text-gray-700 hover:bg-primary-50 hover:text-primary-600">Mixes</Link>
              </div>
            </div>
            <Link to="/contact" className="text-gray-700 hover:text-primary-600 transition">Contact Us</Link>
          </nav>

          {/* Cart & Mobile Menu */}
          <div className="flex items-center space-x-4">
            <Link to="/cart" className="relative p-2 text-gray-700 hover:text-primary-600 transition">
              <ShoppingCart className="w-6 h-6" />
              {getCartCount() > 0 && (
                <span className="absolute top-0 right-0 bg-primary-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {getCartCount()}
                </span>
              )}
            </Link>
            
            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 text-gray-700"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden py-4 border-t">
            <Link to="/" className="block py-2 text-gray-700 hover:text-primary-600">Home</Link>
            <Link to="/about" className="block py-2 text-gray-700 hover:text-primary-600">About Us</Link>
            <div className="py-2">
              <div className="text-gray-700 font-medium">Shop</div>
              <div className="pl-4 space-y-1">
                <Link to="/products" className="block py-1 text-gray-600 hover:text-primary-600">All Products</Link>
                <Link to="/products?category=Nuts" className="block py-1 text-gray-600 hover:text-primary-600">Nuts</Link>
                <Link to="/products?category=Dates" className="block py-1 text-gray-600 hover:text-primary-600">Dates</Link>
                <Link to="/products?category=Berries" className="block py-1 text-gray-600 hover:text-primary-600">Berries</Link>
                <Link to="/products?category=Mixes" className="block py-1 text-gray-600 hover:text-primary-600">Mixes</Link>
              </div>
            </div>
            <Link to="/contact" className="block py-2 text-gray-700 hover:text-primary-600">Contact Us</Link>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;