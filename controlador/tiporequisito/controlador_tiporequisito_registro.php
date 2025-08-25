<?php
if (isset($_POST['validacion'])) {
    require '../../modelo/modelo_tiporequisito.php';
    $MA = new Modelo_tiporequisito();
    $nombre = htmlspecialchars(mb_strtoupper($_POST['nombre']), ENT_QUOTES, 'UTF-8');
    $consulta = $MA->Registrar_tiporequisito($nombre);
    echo $consulta;
} else {
    header('Location: ../../index.php');
}
