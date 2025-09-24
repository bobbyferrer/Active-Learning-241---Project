import React from 'react';
import { ShoppingCart, Plus } from 'lucide-react';

// Interface to define the structure of a product object
// This ensures type safety in TypeScript
interface Product {
  id: number;           // Unique identifier for the product
  name: string;         // Product name
  price: number;        // Product price
  category: string;     // Product category
  image_url: string;    // URL for product image
}

// Interface for component props
// This defines what data the ProductCard component expects to receive
interface ProductCardProps {
  product: Product;                           // The product object to display
  onAddToCart: (productId: number) => void;  // Function to call when adding to cart
}

// ProductCard component - displays individual product information
// This is a functional component that receives props and returns JSX
const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  
  // Function to handle add to cart button click
  // This prevents the default form submission and calls the parent function
  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();  // Prevent any default button behavior
    onAddToCart(product.id);  // Call the function passed from parent component
  };

  return (
    // Main card container with styling
    // Uses Tailwind CSS classes for responsive design and hover effects
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
      
      {/* Product image container */}
      {/* Sets fixed height and uses object-cover to maintain aspect ratio */}
      <div className="h-48 bg-gray-200 overflow-hidden">
        <img
          src={product.image_url}           // Image source from product data
          alt={product.name}                // Alt text for accessibility
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
          onError={(e) => {                 // Handle broken images
            // If image fails to load, show a placeholder
            const target = e.target as HTMLImageElement;
            target.src = 'https://images.pexels.com/photos/264636/pexels-photo-264636.jpeg';
          }}
        />
      </div>

      {/* Product information section */}
      {/* Contains product name, category, price, and add to cart button */}
      <div className="p-4">
        
        {/* Product category badge */}
        {/* Small colored badge to show product category */}
        <div className="mb-2">
          <span className="inline-block bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full uppercase tracking-wide">
            {product.category}
          </span>
        </div>

        {/* Product name */}
        {/* Large, bold text for the product title */}
        <h3 className="text-lg font-semibold text-gray-800 mb-2">
          {product.name}
        </h3>

        {/* Price and add to cart section */}
        {/* Flexbox layout to align price and button */}
        <div className="flex items-center justify-between">
          
          {/* Product price */}
          {/* Formatted as currency with green color */}
          <span className="text-xl font-bold text-green-600">
            ${product.price.toFixed(2)}  {/* Format price to 2 decimal places */}
          </span>

          {/* Add to cart button */}
          {/* Interactive button with hover effects and icon */}
          <button
            onClick={handleAddToCart}     // Call function when clicked
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            aria-label={`Add ${product.name} to cart`}  // Accessibility label
          >
            <Plus size={16} />            {/* Plus icon from lucide-react */}
            <ShoppingCart size={16} />    {/* Shopping cart icon */}
            Add
          </button>
        </div>
      </div>
    </div>
  );
};

// Export the component so it can be used in other files
export default ProductCard;