<?php
if (isset($_POST['validacion'])) {
    require '../../modelo/modelo_documento.php';
	$MC = new Modelo_documento();
    $txtidarea    = htmlspecialchars($_POST['txtidarea'],ENT_QUOTES,'UTF-8');
    $combo_estado = htmlspecialchars($_POST['combo_estado'],ENT_QUOTES,'UTF-8');
    $tipo_usuario = htmlspecialchars($_POST['tipo_usuario'],ENT_QUOTES,'UTF-8');
	$consulta = $MC->listar_documentos($txtidarea,$combo_estado,$tipo_usuario);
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