<?php
if (isset($_POST['validacion'])) {
	require '../../modelo/modelo_direccion2.php';
	$MT = new Modelo_Direccion2();
	$iddireccion = htmlspecialchars(mb_strtoupper($_POST['iddireccion2']), ENT_QUOTES, 'UTF-8');
	$consulta = $MT->listar_unidades_asignadas($iddireccion);
	if ($consulta) {
		echo json_encode($consulta);
	} else {
		echo '{
		    "sEcho": 1,
		    "iTotalRecords": "0",
		    "iTotalDisplayRecords": "0",
		    "aaData": []
		}';
	}
} else {
	header('Location: ../../index.php');
}
