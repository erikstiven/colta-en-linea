<?php
if (isset($_POST['validacion'])) {
	require '../../modelo/modelo_direccion2.php';
	$MC = new Modelo_Direccion2();
	$iddetalle       = htmlspecialchars(mb_strtoupper($_POST['iddetalle']), ENT_QUOTES, 'UTF-8');
	$iddireccion = htmlspecialchars(mb_strtoupper($_POST['iddireccion2']), ENT_QUOTES, 'UTF-8');
	$consulta  = $MC->eliminar_unidad($iddetalle, $iddireccion);
	echo ($consulta);
} else {
	header('Location: ../../index.php');
}
