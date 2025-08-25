<?php
$mysqli = new mysqli("localhost", "root", "", "bd_gad2");
if ($mysqli->connect_error) {
    die("Error de conexión: " . $mysqli->connect_error);
}

// Establecer la codificación de caracteres a UTF-8
if (!$mysqli->set_charset("utf8mb4")) {
    printf("Error cargando el conjunto de caracteres utf8mb4: %s\n", $mysqli->error);
    exit();
}
?>