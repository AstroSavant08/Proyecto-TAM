<?php
session_start();
include 'conexion.php';
header('Content-Type: application/json');
error_reporting(0); // Silenciar errores visuales para no romper el JSON

$data = json_decode(file_get_contents("php://input"));
$user = $data->username;
$pass = $data->password;

$stmt = $conn->prepare("SELECT id, user_name, password FROM usuarios WHERE user_name = ?");
$stmt->bind_param("s", $user);
$stmt->execute();
$result = $stmt->get_result();

if ($row = $result->fetch_assoc()) {
    // Verificar contraseña (soporta hash para nuevos y texto plano para importados)
    if (password_verify($pass, $row['password']) || $pass === $row['password']) {
        $_SESSION['user_id'] = $row['id'];
        $_SESSION['username'] = $row['user_name'];
        echo json_encode(['success' => true, 'username' => $row['user_name']]);
    } else {
        echo json_encode(['success' => false, 'message' => 'Contraseña incorrecta.']);
    }
} else {
    echo json_encode(['success' => false, 'message' => 'Usuario no encontrado.']);
}
$stmt->close();
$conn->close();
?>