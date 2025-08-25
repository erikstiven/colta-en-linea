<?php
session_start();
if (isset($_SESSION['tiempo_sistema'])) {
	if ($_SESSION['tiempo_sistema'] < time()) {
		session_destroy();
		echo "<script>window.location='../index.php'</script>";
	} else {
		$_SESSION['tiempo_sistema'] = time() + 1800;
	}
}
if (!isset($_SESSION['id_usuario_sistematramite'])) {
	header('Location: ../index.php');
}
?>
<!DOCTYPE html>
<html>

<head>
	<meta charset="utf-8">
	<meta http-equiv="X-UA-Compatible" content="IE=edge" />
	<title>P&aacute;gina Principal </title>

	<meta content='width=device-width, initial-scale=1.0, shrink-to-fit=no' name='viewport' />
	<link rel="icon" href="plantilla/assets/img/icon.ico" type="image/x-icon" />
	<!-- Font Awesome -->
	<link rel="stylesheet" href="_Plantilla/plugins/fontawesome-free/css/all.min.css">
	<!-- Ionicons -->
	<link rel="stylesheet" href="https://code.ionicframework.com/ionicons/2.0.1/css/ionicons.min.css">
	<!-- overlayScrollbars -->
	<link rel="stylesheet" href="_Plantilla/plugins/overlayScrollbars/css/OverlayScrollbars.min.css">
	<!-- Theme style -->
	<link rel="stylesheet" href="_Plantilla/plugins/daterangepicker/daterangepicker.css">
	<link rel="stylesheet" href="_Plantilla/plugins/select2/css/select2.min.css">
	<link rel="stylesheet" href="_Plantilla/plugins/select2-bootstrap4-theme/select2-bootstrap4.min.css">
	<link rel="stylesheet" href="_Plantilla/plugins/summernote/summernote-bs4.css">
	<link rel="stylesheet" href="_Plantilla/plugins/tempusdominus-bootstrap-4/css/tempusdominus-bootstrap-4.min.css">



	<!-- <link rel="stylesheet" href="_Plantilla/dist/css/adminlte.min.css"> -->
	<link rel="stylesheet" href="_Plantilla/css/chat_mensaje.css">
	<!-- Fonts and icons -->
	<script src="plantilla/assets/js/plugin/webfont/webfont.min.js"></script>
	<script>
		WebFont.load({
			google: {
				"families": ["Lato:300,400,700,900"]
			},
			custom: {
				"families": ["Flaticon", "Font Awesome 5 Solid", "Font Awesome 5 Regular", "Font Awesome 5 Brands", "simple-line-icons"],
				urls: ['plantilla/assets/css/fonts.min.css']
			},
			active: function() {
				sessionStorage.fonts = true;
			}
		});
	</script>

	<!-- CSS Files -->
	<link rel="stylesheet" href="plantilla/assets/css/bootstrap.min.css">
	<link rel="stylesheet" href="plantilla/assets/css/atlantis.min.css">


	<!-- SweetAlert2 -->
	<!-- Google Font: Source Sans Pro -->
	<link href="https://fonts.googleapis.com/css?family=Source+Sans+Pro:300,400,400i,700" rel="stylesheet">


</head>

