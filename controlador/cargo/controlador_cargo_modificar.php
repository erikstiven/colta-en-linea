<?php
if (isset($_POST['validacion'])) {
    require '../../modelo/modelo_cargo.php';
    $MA = new Modelo_Cargo(); //Instanciamos
    $idcargo = htmlspecialchars($_POST['idcargo'], ENT_QUOTES, 'UTF-8');
    $nombre = htmlspecialchars(mb_strtoupper($_POST['nombre']), ENT_QUOTES, 'UTF-8');
    $estatus = htmlspecialchars(mb_strtoupper($_POST['estatus']), ENT_QUOTES, 'UTF-8');
    $consulta = $MA->Modificar_Cargo($idcargo, $nombre, $estatus);
    echo $consulta;
} else {
    header('Location: ../../index.php');
}
