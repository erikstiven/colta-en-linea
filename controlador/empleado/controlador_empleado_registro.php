<?php
if (isset($_POST['validacion'])) {
    require_once '../../modelo/modelo_empleado.php';
    $nrodocumento   = htmlspecialchars(mb_strtoupper($_POST['nrodocumento']), ENT_QUOTES, 'UTF-8');
    $nombre         = htmlspecialchars(mb_strtoupper($_POST['nombre']), ENT_QUOTES, 'UTF-8');
    $apepat         = htmlspecialchars(mb_strtoupper($_POST['apepat']), ENT_QUOTES, 'UTF-8');
    $apemat         = htmlspecialchars(mb_strtoupper($_POST['apemat']), ENT_QUOTES, 'UTF-8');
    $fechanacimiento  = htmlspecialchars($_POST['fechanacimiento'], ENT_QUOTES, 'UTF-8');
    $movil        = htmlspecialchars($_POST['movil'], ENT_QUOTES, 'UTF-8');
    $email          = htmlspecialchars(mb_strtoupper($_POST['email']), ENT_QUOTES, 'UTF-8');
    $direccion      = htmlspecialchars(mb_strtoupper($_POST['direccion']), ENT_QUOTES, 'UTF-8');

    $MC = new Modelo_Empleado();
    $consulta = $MC->Registrar_Empleado($nombre, $apepat, $apemat, $fechanacimiento, $nrodocumento, $movil, $direccion, $email);
    echo $consulta;
} else {
    header('Location: ../../index.php');
}
