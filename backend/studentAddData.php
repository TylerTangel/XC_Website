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

// Only allow POST
if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    http_response_code(405);
    echo json_encode(["error" => "Method not allowed"]);
    exit();
}

// Get JSON input
$data = json_decode(file_get_contents("php://input"), true);

// Validate userID
$userID = isset($data['userID']) ? (int)$data['userID'] : null;
if (!$userID) {
    http_response_code(400);
    echo json_encode(["error" => "Missing userID"]);
    exit();
}

// Validate classes array
if (!isset($data['userclasses']) || !is_array($data['userclasses'])) {
    http_response_code(400);
    echo json_encode(["error" => "Invalid or missing userclasses"]);
    exit();
}

$userclasses = $data['userclasses'];

// VALIDATION PASS
foreach ($userclasses as $index => $cls) {

    $courseCode = trim($cls['courseCode'] ?? "");

    if ($courseCode === "") {
        http_response_code(400);
        echo json_encode(["error" => "Missing courseCode at index $index"]);
        exit();
    }

    if (!isset($cls['times']) || !is_array($cls['times'])) {
        http_response_code(400);
        echo json_encode(["error" => "Missing times array at index $index"]);
        exit();
    }

    foreach ($cls['times'] as $timeIndex => $time) {
        $days = $time['days'] ?? [];
        $start = $time['start'] ?? "";
        $end = $time['end'] ?? "";

        // Skip completely empty time slot
        if ($start === "" && $end === "" && empty($days)) {
            continue;
        }

        // Reject partially filled time slot
        if ($start === "" || $end === "" || empty($days)) {
            http_response_code(400);
            echo json_encode([
                "error" => "Invalid time slot",
                "classIndex" => $index,
                "timeIndex" => $timeIndex
            ]);
            exit();
        }
    }
}

// INSERT DATA
foreach ($data['userclasses'] as $clsIndex => $cls) {
    $courseCode = trim($cls['courseCode']);

    // Insert class
    $stmtClass = $conn->prepare("INSERT INTO courses (user_ID, course_code) VALUES (?, ?)");
    $stmtClass->bind_param("is", $userID, $courseCode);
    if (!$stmtClass->execute()) {
        http_response_code(500);
        echo json_encode([
            "error" => "Failed to insert class",
            "sql_error" => $stmtClass->error,
            "classIndex" => $clsIndex,
            "courseCode" => $courseCode
        ]);
        $stmtClass->close();
        $conn->close();
        exit();
    }
    $courseID = $conn->insert_id;
    $stmtClass->close();

    // Insert each time slot
    foreach ($cls['times'] as $timeIndex => $time) {
        // Function to format times properly
        $formatTime = function($t) {
            $t = trim($t ?? "");
            if (!$t) return null;
            $parsed = strtotime($t);
            if ($parsed === false) return null;
            return date("H:i:s", $parsed);
        };

        $startTime = $formatTime($time['start'] ?? "");
        $endTime   = $formatTime($time['end'] ?? "");
        $days      = $time['days'] ?? [];

        if (!$startTime || !$endTime) {
            http_response_code(400);
            echo json_encode([
                "error" => "Invalid start or end time format",
                "courseIndex" => $clsIndex,
                "timeIndex" => $timeIndex,
                "originalStart" => $time['start'] ?? "",
                "originalEnd" => $time['end'] ?? ""
            ]);
            $conn->close();
            exit();
        }

        $monday    = in_array("M", $days) ? 1 : 0;
        $tuesday   = in_array("T", $days) ? 1 : 0;
        $wednesday = in_array("W", $days) ? 1 : 0;
        $thursday  = in_array("R", $days) ? 1 : 0;
        $friday    = in_array("F", $days) ? 1 : 0;

        $stmtTime = $conn->prepare("
            INSERT INTO course_time_slots
            (course_ID, start_time, end_time, monday, tuesday, wednesday, thursday, friday)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        ");
        $stmtTime->bind_param(
            "issiiiii",
            $courseID,
            $startTime,
            $endTime,
            $monday,
            $tuesday,
            $wednesday,
            $thursday,
            $friday
        );

        if (!$stmtTime->execute()) {
            http_response_code(500);
            echo json_encode([
                "error" => "Failed to insert time slot",
                "sql_error" => $stmtTime->error,
                "courseIndex" => $clsIndex,
                "timeIndex" => $timeIndex,
                "courseCode" => $courseCode
            ]);
            $stmtTime->close();
            $conn->close();
            exit();
        }
        $stmtTime->close();
    }
}

$conn->close();

echo json_encode([
    "success" => true,
    "userID" => $userID
]);
?>
