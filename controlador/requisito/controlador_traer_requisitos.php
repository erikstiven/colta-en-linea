<?php
if (isset($_POST['validacion'])) {
	require '../../modelo/modelo_requisitos.php';
	$MC = new Modelo_requisitos();
	$cmb_tipodocumento = htmlspecialchars($_POST['cmb_tipodocumento'],ENT_QUOTES,'UTF-8');
	$consulta = $MC->traer_requisitos($cmb_tipodocumento);
	echo json_encode($consulta);
}else{
	header('Location: ../../index.php');
}
?>
