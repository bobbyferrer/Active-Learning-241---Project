import React from 'react';
import { ShoppingCart, Store } from 'lucide-react';

// Interface for component props
// Defines what data the Header component expects to receive
interface HeaderProps {
  cartItemCount: number;        // Number of items in cart for badge
  onCartClick: () => void;      // Function to call when cart button is clicked
}

// Header component - displays top navigation bar
// Contains app logo, title, and cart button with item count
const Header: React.FC<HeaderProps> = ({ cartItemCount, onCartClick }) => {
  return (
    // Main header container
    // Uses sticky positioning to stay at top when scrolling
    <header className="sticky top-0 z-30 bg-white shadow-md border-b">
      
      {/* Header content container */}
      {/* Uses flexbox to space items and center content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo and app title section */}
          <div className="flex items-center gap-3">
            
            {/* Store icon */}
            {/* Uses lucide-react icon with blue color */}
            <Store className="text-blue-600" size={32} />
            
            {/* App title */}
            <div>
              <h1 className="text-2xl font-bold text-gray-800">
                Fresh Grocery
              </h1>
              {/* Subtitle */}
              <p className="text-sm text-gray-600">
                Your neighborhood store
              </p>
            </div>
          </div>

          {/* Navigation and cart section */}
          <div className="flex items-center gap-6">
            
            {/* Navigation links */}
            {/* Simple text links for different sections */}
            <nav className="hidden md:flex items-center gap-6">
              <a href="#" className="text-gray-600 hover:text-blue-600 transition-colors">
                Products
              </a>
              <a href="#" className="text-gray-600 hover:text-blue-600 transition-colors">
                Categories
              </a>
              <a href="#" className="text-gray-600 hover:text-blue-600 transition-colors">
                About
              </a>
            </nav>

            {/* Cart button */}
            {/* Shows cart icon with item count badge */}
            <button
              onClick={onCartClick}  // Call function when clicked
              className="relative p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
              aria-label={`Shopping cart with ${cartItemCount} items`}  // Accessibility
            >
              
              {/* Shopping cart icon */}
              <ShoppingCart size={24} />
              
              {/* Item count badge */}
              {/* Only show if there are items in cart */}
              {cartItemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-medium">
                  {cartItemCount > 99 ? '99+' : cartItemCount}  {/* Show 99+ for large numbers */}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

// Export component for use in other files
export default Header;