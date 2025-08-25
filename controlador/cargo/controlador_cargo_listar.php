<?php
if (isset($_POST['validacion'])) {
	require '../../modelo/modelo_cargo.php';
	$MA = new Modelo_Cargo();
	$consulta = $MA->listar_cargo();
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
