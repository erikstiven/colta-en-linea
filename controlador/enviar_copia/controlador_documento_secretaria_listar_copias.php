<?php
if (isset($_POST['validacion'])) {
    require '../../modelo/modelo_enviarcopia.php';
	$MC = new Modelo_enviarcopia();
    $txtidarea    = htmlspecialchars($_POST['txtidarea'],ENT_QUOTES,'UTF-8');
    $combo_estado = htmlspecialchars($_POST['combo_estado'],ENT_QUOTES,'UTF-8');
	$consulta = $MC->listar_documentos_copias($txtidarea,$combo_estado);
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
