<?php
if (isset($_POST['validacion'])) {
	require '../../modelo/modelo_unidad.php';
	$MT = new Modelo_Unidad();
	$idunidad = htmlspecialchars(mb_strtoupper($_POST['idunidad']), ENT_QUOTES, 'UTF-8');
	$consulta = $MT->listar_cargos_asignados($idunidad);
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
