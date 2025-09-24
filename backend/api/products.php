<?php
// API endpoint to get all products
// This file handles HTTP requests and returns JSON responses

// Set headers for API response
header("Access-Control-Allow-Origin: *");                    // Allow requests from any domain
header("Content-Type: application/json; charset=UTF-8");     // Set response type to JSON
header("Access-Control-Allow-Methods: GET");                 // Allow GET requests
header("Access-Control-Max-Age: 3600");                      // Cache preflight response
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");

// Include database configuration and Product class
include_once '../config/database.php';
include_once '../classes/Product.php';

// Create database connection
$database = new Database();
$db = $database->getConnection();

// Check if database connection was successful
if($db === null) {
    // Return error response if connection failed
    http_response_code(500);
    echo json_encode(array("message" => "Database connection failed."));
    exit();
}

// Create Product object
$product = new Product($db);

// Get all products from database
$stmt = $product->getAllProducts();

// Get number of rows returned
$num = $stmt->rowCount();

// Check if products were found
if($num > 0) {
    // Initialize products array
    $products_arr = array();
    $products_arr["records"] = array();

    // Loop through each product row
    while ($row = $stmt->fetch(PDO::FETCH_ASSOC)) {
        // Extract row data
        extract($row);

        // Create product item array
        $product_item = array(
            "id" => $id,                    // Product ID
            "name" => $name,                // Product name
            "price" => floatval($price),    // Product price (convert to float)
            "category" => $category,        // Product category
            "image_url" => $image_url       // Product image URL
        );

        // Add product to products array
        array_push($products_arr["records"], $product_item);
    }

    // Set response code to 200 (OK)
    http_response_code(200);

    // Return products as JSON
    echo json_encode($products_arr);
} else {
    // No products found
    http_response_code(404);
    echo json_encode(array("message" => "No products found."));
}
?>