<?php
if (isset($_POST['validacion'])) {
    require '../../modelo/modelo_tipodocumento.php';
	$MC = new Modelo_Tipodocumento();
	$consulta = $MC->combo_tipo_requisitos();
	echo json_encode($consulta);
}else{
	header('Location: ../../index.php');
}
?>
