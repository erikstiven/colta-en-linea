<?php
if (isset($_POST['validacion'])) {
    require '../../modelo/modelo_tipodocumento.php';
    $MC = new Modelo_Tipodocumento();
    $combo_tiporequisitos = htmlspecialchars(mb_strtoupper($_POST['combo_tiporequisitos']), ENT_QUOTES, 'UTF-8');
    $idtipodocumento      = htmlspecialchars(mb_strtoupper($_POST['idtipodocumento']), ENT_QUOTES, 'UTF-8');
    $consulta  = $MC->agregar_detalle($combo_tiporequisitos, $idtipodocumento);
    echo ($consulta);
} else {
    header('Location: ../../index.php');
}
