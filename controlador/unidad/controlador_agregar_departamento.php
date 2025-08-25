<?php
if (isset($_POST['validacion'])) {
    require '../../modelo/modelo_direccion2.php';
    $MC = new Modelo_Direccion2();
    $combo_unidades = htmlspecialchars(mb_strtoupper($_POST['combo_unidades']), ENT_QUOTES, 'UTF-8');
    $iddireccion      = htmlspecialchars(mb_strtoupper($_POST['iddireccion2']), ENT_QUOTES, 'UTF-8');
    $consulta  = $MC->agregar_detalle($combo_unidades, $iddireccion);
    echo ($consulta);
} else {
    header('Location: ../../index.php');
}
