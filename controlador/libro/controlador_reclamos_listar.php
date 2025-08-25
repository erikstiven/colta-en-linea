<?php
if (isset($_POST['validacion'])) {
	require '../../modelo/modelo_libro.php';
	$MC = new Modelo_libro();
    $tiporeclamo = htmlspecialchars($_POST['combo_tiporeclamo'],ENT_QUOTES,'UTF-8');
	$consulta = $MC->listar_reclamos($tiporeclamo);
	if ($consulta) {
		echo json_encode($consulta);
	}else{
		echo '{
		    "sEcho": 1,
		    "iTotalRecords": "0",
		    "iTotalDisplayRecords": "0",
		    "aaData": []
		}';
	}
}else{
	header('Location: ../../index.php');
}
?>
