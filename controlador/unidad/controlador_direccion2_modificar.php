<?php
if (isset($_POST['validacion'])) {
    require '../../modelo/modelo_direccion2.php';
    $MT = new Modelo_Direccion2(); //Instanciamos
    $iddireccion = htmlspecialchars(mb_strtoupper($_POST['iddireccion2']), ENT_QUOTES, 'UTF-8');
    $nombre = htmlspecialchars(mb_strtoupper($_POST['nombre']), ENT_QUOTES, 'UTF-8');
    $estatus = htmlspecialchars(mb_strtoupper($_POST['estatus']), ENT_QUOTES, 'UTF-8');
    $consulta = $MT->Modificar_Direccion($iddireccion, $nombre, $estatus);
    echo $consulta;
} else {
    header('Location: ../../index.php');
}
