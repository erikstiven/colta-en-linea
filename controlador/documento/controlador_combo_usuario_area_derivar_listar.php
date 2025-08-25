<?php
if (isset($_POST['validacion'])) {
	require '../../modelo/modelo_documento.php';
	$MC = new Modelo_documento();
	$area_id        = htmlspecialchars($_POST['idunidad_id'],ENT_QUOTES,'UTF-8');
	$idusuario = htmlspecialchars($_POST['idusuario'],ENT_QUOTES,'UTF-8');
	$consulta = $MC->combo_area_usuario_derivar($area_id,$idusuario);
	echo json_encode($consulta);
}else{
	header('Location: ../../index.php');
}
?>
