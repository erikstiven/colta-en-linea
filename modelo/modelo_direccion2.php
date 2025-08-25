<?php
class Modelo_Direccion2
{
	private $conexion;
	function __construct()
	{
		require_once 'modelo_conexion.php';
		$this->conexion = new conexion();
		$this->conexion->conectar();
	}
	function agregar_detalle($combo_unidades, $iddireccion)
	{
		$sql = "call PA_AGREGAR_DEPARTAMENTO('$combo_unidades','$iddireccion')";
		if ($consulta = $this->conexion->conexion->query($sql)) {
			if ($row = mysqli_fetch_array($consulta)) {
				return $id = trim($row[0]); //retorna valores
			}
			$this->conexion->cerrar();
		}
	}
	function eliminar_unidad($iddetalle, $iddireccion)
	{
		$sql = "call PA_ELIMINAR_UNIDAD('$iddetalle','$iddireccion')";
		if ($consulta = $this->conexion->conexion->query($sql)) {
			if ($row = mysqli_fetch_array($consulta)) {
				return $id = trim($row[0]); //retorna valores
			}
			$this->conexion->cerrar();
		}
	}
	function combo_area()
	{
		$sql = "call PA_COMBOUNIDAD_SIN_ASIGNAR";
		$arreglo = array();
		if ($consulta = $this->conexion->conexion->query($sql)) {
			while ($consulta_VU = mysqli_fetch_array($consulta)) {
				$arreglo[] = $consulta_VU;
			}
			return $arreglo;
			$this->conexion->cerrar();
		}
	}
	function listar_unidades_asignadas($iddireccion)
	{
		$sql = "call PA_LISTAR_UNIDADES_ASIGNADAS('$iddireccion')";

		$arreglo = array();
		if ($consulta = $this->conexion->conexion->query($sql)) {

			while ($consulta_VU = mysqli_fetch_assoc($consulta)) {
				$arreglo["data"][] = $consulta_VU;
			}
			return $arreglo;
			$this->conexion->cerrar();
		}
	}
	function listar_direccion(){
		$sql = "call PA_LISTAR_DIRECCION";
		$arreglo = array();
		if ($consulta = $this->conexion->conexion->query($sql)) {
			while ($consulta_VU = mysqli_fetch_assoc($consulta)) {
				$arreglo["data"][] = $consulta_VU;
			}
			return $arreglo;
			$this->conexion->cerrar();
		}
	}

	function Registrar_Direccion($nombre, $idunidades_array)
	{
		$sql = "call PA_REGISTRAR_DIRECCION('$nombre')";
		if ($consulta = $this->conexion->conexion->query($sql)) {
			if ($row = mysqli_fetch_array($consulta)) {
				$id_direccion = trim($row[0]);
				if ($id_direccion != '2' && $id_direccion != '') {
					$array_idunidad = explode(",", $idunidades_array);
					$noregistradas = 0;
					$total = count($array_idunidad);
					$iddireccion = (int)$id_direccion;
					for ($i = 0; $i < $total; $i++) {
						$this->conexion->conectar();
						$id_unidad = (int)$array_idunidad[$i];
						$sql2 = "call PA_AGREGAR_DEPARTAMENTO('$id_unidad','$iddireccion')";
						if ($resultado2 = $this->conexion->conexion->query($sql2)) {
							if ($row2 = mysqli_fetch_array($resultado2)) {
								$dato = trim($row2[0]);
								if ($dato == '1') {
									$noregistradas++;
								}
								// echo "Resultado de PA_AGREGAR_DEPARTAMENTO: " . $dato . "\n"; // Depuración
								// echo "reultado noregistradas: " . $noregistradas . "\n";
							} else {
								// echo "Error al obtener resultado de PA_AGREGAR_DEPARTAMENTO para id_unidad: $id_unidad, id_direccion: $iddireccion\n";
							}
						} else {
							// echo "Error al ejecutar PA_AGREGAR_DEPARTAMENTO para id_unidad: $id_unidad, id_direccion: $iddireccion\n";
						}
						$this->conexion->cerrar();
					}
					return $noregistradas . "*" . $id_direccion;
				} else {
					return $id_direccion;
				}
			} else {
				return 0;
			}
		} else {
			echo "Error al ejecutar PA_REGISTRAR_DIRECCION para nombre: $nombre\n";
		}
		$this->conexion->cerrar();
	}


	function Modificar_Direccion($iddireccion, $nombre, $estatus)
	{
		$sql = "call PA_MODIFICAR_DIRECCION('$iddireccion','$nombre','$estatus')";
		if ($consulta = $this->conexion->conexion->query($sql)) {
			if ($row = mysqli_fetch_array($consulta)) {
				return $id = trim($row[0]); //retorna valores
			}
			$this->conexion->cerrar();
		}
	}
	function combo_direccion(){
		$sql = "call SP_LISTAR_DIRECCION";	
		$arreglo = array();
		if ($consulta = $this->conexion->conexion->query($sql)) {
			while ($consulta_VU = mysqli_fetch_array($consulta)) {
				$arreglo[] = $consulta_VU;
			}
			return $arreglo;
			$this->conexion->cerrar();	
		}
	}
	function combo_direccion_editar($iddireccion){
		$sql = "call SP_LISTAR_DIRECCION_EDITAR('$iddireccion')";	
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


