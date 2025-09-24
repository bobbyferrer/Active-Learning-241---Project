import React from 'react';
import { ShoppingCart, X, Plus, Minus, Trash2 } from 'lucide-react';

// Interface to define the structure of a cart item
// This extends the basic product with quantity information
interface CartItem {
  id: number;           // Product ID
  name: string;         // Product name
  price: number;        // Product price
  quantity: number;     // How many of this item in cart
  image_url: string;    // Product image URL
}

// Interface for component props
// Defines what data and functions the Cart component expects
interface CartProps {
  items: CartItem[];                                    // Array of items in cart
  isOpen: boolean;                                      // Whether cart sidebar is open
  onClose: () => void;                                  // Function to close cart
  onUpdateQuantity: (id: number, quantity: number) => void;  // Function to update item quantity
  onRemoveItem: (id: number) => void;                   // Function to remove item from cart
}

// Cart component - displays shopping cart sidebar
// This component shows all items in cart with quantity controls
const Cart: React.FC<CartProps> = ({ 
  items, 
  isOpen, 
  onClose, 
  onUpdateQuantity, 
  onRemoveItem 
}) => {

  // Calculate total price of all items in cart
  // Uses reduce to sum up (price × quantity) for each item
  const totalPrice = items.reduce((total, item) => {
    return total + (item.price * item.quantity);  // Add item total to running total
  }, 0);  // Start with 0

  // Calculate total number of items in cart
  // Uses reduce to sum up quantities of all items
  const totalItems = items.reduce((total, item) => {
    return total + item.quantity;  // Add item quantity to running total
  }, 0);  // Start with 0

  // Function to handle quantity increase
  // Calls parent function with current quantity + 1
  const handleIncreaseQuantity = (id: number, currentQuantity: number) => {
    onUpdateQuantity(id, currentQuantity + 1);
  };

  // Function to handle quantity decrease
  // Ensures quantity doesn't go below 1
  const handleDecreaseQuantity = (id: number, currentQuantity: number) => {
    if (currentQuantity > 1) {  // Only decrease if quantity is more than 1
      onUpdateQuantity(id, currentQuantity - 1);
    }
  };

  return (
    <>
      {/* Backdrop overlay - appears when cart is open */}
      {/* Clicking this closes the cart */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={onClose}  // Close cart when backdrop is clicked
        />
      )}

      {/* Cart sidebar */}
      {/* Slides in from the right when open */}
      <div className={`fixed top-0 right-0 h-full w-96 bg-white shadow-lg transform transition-transform duration-300 z-50 ${
        isOpen ? 'translate-x-0' : 'translate-x-full'  // Slide animation
      }`}>
        
        {/* Cart header */}
        {/* Contains title, item count, and close button */}
        <div className="flex items-center justify-between p-4 border-b">
          <div className="flex items-center gap-2">
            <ShoppingCart className="text-blue-600" size={24} />
            <h2 className="text-xl font-semibold">Shopping Cart</h2>
            {/* Show total item count in parentheses */}
            <span className="bg-blue-100 text-blue-800 text-sm px-2 py-1 rounded-full">
              {totalItems}
            </span>
          </div>
          
          {/* Close button */}
          <button
            onClick={onClose}  // Close cart when clicked
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            aria-label="Close cart"  // Accessibility label
          >
            <X size={20} />
          </button>
        </div>

        {/* Cart content area */}
        <div className="flex flex-col h-full">
          
          {/* Cart items list */}
          {/* Scrollable area for cart items */}
          <div className="flex-1 overflow-y-auto p-4">
            {items.length === 0 ? (
              // Show message when cart is empty
              <div className="text-center text-gray-500 mt-8">
                <ShoppingCart size={48} className="mx-auto mb-4 text-gray-300" />
                <p>Your cart is empty</p>
                <p className="text-sm">Add some products to get started!</p>
              </div>
            ) : (
              // Show cart items when cart has products
              <div className="space-y-4">
                {items.map((item) => (
                  // Individual cart item
                  <div key={item.id} className="flex items-center gap-3 p-3 border rounded-lg">
                    
                    {/* Product image */}
                    <img
                      src={item.image_url}
                      alt={item.name}
                      className="w-16 h-16 object-cover rounded"
                      onError={(e) => {  // Handle broken images
                        const target = e.target as HTMLImageElement;
                        target.src = 'https://images.pexels.com/photos/264636/pexels-photo-264636.jpeg';
                      }}
                    />

                    {/* Product details */}
                    <div className="flex-1">
                      {/* Product name */}
                      <h4 className="font-medium text-gray-800">{item.name}</h4>
                      
                      {/* Product price */}
                      <p className="text-green-600 font-semibold">
                        ${item.price.toFixed(2)}
                      </p>

                      {/* Quantity controls */}
                      <div className="flex items-center gap-2 mt-2">
                        
                        {/* Decrease quantity button */}
                        <button
                          onClick={() => handleDecreaseQuantity(item.id, item.quantity)}
                          className="p-1 hover:bg-gray-100 rounded"
                          disabled={item.quantity <= 1}  // Disable if quantity is 1
                          aria-label="Decrease quantity"
                        >
                          <Minus size={16} />
                        </button>

                        {/* Current quantity display */}
                        <span className="px-3 py-1 bg-gray-100 rounded min-w-[2rem] text-center">
                          {item.quantity}
                        </span>

                        {/* Increase quantity button */}
                        <button
                          onClick={() => handleIncreaseQuantity(item.id, item.quantity)}
                          className="p-1 hover:bg-gray-100 rounded"
                          aria-label="Increase quantity"
                        >
                          <Plus size={16} />
                        </button>

                        {/* Remove item button */}
                        <button
                          onClick={() => onRemoveItem(item.id)}
                          className="p-1 hover:bg-red-100 text-red-600 rounded ml-2"
                          aria-label="Remove item"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>

                      {/* Item subtotal */}
                      <p className="text-sm text-gray-600 mt-1">
                        Subtotal: ${(item.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Cart footer with total and checkout */}
          {/* Only show if cart has items */}
          {items.length > 0 && (
            <div className="border-t p-4 bg-gray-50">
              
              {/* Total price display */}
              <div className="flex justify-between items-center mb-4">
                <span className="text-lg font-semibold">Total:</span>
                <span className="text-2xl font-bold text-green-600">
                  ${totalPrice.toFixed(2)}
                </span>
              </div>

              {/* Checkout button */}
              <button className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg font-semibold transition-colors">
                Proceed to Checkout
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

// Export the component for use in other files
export default Cart;