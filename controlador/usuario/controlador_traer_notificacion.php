<?php
if (isset($_POST['validacion'])) {
	include '../../modelo/modelo_usuario.php';
	$MC = new Modelo_usuario();
	$txtidarea    = htmlspecialchars($_POST['txtidarea'],ENT_QUOTES,'UTF-8');
    $tipo_usuario = htmlspecialchars($_POST['tipo_usuario'],ENT_QUOTES,'UTF-8');
	$consulta = $MC->traer_notificacion($txtidarea,$tipo_usuario);
	echo json_encode($consulta);
}else{
	header('Location: ../../index.php');
}
?>