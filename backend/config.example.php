<?php

$host = "localhost";
$user = "your_database_username";
$pass = "your_database_password";
$dbname = "xc_schedules";

$conn = new mysqli($host, $user, $pass, $dbname);

if ($conn->connect_error) {
    error_log("Database connection failed: " . $conn->connect_error);
    http_response_code(500);
    echo json_encode(["error" => "Database connection failed"]);
    exit;
}