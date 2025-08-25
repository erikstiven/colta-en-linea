<?php
if (isset($_POST['validacion'])) {
    require '../../modelo/modelo_anuncio.php';
	$MA = new Modelo_Anuncio();
	$consulta = $MA->listar_anuncio_publico();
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
