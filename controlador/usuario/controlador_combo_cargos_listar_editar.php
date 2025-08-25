<?php
if (isset($_POST['validacion'])) {
	require '../../modelo/modelo_usuario.php';
	$MT = new Modelo_usuario();
	$idunidad = htmlspecialchars(mb_strtoupper($_POST['idunidad_id']), ENT_QUOTES, 'UTF-8');
	$usuario = htmlspecialchars(mb_strtoupper($_POST['usuario']), ENT_QUOTES, 'UTF-8');
	$consulta = $MT->combo_cargo_listar_editar($idunidad, $usuario);
	echo json_encode($consulta);
} else {
	header('Location: ../../index.php');
}
