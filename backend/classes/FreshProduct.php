<?php
// Include the parent Product class
require_once 'Product.php';

// FreshProduct class - Demonstrates inheritance (extends Product)
// This class inherits all properties and methods from Product class
class FreshProduct extends Product {
    // Additional properties specific to fresh products
    public $expiry_date;    // Expiration date for fresh products
    public $origin;         // Where the product comes from

    // Constructor - calls parent constructor and adds fresh product specific setup
    public function __construct($db) {
        // Call parent constructor to initialize database connection
        parent::__construct($db);
        
        // Update table name for fresh products (if using separate table)
        // For this demo, we'll use the same products table
        $this->table_name = "products";
    }

    // Override parent method to include fresh product specific fields
    public function getAllFreshProducts() {
        // SQL query to get only fresh products (category = 'fresh')
        $query = "SELECT id, name, price, category, image_url 
                  FROM " . $this->table_name . " 
                  WHERE category = 'fresh' 
                  ORDER BY name";
        
        // Prepare the statement
        $stmt = $this->conn->prepare($query);
        
        // Execute the query
        $stmt->execute();
        
        // Return the result set
        return $stmt;
    }

    // Method specific to fresh products - check if product is expired
    public function isExpired() {
        // Get current date
        $current_date = date('Y-m-d');
        
        // Compare expiry date with current date
        if($this->expiry_date < $current_date) {
            return true;  // Product is expired
        }
        return false;     // Product is still fresh
    }

    // Method to get days until expiry
    public function getDaysUntilExpiry() {
        // Get current date
        $current_date = new DateTime();
        
        // Create DateTime object for expiry date
        $expiry = new DateTime($this->expiry_date);
        
        // Calculate difference between dates
        $interval = $current_date->diff($expiry);
        
        // Return number of days (negative if expired)
        return $expiry < $current_date ? -$interval->days : $interval->days;
    }
}
?>