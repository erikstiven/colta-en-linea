<?php
if (isset($_POST['validacion'])) {
    require '../../modelo/modelo_documento.php';
	$MC = new Modelo_documento();
    $txtnrodocumento    = htmlspecialchars($_POST['txtnrodocumento'],ENT_QUOTES,'UTF-8');
    $cbm_anio = htmlspecialchars($_POST['cbm_anio'],ENT_QUOTES,'UTF-8');
	$consulta = $MC->listar_documentos_admin_dni($txtnrodocumento,$cbm_anio);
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
