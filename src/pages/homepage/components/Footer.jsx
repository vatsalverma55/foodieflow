import React from 'react';
import Icon from '../../../components/AppIcon';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-secondary text-secondary-foreground">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand Section */}
          <div>
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
                <Icon name="ChefHat" size={24} color="white" />
              </div>
              <span className="font-accent text-2xl font-semibold">FastFoodie</span>
            </div>
            
            <p className="text-lg opacity-80 mb-6 leading-relaxed">
              Fast and fresh food delivery. Simple ordering, quick delivery.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <a href="/menu" className="opacity-80 hover:opacity-100 hover:text-accent appetite-transition">
                  Menu
                </a>
              </li>
              <li>
                <a href="/orders" className="opacity-80 hover:opacity-100 hover:text-accent appetite-transition">
                  Orders
                </a>
              </li>
              <li>
                <a href="/contact" className="opacity-80 hover:opacity-100 hover:text-accent appetite-transition">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Contact</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Icon name="Phone" size={16} />
                <span className="opacity-80">1-800-FOODIE</span>
              </div>
              <div className="flex items-center space-x-3">
                <Icon name="Mail" size={16} />
                <span className="opacity-80">hello@fastfoodie.com</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <p className="opacity-80">
              © {currentYear} FastFoodie. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;