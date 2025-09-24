<?php
// Cart class - Manages shopping cart functionality
// This class handles adding, removing, and calculating cart items

class Cart {
    // Private properties - only accessible within this class
    private $items = array();   // Array to store cart items
    private $conn;              // Database connection
    
    // Constructor - initialize cart with database connection
    public function __construct($db) {
        // Assign database connection
        $this->conn = $db;
        
        // Start session to maintain cart across page requests
        if (session_status() == PHP_SESSION_NONE) {
            session_start();
        }
        
        // Load cart items from session if they exist
        if(isset($_SESSION['cart_items'])) {
            $this->items = $_SESSION['cart_items'];
        }
    }

    // Method to add product to cart
    public function addToCart($product_id, $quantity = 1) {
        // Convert product_id to integer for security
        $product_id = (int)$product_id;
        
        // Convert quantity to integer and ensure it's at least 1
        $quantity = max(1, (int)$quantity);
        
        // Check if product already exists in cart
        if(isset($this->items[$product_id])) {
            // If exists, increase quantity
            $this->items[$product_id]['quantity'] += $quantity;
        } else {
            // If new product, get product details from database
            $product = $this->getProductDetails($product_id);
            
            // If product found, add to cart
            if($product) {
                $this->items[$product_id] = array(
                    'id' => $product_id,                    // Product ID
                    'name' => $product['name'],             // Product name
                    'price' => $product['price'],           // Product price
                    'quantity' => $quantity,                // Quantity in cart
                    'image_url' => $product['image_url']    // Product image
                );
            }
        }
        
        // Save cart to session
        $this->saveCartToSession();
        
        // Return success status
        return true;
    }

    // Method to remove product from cart
    public function removeFromCart($product_id) {
        // Convert to integer for security
        $product_id = (int)$product_id;
        
        // Check if product exists in cart
        if(isset($this->items[$product_id])) {
            // Remove the product from cart array
            unset($this->items[$product_id]);
            
            // Save updated cart to session
            $this->saveCartToSession();
            
            return true;
        }
        
        // Return false if product not found
        return false;
    }

    // Method to update quantity of product in cart
    public function updateQuantity($product_id, $quantity) {
        // Convert to integers
        $product_id = (int)$product_id;
        $quantity = (int)$quantity;
        
        // If quantity is 0 or less, remove product
        if($quantity <= 0) {
            return $this->removeFromCart($product_id);
        }
        
        // If product exists in cart, update quantity
        if(isset($this->items[$product_id])) {
            $this->items[$product_id]['quantity'] = $quantity;
            
            // Save to session
            $this->saveCartToSession();
            
            return true;
        }
        
        return false;
    }

    // Method to get all cart items
    public function getCartItems() {
        // Return array of all items in cart
        return $this->items;
    }

    // Method to get total number of items in cart
    public function getTotalItems() {
        // Initialize counter
        $total = 0;
        
        // Loop through all cart items
        foreach($this->items as $item) {
            // Add quantity of each item to total
            $total += $item['quantity'];
        }
        
        // Return total count
        return $total;
    }

    // Method to calculate total price of cart
    public function getTotalPrice() {
        // Initialize total price
        $total = 0;
        
        // Loop through all cart items
        foreach($this->items as $item) {
            // Add (price × quantity) to total
            $total += ($item['price'] * $item['quantity']);
        }
        
        // Return total price rounded to 2 decimal places
        return round($total, 2);
    }

    // Method to clear all items from cart
    public function clearCart() {
        // Empty the items array
        $this->items = array();
        
        // Remove cart from session
        unset($_SESSION['cart_items']);
        
        return true;
    }

    // Private method to get product details from database
    private function getProductDetails($product_id) {
        // SQL query to get product by ID
        $query = "SELECT id, name, price, image_url FROM products WHERE id = ? LIMIT 1";
        
        // Prepare statement
        $stmt = $this->conn->prepare($query);
        
        // Bind parameter
        $stmt->bindParam(1, $product_id);
        
        // Execute query
        $stmt->execute();
        
        // Return product data as associative array
        return $stmt->fetch(PDO::FETCH_ASSOC);
    }

    // Private method to save cart to session
    private function saveCartToSession() {
        // Store cart items in session
        $_SESSION['cart_items'] = $this->items;
    }
}
?>