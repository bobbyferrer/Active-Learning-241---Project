-- Create database
CREATE DATABASE IF NOT EXISTS grocery_store;
USE grocery_store;

-- Drop table if it already exists
DROP TABLE IF EXISTS products;

-- Create products table
CREATE TABLE products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    category VARCHAR(50) NOT NULL,
    image_url VARCHAR(255) DEFAULT NULL
);

-- Insert sample data
INSERT INTO products (name, price, category, image_url) VALUES
('Apple', 1.50, 'Fruit', 'https://via.placeholder.com/150?text=Apple'),
('Banana', 0.75, 'Fruit', 'https://via.placeholder.com/150?text=Banana'),
('Milk', 2.00, 'Dairy', 'https://via.placeholder.com/150?text=Milk'),
('Bread', 1.25, 'Bakery', 'https://via.placeholder.com/150?text=Bread'),
('Eggs (12 pack)', 2.50, 'Dairy', 'https://via.placeholder.com/150?text=Eggs'),
('Chicken Breast', 5.99, 'Meat', 'https://via.placeholder.com/150?text=Chicken'),
('Rice (1kg)', 1.99, 'Grains', 'https://via.placeholder.com/150?text=Rice'),
('Orange Juice', 3.50, 'Beverages', 'https://via.placeholder.com/150?text=Juice');
