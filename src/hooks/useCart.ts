import { useState, useCallback } from 'react';

// Interface for cart item structure
// This defines what data each cart item contains
interface CartItem {
  id: number;           // Product ID
  name: string;         // Product name
  price: number;        // Product price
  quantity: number;     // Quantity in cart
  image_url: string;    // Product image URL
}

// Interface for the hook's return value
// This defines what the useCart hook provides to components
interface UseCartReturn {
  items: CartItem[];                                    // Array of cart items
  addToCart: (product: Omit<CartItem, 'quantity'>) => void;  // Function to add item
  removeFromCart: (id: number) => void;                // Function to remove item
  updateQuantity: (id: number, quantity: number) => void;    // Function to update quantity
  clearCart: () => void;                                // Function to clear all items
  getTotalItems: () => number;                          // Function to get total item count
  getTotalPrice: () => number;                          // Function to get total price
}

// Custom hook for cart management
// This hook encapsulates all cart logic and state management
export const useCart = (): UseCartReturn => {
  
  // State to store cart items
  // Uses useState hook to manage cart items array
  const [items, setItems] = useState<CartItem[]>([]);

  // Function to add product to cart
  // Uses useCallback to prevent unnecessary re-renders
  const addToCart = useCallback((product: Omit<CartItem, 'quantity'>) => {
    // Update cart items state
    setItems(currentItems => {
      // Check if product already exists in cart
      const existingItemIndex = currentItems.findIndex(item => item.id === product.id);
      
      if (existingItemIndex >= 0) {
        // If product exists, increase quantity
        const updatedItems = [...currentItems];  // Create copy of array
        updatedItems[existingItemIndex].quantity += 1;  // Increase quantity
        return updatedItems;  // Return updated array
      } else {
        // If new product, add to cart with quantity 1
        return [...currentItems, { ...product, quantity: 1 }];
      }
    });
  }, []);  // Empty dependency array means this function never changes

  // Function to remove product from cart
  const removeFromCart = useCallback((id: number) => {
    // Filter out the item with matching ID
    setItems(currentItems => currentItems.filter(item => item.id !== id));
  }, []);

  // Function to update quantity of specific item
  const updateQuantity = useCallback((id: number, quantity: number) => {
    // If quantity is 0 or less, remove the item
    if (quantity <= 0) {
      removeFromCart(id);
      return;
    }

    // Update the quantity of the specific item
    setItems(currentItems =>
      currentItems.map(item =>
        item.id === id ? { ...item, quantity } : item  // Update matching item
      )
    );
  }, [removeFromCart]);  // Depends on removeFromCart function

  // Function to clear all items from cart
  const clearCart = useCallback(() => {
    setItems([]);  // Set items to empty array
  }, []);

  // Function to get total number of items in cart
  const getTotalItems = useCallback(() => {
    // Sum up quantities of all items
    return items.reduce((total, item) => total + item.quantity, 0);
  }, [items]);  // Recalculate when items change

  // Function to get total price of all items in cart
  const getTotalPrice = useCallback(() => {
    // Sum up (price × quantity) for all items
    return items.reduce((total, item) => total + (item.price * item.quantity), 0);
  }, [items]);  // Recalculate when items change

  // Return all cart functions and data
  // This is what components will receive when they use this hook
  return {
    items,              // Current cart items
    addToCart,          // Function to add item
    removeFromCart,     // Function to remove item
    updateQuantity,     // Function to update quantity
    clearCart,          // Function to clear cart
    getTotalItems,      // Function to get total items
    getTotalPrice       // Function to get total price
  };
};