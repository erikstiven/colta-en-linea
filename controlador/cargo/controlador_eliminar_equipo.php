<?php
if (isset($_POST['validacion'])) {
	require '../../modelo/modelo_cargo.php';
	$MC = new Modelo_Cargo();
	$iddetalle       = htmlspecialchars(mb_strtoupper($_POST['iddetalle']), ENT_QUOTES, 'UTF-8');
	$idunidad = htmlspecialchars(mb_strtoupper($_POST['idunidad']), ENT_QUOTES, 'UTF-8');
	$consulta  = $MC->eliminar_equipo($iddetalle, $idunidad);
	echo ($consulta);
} else {
	header('Location: ../../index.php');
}
