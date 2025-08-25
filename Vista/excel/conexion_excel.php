<?php
$mysqli = new mysqli("localhost", "root", "", "bd_gad2");
if (mysqli_connect_errno()) {
    echo 'Conexion Fallida : ', mysqli_connect_error();
    exit();
}

// Establecer la codificación de caracteres a UTF-8
if (!$mysqli->set_charset("utf8mb4")) {
    printf("Error cargando el conjunto de caracteres utf8mb4: %s\n", $mysqli->error);
    exit();
}

function conexion()
{
    $conn = mysqli_connect("localhost", "root", "", "bd_gad2");
    if (!$conn) {
        die("Conexión fallida: " . mysqli_connect_error());
    }
    mysqli_set_charset($conn, "utf8mb4");
    return $conn;
}