<?php
ini_set("pcre.backtrack_limit", "5000000");
require_once __DIR__ . '/../vendor/autoload.php';
require '../conexion.php';

$nombrepdf = "";
$mpdf = new \Mpdf\Mpdf(['mode' => 'UTF-8', 'format' => 'A4']);

$query2 = "
    SELECT
        empresa.empresa_id,
        UPPER(empresa.emp_razon) AS emp_razon,
        empresa.emp_email,
        empresa.emp_cod,
        empresa.emp_telefono,
        empresa.emp_direccion,
        empresa.emp_logo
    FROM
        empresa
    LIMIT 1
";
date_default_timezone_set('America/Lima');

$resultado2 = $mysqli->query($query2);

$razon    = "";
$telefono = "";
$email    = "";
$codigo   = "";
$logo     = "";

while ($row2 = $resultado2->fetch_assoc()) {
    $razon    = utf8_encode($row2['emp_razon']);
    $telefono = $row2['emp_telefono'];
    $email    = $row2['emp_email'];
    $codigo   = $row2['emp_cod'];
    $logo     = $row2['emp_logo'];
}

$nro_seguimiento = '';
$dni  = '';
$anio = '';
$html = '';

$html .= '
<html>
<head>
<style>
    @page {
        size: auto;
        odd-header-name: html_myHeader1;
        margin-top: 145px;
        margin-bottom: 40px;
        margin-left: 20px;
        margin-right: 20px;
    }
    table {
        table-layout: fixed;
        border-collapse: collapse;
    }
    #table2 {
        border-collapse: collapse;
        table-layout: fixed;
    }
    th, td {
        border-collapse: collapse;
        word-wrap: break-word;
    }
    .logo {
        width: 120px;
        height: 100px;
    }
    body {
        font-family: Arial !important;
    }
    .derecha {
        width: 359px;
        float: right;
    }
    .barcodecell {
        text-align: center;
        vertical-align: middle;
        padding: 0;
    }
    .barcode {
        padding: 1.5mm;
        padding-left: 0px;
        margin: 0;
        vertical-align: top;
        color: #000000;
    }
    span {
        font-size: 17px;
    }
    td {
        font-size: 15px;
    }
    body {
        font-family: Times, Georgia, "Times New Roman", serif !important;
    }
</style>
</head>

<body>

<htmlpageheader name="myHeader1" style="display:none;">
    <table width="100%" border="0">
        <tr>
            <th style="width:50px">
                <img src="../../usuario/' . $logo . '" style="width:80px">
            </th>
            <th valign="top" align="center" style="width:300px;border-right: 0px;vertical-align: middle;font-size:16px; color: #0046ba;">
                &nbsp;&nbsp;' . utf8_encode($razon) . '
            </th>
            <th valign="top" align="center" style="width:400px;border-left: 0px;">
                <br>
            </th>
            <th style="width:50px"></th>
            <th valign="top" align="right" style="width:200px;vertical-align: middle;">
                Page: {PAGENO}/{nbpg}<br>' . date('d / m / Y') . '
            </th>
            <th style="width:50px"></th>
        </tr>
        <tr>
            <th colspan="6"><br></th> 
        </tr>
    </table>
    <table width="100%" border="0"> 
        <tr>
            <th style="width:50px"></th>
            <th style="width:100px"></th>
            <th colspan="2" style="background-color:#DCDCDC;height:30px">SEGUIMIENTO DEL TR&Aacute;MITE ' . $_GET['documento_id'] . '</th>
            <th></th>
            <th style="width:50px"></th>
        </tr>
        <tr>
            <th colspan="6"><br></th> 
        </tr> 
    </table>
    <br>
</htmlpageheader>';

$html .= '<table style="width:100%;border-collapse:collapse;"><br>
<thead>
    <tr>
        <td style="background-color:#0046ba;border: 1px solid black; color: white;"><b>#</b></td>
        <td style="background-color:#0046ba;border: 1px solid black; color: white;"><b>Aréa de Procedencias</b></td>
        <td style="background-color:#0046ba;border: 1px solid black; color: white;"><b>Cargo de Procedencias</b></td>
        <td style="background-color:#0046ba;border: 1px solid black; color: white;"><b>Fecha</b></td>
        <td style="background-color:#0046ba;border: 1px solid black; color: white;"><b>Descripción</b></td>
    </tr>
</thead>
<tbody>';

$contador = 0;

$query3 = "
    SELECT
        DATE_FORMAT(movimiento.mov_fecharegistro, '%d/%m/%Y') AS fecharegistro,
        movimiento.mov_descripcion,
        movimiento.documento_id,
        area.area_nombre,
        IFNULL(movimiento.mov_archivo, '') AS mov_archivo,
        movimiento.mov_descripcion_original,
        cargo.cargo_nombre
    FROM
        movimiento
    LEFT JOIN area ON movimiento.areadestino_id = area.area_cod
    LEFT JOIN cargo ON movimiento.mov_cargo = cargo.cargo_id
    WHERE
        movimiento.documento_id = '" . $_GET['documento_id'] . "'
    ORDER BY
        movimiento.mov_fecharegistro
";

$resultado3 = $mysqli->query($query3);

while ($row3 = $resultado3->fetch_assoc()) {
    $contador++;
    $html .= '<tr>
        <td style="border: 1px solid black">' . $contador . '</td>
        <td style="border: 1px solid black">' . $row3['area_nombre'] . '</td>
        <td style="border: 1px solid black">' . $row3['cargo_nombre'] . '</td>
        <td style="border: 1px solid black">' . $row3['fecharegistro'] . '</td>
        <td style="border: 1px solid black">' . $row3['mov_descripcion_original'] . '</td>
    </tr>';
}

$html .= '</tbody></table>
</body>
</html>';

$mpdf->WriteHTML($html);
$mpdf->Output();
