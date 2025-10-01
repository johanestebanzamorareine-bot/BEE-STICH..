<?php
$servername = "localhost";
$username = "root"; // por defecto en XAMPP
$password = "";     // por defecto vacío
$dbname = "beestich_database"; // pon el nombre real de tu base de datos

// Crear conexión
$conn = new mysqli($servername, $username, $password, $dbname);

// Verificar conexión
if ($conn->connect_error) {
    die("❌ Error en la conexión: " . $conn->connect_error);
}
// echo "✅ Conexión exitosa"; // opcional, puedes comentar esto
?>
