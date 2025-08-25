<?php
if (isset($_POST['validacion'])) {
    require '../../modelo/modelo_feriado.php';
    $MA = new Modelo_feriado();
    $id_feriado  = htmlspecialchars($_POST['id_feriado'], ENT_QUOTES, 'UTF-8');
    $dia_feriado = htmlspecialchars(mb_strtoupper($_POST['dia_feriado']), ENT_QUOTES, 'UTF-8');
    $mes_feriado = htmlspecialchars(mb_strtoupper($_POST['mes_feriado']), ENT_QUOTES, 'UTF-8');
    $consulta = $MA->modificar_feriado($id_feriado, $dia_feriado, $mes_feriado);
    echo $consulta;
} else {
    header('Location: ../../index.php');
}
