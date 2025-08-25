<?php
	class Modelo_usuario
	{
		private $conexion;
		function __construct()
		{
		    require_once 'modelo_conexion.php';
		    $this->conexion = new conexion();
			$this->conexion->conectar();
		}
		function listar_dia_laborable(){
			$sql = "call PA_LISTAR_DIA_LABORABLE";
			$arreglo = array();
			if ($consulta = $this->conexion->conexion->query($sql)) {

				while ($consulta_VU = mysqli_fetch_assoc($consulta)) {
					$arreglo["data"][] = $consulta_VU;
				}
				return $arreglo;
				$this->conexion->cerrar();
			}
		}
		function actualizar_firma($idtrabajador,$archivo){
			$sql = "call PA_EDITARFIRMA('$idtrabajador','$archivo')";
			if ($resultado = $this->conexion->conexion->query($sql)){
				return 1;
			}
			else{
				return 0;
			}
			$this->conexion->cerrar();
		}
		function traer_notificacion($txtidarea,$tipo_usuario){
			$sql = "call PA_TRAER_NOTIFICACION_DOCUMENTO('$txtidarea','$tipo_usuario')";	
			$arreglo = array();
			if ($consulta = $this->conexion->conexion->query($sql)) {

				while ($consulta_VU = mysqli_fetch_array($consulta)) {
					$arreglo[] = $consulta_VU;
				}
				return $arreglo;
				$this->conexion->cerrar();	
			}
		}
		function traer_logo(){
			$sql = "call PA_TRAER_DATOS_EMPRESA()";	
			$arreglo = array();
			if ($consulta = $this->conexion->conexion->query($sql)) {

				while ($consulta_VU = mysqli_fetch_array($consulta)) {
					$arreglo[] = $consulta_VU;
				}
				return $arreglo;
				$this->conexion->cerrar();	
			}
		}
		function actualizar_datos_empresa($txt_idempresa,$txt_razon_empresa,$txt_email_empresa,$txt_codigo_empresa,$txt_celular_empresa,$txt_direccion_empresa,$archivo,$smtp,$correo_contrasena){
			$sql = "call PA_EDITAREMPRESA('$txt_idempresa','$txt_razon_empresa','$txt_email_empresa','$txt_codigo_empresa','$txt_celular_empresa','$txt_direccion_empresa','$archivo','$smtp','$correo_contrasena')";
			if ($resultado = $this->conexion->conexion->query($sql)){
				return 1;
			}
			else{
				return 0;
			}
			$this->conexion->cerrar();
		}
		function actualizar_foto($txt_idtrabajador_usuario,$archivo){
			$sql = "call PA_EDITARFOTO('$txt_idtrabajador_usuario','$archivo')";
			if ($resultado = $this->conexion->conexion->query($sql)){
				return 1;
			}
			else{
				return 0;
			}
			$this->conexion->cerrar();
		}
		function editar_clave($idusuario,$clave){
			$sql = "call PA_EDITARCLAVE('$idusuario','$clave')";
			if ($resultado = $this->conexion->conexion->query($sql)){
				return 1;
			}
			else{
				return 0;
			}
			$this->conexion->cerrar();
		}
		function restablecer_contrasena($email, $usuario, $cedula, $contrasena) {
			$sql = "CALL PA_RESTABLECER_CONTRA('$email', '$usuario', '$cedula', '$contrasena')";
			if ($resultado = $this->conexion->conexion->query($sql)) {
				$row = $resultado->fetch_assoc();
				$this->conexion->cerrar();
				return $row['resultado']; // Suponiendo que el SP retorna un valor en una columna llamada 'resultado'
			} else {
				$this->conexion->cerrar();
				return null; // O algún valor que indique error
			}
		}
		function Verificar_usuario($usuario,$pass){
			$sql = "call PA_VERIFICARUSUARIO('$usuario')";
			$arreglo = array();
			if ($consulta = $this->conexion->conexion->query($sql)) {
				while ($consulta_VU = mysqli_fetch_array($consulta)) {
					if(password_verify($pass, $consulta_VU["usu_contra"]))
                    {
                        $arreglo[] = $consulta_VU;
                    }
				}
				return $arreglo;
				$this->conexion->cerrar();
			}
		}
		function buscar_administrador($buscar){
			$sql = "call PA_VERIFICARUSUARIO('$buscar')";	
			$arreglo = array();
			if ($consulta = $this->conexion->conexion->query($sql)) {

				while ($consulta_VU = mysqli_fetch_array($consulta)) {
					$arreglo[] = $consulta_VU;
				}
				return $arreglo;
				$this->conexion->cerrar();	
			}
		}
		function editar_cuenta($usuario,$original,$nueva){
			$sql = "call PA_EDITARCUENTA('$usuario','$original','$nueva')";
			if ($resultado = $this->conexion->conexion->query($sql)){
				return 1;
			}
			else{
				return 0;
			}
			$this->conexion->cerrar();
		}
		function listar_usuario(){
			$sql = "call PA_LISTAR_USUARIO";

			$arreglo = array();
			if ($consulta = $this->conexion->conexion->query($sql)) {

				while ($consulta_VU = mysqli_fetch_assoc($consulta)) {
					$arreglo["data"][] = $consulta_VU;
				}
				return $arreglo;
				$this->conexion->cerrar();
			}
		}
		function Modificar_Estatus_Usuario($idusuario,$estatus){
			$sql = "call PA_MODIFICAR_ESTATUS_USUARIO('$idusuario','$estatus')";
			if ($resultado = $this->conexion->conexion->query($sql)){
				return 1;
			}
			else{
				return 0;
			}
			$this->conexion->cerrar();
		}
		function listar_area_editar($idarea){
			$sql = "call PA_LISTARAREA_USUARIO('$idarea')";	
			$arreglo = array();
			if ($consulta = $this->conexion->conexion->query($sql)) {
				while ($consulta_VU = mysqli_fetch_array($consulta)) {
					$arreglo[] = $consulta_VU;
				}
				return $arreglo;
				$this->conexion->cerrar();	
			}
		}
		function combo_area($iddireccion){
			$sql = "CALL PA_COMBO_AREA_REGISTRO('$iddireccion')";
			$arreglo = array();
			if ($consulta = $this->conexion->conexion->query($sql)) {
				while ($consulta_VU = mysqli_fetch_array($consulta)) {
					$arreglo[] = $consulta_VU;
				}
				return $arreglo;
				$this->conexion->cerrar();	
			}
		}
		function combo_area_interno(){
			$sql = "call PA_COMBOAREA_INTERNO";	
			$arreglo = array();
			if ($consulta = $this->conexion->conexion->query($sql)) {
				while ($consulta_VU = mysqli_fetch_array($consulta)) {
					$arreglo[] = $consulta_VU;
				}
				return $arreglo;
				$this->conexion->cerrar();	
			}
		}
		function combo_rol(){
			$sql = "call SP_LISTAR_SELECT_ROL";	
			$arreglo = array();
			if ($consulta = $this->conexion->conexion->query($sql)) {
				while ($consulta_VU = mysqli_fetch_array($consulta)) {
					$arreglo[] = $consulta_VU;
				}
				return $arreglo;
				$this->conexion->cerrar();	
			}
		}

		function combo_rol_editar($id){
			$sql = "call SP_LISTAR_SELECT_ROL_EDITAR('$id')";	
			$arreglo = array();
			if ($consulta = $this->conexion->conexion->query($sql)) {
				while ($consulta_VU = mysqli_fetch_array($consulta)) {
					$arreglo[] = $consulta_VU;
				}
				return $arreglo;
				$this->conexion->cerrar();	
			}
		}
		function combo_empleado(){
			$sql = "call PA_COMBOEMPLEADO";	
			$arreglo = array();
			if ($consulta = $this->conexion->conexion->query($sql)) {
				while ($consulta_VU = mysqli_fetch_array($consulta)) {
					$arreglo[] = $consulta_VU;
				}
				return $arreglo;
				$this->conexion->cerrar();	
			}
		}
		function combo_empleado_editar($id){
			$sql = "call PA_COMBOEMPLEADO_EDITAR('$id')";	
			$arreglo = array();
			if ($consulta = $this->conexion->conexion->query($sql)) {
				while ($consulta_VU = mysqli_fetch_array($consulta)) {
					$arreglo[] = $consulta_VU;
				}
				return $arreglo;
				$this->conexion->cerrar();	
			}
		}
		function editar_usuario($id_usuario,$cmb_area,$id_empleado,$cmb_cargo){
			$sql = "call PA_EDITAR_USUARIO('$id_usuario','$cmb_area','$id_empleado','$cmb_cargo')";
			if ($resultado = $this->conexion->conexion->query($sql)){
				if ($row = mysqli_fetch_array($resultado)){
					return $id_usuario = trim($row[0]);
				}
			}
			$this->conexion->cerrar();
		}
		function registrar_usuario($usuario,$clave,$empleado,$area,$rol){
			$sql = "call PA_REGISTRAR_USUARIO('$usuario','$clave','$empleado','$area','$rol')";
			if ($resultado = $this->conexion->conexion->query($sql)){
				if ($row = mysqli_fetch_array($resultado)){
					return $id_usuario = trim($row[0]);
				}
			}
			$this->conexion->cerrar();
		}

		function trear_administrador_widget(){
			$sql = "call PA_DASHBOARD_ADMINISTRADOR()";	
			$arreglo = array();
			if ($consulta = $this->conexion->conexion->query($sql)) {

				while ($consulta_VU = mysqli_fetch_array($consulta)) {
					$arreglo[] = $consulta_VU;
				}
				return $arreglo;
				$this->conexion->cerrar();	
			}
		}

		function trear_area_widget($idarea){
			$sql = "call PA_DASHBOARD_ADMINISTRADOR_AREA('$idarea')";	
			$arreglo = array();
			if ($consulta = $this->conexion->conexion->query($sql)) {

				while ($consulta_VU = mysqli_fetch_array($consulta)) {
					$arreglo[] = $consulta_VU;
				}
				return $arreglo;
				$this->conexion->cerrar();	
			}
		}
		function combo_cargo_listar_registro($idunidad)
	{
		$sql = "CALL PA_COMBO_CARGO_REGISTRO('$idunidad')";
		$arreglo = array();
		if ($consulta = $this->conexion->conexion->query($sql)) {
			while ($consulta_VU = mysqli_fetch_array($consulta)) {
				$arreglo[] = $consulta_VU;
			}
			$this->conexion->cerrar();
			return $arreglo;
		}
		return $arreglo;
	}
	function combo_cargo_listar_editar($idunidad,$usuario)
	{
		$sql = "CALL PA_COMBO_CARGO_EDITAR('$idunidad','$usuario')";
		$arreglo = array();
		if ($consulta = $this->conexion->conexion->query($sql)) {
			while ($consulta_VU = mysqli_fetch_array($consulta)) {
				$arreglo[] = $consulta_VU;
			}
			$this->conexion->cerrar();
			return $arreglo;
		}
		return $arreglo;
	}

	// ===============DASHBOARD==============
	function traer_dash($mov_cargo){
		$sql = "call PA_TRAER_DATOS_ESTADIS_USUARIO('$mov_cargo')";	
		$arreglo = array();
		if ($consulta = $this->conexion->conexion->query($sql)) {

			while ($consulta_VU = mysqli_fetch_array($consulta)) {
				$arreglo[] = $consulta_VU;
			}
			return $arreglo;
			$this->conexion->cerrar();	
		}
	}
	function traer_dash_2($mov_cargo){
		$sql = "call PA_TRAER_DATOS_ESTADIS_USUARIO_2('$mov_cargo')";	
		$arreglo = array();
		if ($consulta = $this->conexion->conexion->query($sql)) {

			while ($consulta_VU = mysqli_fetch_array($consulta)) {
				$arreglo[] = $consulta_VU;
			}
			return $arreglo;
			$this->conexion->cerrar();	
		}
	}
	function empleados_ac_in(){
		$sql = "call DSH_EMPLEADOS_A_I()";	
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
	
?>