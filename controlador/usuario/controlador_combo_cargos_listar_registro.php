<?php
if (isset($_POST['validacion'])) {
	require '../../modelo/modelo_usuario.php';
	$MT = new Modelo_usuario();
	$idunidad = htmlspecialchars(mb_strtoupper($_POST['idunidad_id']), ENT_QUOTES, 'UTF-8');
	$consulta = $MT->combo_cargo_listar_registro($idunidad);
	echo json_encode($consulta);
} else {
	header('Location: ../../index.php');
}
