<?php
if (isset($_POST['validacion'])) {
    require '../../modelo/modelo_tipodocumento.php';
    $MT = new Modelo_Tipodocumento(); //Instanciamos
    $nombre             = htmlspecialchars(mb_strtoupper($_POST['nombre']), ENT_QUOTES, 'UTF-8');
    $idrequisitos_array = htmlspecialchars(mb_strtoupper($_POST['idrequisitos_array']), ENT_QUOTES, 'UTF-8');
    $consulta = $MT->Registrar_TipoDocumento($nombre, $idrequisitos_array);
    echo $consulta;
} else {
    header('Location: ../../index.php');
}