<body class="hold-transition sidebar-mini layout-fixed">

	<!-- Site wrapper -->
	<div class="wrapper">
		<div class="main-header">
			<!-- Logo Header -->
			<div class="logo-header" data-background-color="blue">

				<a href="index.html" class="logo">
					<img src="img/LOGO-COLTA.png" alt="Logo" class="brand-image" style="height: 30px; width: auto;">

				</a>
				<button class="navbar-toggler sidenav-toggler ml-auto" type="button" data-toggle="collapse" data-target="collapse" aria-expanded="false" aria-label="Toggle navigation">
					<span class="navbar-toggler-icon">
						<i class="icon-menu"></i>
					</span>
				</button>
				<button class="topbar-toggler more"><i class="icon-options-vertical"></i></button>
				<div class="nav-toggle">
					<button class="btn btn-toggle toggle-sidebar">
						<i class="icon-menu"></i>
					</button>
				</div>
			</div>
			<!-- End Logo Header -->

			<!-- Navbar empresa -->
			<nav class="navbar navbar-header navbar-expand-lg" data-background-color="blue2">
				<div class="container-fluid">
					<ul class="navbar-nav topbar-nav ml-md-auto align-items-center">
						<li class="nav-item dropdown">
							<a class="nav-link" data-toggle="dropdown" href="#" aria-expanded="false">
								<i class="far fa-bell"></i>
								<span class="badge badge-danger navbar-badge" id="lbl_contador"></span>
							</a>
							<div class="dropdown-menu dropdown-menu-lg dropdown-menu-right" style="left: inherit; right: 0px;">
								<div id="div_cuerpo">
								</div>
								<div class="dropdown-divider"></div>
								<a href="#" class="dropdown-item dropdown-footer" onclick="cargar_contenido('contenido_principal','documento/vista_documento_secretaria_listar.php')">Ver Documentos</a>
							</div>
						</li>
						<li class="nav-item dropdown hidden-caret">
							<a class="nav-link" data-toggle="dropdown" href="#" aria-expanded="false">
								<i class="fas fa-layer-group"></i>
							</a>
							<ul class="dropdown-menu dropdown-user animated fadeIn">
								<div class="dropdown-user-scroll scrollbar-outer">
									<?php
									if ($_SESSION['tipo_usuario_sistematramite'] == 'ADMINISTRADOR') {
									?>
										<a href="javascript:abrirModalCuentaEmpresa();" class="dropdown-item">
											<i class="fas fa-business-time mr-2"></i> Municipio
										</a>
										<div class="dropdown-divider"></div>
									<?php
									}
									?>
									<a class="dropdown-item" href="javascript:abrirModalCuentaPerfil();">Mi Perfil</a>
									<a class="dropdown-item" href="javascript:abrirModalFotoPerfil();">Foto</a>
									<a class="dropdown-item" href="javascript:abrirModalusuario()">Cuenta</a>
									<div class="dropdown-divider"></div>
									<a class="dropdown-item" href="../controlador/usuario/controlador_usuario_cerrar_sesion.php">Salir</a>
								</div>

							</ul>

						</li>
						<span class="caret"></span>
					</ul>
				</div>
			</nav>
			<!-- End Navbar -->
		</div>

		<!-- Sidebar -->
		<div class="sidebar sidebar-style-2">
			<div class="sidebar-wrapper scrollbar scrollbar-inner">
				<div class="sidebar-content">
					<div class="user" style="text-align: center;">
						<div style="width: 44px; height: 44px; margin: 0 auto 10px;">
							<img id="avatar-img" src="plantilla/assets/img/profile.jpg" alt="..." class="avatar-img rounded-circle">
						</div>
						<div class="info">
							<a data-toggle="collapse" href="#collapseExample" aria-expanded="true">
								<span>
									<span style="color: black; display: block;" id="lb_nombreusuario"></span>
									<label style="color: #1269db; display: block;" id="lb_area">Administrador Principal</label>
									<label style="color: #1269db; display: block;" id="lb_cargo">Administrador Principal</label>
								</span>
							</a>
						</div>
					</div>

					<ul class="nav nav-primary">
						<?php
						if ($_SESSION['tipo_usuario_sistematramite'] == 'ADMINISTRADOR') {
						?>
							<li class="nav-item active">
								<a href="./index.php" class="collapsed" aria-expanded="false">
									<i class="fas fa-home"></i>
									<p>Panel Principal</p>
								</a>
							</li>
							<li class="nav-section">
								<span class="sidebar-mini-icon">
									<i class="fa fa-ellipsis-h"></i>
								</span>
								<h4 class="text-section">Componentes</h4>
							</li>

							<li class="nav-item">
								<a href="javascript:cargar_contenido('contenido_principal','usuario/vista_usuario_listar.php')" class="nav-link">
									<i class="icon-user"></i>
									<p>Usuarios</p>
								</a>
							</li>


							<li class="nav-item">
								<a href="javascript:cargar_contenido('contenido_principal','documento/vista_documento_listar.php')" class="nav-link">
									<i class="icon-doc"></i>
									<p>Tramites</p>
								</a>
							</li>
							<li class="nav-item">
								<a href="javascript:cargar_contenido('contenido_principal','documento/vista_documento_editar.php')" class="nav-link">
									<i class="icon-pencil"></i>
									<p>Editar Tramites</p>

								</a>
							</li>
							<li class="nav-item">
								<a href="javascript:cargar_contenido('contenido_principal','documento/vista_rastrear_documentos.php')" class="nav-link">

									<i class="icon-magnifier"></i>
									<p>Rastrear Tramites</p>

								</a>
							</li>
							<li class="nav-item" id="li_exportar">
								<a href="javascript:abrirModalExportar()" class="nav-link">
									<i class="nav-icon fas fa-file-pdf"></i>
									<p> Exportar Tr&aacute;mites </p>
								</a>
							</li>
							<li class="nav-item">
								<a data-toggle="collapse" href="#base" class="collapsed" aria-expanded="false">
									<i class="fas fa-layer-group"></i>
									<p>Departamentos</p>
									<span class="caret"></span>
								</a>
								<div class="collapse" id="base">
									<ul class="nav nav-collapse">
										<li>
											<a href="javascript:cargar_contenido('contenido_principal','direccion2/vista_direccion2_listar.php')" class="nav-link">
												<span class="sub-item">Direcciones</span>
											</a>
										</li>
										<li>
											<a href="javascript:cargar_contenido('contenido_principal','area/vista_area_listar.php')" class="nav-link">
												<span class="sub-item">Unidades</span>
											</a>
										</li>
										<li>
											<a href="javascript:cargar_contenido('contenido_principal','cargo/vista_cargo_listar.php')" class="nav-link">
												<span class="sub-item">Cargos</span>
											</a>
										</li>
									</ul>
								</div>
							</li>
							<li class="nav-item">
								<a href="javascript:cargar_contenido('contenido_principal','tipo_documento/vista_tipodocumento_listar.php')" class="nav-link">
									<i class="nav-icon far fa-list-alt"></i>
									<p>Tipo de Documento</p>
								</a>
							</li>
							<li class="nav-item">
								<a href="javascript:cargar_contenido('contenido_principal','tipo_requisito/vista_tiporequisito_listar.php')" class="nav-link">
									<i class="nav-icon far fa-list-alt"></i>
									<p>Tipo de Requisito</p>
								</a>
							</li>
							<li class="nav-item">
								<a href="javascript:cargar_contenido('contenido_principal','empleado/vista_empleado_listar.php')" class="nav-link">
									<i class="nav-icon fas fa-user-friends"></i>
									<p>Empleados</p>
								</a>
							</li>
						<?php
						}
						if ($_SESSION['tipo_usuario_sistematramite'] != 'ADMINISTRADOR') {
						?>
							<li class="nav-item active">
								<a href="./index.php" class="collapsed" aria-expanded="false">
									<i class="fas fa-home"></i>
									<p>Panel Principal</p>
								</a>
							</li>
							<li class="nav-item">
								<a href="javascript:cargar_contenido('contenido_principal','documento/vista_documento_registro.php')" class="nav-link">
									<i class="nav-icon fa fa-file-medical"></i>
									<p> Tr&aacute;mite Nuevo</p>
								</a>
							</li>
							<li class="nav-item">
								<a href="javascript:cargar_contenido('contenido_principal','documento/vista_documento_secretaria_listar.php')" class="nav-link">
									<i class="nav-icon fas fa-file-download"></i>
									<p> Tr&aacute;mites Recibidos</p>
								</a>
							</li>
							<li class="nav-item">
								<a href="javascript:cargar_contenido('contenido_principal','documento/vista_documentos_listar_enviados.php')" class="nav-link">
									<i class="nav-icon fa fa-file-signature"></i>
									<p> Documentos Enviados</p>
								</a>
							</li>
							<!-- <li class="nav-item">
								<a href="javascript:cargar_contenido('contenido_principal','copias/vista_copias_recibidas.php')" class="nav-link">
									<i class="nav-icon fa fa-file-signature"></i>
									<p> Copias Recibidas</p>
								</a>
							</li> -->
							<li class="nav-item" id="li_exportar">
								<a href="javascript:abrirModalExportarRecibidos()" class="nav-link">
									<i class="nav-icon fas fa-file-invoice"></i>
									<p> Exportar Tr&aacute;mites </p>
								</a>
							</li>
							<li class="nav-item">
								<a href="javascript:cargar_contenido('contenido_principal','documento/vista_rastrear_documentos.php')" class="nav-link">
									<i class="nav-icon fa fa-search"></i>
									<p> Rastrear Tr&aacute;mites</p>
								</a>
							</li>
							<!-- <li class="nav-item">
								<a href="javascript:cargar_contenido('contenido_principal','chat/vista_chat.php')" class="nav-link">
									<i class="nav-icon fa fa-envelope"></i>
									<p> Chat</p>
								</a>
							</li> -->
						<?php
						}
						?>

					</ul>
				</div>
			</div>
		</div>
		<!-- PANEL -->
		<div class="main-panel">
			<div class="content">

				<!-- Envoltorio de contenido. Contiene contenido de la página. -->
				<div class="content-wrapper" style="color: black;">
					<!-- Content Header (Page header) -->
					<input type="text" value="<?php echo $_SESSION['tipo_usuario_sistematramite']; ?>" hidden id="txttipo_usuario_principal">
					<input type="text" value="<?php echo $_SESSION['usuario_sistematramite']; ?>" hidden id="txtnombre_principal_usuario">
					<input type="text" value="<?php echo $_SESSION['id_usuario_sistematramite']; ?>" hidden id="txtidusuario_principal_usuario">
					<input type="text" value="<?php echo $_SESSION['id_trabajador_sistematramite']; ?>" id="txtidtrabajador_principal" hidden>
					<input type="text" id="txtidarea_principal" hidden>
					<input type="text" id="txtnombrearea_principal" hidden>
					<input type="text" id="txt_ruta" hidden>
					<div class="col-12">
						<div id="contenido_principal">
							<section class="content-header">
								<div class="panel-header bg-primary-gradient">
									<div class="page-inner py-5">
										<div class="d-flex align-items-left align-items-md-center flex-column flex-md-row">
											<div class="container-fluid">
												<div class="row mb-2">
													<div class="col-sm-6">
														<h2 class="text-white pb-2 fw-bold">Panel Principal</h2>
													</div>
													<div class="col-sm-6">
														<ol class="breadcrumb float-sm-right">
															<li class="breadcrumb-item"><a href="index.php"> <i class="fa fa-home"></i> Inicio</a></li>
														</ol>
													</div>
												</div>
											</div><!-- /.container-fluid -->
										</div>
									</div>
								</div>
							</section>
							<div class="page-inner mt--5">
								<?php if ($_SESSION['tipo_usuario_sistematramite'] == 'ADMINISTRADOR') {
								?>
									<div class="row row-card-no-pd mt--2">
										<div class="col-sm-6 col-md-3">
											<div class="card card-stats card-round">
												<div class="card-body ">
													<div class="row">
														<div class="col-5">
															<div class="icon-big text-center">
																<span class="info-box-icon"><img src="img/dp1.png" style="width:90%;padding-left:5px; "></span>
															</div>
														</div>
														<div class="col-7 col-stats">
															<div class="numbers">
																<p class="card-category">N° de Documentos Pendientes</p>
																<h1 style="font-size:lg;" id="admin_pendientes"><b>0</b></h1>
															</div>
														</div>
													</div>
												</div>
											</div>
										</div>
										<div class="col-sm-6 col-md-3">
											<div class="card card-stats card-round">
												<div class="card-body ">
													<div class="row">
														<div class="col-5">
															<div class="icon-big text-center">
																<span class="info-box-icon"><img src="img/4.png" style="width:90%;padding-left:5px; "></span>

															</div>
														</div>
														<div class="col-7 col-stats">
															<div class="numbers">
																<p class="card-category">N° de Documentos Aceptados</p>
																<h1 style="font-size:lg;" id="admin_aceptados"><b>0</b></h1>
															</div>
														</div>
													</div>
												</div>
											</div>
										</div>
										<div class="col-sm-6 col-md-3">
											<div class="card card-stats card-round">
												<div class="card-body">
													<div class="row">
														<div class="col-5">
															<div class="icon-big text-center">
																<span class="info-box-icon"><img src="img/dr.png" style="width:90%;padding-left:5px; "></span>
															</div>
														</div>
														<div class="col-7 col-stats">
															<div class="numbers">
																<p class="card-category">N° de Documentos Rechazados</p>
																<h1 style="font-size:lg;" id="admin_rechazados"><b>0</b></h1>
															</div>
														</div>
													</div>
												</div>
											</div>
										</div>

									</div>
									<!-- ===================================================DEBAJO DE TRAMITES PENDIENTES ADMIN=================================== -->
									<section>
										<div class="content">
											<div class="page-inner">
												<div class="row">
													<div class="col-md-3">
														<div class="card">
															<div class="card-body">
																<div class="d-flex align-items-center">
																	<span class="stamp stamp-md bg-success mr-3">
																		<i class="fas fa-user-tie"></i>
																	</span>
																	<div>
																		<h5 class="mb-1"><b><a href="#">Total de Empleados: </a></b></h5>
																		<small class="text-muted"><span id="total_empleados"></span></small>
																	</div>
																</div>
																<div class="chart-container">
																	<canvas id="pieChart" style="width: 50%; height: 50%"></canvas>
																</div>
															</div>
														</div>
													</div>
													<div class="col-md-3">
														<div class="card">
															<div class="card-body">
																<div class="d-flex align-items-center">
																	<span class="stamp stamp-md bg-primary mr-3">
																		<i class="fa fa-users"></i>
																	</span>
																	<div>
																		<h5 class="mb-1"><b><a href="#">Total de Usuarios: </a></b></h5>
																		<small class="text-muted"><span id="total_usuarios"></span></small>
																	</div>
																</div>
																<div class="chart-container">
																	<canvas id="doughnutChart_usuarios" style="width: 50%; height: 50%"></canvas>
																</div>
															</div>
														</div>
													</div>
													<div class="col-md-3">
														<div class="card">
															<div class="card-body">
																<div class="d-flex align-items-center">
																	<span class="stamp stamp-md bg-danger mr-3">
																		<i class="fas fa-university"></i>
																	</span>
																	<div>
																		<h5 class="mb-1"><b><a href="#">Total de Direcciones: </a></b></h5>
																		<small class="text-muted"><span id="total_direcciones"></span></small>
																	</div>
																</div>
																<div class="chart-container">
																	<canvas id="pieChart_direcciones" style="width: 50%; height: 50%"></canvas>
																</div>
															</div>
														</div>
													</div>
													<div class="col-md-3">
														<div class="card">
															<div class="card-body">
																<div class="d-flex align-items-center">
																	<span class="stamp stamp-md bg-warning mr-3">
																		<i class="fas fa-boxes"></i>
																	</span>
																	<div>
																		<h5 class="mb-1"><b><a href="#">Total de Unidades: </a></b></h5>
																		<small class="text-muted"><span id="total_unidades"></span></small>
																	</div>
																</div>
																<div class="chart-container">
																	<canvas id="doughnutChart_unidades" style="width: 50%; height: 50%"></canvas>
																</div>
															</div>
														</div>
													</div>
													<div class="col-md-3">
														<div class="card">
															<div class="card-body">
																<div class="d-flex align-items-center">
																	<span class="stamp stamp-md bg-secondary mr-3">
																		<i class="far fa-address-card"></i>
																	</span>
																	<div>
																		<h5 class="mb-1"><b><a href="#">Total de cargos: </a></b></h5>
																		<small class="text-muted"><span id="total_cargos"></span></small>
																	</div>
																</div>
																<div class="chart-container">
																	<canvas id="pieChart_cargos" style="width: 50%; height: 50%"></canvas>
																</div>
															</div>
														</div>
													</div>

													<div class="col-md-3" hidden>
														<div class="card">
															<div class="card-header">
																<div class="card-title">Total de Empleados: <span id="total_empleados"></span></div>
															</div>
															<div class="card-body">
																<div class="chart-container">
																	<canvas id="doughnutChart" style="width: 50%; height: 50%"></canvas>
																</div>
															</div>
														</div>
													</div>
													<div class="col-md-3" hidden>
														<div class="card">
															<div class="card-header">
																<div class="card-title">Radar Chart</div>
															</div>
															<div class="card-body">
																<div class="chart-container">
																	<canvas id="radarChart"></canvas>
																</div>
															</div>
														</div>
													</div>
													<div class="col-md-3" hidden>
														<div class="card">
															<div class="card-header">
																<div class="card-title">Bubble Chart</div>
															</div>
															<div class="card-body">
																<div class="chart-container">
																	<canvas id="bubbleChart"></canvas>
																</div>
															</div>
														</div>
													</div>
													<div class="col-md-3" hidden>
														<div class="card">
															<div class="card-header">
																<div class="card-title">Multiple Line Chart</div>
															</div>
															<div class="card-body">
																<div class="chart-container">
																	<canvas id="multipleLineChart"></canvas>
																</div>
															</div>
														</div>
													</div>
													<div class="col-md-3" hidden>
														<div class="card">
															<div class="card-header">
																<div class="card-title">Multiple Bar Chart</div>
															</div>
															<div class="card-body">
																<div class="chart-container">
																	<canvas id="multipleBarChart"></canvas>
																</div>
															</div>
														</div>
													</div>
													<div class="col-md-12" hidden>
														<div class="card">

															<div class="card-body">

																<div class="chart-container">
																	<canvas id="htmlLegendsChart"></canvas>
																</div>
																<div id="myChartLegend"></div>
															</div>
														</div>
													</div>
												</div>
											</div>
										</div>
									</section>
								<?php } else { ?>
									<div class="row row-card-no-pd mt--2">
										<div class="col-sm-6 col-md-3">
											<div class="card card-stats card-round">
												<div class="card-body ">
													<div class="row">
														<div class="col-5">
															<div class="icon-big text-center">
																<span class="info-box-icon"><img src="img/dp1.png" style="width:90%;padding-left:5px; "></span>
															</div>
														</div>
														<div class="col-7 col-stats">
															<div class="numbers">
																<p class="card-category">N° de Documentos Pendientes</p>
																<h1 style="font-size:lg;" id="area_pendientes"><b>0</b></h1>
															</div>
														</div>
													</div>
												</div>
											</div>
										</div>
										<div class="col-sm-6 col-md-3">
											<div class="card card-stats card-round">
												<div class="card-body ">
													<div class="row">
														<div class="col-5">
															<div class="icon-big text-center">
																<span class="info-box-icon"><img src="img/4.png" style="width:90%;padding-left:5px; "></span>
															</div>
														</div>
														<div class="col-7 col-stats">
															<div class="numbers">
																<p class="card-category">N° de Documentos Aceptados</p>
																<h1 style="font-size:lg;" id="area_aceptados"><b>0</b></h1>

															</div>
														</div>
													</div>
												</div>
											</div>
										</div>
										<div class="col-sm-6 col-md-3">
											<div class="card card-stats card-round">
												<div class="card-body">
													<div class="row">
														<div class="col-5">
															<div class="icon-big text-center">
																<i class="flaticon-error text-danger"></i>
															</div>
														</div>
														<div class="col-7 col-stats">
															<div class="numbers">
																<p class="card-category">N° de Documentos Rechazados</p>
																<h1 style="font-size:lg;" id="area_rechazados"><b>0</b></h1>

															</div>
														</div>
													</div>
												</div>
											</div>
										</div>

									</div>
									<!-- =======================DEBAJO DE TRAMITES PENDIENTES=================================== -->
									<div class="content">
										<div class="page-inner">
											<div class="row">
												<div class="col-md-6">
													<div class="card">
														<div class="card-body">
															<div class="card-header">
																<div class="d-flex align-items-center">
																	<span class="stamp stamp-md bg-primary mr-3">
																		<i class='fas fa-check-circle'></i>

																	</span>
																	<div>
																		<h5 class="mb-1"><b><a href="#">Tramites recibidos al mes </a></b></h5>
																		<!-- <small class="text-muted"><span id="total_empleados"></span></small> -->
																	</div>
																</div>
															</div>
															<div class="chart-container">
																<canvas id="lineChart" style="width: 50%; height: 50%"></canvas>
															</div>
														</div>
													</div>
												</div>
												<div class="col-md-6" hidden>
													<div class="card">
														<div class="card-header">
															<div class="card-title">Bar Chart</div>
														</div>
														<div class="card-body">
															<div class="chart-container">
																<canvas id="barChart"></canvas>
															</div>
														</div>
													</div>
												</div>
												<div class="col-md-6">
													<div class="card">
														<div class="card-body">
															<div class="card-header">
																<div class="d-flex align-items-center">
																	<span class="stamp stamp-md bg-success mr-3">
																		<!-- <i class="fa fa-users"></i> -->
																		<i class="fas fa-layer-group"></i>
																	</span>
																	<div>
																		<h5 class="mb-1"><b><a href="#">Total de Tramites </a></b></h5>
																		<!-- <small class="text-muted"><span id="total_empleados"></span></small> -->
																	</div>
																</div>
															</div>
															<div class="chart-container">
																<canvas id="pieChart" style="width: 50%; height: 50%"></canvas>
															</div>
														</div>
													</div>
												</div>
												<div class="col-md-6" hidden>
													<div class="card">
														<div class="card-header">
															<div class="card-title">Doughnut Chart</div>
														</div>
														<div class="card-body">
															<div class="chart-container">
																<canvas id="doughnutChart" style="width: 50%; height: 50%"></canvas>
															</div>
														</div>
													</div>
												</div>
												<div class="col-md-6" hidden>
													<div class="card">
														<div class="card-header">
															<div class="card-title">Radar Chart</div>
														</div>
														<div class="card-body">
															<div class="chart-container">
																<canvas id="radarChart"></canvas>
															</div>
														</div>
													</div>
												</div>
												<div class="col-md-6" hidden>
													<div class="card">
														<div class="card-header">
															<div class="card-title">Bubble Chart</div>
														</div>
														<div class="card-body">
															<div class="chart-container">
																<canvas id="bubbleChart"></canvas>
															</div>
														</div>
													</div>
												</div>
												<div class="col-md-6" hidden>
													<div class="card">
														<div class="card-header">
															<div class="card-title">Multiple Line Chart</div>
														</div>
														<div class="card-body">
															<div class="chart-container">
																<canvas id="multipleLineChart"></canvas>
															</div>
														</div>
													</div>
												</div>
												<div class="col-md-6" hidden>
													<div class="card">
														<div class="card-header">
															<div class="card-title">Multiple Bar Chart</div>
														</div>
														<div class="card-body">
															<div class="chart-container">
																<canvas id="multipleBarChart"></canvas>
															</div>
														</div>
													</div>
												</div>
												<div class="col-md-12" hidden>
													<div class="card">

														<div class="card-body">

															<div class="chart-container">
																<canvas id="htmlLegendsChart"></canvas>
															</div>
															<div id="myChartLegend"></div>
														</div>
													</div>
												</div>
											</div>
										</div>
									</div>
								<?php
								}
								?>
							</div>
							<div id="contenido_dashboard">
							</div>
						</div>
					</div>
				</div>
			</div>

		</div>


	</div>

	<!-- jQuery -->
	<script src="_Plantilla/plugins/jquery/jquery.min.js"></script>
	<script src="_Plantilla/plugins/overlayScrollbars/js/jquery.overlayScrollbars.min.js"></script>
	<script src="_Plantilla/plugins/bootstrap/js/bootstrap.bundle.min.js"></script>
	<script src="_Plantilla/dist/js/adminlte.min.js"></script>
	<script src="_Plantilla/plugins/moment/moment.min.js"></script>
	<script src="_Plantilla/plugins/tempusdominus-bootstrap-4/js/tempusdominus-bootstrap-4.min.js"></script>
	<script src="js/console_usuario.js?rev=<?php echo time(); ?>"></script>
	<script src="js/console_graficos.js?rev=<?php echo time(); ?>"></script>
	<!-- <script src="js/console_webapi.js?rev=<?php echo time(); ?>"></script> -->
	<script src="js/sweetalert2.js"></script>
	<script src="_Plantilla/plugins/daterangepicker/daterangepicker.js"></script>
	<script src="_Plantilla/plugins/select2/js/select2.full.min.js"></script>
	<script src="_Plantilla/plugins/summernote/summernote-bs4.min.js"></script>
	<link rel="stylesheet" href="_Plantilla/plugins/daterangepicker/daterangepicker.css">
	<link rel="stylesheet" href="_Plantilla/plugins/datatables-bs4/css/dataTables.bootstrap4.min.css">
	<link rel="stylesheet" href="_Plantilla/plugins/datatables-responsive/css/responsive.bootstrap4.min.css">
	<script src="_Plantilla/plugins/datatables/jquery.dataTables.min.js"></script>
	<script src="_Plantilla/plugins/datatables-bs4/js/dataTables.bootstrap4.min.js"></script>
	<script src="_Plantilla/plugins/datatables-responsive/js/dataTables.responsive.min.js"></script>
	<script src="_Plantilla/plugins/datatables-responsive/js/responsive.bootstrap4.min.js"></script>
	<script src="_Plantilla/plugins/bs-custom-file-input/bs-custom-file-input.min.js"></script>
	<link href="https://cdn.jsdelivr.net/npm/summernote@0.8.18/dist/summernote.min.css" rel="stylesheet">
	<script src="https://cdn.jsdelivr.net/npm/summernote@0.8.18/dist/summernote.min.js"></script>

	<!--   Core JS Files   -->

	<script src="plantilla/assets/js/core/popper.min.js"></script>
	<script src="plantilla/assets/js/core/bootstrap.min.js"></script>

	<!-- jQuery UI -->
	<script src="plantilla/assets/js/plugin/jquery-ui-1.12.1.custom/jquery-ui.min.js"></script>
	<script src="plantilla/assets/js/plugin/jquery-ui-touch-punch/jquery.ui.touch-punch.min.js"></script>

	<!-- jQuery Scrollbar -->
	<script src="plantilla/assets/js/plugin/jquery-scrollbar/jquery.scrollbar.min.js"></script>


	<!-- Chart JS -->
	<script src="plantilla/assets/js/plugin/chart.js/chart.min.js"></script>

	<!-- jQuery Sparkline -->
	<script src="plantilla/assets/js/plugin/jquery.sparkline/jquery.sparkline.min.js"></script>

	<!-- Chart Circle -->
	<script src="plantilla/assets/js/plugin/chart-circle/circles.min.js"></script>

	<!-- Datatables -->
	<script src="plantilla/assets/js/plugin/datatables/datatables.min.js"></script>

	<!-- Bootstrap Notify -->
	<script src="plantilla/assets/js/plugin/bootstrap-notify/bootstrap-notify.min.js"></script>


	<!-- Sweet Alert -->
	<script src="plantilla/assets/js/plugin/sweetalert/sweetalert.min.js"></script>

	<!-- Atlantis JS -->
	<script src="plantilla/assets/js/atlantis.min.js"></script>

	<!-- Atlantis DEMO methods, don't include it in your project! -->
	<script src="plantilla/assets/js/setting-demo.js"></script>
	<!-- <script src="plantilla/assets/js/demo.js"></script> -->

	<script type="text/javascript">
		$(document).ready(function() {
			bsCustomFileInput.init();
			//buscar_orden_externo();
		});
	</script>
	<div class="modal fade bs-example-modal-lg" id="modal_empresa">
		<div class="modal-dialog modal-lg">
			<div class="modal-content">
				<div class="modal-header" style="background: linear-gradient(to right, #1572e8, #1269db); color: white; display: flex; align-items: center; justify-content: space-between;">
					<img src="https://www.gadcolta.gob.ec/gadcolta/images/2024/INICIO/logo.png" alt="Logo" class="brand-image" style="height: 30px; width: auto;">
					<h4 class="modal-title" id="exampleModalLabel" style="flex-grow: 1; text-align: center; margin: 0;"><b>Informaci&oacute;n del Municipio</b></h4>
					<button type="button" class="close" data-dismiss="modal" aria-label="Close" style="color: white;">
						<span aria-hidden="true">×</span>
					</button>
				</div>
				<div class="modal-body">
					<form class="form-horizontal" id="formulario_empresa" onsubmit="return false" autocomplete="false">
						<div class="box-body">
							<div class="row">
								<div class="col-md-12 form-group">
									<input type="text" hidden id="txt_idempresa">
									<label for="">Nombre del Municipio <span style="color: red;">(*)</span>:</label>
									<input type="text" id="txt_razon_empresa" placeholder="Ingrese nombre del municipio" maxlength="150" class="form-control" onkeypress="return soloNumerosyletras(event)">
								</div>
								<div class="col-md-6 form-group">
									<label for="">E-mail <span style="color: red;">(*)</span>:</label>
									<input type="text" id="txt_email_empresa" placeholder="Ingrese email del municipio" maxlength="150" class="form-control" onkeypress="return soloNumerosyletras(event)">
								</div>
								<div class="col-md-6 form-group">
									<label>Teléfono <span style="color: red;">(*)</span>:</label>
									<div class="input-group">
										<div class="input-group-prepend">
											<span class="input-group-text">+</span>
										</div>
										<div class="col-md-3">
											<input type="text" class="form-control codigo-empresa-input" id="txt_codigo_empresa" placeholder="51" maxlength="4">
										</div>
										<input type="text" id="txt_celular_empresa" placeholder="Ingrese nro teléfono del municipio" maxlength="10" class="form-control" onkeypress="return soloNumeros(event)">
									</div>
								</div>
								<div class="col-md-6 form-group">
									<label for="">Contraseña correo<span style="color: red;">(*)</span>:</label>
									<input type="text" id="txt_correo_contrasena" placeholder="Ingrese la contraseña del correo" maxlength="150" class="form-control">
									<small style="color: red; font-size: 0.8em;">Ingrese la contraseña generada para el envio de correos, sin espacios</small>
								</div>
								<div class="col-md-6 form-group">
									<label for="">SMTP <span style="color: red;">(*)</span>:</label>
									<input type="text" id="txt_smtp" placeholder="Ingrese el SMTP del correo" maxlength="150" class="form-control">
								</div>
								<div class="col-md-12 form-group">
									<label for="">Direcci&oacute;n <span style="color: red;">(*)</span>:</label>
									<input type="text" id="txt_direccion_empresa" placeholder="Ingrese direcci&oacute;n del municipio" maxlength="150" class="form-control" onkeypress="return soloNumerosyletras(event)">
								</div>
								<div class="col-md-2" style="text-align: center;">
									<label id="lb_logo"></label>

								</div>
								<div class="col-md-10 form-group">
									<label for="txt_archivo">Adjuntar logo (png, jpg, jpeg) <label style="font-weight: bold;color: #9B0000">(tama&ntilde;o 275*275):</label> </label>
									<div class="input-group">
										<div class="custom-file">
											<input type="file" accept=".jpg,.png,.jpeg,.JPG,.PNG,.JPEG" class="custom-file-input form-control imagen" id="txt_archivo_foto_empresa" name="txt_archivo_foto_empresa">
											<label class="custom-file-label" id="lb_archivo_foto_empresa" for="txt_archivo_foto_empresa">Seleccionar Archivo</label>
										</div>
										<input type="text" hidden id="txtformato_foto_empresa" name="txtformato_foto_empresa">
									</div>
								</div>
								<div class="col-lg-12 " style="text-align: left;font-weight: bold;color: #9B0000">
									<br>
									Campos Obligatorios (*)
								</div>
							</div>
						</div>
					</form>
				</div>
				<div class="modal-footer">
					<div class="form-group">
						<button type="button" class="btn btn-sm btn-outline-danger" data-dismiss="modal"><i class="fa fa-times"></i><b> Cerrar</b></button>
						<button type="button" style="cursor:pointer;" onclick="Editar_empresa();" class="btn btn-sm btn-success"><i class="fa fa-pen-alt"></i><b>&nbsp;Actualizar</b>&nbsp;</button>&nbsp;&nbsp;
					</div>
				</div>
			</div>
		</div>
	</div>
	<div class="modal fade bs-example-modal-lg" id="modal_cuenta" style="padding:50px 0">
		<div class="modal-dialog ">
			<div class="modal-content">
				<div class="modal-header">
					<h4 class="modal-title" id="mimodal_registrar"><label>Configuraci&oacute;n de la Cuenta</label></h4>
					<button type="button" class="close" data-dismiss="modal" aria-label="Close">
						<span aria-hidden="true">&times;</span>
					</button>
				</div>
				<div class="modal-body">
					<form class="form-horizontal" id="formulario_usuario" onsubmit="return false" autocomplete="false">
						<div class="box-body">
							<div class="">
								<div class="form-group row">
									<label class="col-sm-4 control-label label_modificado">Tipo Usuario</label>
									<div class="col-sm-7">
										<input type="text" class="form-control" style="background:#fff;font-weight:bold;" value="<?php echo $_SESSION['tipo_usuario_sistematramite'] ?>" disabled="" id="tipo_usuario" placeholder="Tipo Usuario" maxlength="40">
									</div>
								</div>
								<div class="form-group row">
									<label class="col-sm-4 control-label label_modificado">Usuario</label>
									<div class="col-sm-7">
										<input type="text" id="txtoriginal" value="" hidden='true'>
										<input type="text" autocomplete="new-password" style="background:#fff;font-weight:bold;" id="txtusuario" class="form-control" value="<?php echo $_SESSION['usuario_sistematramite'] ?>" disabled="" placeholder="Usuario" maxlength="30">
									</div>
								</div>
								<div class="form-group row">
									<label class="col-sm-4 control-label label_modificado"> Actual</label>
									<div class="col-sm-7">
										<input type="password" autocomplete="new-password" class="form-control" onkeypress="return soloNroDocumento(event)" id="txtactual" placeholder="Clave Actual" maxlength="30">
									</div>
								</div>
								<div class="form-group row">
									<label class="col-sm-4 control-label label_modificado">Nueva </label>
									<div class="col-sm-7">
										<input type="password" autocomplete="new-password" class="form-control" onkeypress="return soloNroDocumento(event)" id="txtnueva" placeholder="Nueva Clave" maxlength="30">
									</div>
								</div>
								<div class="form-group row">
									<label class="col-sm-4 control-label label_modificado">Repetir Contrase&ntilde;a Nueva</label>
									<div class="col-sm-7">
										<input type="password" autocomplete="new-password" class="form-control" onkeypress="return soloNroDocumento(event)" id="txtrepetir" placeholder="repetir Clave nueva" maxlength="30">
									</div>
								</div>
							</div>
						</div>
						<!-- /.box-body -->
						<!-- /.box-footer -->
					</form>
				</div>
				<div class="modal-footer">
					<div class="form-group">
						<button type="button" class="btn btn-sm btn-outline-danger" data-dismiss="modal"><i class="fa fa-times"></i><b> Cerrar</b></button>
						<button type="button" style="cursor:pointer;" onclick="Editar_cuenta();" class="btn btn-sm btn-success"><i class="fa fa-pen-alt"></i><b>&nbsp;Actualizar</b>&nbsp;</button>&nbsp;&nbsp;
					</div>
				</div>
			</div>
		</div>
	</div>
	<div class="modal fade bs-example-modal-lg" id="modal_perfil">
		<div class="modal-dialog modal-lg modal-dialog-centered">
			<div class="modal-content form-horizontal">
				<div class="modal-header">
					<h4 class="modal-title"><label id="label_empleado"><b>EDITAR DATOS PERSONALES</b></label></h4>
					<button class="close" type="button" data-dismiss="modal" aria-label="Close">
						<span aria-hidden="true">×</span>
					</button>
				</div>
				<div class="">
					<div class="modal-body" style="overflow:auto;height:400px;">
						<div class="col-lg-12 row">
							<div class="col-lg-4">
								<label>Nº Cédula <span style="color: red;">(*)</span>:</label>
								<input class="form-control" type="text" placeholder="Ingresar cédula" maxlength="10" id="txtdni_perfil" onkeypress="return soloNumeros(event)" readonly><br>
							</div>
							<div class="col-lg-8">
								<label>Nombre <span style="color: red;">(*)</span>:</label>
								<input class="form-control" type="text" placeholder="Ingresar nombre" maxlength="150" id="txtnombre_perfil" onkeypress="return soloLetras(event)" readonly><br>
							</div>
							<div class="col-lg-6">
								<label>Apellido Paterno <span style="color: red;">(*)</span>:</label>
								<input class="form-control" type="text" placeholder="Ingresar apellido paterno" maxlength="150" id="txtapepat_perfil" onkeypress="return soloLetras(event)" readonly><br>
							</div>
							<div class="col-lg-6">
								<label>Apellido Materno <span style="color: red;">(*)</span>:</label>
								<input class="form-control" type="text" placeholder="Ingresar apellido materno" maxlength="150" id="txtapemat_perfil" onkeypress="return soloLetras(event)" readonly><br>
							</div>
							<div class="col-lg-6">
								<label>Fecha Nacimiento <span style="color: red;">(*)</span>:</label>
								<div class="input-group date" id="txt_fecha_perfil" data-target-input="nearest">
									<input type="text" name="txt_fechanacimiento_perfil" id="txt_fechanacimiento_perfil" class="form-control datetimepicker-input" data-target="#txt_fecha_perfil" data-toggle="datetimepicker" readonly />
									<div class="input-group-append" data-target="#txt_fecha_perfil" data-toggle="datetimepicker">
										<div class="input-group-text"><i class="fa fa-calendar"></i></div>
									</div>
								</div>
							</div>
							<div class="col-lg-6">
								<label>Celular:</label>
								<input class="form-control" onkeypress="return soloNumeros(event)" type="text" placeholder="Ingresar nro de celular" maxlength="10" id="txtcelular_perfil"><br>
							</div>
							<div class="col-lg-6">
								<label>Email:</label>
								<input class="form-control" onkeypress="return soloNroDocumento(event)" type="text" placeholder="Ingresar email" maxlength="250" id="txtemail_perfil"><br>
							</div>
							<div class="col-lg-6">
								<label>Tipo usuario <span style="color: red;">(*)</span>:</label>
								<input class="form-control" disabled onkeypress="return soloNumerosyletras(event)" type="text" placeholder="Ingresar tipo usuario" style="font-weight: bold;background-color: white;" maxlength="250" value="<?php echo $_SESSION['tipo_usuario_sistematramite'] ?>"><br>
							</div>
							<div class="col-lg-12">
								<label>Direcci&oacute;n <span style="color: red;">(*)</span>:</label>
								<input class="form-control" onkeypress="return soloNumerosyletras(event)" type="text" placeholder="Ingresar direcci&oacute;n" id="txt_direccion_perfil" maxlength="250"><br>
							</div>
							<div class="col-lg-12" style="text-align: left;font-weight: bold;color: #9B0000">
								Campos Obligatorios (*)
							</div>
						</div>
					</div>
				</div>
				<div class="modal-footer">
					<div class="form-group">
						<button type="button" class="btn btn-sm btn-outline-danger" data-dismiss="modal"><i class="fa fa-times"></i><b> Cerrar</b></button>
						<button type="button" style="cursor:pointer;" onclick="Editar_Perfil();" class="btn btn-sm btn-success"><i class="fa fa-pen-alt"></i><b>&nbsp;Actualizar Perfil</b>&nbsp;</button>&nbsp;&nbsp;
					</div>
				</div>
			</div>
		</div>
	</div>
	<div class="modal fade bs-example-modal-lg" id="modal_foto_perfil">
		<div class="modal-dialog modal-lg modal-dialog-centered">
			<div class="modal-content form-horizontal">
				<div class="modal-header">
					<h4 class="modal-title"><label id="label_empleado"><b>FOTO PERFIL</b></label></h4>
					<button class="close" type="button" data-dismiss="modal" aria-label="Close">
						<span aria-hidden="true">×</span>
					</button>
				</div>
				<form autocomplete="false" method="POST" enctype="multipart/form-data" id="form_editar_foto">
					<div class="modal-body">
						<div class="col-lg-12">
							<div id="div_fotoperfil" style="width: 100%;height: auto;border:solid 0px #999;text-align:center; "></div>
						</div>
						<div class="col-md-12 form-group">
							<label for="txt_archivo">Adjuntar documento (png, jpg, jpeg) <span style="color: red;">(*)</span>:</label>
							<div class="input-group">
								<div class="custom-file">
									<input type="file" accept=".jpg,.png,.jpeg,.JPG,.PNG,.JPEG" class="custom-file-input form-control imagen" id="txt_archivo_foto" name="txt_archivo_foto">
									<label class="custom-file-label" id="lb_archivo_foto" for="txt_archivo_foto">Seleccionar Archivo</label>
								</div>
							</div>
						</div>
					</div>
					<div class="modal-footer">
						<div class="form-group">
							<button type="button" class="btn btn-sm btn-outline-danger" data-dismiss="modal"><i class="fa fa-times"></i><b> Cerrar</b></button>
							<input type='text' hidden name='postID_principal' id='postID_principal'>
							<input type="text" hidden id="txtformato_foto" name="txtformato_foto">
							<input type="text" value="<?php echo $_SESSION['id_trabajador_sistematramite']; ?>" name="txt_idtrabajador_usuario" id="txt_idtrabajador_usuario" hidden>
							<button style="cursor:pointer;" id="btn_subirfoto" onclick="editar_foto();" class="btn btn-sm btn-success"><i class="fa fa-pen-alt"></i><b>&nbsp;Actualizar Foto</b>&nbsp;</button>&nbsp;&nbsp;
						</div>
					</div>
				</form>
			</div>
		</div>
	</div>


