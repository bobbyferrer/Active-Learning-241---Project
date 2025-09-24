<?php
// API endpoint for cart operations
// This file handles adding items to cart and retrieving cart contents

// Set headers for API response
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE");
header("Access-Control-Max-Age: 3600");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");

// Include required files
include_once '../config/database.php';
include_once '../classes/Cart.php';

// Create database connection
$database = new Database();
$db = $database->getConnection();

// Check database connection
if($db === null) {
    http_response_code(500);
    echo json_encode(array("message" => "Database connection failed."));
    exit();
}

// Create Cart object
$cart = new Cart($db);

// Get HTTP method (GET, POST, PUT, DELETE)
$method = $_SERVER['REQUEST_METHOD'];

// Handle different HTTP methods
switch($method) {
    case 'GET':
        // Get cart items
        handleGetCart($cart);
        break;
        
    case 'POST':
        // Add item to cart
        handleAddToCart($cart);
        break;
        
    case 'PUT':
        // Update cart item quantity
        handleUpdateCart($cart);
        break;
        
    case 'DELETE':
        // Remove item from cart
        handleRemoveFromCart($cart);
        break;
        
    default:
        // Method not allowed
        http_response_code(405);
        echo json_encode(array("message" => "Method not allowed."));
        break;
}

// Function to handle GET request - retrieve cart items
function handleGetCart($cart) {
    // Get all cart items
    $items = $cart->getCartItems();
    
    // Get cart totals
    $total_items = $cart->getTotalItems();
    $total_price = $cart->getTotalPrice();
    
    // Prepare response array
    $response = array(
        "items" => array_values($items),    // Convert associative array to indexed array
        "total_items" => $total_items,      // Total number of items
        "total_price" => $total_price       // Total price
    );
    
    // Return success response
    http_response_code(200);
    echo json_encode($response);
}

// Function to handle POST request - add item to cart
function handleAddToCart($cart) {
    // Get POST data
    $data = json_decode(file_get_contents("php://input"));
    
    // Check if required data is provided
    if(!empty($data->product_id)) {
        // Get product ID and quantity (default to 1)
        $product_id = $data->product_id;
        $quantity = isset($data->quantity) ? $data->quantity : 1;
        
        // Add product to cart
        if($cart->addToCart($product_id, $quantity)) {
            // Success response
            http_response_code(201);
            echo json_encode(array("message" => "Product added to cart successfully."));
        } else {
            // Error response
            http_response_code(503);
            echo json_encode(array("message" => "Unable to add product to cart."));
        }
    } else {
        // Bad request - missing product ID
        http_response_code(400);
        echo json_encode(array("message" => "Unable to add to cart. Data is incomplete."));
    }
}

// Function to handle PUT request - update cart item quantity
function handleUpdateCart($cart) {
    // Get PUT data
    $data = json_decode(file_get_contents("php://input"));
    
    // Check if required data is provided
    if(!empty($data->product_id) && isset($data->quantity)) {
        // Update cart item quantity
        if($cart->updateQuantity($data->product_id, $data->quantity)) {
            // Success response
            http_response_code(200);
            echo json_encode(array("message" => "Cart updated successfully."));
        } else {
            // Error response
            http_response_code(503);
            echo json_encode(array("message" => "Unable to update cart."));
        }
    } else {
        // Bad request
        http_response_code(400);
        echo json_encode(array("message" => "Unable to update cart. Data is incomplete."));
    }
}

// Function to handle DELETE request - remove item from cart
function handleRemoveFromCart($cart) {
    // Get DELETE data
    $data = json_decode(file_get_contents("php://input"));
    
    // Check if product ID is provided
    if(!empty($data->product_id)) {
        // Remove product from cart
        if($cart->removeFromCart($data->product_id)) {
            // Success response
            http_response_code(200);
            echo json_encode(array("message" => "Product removed from cart successfully."));
        } else {
            // Error response
            http_response_code(503);
            echo json_encode(array("message" => "Unable to remove product from cart."));
        }
    } else {
        // Bad request
        http_response_code(400);
        echo json_encode(array("message" => "Unable to remove from cart. Product ID is required."));
    }
}
?>