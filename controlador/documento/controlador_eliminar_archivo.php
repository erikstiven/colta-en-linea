<?php
if (isset($_POST['validacion'])) {
    require '../../modelo/modelo_documento.php';
    $MC = new Modelo_documento();
	$ruta = htmlspecialchars($_POST['ruta'],ENT_QUOTES,'UTF-8');
    $id  = htmlspecialchars($_POST['id'],ENT_QUOTES,'UTF-8');
	$consulta = $MC->eliminar_archivo($id);
    if ($consulta==1) {
        unlink('../../Vista/documento/'.$ruta);
    }
	echo $consulta;
}else{
    header('Location: ../../index.php');
}
?>