</body>


</html>

<script type="text/javascript">
	traer_administrador();
	TraerNotificacion();
	// setInterval(TraerNotificacion, 1000);
	traer_idunico_principal();
	$('.horario').datetimepicker({
		format: 'LT'
	});
	$('.imagen').on('change', function() {
		var ext = $(this).val().split('.').pop();
		if ($(this).val() != '') {
			if (ext == "JPG" || ext == "JPEG" || ext == "PNG" || ext == "jpg" || ext == "jpeg" || ext == "png") {
				if ($(this)[0].files[0].size > 1048576) {} else {}
				$("#txtformato_foto").val(ext);
				$("#txtformato_foto_empresa").val(ext);
			} else {
				$(this).val('');
				Swal.fire("Extensión no permitida: " + ext, "", "error");
			}
		}
	});
</script>
<?php
if ($_SESSION['tipo_usuario_sistematramite'] == 'ADMINISTRADOR') {
?>
	<script type="text/javascript">
		Traer_Widget_Admin();
	</script>
<?php
} else {
?>
	<script type="text/javascript">
		//alert(idarea);
		//Traer_Widget_Area(idarea);
	</script>
<?php
}
?>
<style type="text/css">
	label {
		font-weight: bold;
		color: black;
	}

	a {
		font-weight: bold;
		color: black;
	}

	b,
	strong,
	i {
		font-weight: bold;
	}
