<?php
// Credenciales
$usuario_valido = "usuario@correo.com";
$contrasena_valida = "123456";

// Recoger datos enviados
$email = $_POST['email'] ?? '';
$password = $_POST['password'] ?? '';

// Validaciones básicas
if (empty($email) || empty($password)) {
  echo "<p style='color: red;'>Por favor completa todos los campos.</p>";
  exit;
}

// Validación de email
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
  echo "<p style='color: red;'>Correo electrónico inválido.</p>";
  exit;
}

// Validar credenciales
if ($email === $usuario_valido && $password === $contrasena_valida) {
  echo "<p style='color: green;'>Inicio de sesión exitoso.</p>";

} else {
  echo "<p style='color: red;'>Credenciales incorrectas.</p>";
}
?>
