<?php
	class Modelo_libro
	{
		private $conexion;
		function __construct()
		{
		    require_once 'modelo_conexion.php';
		    $this->conexion = new conexion();
			$this->conexion->conectar();
		}
		function traer_datos_editar(){
			$sql = "call PA_TRAER_DATOS_LIBRO_RECLAMOS()";	
			$arreglo = array();
			if ($consulta = $this->conexion->conexion->query($sql)) {
				while ($consulta_VU = mysqli_fetch_array($consulta)) {
					$arreglo[] = $consulta_VU;
				}
				return $arreglo;
				$this->conexion->cerrar();	
			}
		}
		function listar_reclamos($tiporeclamo){
			$sql = "call PA_LISTAR_RECLAMOS('$tiporeclamo')";
			$arreglo = array();
			if ($consulta = $this->conexion->conexion->query($sql)) {
				while ($consulta_VU = mysqli_fetch_assoc($consulta)) {
					$arreglo["data"][] = $consulta_VU;
				}
				return $arreglo;
				$this->conexion->cerrar();
			}
		}
		function modificar_datos_libro($txt_id,$txt_titulo,$text_descripcion,$archivo){
            $sql = "call PA_MODIFICAR_DATOS_LIBRO('$txt_id','$txt_titulo','$text_descripcion','$archivo')";
			if ($consulta = $this->conexion->conexion->query($sql)) {
				if ($row = mysqli_fetch_array($consulta)) {
                        return $id= trim($row[0]);//retorna valores
				}
				$this->conexion->cerrar();
			}
        }
		function registrar_reclamo($tipodoc,$txt_dni,$txt_nombre,$txt_apellidopaterno,$txt_apellidomaterno,$txt_correo,$txt_telefono,$txt_celular,$txt_direccion,$combo_tiporeclamo,$text_descripcion,$archivo){
            $sql = "call PA_REGISTRAR_RECLAMO('$tipodoc','$txt_dni','$txt_nombre','$txt_apellidopaterno','$txt_apellidomaterno','$txt_correo','$txt_telefono','$txt_celular','$txt_direccion','$combo_tiporeclamo','$text_descripcion','$archivo')";
			if ($consulta = $this->conexion->conexion->query($sql)) {
				if ($row = mysqli_fetch_array($consulta)) {
                        return $id= trim($row[0]);//retorna valores
				}
				$this->conexion->cerrar();
			}
        }
	}
?>