<?php
if (isset($_POST['validacion'])) {
    require '../../modelo/modelo_cargo.php';
    $MA = new Modelo_Cargo(); //Instanciamos
    $nombre = htmlspecialchars(mb_strtoupper($_POST['nombre']), ENT_QUOTES, 'UTF-8');
    $consulta = $MA->Registrar_Cargo($nombre);
    echo $consulta;
} else {
    header('Location: ../../index.php');
}
