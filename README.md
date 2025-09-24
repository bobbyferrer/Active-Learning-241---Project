# Grocery Store App - PHP Backend + React Frontend

This is a complete grocery store application demonstrating Object-Oriented Programming concepts with PHP backend and React frontend.

## 🏗️ Project Structure

### Backend (PHP + MySQL)
```
backend/
├── config/
│   └── database.php          # Database connection class
├── classes/
│   ├── Product.php           # Base Product class
│   ├── FreshProduct.php      # Inherited class (extends Product)
│   └── Cart.php              # Cart management class
└── api/
    ├── products.php          # Products API endpoint
    └── cart.php              # Cart API endpoint
```

### Frontend (React + TypeScript)
```
src/
├── components/
│   ├── Header.tsx            # App header with cart button
│   ├── ProductCard.tsx       # Individual product display
│   └── Cart.tsx              # Shopping cart sidebar
├── hooks/
│   └── useCart.ts            # Custom cart management hook
├── data/
│   └── mockProducts.ts       # Mock data (simulates PHP API)
└── App.tsx                   # Main application component
```

## 🎯 Learning Objectives Demonstrated

### PHP Concepts:
1. **Object-Oriented Programming (OOP)**
   - Classes and objects
   - Properties and methods
   - Encapsulation (private, protected, public)

2. **Inheritance**
   - `FreshProduct` extends `Product`
   - Method overriding
   - Parent constructor calling

3. **Database Integration**
   - PDO for secure database connections
   - Prepared statements (SQL injection prevention)
   - CRUD operations

4. **API Development**
   - RESTful endpoints
   - JSON responses
   - Error handling
   - CORS headers

### React Concepts:
1. **Component Architecture**
   - Functional components
   - Props and state management
   - Component composition

2. **Hooks**
   - useState for state management
   - useEffect for side effects
   - Custom hooks (useCart)

3. **TypeScript Integration**
   - Interface definitions
   - Type safety
   - Props typing

## 🗄️ Database Setup

1. **Create Database:**
```sql
CREATE DATABASE grocery_store;
USE grocery_store;
```

2. **Run the SQL script:**
```bash
mysql -u root -p grocery_store < database/grocery_store.sql
```

This creates the `products` table with sample data.

## 🚀 PHP Backend Setup

1. **Configure Database:**
   - Edit `backend/config/database.php`
   - Update connection credentials

2. **Web Server:**
   - Place backend folder in your web server directory
   - Ensure PHP 7.4+ is installed
   - Enable PDO MySQL extension

3. **API Endpoints:**
   - `GET /backend/api/products.php` - Get all products
   - `GET /backend/api/cart.php` - Get cart items
   - `POST /backend/api/cart.php` - Add item to cart
   - `PUT /backend/api/cart.php` - Update cart item
   - `DELETE /backend/api/cart.php` - Remove cart item

## 🎨 React Frontend Setup

The React frontend is already configured and running with mock data.

**To connect to real PHP backend:**
1. Update API calls in components to use your PHP server URL
2. Replace mock data imports with actual fetch calls
3. Handle loading states and error responses

## 📚 Key Features Explained

### PHP Classes:

1. **Database Class:**
   - Singleton pattern for connection management
   - PDO with error handling
   - Secure connection configuration

2. **Product Class (Base):**
   - Properties: id, name, price, category, image_url
   - Methods: getAllProducts(), getProductById(), addProduct()
   - Database interaction with prepared statements

3. **FreshProduct Class (Inheritance):**
   - Extends Product class
   - Additional properties: expiry_date, origin
   - Overridden methods for fresh-specific functionality
   - Demonstrates inheritance and method overriding

4. **Cart Class:**
   - Session-based cart management
   - Methods: addToCart(), removeFromCart(), updateQuantity()
   - Price calculations and item counting

### React Components:

1. **App Component:**
   - Main application state management
   - Product fetching and cart integration
   - Layout and routing logic

2. **ProductCard Component:**
   - Individual product display
   - Add to cart functionality
   - Responsive design with hover effects

3. **Cart Component:**
   - Sliding sidebar cart
   - Quantity controls
   - Price calculations and checkout UI

4. **useCart Hook:**
   - Custom hook for cart state management
   - Encapsulates cart logic
   - Provides cart operations to components

## 🎓 Teaching Points

### For Students:

1. **OOP Concepts:**
   - Show how classes organize related data and functions
   - Explain inheritance with FreshProduct extending Product
   - Demonstrate encapsulation with private/protected properties

2. **Database Security:**
   - Always use prepared statements
   - Never trust user input
   - Proper error handling

3. **API Design:**
   - RESTful principles
   - Consistent response formats
   - Proper HTTP status codes

4. **Frontend Architecture:**
   - Component-based thinking
   - State management patterns
   - Separation of concerns

## 🔧 Customization Ideas

1. **Add More Product Types:**
   - Create `PackagedProduct`, `BeverageProduct` classes
   - Demonstrate multiple inheritance levels

2. **Enhanced Cart Features:**
   - Persistent cart (database storage)
   - Cart expiration
   - Discount calculations

3. **User Authentication:**
   - User registration/login
   - Personal cart management
   - Order history

4. **Advanced Features:**
   - Product search and filtering
   - Category management
   - Inventory tracking

## 📝 Comments Philosophy

Every line of code includes comments explaining:
- **What** the code does
- **Why** it's needed
- **How** it works
- **When** it executes

This makes the code perfect for educational purposes and student understanding.

## 🎯 Demo Flow

1. **Show PHP Classes:** Explain OOP concepts and inheritance
2. **Database Integration:** Show secure database operations
3. **API Endpoints:** Demonstrate RESTful API design
4. **React Frontend:** Show modern frontend development
5. **Integration:** Explain how frontend and backend communicate

Perfect for a comprehensive PHP and web development class! 🚀