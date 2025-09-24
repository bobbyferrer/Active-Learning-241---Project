-- SQL script to create grocery store database and sample data
-- Run this script in your MySQL database to set up the grocery app

-- Create database
CREATE DATABASE IF NOT EXISTS grocery_store;

-- Use the database
USE grocery_store;

-- Create products table
CREATE TABLE IF NOT EXISTS products (
    id INT AUTO_INCREMENT PRIMARY KEY,           -- Unique identifier for each product
    name VARCHAR(255) NOT NULL,                  -- Product name (required)
    price DECIMAL(10, 2) NOT NULL,              -- Product price with 2 decimal places
    category VARCHAR(100) NOT NULL,              -- Product category
    image_url VARCHAR(500) DEFAULT NULL,         -- URL for product image
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,  -- When product was added
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP  -- Last update time
);

-- Insert sample products
INSERT INTO products (name, price, category, image_url) VALUES
-- Fresh Products
('Fresh Apples', 3.99, 'fresh', 'https://images.pexels.com/photos/102104/pexels-photo-102104.jpeg'),
('Bananas', 2.49, 'fresh', 'https://images.pexels.com/photos/2872755/pexels-photo-2872755.jpeg'),
('Fresh Carrots', 1.99, 'fresh', 'https://images.pexels.com/photos/143133/pexels-photo-143133.jpeg'),
('Broccoli', 2.99, 'fresh', 'https://images.pexels.com/photos/47347/broccoli-vegetable-food-healthy-47347.jpeg'),
('Fresh Tomatoes', 3.49, 'fresh', 'https://images.pexels.com/photos/533280/pexels-photo-533280.jpeg'),

-- Dairy Products
('Whole Milk', 4.29, 'dairy', 'https://images.pexels.com/photos/236010/pexels-photo-236010.jpeg'),
('Cheddar Cheese', 5.99, 'dairy', 'https://images.pexels.com/photos/773253/pexels-photo-773253.jpeg'),
('Greek Yogurt', 6.49, 'dairy', 'https://images.pexels.com/photos/1435735/pexels-photo-1435735.jpeg'),
('Butter', 4.99, 'dairy', 'https://images.pexels.com/photos/209540/pexels-photo-209540.jpeg'),

-- Pantry Items
('Whole Wheat Bread', 3.29, 'pantry', 'https://images.pexels.com/photos/209196/pexels-photo-209196.jpeg'),
('Brown Rice', 4.99, 'pantry', 'https://images.pexels.com/photos/723198/pexels-photo-723198.jpeg'),
('Olive Oil', 8.99, 'pantry', 'https://images.pexels.com/photos/33783/olive-oil-salad-dressing-cooking-olive.jpg'),
('Pasta', 2.99, 'pantry', 'https://images.pexels.com/photos/1437267/pexels-photo-1437267.jpeg'),

-- Snacks
('Mixed Nuts', 7.99, 'snacks', 'https://images.pexels.com/photos/1295572/pexels-photo-1295572.jpeg'),
('Granola Bars', 5.49, 'snacks', 'https://images.pexels.com/photos/1092730/pexels-photo-1092730.jpeg');

-- Create a view for easy product browsing
CREATE VIEW product_summary AS
SELECT 
    id,
    name,
    price,
    category,
    CASE 
        WHEN price < 3.00 THEN 'Budget'
        WHEN price BETWEEN 3.00 AND 6.00 THEN 'Regular'
        ELSE 'Premium'
    END as price_range
FROM products;

-- Show all products (for testing)
SELECT * FROM products ORDER BY category, name;