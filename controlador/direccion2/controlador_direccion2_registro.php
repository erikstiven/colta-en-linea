<?php
if (isset($_POST['validacion'])) {
    require '../../modelo/modelo_direccion2.php';
    $MT = new Modelo_Direccion2(); //Instanciamos
    $nombre             = htmlspecialchars(mb_strtoupper($_POST['nombre']), ENT_QUOTES, 'UTF-8');
    $idunidades_array = htmlspecialchars(mb_strtoupper($_POST['idunidades_array']), ENT_QUOTES, 'UTF-8');
    $consulta = $MT->Registrar_Direccion($nombre, $idunidades_array);
    echo $consulta;
} else {
    header('Location: ../../index.php');
}
