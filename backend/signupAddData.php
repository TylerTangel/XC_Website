<?php
// Error reporting for development
ini_set('display_errors', 0);
error_reporting(E_ALL);

// CORS and headers
$allowedOrigins = [
    "http://localhost:5173",
    "http://localhost:5174"
];

$origin = $_SERVER["HTTP_ORIGIN"] ?? "";

if (in_array($origin, $allowedOrigins, true)) {
    header("Access-Control-Allow-Origin: " . $origin);
}

header("Vary: Origin");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: X-Requested-With, Content-Type, Origin, Cache-Control, Pragma");

if ($_SERVER["REQUEST_METHOD"] === "OPTIONS") {
    http_response_code(200);
    exit;
}

// DB connection
require_once __DIR__ . "/config.php";

if ($conn->connect_error) {
    http_response_code(500);
    echo json_encode(["error" => "Database connection failed"]);
    exit();
}

// Check method
if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    http_response_code(405);
    echo json_encode(["error" => "Method not allowed"]);
    exit();
}

// Get and decode JSON input
$data = json_decode(file_get_contents("php://input"), true);

if (!isset($data["userfname"]) ||!isset($data["userlname"])
    || !isset($data["useremail"]) || !isset($data["userpsw"]) || !isset($data["userstudent"])) {
    http_response_code(400);
    echo json_encode(["error" => "Missing required fields"]);
    exit();
}

$fName = trim($data["userfname"]);
$lName = trim($data["userlname"]);
$email = trim($data["useremail"]);
$psw = trim($data["userpsw"]);
$hashedPassword = password_hash($psw, PASSWORD_DEFAULT);
$student = trim($data["userstudent"]);

if ($fName === "" || $lName === "" || $email === "" || $psw === "") {
    http_response_code(402);
    echo json_encode(["error" => "Empty fields are not allowed"]);
    exit();
}

// Step 0: Check if email already exists
$check = $conn->prepare("SELECT email FROM xc_schedules.log_ins WHERE email = ?");
$check->bind_param("s", $email);
$check->execute();
$check->store_result();

if ($check->num_rows > 0) {
    http_response_code(409);
    echo json_encode(["error" => "Account already exists"]);
    $check->close();
    $conn->close();
    exit();
}

$check->close();


// Add the new user
// Step 1: Insert into users
$stmt1 = $conn->prepare("INSERT INTO xc_schedules.log_ins (email, password, fname, lname, student) VALUES (?, ?, ?, ?, ?)");
$stmt1->bind_param("ssssi", $email, $hashedPassword, $fName, $lName, $student);

if (!$stmt1->execute()) {
    http_response_code(500);
    echo json_encode(["error" => "Failed to insert user"]);
    $stmt1->close();
    $conn->close();
    exit();
}

$lastID = $conn->insert_id; // Get the ID of the inserted recipe

$stmt1->close(); // Always close when done
$conn->close();
?>
