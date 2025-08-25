<?php
if (isset($_POST['validacion'])) {
	require '../../modelo/modelo_tipodocumento.php';
	$MT = new Modelo_Tipodocumento();
	$idtipodocumento = htmlspecialchars(mb_strtoupper($_POST['idtipodocumento']), ENT_QUOTES, 'UTF-8');
	$consulta = $MT->listar_requisitos_asignados($idtipodocumento);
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