</style>

<script type="text/javascript">
	function cargar_contenido(contenedor, contenido) {
		$("#" + contenedor).load(contenido);
	}



	function soloNumerosyletrasDatapicker(e) {
		key = e.keyCode || e.which;
		tecla = String.fromCharCode(key).toLowerCase();
		letras = "0123456456789-";
		especiales = "";

		tecla_especial = false
		for (var i in especiales) {
			if (key == especiales[i]) {
				tecla_especial = true;
				break;
			}
		}

		if (letras.indexOf(tecla) == -1 && !tecla_especial) {
			return false;
		}
	}

	function soloNumerosyletras(e) {
		key = e.keyCode || e.which;
		tecla = String.fromCharCode(key).toLowerCase();
		letras = " áéíóúabcdefghijklmnñopqrstuvwxyz0123456456789:/.,\@-_{}+*[]";
		especiales = "8-37-39-46-58";

		tecla_especial = false
		for (var i in especiales) {
			if (key == especiales[i]) {
				tecla_especial = true;
				break;
			}
		}

		if (letras.indexOf(tecla) == -1 && !tecla_especial) {
			return false;
		}
	}

	function soloNumeros(e) {
		tecla = (document.all) ? e.keyCode : e.which;
		if (tecla == 8) {
			return true;
		}
		// Patron de entrada, en este caso solo acepta numeros
		patron = /[0-9]/;
		tecla_final = String.fromCharCode(tecla);
		return patron.test(tecla_final);
	}

	function soloLetras(e) {
		key = e.keyCode || e.which;
		tecla = String.fromCharCode(key).toLowerCase();
		letras = " áéíóúabcdefghijklmnñopqrstuvwxyz";
		especiales = "8-37-39-46";
		tecla_especial = false
		for (var i in especiales) {
			if (key == especiales[i]) {
				tecla_especial = true;
				break;
			}
		}
		if (letras.indexOf(tecla) == -1 && !tecla_especial) {
			return false;
		}
	}

	function soloNroDocumento(e) {
		key = e.keyCode || e.which;
		tecla = String.fromCharCode(key).toLowerCase();
		//letras = "abcdefghijklmnñopqrstuvwxyz0123456456789\@-_+*/.{}+*[]";
		letras = " áéíóúabcdefghijklmnñopqrstuvwxyz0123456456789:/.,\@-_{}+*[]";
		especiales = "8-37-39-46-58";

		tecla_especial = false
		for (var i in especiales) {
			if (key == especiales[i]) {
				tecla_especial = true;
				break;
			}
		}

		if (letras.indexOf(tecla) == -1 && !tecla_especial) {
			return false;
		}
	}
	$(function() {
		var menues = $(".nav-link");
		menues.click(function() {
			menues.removeClass("active");
			$(this).addClass("active");
		});
	});
