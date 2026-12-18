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

if (!isset($data["useremail"]) || !isset($data["userpsw"])) {
    http_response_code(400);
    echo json_encode(["error" => "Missing required fields"]);
    exit();
}

$email = trim($data["useremail"]);
$psw = trim($data["userpsw"]);

if ($email === "" || $psw === "") {
    http_response_code(402);
    echo json_encode(["error" => "Empty fields are not allowed"]);
    exit();
}

// Step 2: Check if password matches
$check = $conn->prepare("SELECT user_ID, password, fname, student FROM xc_schedules.log_ins WHERE email = ?");
$check->bind_param("s", $email);
$check->execute();
$check->store_result();

if ($check->num_rows === 0) {
    http_response_code(409);
    echo json_encode(["error" => "Email not found"]);
    $check->close();
    $conn->close();
    exit();
}

$check->bind_result($userID, $hashedPassword, $fname, $student);
$check->fetch();

if (!password_verify($psw, $hashedPassword)) {
    http_response_code(412);
    echo json_encode(["error" => "Password doesn't match"]);
    $check->close();
    $conn->close();
    exit();
}

echo json_encode([
    "userID" => $userID,
    "fname" => $fname,
    "student" => $student
]);

$check->close();
$conn->close();
?>
