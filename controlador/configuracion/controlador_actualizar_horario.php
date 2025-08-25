<?php
if (isset($_POST['validacion'])) {
    require '../../modelo/modelo_configurar.php';
    $MC = new Modelo_configurar();
    $id         = htmlspecialchars($_POST['id'], ENT_QUOTES, 'UTF-8');
    $txt_inicio = htmlspecialchars(mb_strtoupper($_POST['txt_inicio']), ENT_QUOTES, 'UTF-8');
    $txt_final  = htmlspecialchars(mb_strtoupper($_POST['txt_final']), ENT_QUOTES, 'UTF-8');
    $combo_laborable  = htmlspecialchars(mb_strtoupper($_POST['combo_laborable']), ENT_QUOTES, 'UTF-8');
    $consulta = $MC->Modificar_horario($id, $txt_inicio, $txt_final, $combo_laborable);
    echo $consulta;
} else {
    header('Location: ../../index.php');
}