</script>
<style>
	.btn {
		font-weight: bold;
	}

	h1,
	h3 {
		font-weight: bold !important;
	}

	small {
		font-weight: bold;
	}
</style>
<script type="text/javascript">
	function sesion() {
		Swal.fire("Tiempo agotado", "<label style='color:#9B0000;font-weight:bold;'>Inicie sesion nuevamente<label>", "error")
			.then((value) => {
				window.location = '../index.php';
			});
	}
</script>
<style type="text/css">
	@media (min-width:102px) {
		.label_modificado {
			text-align: left;
		}
	}

	@media (min-width:580px) {
		.label_modificado {
			text-align: right;
		}
	}

	@media (min-width:1600px) {
		.label_modificado {
			text-align: right;
		}
	}
</style>
<div class="modal fade bs-example-modal-lg" id="modal_reporte_tramite_excel" role="dialog">
	<div class="modal-dialog modal-lg modal-dialog-centered">
		<div class="modal-content form-horizontal">
			<div class="modal-header" style="background: linear-gradient(to right, #1572e8, #1269db); color: white; display: flex; align-items: center; justify-content: space-between;">
				<img src="https://www.gadcolta.gob.ec/gadcolta/images/2024/INICIO/logo.png" alt="Logo" class="brand-image" style="height: 30px; width: auto;">
				<h4 class="modal-title" id="exampleModalLabel" style="flex-grow: 1; text-align: center; margin: 0;"><b>REPORTE TR&Aacute;MITE POR RANGO FECHAS</b></h4>
				<button type="button" class="close" data-dismiss="modal" aria-label="Close" style="color: white;">
					<span aria-hidden="true">&times;</span>
				</button>
			</div>
			<div class="modal-body">
				<div class="col-md-12 row">
					<div class="col-lg-6 form-group">
						<label>Fecha Inicio <span style="color: red;">(*)</span>:</label>
						<div class="input-group date">
							<input type="date" id="txt_fechaincioEXCEL" class="form-control" />
						</div>
					</div>
					<div class="col-lg-6 form-group">
						<label>Fecha Fin <span style="color: red;">(*)</span>:</label>
						<div class="input-group date">
							<input type="date" id="txt_fechafinEXCEL" class="form-control" />
						</div>
					</div>
					<div class="col-lg-4 form-group">
						<label>Estado:</label>
						<select class="select2 form-control" id="combo_estado_reporte2" style="width: 100%;">
							<option value="%">TODOS</option>
							<option>PENDIENTE</option>
							<option>ACEPTADO</option>
							<option>RECHAZADO</option>
							<option>DERIVADO</option>
							<option>FINALIZADO</option>
						</select>
					</div>
					<div class="col-lg-4 form-group">
						<label>Unidad:</label>
						<select class="select2 form-control" id="combo_area_reporte2" style="width: 100%;">
						</select>
					</div>
					<div class="col-md-4 form-group">
						<label>&nbsp;</label>
						<div class="dt-buttons" style="padding-right: 15px;padding-left: 15px;">
							<button style="width:100%;border:1px solid #999;" title="Exportar PDF" class="dt-button buttons-excel buttons-html5" onclick="reportar_excel();"><span><b>Exportar</b>&nbsp;<img src="img/excel.png"></span>
							</button>
						</div>
					</div>
				</div>
			</div>
			<div class="modal-footer">
				<button type="button" class="btn btn-sm btn-outline-danger" data-dismiss="modal"><i class="fa fa-times"></i><b> Cerrar</b></button>
			</div>
		</div>
	</div>
