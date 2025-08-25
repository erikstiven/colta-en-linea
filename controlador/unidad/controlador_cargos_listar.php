<?php
if (isset($_POST['validacion'])) {
    require '../../modelo/modelo_unidad.php';
	$MT = new Modelo_Unidad();
	$consulta = $MT->listar_cargo();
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