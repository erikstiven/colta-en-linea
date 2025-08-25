<?php
if (isset($_POST['validacion'])) {
	require '../../modelo/modelo_documento.php';
	$MC = new Modelo_documento();
	$id = htmlspecialchars($_POST['id'],ENT_QUOTES,'UTF-8');
	$consulta = $MC->combo_tipodocumento_editar($id);
	echo json_encode($consulta);
}else{
	header('Location: ../../index.php');
}
?>