</div>
<div class="modal fade bs-example-modal-lg" id="modal_reporte_tramite" role="dialog">
	<div class="modal-dialog modal-lg modal-dialog-centered">
		<div class="modal-content form-horizontal">
			<div class="modal-header" style="background: linear-gradient(to right, #1572e8, #1269db); color: white; display: flex; align-items: center; justify-content: space-between;">
				<img src="https://www.gadcolta.gob.ec/gadcolta/images/2024/INICIO/logo.png" alt="Logo" class="brand-image" style="height: 30px; width: auto;">
				<h4 class="modal-title" id="exampleModalLabel" style="flex-grow: 1; text-align: center; margin: 0;"><b>REPORTE TR&Aacute;MITE POR RANGO FECHAS</b></h4>
				<button type="button" class="close" data-dismiss="modal" aria-label="Close" style="color: white;">
					<span aria-hidden="true">&times;</span>
				</button>
			</div>
			<div class="">
				<div class="modal-body">
					<div class="col-md-12 row">
						<div class="col-lg-3 form-group">
							<label>Fecha Inicio <span style="color: red;">(*)</span>:</label>
							<div class="input-group date">
								<input type="date" id="txt_fechaincioEXPO" class="form-control" />
							</div>
						</div>
						<div class="col-lg-3 form-group">
							<label>Fecha Fin <span style="color: red;">(*)</span>:</label>
							<div class="input-group date">
								<input type="date" id="txt_fechafinEXPO" class="form-control" />
							</div>
						</div>

						<div class="col-lg-3">
							<label>Estado:</label>
							<select class="select2" id="combo_estado_reporte">
								<option value="%">TODOS</option>
								<option>PENDIENTE</option>
								<option>FINALIZADO</option>
							</select>
						</div>
						<div class="col-md-3">
							<label>&nbsp;</label>
							<div class="dt-buttons" style="padding-right: 15px;padding-left: 15px;">
								<button style="width:100%;border:1px solid #999;" title="Exportar PDF" class="dt-button buttons-excel buttons-html5" onclick="reportar_pdf();"><span><b>Exportar</b>&nbsp;<img src="img/pdf.png"></span>
								</button>
							</div>
						</div>
					</div>
				</div>
			</div>
			<div class="modal-footer">
				<button type="button" class="btn btn-sm btn-outline-danger" data-dismiss="modal"><i class="fa fa-times"></i><b> Cerrar</b></button>

			</div>
		</div>
	</div>
