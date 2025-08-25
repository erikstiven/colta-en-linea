<?php
if (isset($_POST['validacion'])) {
	require '../../modelo/modelo_tipodocumento.php';
	$MC = new Modelo_Tipodocumento();
	$iddetalle       = htmlspecialchars(mb_strtoupper($_POST['iddetalle']), ENT_QUOTES, 'UTF-8');
	$idtipodocumento = htmlspecialchars(mb_strtoupper($_POST['idtipodocumento']), ENT_QUOTES, 'UTF-8');
	$consulta  = $MC->eliminar_requisito($iddetalle, $idtipodocumento);
	echo ($consulta);
} else {
	header('Location: ../../index.php');
}
