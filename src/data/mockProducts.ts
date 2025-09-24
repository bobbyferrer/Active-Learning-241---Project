// Mock product data for the React frontend
// This simulates the data that would come from the PHP backend API
// In a real application, this would be fetched from backend/api/products.php

// Interface to define product structure
// This ensures type safety and consistency
export interface Product {
  id: number;           // Unique identifier
  name: string;         // Product name
  price: number;        // Product price
  category: string;     // Product category
  image_url: string;    // Product image URL
}

// Array of mock products
// This data matches what the PHP backend would return
export const mockProducts: Product[] = [
  // Fresh Products
  {
    id: 1,
    name: 'Fresh Apples',
    price: 3.99,
    category: 'fresh',
    image_url: 'https://images.pexels.com/photos/102104/pexels-photo-102104.jpeg'
  },
  {
    id: 2,
    name: 'Bananas',
    price: 2.49,
    category: 'fresh',
    image_url: 'https://images.pexels.com/photos/2872755/pexels-photo-2872755.jpeg'
  },
  {
    id: 3,
    name: 'Fresh Carrots',
    price: 1.99,
    category: 'fresh',
    image_url: 'https://images.pexels.com/photos/143133/pexels-photo-143133.jpeg'
  },
  {
    id: 4,
    name: 'Broccoli',
    price: 2.99,
    category: 'fresh',
    image_url: 'https://images.pexels.com/photos/47347/broccoli-vegetable-food-healthy-47347.jpeg'
  },
  {
    id: 5,
    name: 'Fresh Tomatoes',
    price: 3.49,
    category: 'fresh',
    image_url: 'https://images.pexels.com/photos/533280/pexels-photo-533280.jpeg'
  },

  // Dairy Products
  {
    id: 6,
    name: 'Whole Milk',
    price: 4.29,
    category: 'dairy',
    image_url: 'https://images.pexels.com/photos/236010/pexels-photo-236010.jpeg'
  },
  {
    id: 7,
    name: 'Cheddar Cheese',
    price: 5.99,
    category: 'dairy',
    image_url: 'https://images.pexels.com/photos/773253/pexels-photo-773253.jpeg'
  },
  {
    id: 8,
    name: 'Greek Yogurt',
    price: 6.49,
    category: 'dairy',
    image_url: 'https://images.pexels.com/photos/1435735/pexels-photo-1435735.jpeg'
  },
  {
    id: 9,
    name: 'Butter',
    price: 4.99,
    category: 'dairy',
    image_url: 'https://images.pexels.com/photos/209540/pexels-photo-209540.jpeg'
  },

  // Pantry Items
  {
    id: 10,
    name: 'Whole Wheat Bread',
    price: 3.29,
    category: 'pantry',
    image_url: 'https://images.pexels.com/photos/209196/pexels-photo-209196.jpeg'
  },
  {
    id: 11,
    name: 'Brown Rice',
    price: 4.99,
    category: 'pantry',
    image_url: 'https://images.pexels.com/photos/723198/pexels-photo-723198.jpeg'
  },
  {
    id: 12,
    name: 'Olive Oil',
    price: 8.99,
    category: 'pantry',
    image_url: 'https://images.pexels.com/photos/33783/olive-oil-salad-dressing-cooking-olive.jpg'
  },
  {
    id: 13,
    name: 'Pasta',
    price: 2.99,
    category: 'pantry',
    image_url: 'https://images.pexels.com/photos/1437267/pexels-photo-1437267.jpeg'
  },

  // Snacks
  {
    id: 14,
    name: 'Mixed Nuts',
    price: 7.99,
    category: 'snacks',
    image_url: 'https://images.pexels.com/photos/1295572/pexels-photo-1295572.jpeg'
  },
  {
    id: 15,
    name: 'Granola Bars',
    price: 5.49,
    category: 'snacks',
    image_url: 'https://images.pexels.com/photos/1092730/pexels-photo-1092730.jpeg'
  }
];

// Function to get all products
// This simulates an API call to the PHP backend
export const getAllProducts = (): Promise<Product[]> => {
  // Return a promise to simulate async API call
  return new Promise((resolve) => {
    // Simulate network delay
    setTimeout(() => {
      resolve(mockProducts);  // Return the mock data
    }, 500);  // 500ms delay
  });
};

// Function to get products by category
// This would correspond to a filtered API call
export const getProductsByCategory = (category: string): Promise<Product[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      // Filter products by category
      const filteredProducts = mockProducts.filter(
        product => product.category.toLowerCase() === category.toLowerCase()
      );
      resolve(filteredProducts);
    }, 300);
  });
};

// Function to get a single product by ID
// This simulates getting product details
export const getProductById = (id: number): Promise<Product | null> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      // Find product by ID
      const product = mockProducts.find(product => product.id === id);
      resolve(product || null);  // Return product or null if not found
    }, 200);
  });
};