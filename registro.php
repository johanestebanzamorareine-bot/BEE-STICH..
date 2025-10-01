<?php
include("conexion.php"); // incluye la conexión a la base de datos

// Procesar formulario solo si se envió
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $nombres = $_POST['nombres'];
    $apellidos = $_POST['apellidos'];
    $correo = $_POST['correo'];
    $usuario = $_POST['usuario'];
    $password = password_hash($_POST['password'], PASSWORD_DEFAULT); // encriptar contraseña
    $direccion = $_POST['direccion'];
    $telefono = $_POST['telefono'];
    $metodo_pago = $_POST['metodo_pago'];

    $sql = "INSERT INTO clientes (nombres, apellidos, correo, usuario, password, direccion, telefono, metodo_pago) 
            VALUES ('$nombres', '$apellidos', '$correo', '$usuario', '$password', '$direccion', '$telefono', '$metodo_pago')";

    if (mysqli_query($conn, $sql)) {
        $mensaje = "✅ Registro exitoso. Ahora puedes iniciar sesión.";
    } else {
        $mensaje = "❌ Error al registrar: " . mysqli_error($conn);
    }
}
?>