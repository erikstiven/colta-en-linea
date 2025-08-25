<?php
if (isset($_POST['validacion'])) {
    require '../../modelo/modelo_area.php';
    $MA = new Modelo_Area();//Instanciamos
    $nombre = htmlspecialchars(mb_strtoupper($_POST['nombre']),ENT_QUOTES,'UTF-8');
    $consulta = $MA->Registrar_Area($nombre);
    echo $consulta;
}else{
    header('Location: ../../index.php');
}
?>