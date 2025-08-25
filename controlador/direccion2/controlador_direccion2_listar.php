<?php
if (isset($_POST['validacion'])) {
    require '../../modelo/modelo_direccion2.php';
	$MT = new Modelo_Direccion2();
	$consulta = $MT->listar_direccion();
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
