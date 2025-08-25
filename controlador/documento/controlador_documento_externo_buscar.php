<?php
if (isset($_POST['validacion'])) {
	require '../../modelo/modelo_documento.php';
	$MC = new Modelo_documento();
	$txtnrodocumento = htmlspecialchars($_POST['txtnrodocumento'],ENT_QUOTES,'UTF-8');
	$cbm_anio        = htmlspecialchars($_POST['cbm_anio'],ENT_QUOTES,'UTF-8');
	// $txt_dni         = htmlspecialchars($_POST['txt_dni'],ENT_QUOTES,'UTF-8');
	$consulta = $MC->buscar_documento_externo($txtnrodocumento,$cbm_anio);
	// $consulta = $MC->buscar_documento_externo($txtnrodocumento,$cbm_anio,$txt_dni);
	echo json_encode($consulta);
}else{
	header('Location: ../../index.php');
}
?>
