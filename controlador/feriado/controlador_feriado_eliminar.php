<?php
if (isset($_POST['validacion'])) {
    require '../../modelo/modelo_feriado.php';
    $MA = new Modelo_feriado();
    $feriados_id = htmlspecialchars(mb_strtoupper($_POST['feriados_id']), ENT_QUOTES, 'UTF-8');
    $consulta = $MA->eliminar_feriado($feriados_id);
    echo $consulta;
} else {
    header('Location: ../../index.php');
}
