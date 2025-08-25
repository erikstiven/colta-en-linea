<?php
if (isset($_POST['validacion'])) {
    require '../../modelo/modelo_tiporequisito.php';
    $MT = new Modelo_tiporequisito();
    $idtiporequisito = htmlspecialchars(mb_strtoupper($_POST['idtiporequisito']), ENT_QUOTES, 'UTF-8');
    $nombre   = htmlspecialchars(mb_strtoupper($_POST['nombre']), ENT_QUOTES, 'UTF-8');
    $estatus  = htmlspecialchars(mb_strtoupper($_POST['estatus']), ENT_QUOTES, 'UTF-8');
    $consulta = $MT->Modificar_tiporequerimiento($idtiporequisito, $nombre, $estatus);
    echo $consulta;
} else {
    header('Location: ../../index.php');
}
