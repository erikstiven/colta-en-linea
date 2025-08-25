<?php
require_once '../conexion.php';
require_once __DIR__ . '/../vendor/autoload.php';

use Mpdf\Mpdf;
use Mpdf\Barcode\Barcode;

// Asegurar que PHP use UTF-8 internamente
mb_internal_encoding('UTF-8');

$codigo = htmlspecialchars($_GET['codigo'], ENT_QUOTES, 'UTF-8');

$query = "SELECT
    documento.documento_id,
    documento.doc_dniremitente,
    documento.doc_nombreremitente,
    documento.doc_apepatremitente,
    documento.doc_apematremitente,
    documento.doc_celularremitente,
    documento.doc_emailremitente,
    documento.doc_direccionremitente,
    documento.doc_representacion,
    documento.doc_ruc,
    documento.doc_empresa,
    documento.tipodocumento_id,
    documento.doc_nrodocumento,
    documento.doc_folio,
    documento.doc_asunto,
    documento.doc_archivo,
    YEAR(documento.doc_fecharegistro) anio,
    documento.area_id,
    documento.doc_estatus,
    tipo_documento.tipodo_descripcion
FROM
    documento
INNER JOIN tipo_documento ON documento.tipodocumento_id = tipo_documento.tipodocumento_id
WHERE
    documento.documento_id = '$codigo'";

$query2 = "SELECT
    empresa.empresa_id,
    UPPER(empresa.emp_razon) emp_razon,
    empresa.emp_email,
    empresa.emp_direccion,
    empresa.emp_logo,
    IFNULL(empresa.emp_cod, '') emp_cod,
    IFNULL(empresa.emp_telefono, '') emp_telefono
FROM
    empresa
LIMIT 1";

date_default_timezone_set('America/Lima');
$resultado = $mysqli->query($query);
$resultado2 = $mysqli->query($query2);

$razon = "";
$telefono = "";
$email = "";
$logo = "";
$cod_cel = "";
$celular = "";

while ($row2 = $resultado2->fetch_assoc()) {
    $razon = $row2['emp_razon'];
    $cod_cel = $row2['emp_cod'];
    $celular = $row2['emp_telefono'];
    $email = $row2['emp_email'];
    $logo = $row2['emp_logo'];
}

$html = '<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <style>
        body {
            background-color: white;
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            height: 100vh;
            margin: 0;
            font-family: \'Segoe UI\', Tahoma, Geneva, Verdana, sans-serif;
        }
        .responsive-img {
            max-width: 100%;
            height: auto;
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
    </style>
</head>
<body>';

while ($row = $resultado->fetch_assoc()) {
    $urlSeguimiento = 'http' . (empty($_SERVER['HTTPS']) ? '' : 's') . '://' . $_SERVER['SERVER_NAME'] . '/programa/seguimiento_qr.php?nro_seguimiento=' . $row['documento_id'] . '&dni=' . $row['doc_dniremitente'] . '&anio=' . $row['anio'];

    $html .= '
        <img class="responsive-img" src="../../usuario/logo/enca.jpg" alt="Encabezado" style="width: 900px; height: 100px;">
        <h1 style="margin: 0; color: #0046ba; text-align: center;">GAD MUNICIPAL DEL CANTÓN COLTA</h1>
        <h3 style="margin: 0; color: #0046ba; text-align: center;">TRAMITE VIRTUAL</h3>
        <div class="icon" style="font-size: 48px; margin-bottom: 20px; text-align: center;">
            <img src="../../usuario/logo/col.jpeg" alt="Icono" style="width: 110px; height: 120px;">
        </div>
        <h2 style="margin: 0; color: #FFD700; text-align: center;">Información de seguimiento</h2>
        <br>
      <div style="text-align: left; color: black;">
            <span style="font-size:16px"><b>Número de Expediente:</b> ' . $row['documento_id'] . '</span><br>
            <span style="font-size:16px"><b>Fecha - Hora:</b> ' . date('d-m-Y H:i:s', strtotime($row['doc_fecharegistro'])) . '</span><br>
            <span style="font-size:16px"><b>Número de trámite:</b> ' . $row['doc_nrodocumento'] . '</span><br>
            <span style="font-size:16px"><b>Tipo:</b> ' . mb_strtoupper($row['tipodo_descripcion'], 'UTF-8') . '</span><br>
            <span style="font-size:16px"><b>CÉDULA:</b> ' . $row['doc_dniremitente'] . '</span><br>
            <span style="font-size:16px"><b>Remitente:</b><br>' . mb_strtoupper($row['doc_nombreremitente'] . ' ' . $row['doc_apepatremitente'] . ' ' . $row['doc_apematremitente'], 'UTF-8') . '</span><br><br>
        </div><hr>
        <table style="text-align:center" align="center">
           
                <tr>
                    <td>
                        <barcode code="' . $urlSeguimiento . '" type="QR" class="barcode" size="1.5" error="M" disableborder="1"/>
                    </td>
                </tr>
           
        </table>
        <div style="position: relative;">
            <table>
                <tr>
                    <td width="17%"></td>
                    <td width="45%" colspan="1" style="text-align:justify;font-size:12px;color:#757575;font-weight:bold"><br><br><br><br>
                        ------------------------------------------------<br>
                        Administración del ' . ($razon) . ' <br>
                        N° de Contacto: +' . $cod_cel . ' ' . $celular . '<br>
                        E-mail: ' . $email . '<br>
                    </td>
                    <td width="38%" colspan="1"></td>
                </tr>
            </table>
            <div class="icon">
         
        </div>
        </div>
  
    <img src="../../usuario/logo/pie.jpg" alt="Icono" style="width: 900px; height: 100px;">';
}

$html .= '</body></html>';

$mpdf = new Mpdf([
    'mode' => 'utf-8',
    'format' => 'A4',
    'default_font' => 'Arial'
]);
$mpdf->WriteHTML($html);
$mpdf->Output('ticket.pdf', 'D');
