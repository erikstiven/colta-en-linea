<?php
if (isset($_POST['validacion'])) {
	require '../../modelo/modelo_chat.php';
	$MC = new Modelo_chat();
    $idremi = htmlspecialchars($_POST['idremi'],ENT_QUOTES,'UTF-8');
    $iddest = htmlspecialchars($_POST['iddest'],ENT_QUOTES,'UTF-8');
    $idusuario = htmlspecialchars($_POST['idusuario'],ENT_QUOTES,'UTF-8');
    $mensaje   = htmlspecialchars($_POST['mensaje'],ENT_QUOTES,'UTF-8');
	$consulta  = $MC->registrar_mensaje($idremi,$iddest,$idusuario,$mensaje);
	echo ($consulta);
}else{
	header('Location: ../../index.php');
}
?>
