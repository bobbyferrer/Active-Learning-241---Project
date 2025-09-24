import React from 'react';
import { useState, useEffect } from 'react';
import Header from './components/Header';
import ProductCard from './components/ProductCard';
import Cart from './components/Cart';
import { useCart } from './hooks/useCart';
import { getAllProducts, Product } from './data/mockProducts';
import { Loader2 } from 'lucide-react';

// Main App component - root component of the application
// This component manages the overall state and layout
function App() {
  // State for storing all products fetched from API
  const [products, setProducts] = useState<Product[]>([]);
  
  // State for loading indicator
  const [loading, setLoading] = useState(true);
  
  // State for controlling cart sidebar visibility
  const [isCartOpen, setIsCartOpen] = useState(false);
  
  // Use custom cart hook for cart management
  // This provides all cart functionality and state
  const {
    items: cartItems,           // Current cart items
    addToCart,                  // Function to add to cart
    removeFromCart,             // Function to remove from cart
    updateQuantity,             // Function to update quantity
    getTotalItems               // Function to get total item count
  } = useCart();

  // Effect to fetch products when component mounts
  // This simulates calling the PHP API endpoint
  useEffect(() => {
    // Async function to fetch products
    const fetchProducts = async () => {
      try {
        setLoading(true);  // Show loading indicator
        
        // In real app, this would be: fetch('/backend/api/products.php')
        const fetchedProducts = await getAllProducts();
        
        setProducts(fetchedProducts);  // Store products in state
      } catch (error) {
        // Handle any errors during fetch
        console.error('Error fetching products:', error);
      } finally {
        setLoading(false);  // Hide loading indicator
      }
    };

    // Call the fetch function
    fetchProducts();
  }, []);  // Empty dependency array means this runs once on mount

  // Function to handle adding product to cart
  // This is called when user clicks "Add to Cart" button
  const handleAddToCart = (productId: number) => {
    // Find the product by ID
    const product = products.find(p => p.id === productId);
    
    // If product found, add to cart
    if (product) {
      addToCart({
        id: product.id,
        name: product.name,
        price: product.price,
        image_url: product.image_url
      });
      
      // Optional: Show success message or animation
      console.log(`Added ${product.name} to cart`);
    }
  };

  // Function to open cart sidebar
  const handleCartClick = () => {
    setIsCartOpen(true);
  };

  // Function to close cart sidebar
  const handleCartClose = () => {
    setIsCartOpen(false);
  };

  return (
    // Main app container
    <div className="min-h-screen bg-gray-50">
      
      {/* Header component with cart button */}
      <Header 
        cartItemCount={getTotalItems()}  // Pass total item count for badge
        onCartClick={handleCartClick}    // Pass function to open cart
      />

      {/* Main content area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Page title and description */}
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-2">
            Fresh Products
          </h2>
          <p className="text-gray-600">
            Discover our wide selection of fresh groceries and pantry essentials
          </p>
        </div>

        {/* Loading state */}
        {/* Show spinner while products are being fetched */}
        {loading ? (
          <div className="flex justify-center items-center py-12">
            <Loader2 className="animate-spin text-blue-600" size={48} />
            <span className="ml-3 text-lg text-gray-600">Loading products...</span>
          </div>
        ) : (
          // Products grid
          // Show products in responsive grid layout
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              // Individual product card
              <ProductCard
                key={product.id}              // Unique key for React
                product={product}             // Pass product data
                onAddToCart={handleAddToCart} // Pass add to cart function
              />
            ))}
          </div>
        )}

        {/* Empty state when no products */}
        {!loading && products.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No products available</p>
          </div>
        )}
      </main>

      {/* Cart sidebar component */}
      <Cart
        items={cartItems}                    // Pass cart items
        isOpen={isCartOpen}                  // Pass open state
        onClose={handleCartClose}            // Pass close function
        onUpdateQuantity={updateQuantity}    // Pass update quantity function
        onRemoveItem={removeFromCart}        // Pass remove item function
      />
    </div>
  );
}

export default App;
