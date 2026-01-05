import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-primary-500 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-sm">A</span>
              </div>
              <span className="text-xl font-bold">Avahi Dryfruits</span>
            </div>
            <p className="text-gray-400 mb-4">
              Premium quality dryfruits sourced from the best farms around the world. 
              Bringing nature's finest to your doorstep.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-primary-400 transition">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-primary-400 transition">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-primary-400 transition">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="text-gray-400 hover:text-primary-400 transition">Home</Link></li>
              <li><Link to="/about" className="text-gray-400 hover:text-primary-400 transition">About Us</Link></li>
              <li><Link to="/products" className="text-gray-400 hover:text-primary-400 transition">All Products</Link></li>
              <li><Link to="/contact" className="text-gray-400 hover:text-primary-400 transition">Contact Us</Link></li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Categories</h3>
            <ul className="space-y-2">
              <li><Link to="/products?category=Nuts" className="text-gray-400 hover:text-primary-400 transition">Nuts</Link></li>
              <li><Link to="/products?category=Dates" className="text-gray-400 hover:text-primary-400 transition">Dates</Link></li>
              <li><Link to="/products?category=Berries" className="text-gray-400 hover:text-primary-400 transition">Berries</Link></li>
              <li><Link to="/products?category=Mixes" className="text-gray-400 hover:text-primary-400 transition">Mixes</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Info</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-primary-400" />
                <span className="text-gray-400">+91 98765 43210</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-primary-400" />
                <span className="text-gray-400">info@avahidryfruits.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="w-5 h-5 text-primary-400" />
                <span className="text-gray-400">123, Market Street, Mumbai, India</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400">
            © 2024 Avahi Dryfruits. All rights reserved. | 
            <Link to="/privacy" className="hover:text-primary-400 transition ml-1">Privacy Policy</Link> | 
            <Link to="/terms" className="hover:text-primary-400 transition ml-1">Terms & Conditions</Link>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;