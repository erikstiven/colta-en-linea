<?php
if (isset($_POST['validacion'])) {
	require '../../modelo/modelo_chat.php';
	$MC = new Modelo_chat();
    $idremi = htmlspecialchars($_POST['idremi'],ENT_QUOTES,'UTF-8');
    $iddest = htmlspecialchars($_POST['iddest'],ENT_QUOTES,'UTF-8');
	$consulta = $MC->actualizar_estate($idremi,$iddest);
	echo ($consulta);
}else{
	header('Location: ../../index.php');
}
?>
