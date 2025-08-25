<?php
if (isset($_POST['validacion'])) {
    require '../../modelo/modelo_cargo.php';
    $MC = new Modelo_Cargo();
    $combo_cargo = htmlspecialchars(mb_strtoupper($_POST['cargo']), ENT_QUOTES, 'UTF-8');
    $idunidad      = htmlspecialchars(mb_strtoupper($_POST['idunidad']), ENT_QUOTES, 'UTF-8');
    $consulta  = $MC->agregar_equipo($combo_cargo, $idunidad);
    echo ($consulta);
} else {
    header('Location: ../../index.php');
}
