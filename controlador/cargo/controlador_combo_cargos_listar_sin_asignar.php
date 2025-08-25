<?php
if (isset($_POST['validacion'])) {
	require '../../modelo/modelo_cargo.php';
	$MT = new Modelo_Cargo();
	$idunidad = htmlspecialchars(mb_strtoupper($_POST['unidad_id']), ENT_QUOTES, 'UTF-8');
	$consulta = $MT->combo_cargo_listar_sin_asignar($idunidad);
	echo json_encode($consulta);
} else {
	header('Location: ../../index.php');
}
