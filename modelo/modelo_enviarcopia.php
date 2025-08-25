<?php
	class Modelo_enviarcopia
	{
		private $conexion;
		function __construct()
		{
		    require_once 'modelo_conexion.php';
		    $this->conexion = new conexion();
			$this->conexion->conectar();
		}
		function listar_documentos_copias($txtidarea,$combo_estado){
			$sql = "call PA_LISTAR_DOCUMENTOS_SECRE_COPIAS('$txtidarea','$combo_estado')";
			$arreglo = array();
			if ($consulta = $this->conexion->conexion->query($sql)) {
				while ($consulta_VU = mysqli_fetch_assoc($consulta)) {
					$arreglo["data"][] = $consulta_VU;
				}
				return $arreglo;
				$this->conexion->cerrar();
			}
		}
		function combo_area_copia($cbm_area_origen,$cmb_area_destino){
			$sql = "call PA_COMBOAREA_COPIA('$cbm_area_origen','$cmb_area_destino')";
			$arreglo = array();
			if ($consulta = $this->conexion->conexion->query($sql)) {
				while ($consulta_VU = mysqli_fetch_array($consulta)) {
					$arreglo[] = $consulta_VU;
				}
				return $arreglo;
				$this->conexion->cerrar();	
			}
		}
	}
	//
?>