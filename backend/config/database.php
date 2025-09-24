<?php
// Database configuration file
// This file contains all database connection settings

class Database {
    // Database connection properties
    private $host = 'localhost';       // Database server address
    private $db_name = 'grocery_store'; // Name of the database
    private $username = 'root';         // Database username
    private $password = 'root';         // Database password
    private $port = '8889';             // MAMP MySQL port (important!)
    public $conn;                       // Connection object

    // Method to establish database connection
    public function getConnection() {
        $this->conn = null;

        try {
            // Create new PDO connection with MySQL (including port)
            $this->conn = new PDO(
                "mysql:host=" . $this->host . ";port=" . $this->port . ";dbname=" . $this->db_name,
                $this->username,
                $this->password
            );

            // Set PDO error mode to exception for better error handling
            $this->conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
        } catch(PDOException $exception) {
            // Display connection error message
            echo "Connection error: " . $exception->getMessage();
        }

        // Return the connection object
        return $this->conn;
    }
}
?>
