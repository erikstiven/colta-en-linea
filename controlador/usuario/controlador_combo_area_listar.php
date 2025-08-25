<?php
if (isset($_POST['validacion'])) {
	require '../../modelo/modelo_usuario.php';
	$MC = new Modelo_Usuario();
	$iddireccion = htmlspecialchars(mb_strtoupper($_POST['iddireccion']), ENT_QUOTES, 'UTF-8');
	$consulta = $MC->combo_area($iddireccion);
	echo json_encode($consulta);
} else {
	header('Location: ../../index.php');
}
