<?php
	class Modelo_configurar
	{
		private $conexion;
		function __construct()
		{
		    require_once 'modelo_conexion.php';
		    $this->conexion = new conexion();
			$this->conexion->conectar();
		}
		function traer_configuracion(){
			$sql = "call PA_TRAER_CONFIGURACION";
			$arreglo = array();
			if ($consulta = $this->conexion->conexion->query($sql)) {
				while ($consulta_VU = mysqli_fetch_array($consulta)) {
					$arreglo[] = $consulta_VU;
				}
				return $arreglo;
				$this->conexion->cerrar();
			}
		}
		function Modificar_horario($id,$txt_inicio,$txt_final,$combo_laborable){
			$sql = "call PA_ACTUALIZARHORARIO('$id','$txt_inicio','$txt_final','$combo_laborable')";
			if ($resultado = $this->conexion->conexion->query($sql)){
				return 1;
			}
			else{
				return 0;
			}
			$this->conexion->cerrar();
		}
		
	}
?>