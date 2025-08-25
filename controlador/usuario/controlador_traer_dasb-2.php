<?php
if (isset($_POST['validacion'])) {
	include '../../modelo/modelo_usuario.php';
	$MC = new Modelo_usuario();
	$mov_cargo    = htmlspecialchars($_POST['id_usuario'],ENT_QUOTES,'UTF-8');
	$consulta = $MC->traer_dash_2($mov_cargo);
	echo json_encode($consulta);
}else{
	header('Location: ../../index.php');
}
?>