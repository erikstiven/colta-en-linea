<?php
if (isset($_POST['validacion'])) {
    require '../../modelo/modelo_tiporequisito.php';
	$MT = new Modelo_tiporequisito();
	$consulta = $MT->listar_tiporequisito();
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