</div>
<script type="text/javascript">
	$(".select2").select2();
	$('#txt_fecha_perfil').datetimepicker({
		format: 'DD/MM/YYYY',
		//defaultDate: "11/1/2013",
		defaultDate: null,
		icons: {
			time: "far fa-clock",
			date: "fa fa-calendar",
			up: "fa fa-arrow-up",
			down: "fa fa-arrow-down"
		}
	});

	$('#txt_fecha_inicio').datetimepicker({
		format: 'DD/MM/YYYY',
		defaultDate: null,
		icons: {
			time: "far fa-clock",
			date: "fa fa-calendar",
			up: "fa fa-arrow-up",
			down: "fa fa-arrow-down"
		}
	});
	$('#txt_fecha_fin').datetimepicker({
		format: 'DD/MM/YYYY',
		defaultDate: null,
		icons: {
			time: "far fa-clock",
			date: "fa fa-calendar",
			up: "fa fa-arrow-up",
			down: "fa fa-arrow-down"
		}
	});

	$('#txt_fecha_inicio2').datetimepicker({
		format: 'DD/MM/YYYY',
		defaultDate: null,
		icons: {
			time: "far fa-clock",
			date: "fa fa-calendar",
			up: "fa fa-arrow-up",
			down: "fa fa-arrow-down"
		}
	});
	$('#txt_fecha_fin2').datetimepicker({
		format: 'DD/MM/YYYY',
		defaultDate: null,
		icons: {
			time: "far fa-clock",
			date: "fa fa-calendar",
			up: "fa fa-arrow-up",
			down: "fa fa-arrow-down"
		}
	});
