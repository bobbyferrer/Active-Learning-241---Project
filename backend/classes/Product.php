<?php
// Product class - Base class for all products
// This demonstrates Object-Oriented Programming concepts

class Product {
    // Protected properties - can be accessed by child classes
    protected $conn;        // Database connection
    protected $table_name = "products"; // Table name in database

    // Public properties - product attributes
    public $id;             // Product unique identifier
    public $name;           // Product name
    public $price;          // Product price
    public $category;       // Product category
    public $image_url;      // Product image URL

    // Constructor - runs when object is created
    public function __construct($db) {
        // Assign database connection to class property
        $this->conn = $db;
    }

    // Method to fetch all products from database
    public function getAllProducts() {
        // SQL query to select all products
        $query = "SELECT id, name, price, category, image_url FROM " . $this->table_name . " ORDER BY name";
        
        // Prepare the SQL statement
        $stmt = $this->conn->prepare($query);
        
        // Execute the query
        $stmt->execute();
        
        // Return the result set
        return $stmt;
    }

    // Method to get a single product by ID
    public function getProductById($id) {
        // SQL query to select one product by ID
        $query = "SELECT id, name, price, category, image_url FROM " . $this->table_name . " WHERE id = ? LIMIT 0,1";
        
        // Prepare the statement
        $stmt = $this->conn->prepare($query);
        
        // Bind the ID parameter to prevent SQL injection
        $stmt->bindParam(1, $id);
        
        // Execute the query
        $stmt->execute();
        
        // Fetch the row as associative array
        $row = $stmt->fetch(PDO::FETCH_ASSOC);
        
        // If product found, assign values to object properties
        if($row) {
            $this->id = $row['id'];
            $this->name = $row['name'];
            $this->price = $row['price'];
            $this->category = $row['category'];
            $this->image_url = $row['image_url'];
            return true;
        }
        
        // Return false if product not found
        return false;
    }

    // Method to add new product to database
    public function addProduct() {
        // SQL query to insert new product
        $query = "INSERT INTO " . $this->table_name . " 
                  SET name=:name, price=:price, category=:category, image_url=:image_url";
        
        // Prepare the statement
        $stmt = $this->conn->prepare($query);
        
        // Clean and sanitize input data
        $this->name = htmlspecialchars(strip_tags($this->name));
        $this->price = htmlspecialchars(strip_tags($this->price));
        $this->category = htmlspecialchars(strip_tags($this->category));
        $this->image_url = htmlspecialchars(strip_tags($this->image_url));
        
        // Bind parameters to prevent SQL injection
        $stmt->bindParam(":name", $this->name);
        $stmt->bindParam(":price", $this->price);
        $stmt->bindParam(":category", $this->category);
        $stmt->bindParam(":image_url", $this->image_url);
        
        // Execute the query and return true/false
        if($stmt->execute()) {
            return true;
        }
        return false;
    }
}
?>