</script>
<style type="text/css">
	button.dt-button,
	div.dt-button,
	a.dt-button {
		position: relative;
		display: inline-block;
		box-sizing: border-box;
		margin-right: 0.333em;
		margin-bottom: 0.333em;
		padding: 0.5em 1em;
		border: 1px solid #999;
		border-radius: 2px;
		cursor: pointer;
		font-size: 0.88em;
		line-height: 1.6em;
		color: black;
		white-space: nowrap;
		overflow: hidden;
		background-color: #e9e9e9;
		background-image: -webkit-linear-gradient(top, #fff 0%, #e9e9e9 100%);
		background-image: -moz-linear-gradient(top, #fff 0%, #e9e9e9 100%);
		background-image: -ms-linear-gradient(top, #fff 0%, #e9e9e9 100%);
		background-image: -o-linear-gradient(top, #fff 0%, #e9e9e9 100%);
		background-image: linear-gradient(to bottom, #fff 0%, #e9e9e9 100%);
		filter: progid:DXImageTransform.Microsoft.gradient(GradientType=0, StartColorStr='white', EndColorStr='#e9e9e9');
		-webkit-user-select: none;
		-moz-user-select: none;
		-ms-user-select: none;
		user-select: none;
		text-decoration: none;
		outline: none;
	}

	.user-panel,
	.user-panel .info {
		overflow: hidden;
		white-space: normal !important;
	}
</style>
<?php
if ($_SESSION['tipo_usuario_sistematramite'] != 'ADMINISTRADOR') {
?>
	<script type="text/javascript">
		listar_anuncio_general();
	</script>
<?php
}
?>
<script type="text/javascript">
	$(document.body).on('hide.bs.modal,hidden.bs.modal', function() {
		$('body').css('padding-right', '0');
	});
	// obtener_tokens();
</script>
<script type="text/javascript">

</script>
<style type="text/css">
	li.header {
		color: white;
		background: #1a2226;
	}

	li.header {
		overflow: hidden;
		text-overflow: clip;
	}

	li.header {
		white-space: nowrap;
		overflow: hidden;
	}

	li.header {
		padding: 10px 25px 10px 15px;
		/*font-size: 12px;*/
	}

	.nav-pills .nav-link {
		color: black;
	}
</style>

<div class="modal fade bs-example-modal-lg" id="modal_firma_digital">
	<div class="modal-dialog modal-lg modal-dialog-centered">
		<div class="modal-content form-horizontal">
			<!-- <div class="modal-header">
				<h4 class="modal-title"><label id="label_empleado"><b>FIRMA DIGITAL(PNG)</b></label></h4>
				<button class="close" type="button" data-dismiss="modal" aria-label="Close">
					<span aria-hidden="true">×</span>
				</button>
			</div> -->
			<div class="modal-body">
				<div class="col-lg-12">
					<div id="div_firma" style="width: 100%;height: auto;border:solid 0px #999;text-align:center; "></div>
				</div>
				<div class="col-md-12 form-group">
					<input type="text" id="txt_ruta_firma" hidden>
					<label for="txt_archivo_firma">Adjuntar documento (png) <span style="color: red;">(*)</span>:</label>
					<div class="input-group">
						<div class="custom-file">
							<input type="file" accept=".png,.PNG" class="custom-file-input form-control firma" id="txt_archivo_firma" name="txt_archivo_firma">
							<label class="custom-file-label lb_archivo_firma" id="lb_archivo_firma" for="txt_archivo_firma">Seleccionar Archivo</label>
						</div>
					</div>
				</div>
			</div>
			<div class="modal-footer">
				<div class="form-group">
					<button type="button" class="btn btn-sm btn-outline-danger" data-dismiss="modal"><i class="fa fa-times"></i><b> Cerrar</b></button>
					<input type="text" hidden id="txtformato_firma" name="txtformato_firma">
					<input type="text" value="<?php echo $_SESSION['id_trabajador_sistematramite']; ?>" name="txt_idtrabajador_firma" id="txt_idtrabajador_firma" hidden>
					<button style="cursor:pointer;" id="btn_subirfirma" onclick="editar_firma();" class="btn btn-sm btn-success"><i class="fa fa-pen-alt"></i><b>&nbsp;Actualizar Firma</b>&nbsp;</button>&nbsp;&nbsp;

				</div>
			</div>
		</div>
	</div>
</div>
<script type="text/javascript">
	$('.firma').on('change', function() {
		var ext = $(this).val().split('.').pop();
		if ($(this).val() != '') {
			if (ext == "PNG" || ext == "png") {
				if ($(this)[0].files[0].size > 10485760) {} else {}
				$("#txtformato_firma").val(ext);
			} else {
				$(this).val('');
				Swal.fire("Extensión no permitida: " + ext, "", "error");
			}
		}
	});
</script>
<script type="text/javascript">
	$(document).on('hidden.bs.modal', function(event) {
		$('body').css('padding-right', '0');
		if ($('.modal:visible').length) {
			$('body').addClass('modal-open');

		}
	});
	$("#combo_estado_reporte2").change(function() {
		let estado = $("#combo_estado_reporte2").val();
		let idarea = $("#txtidarea_principal").val();
		if (estado == 'DERIVADO' || estado == '%') {
			//$("#combo_area_reporte2").val(idarea).trigger('change');
			$("#combo_area_reporte2").prop("disabled", false);
		} else {
			//alert(estado);
			$("#combo_area_reporte2").val(idarea).trigger('change');
			$("#combo_area_reporte2").prop("disabled", true);
		}
	});
</script>
<?php
if ($_SESSION['tipo_usuario_sistematramite'] != 'ADMINISTRADOR') {
?>
	<script>
		$(document).ready(function() {
			traer_datos_D();
			traer_datos_D_2();
		})
	</script>
<?php
}
if ($_SESSION['tipo_usuario_sistematramite'] == 'ADMINISTRADOR') {
?>
	<script>
		$(document).ready(function() {
			traer_empleados_ac_in();
		})
	</script>
<?php
}
