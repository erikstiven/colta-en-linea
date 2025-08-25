<?php

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

if (isset($_POST['validacion'])) {
    require '../PHPMailer/src/Exception.php';
    require '../PHPMailer/src/PHPMailer.php';
    require '../PHPMailer/src/SMTP.php';

    include '../../modelo/modelo_usuario.php';
    $MC = new Modelo_usuario();
    $email  = htmlspecialchars($_POST["email_recu"], ENT_QUOTES, 'UTF-8');
    $usuario   = htmlspecialchars($_POST['usuario_recu'], ENT_QUOTES, 'UTF-8');
    $cedula = htmlspecialchars($_POST['cedula_recu'], ENT_QUOTES, 'UTF-8');
    $contrasena = password_hash($_POST['contrasena'], PASSWORD_DEFAULT, ['cost' => 10]);
    $constasena2 = htmlspecialchars($_POST['contrasena'], ENT_QUOTES, 'UTF-8');
    $consulta = $MC->restablecer_contrasena($email, $usuario, $cedula, $contrasena);

    if ($consulta == 1) {
        $mail = new PHPMailer(true);

        try {
            echo '1';
            // Server settings
            $mail->isSMTP();
            $mail->Host = 'smtp.gmail.com';
            $mail->SMTPAuth = true;
            $mail->Username = 'alex.kb71@gmail.com';
            $mail->Password = 'fljkkrpjhhxlfwav';
            $mail->SMTPSecure = PHPMailer::ENCRYPTION_SMTPS;
            $mail->Port = 465;

            // Recipients
            $mail->setFrom('alex.kb71@gmail.com', 'GAD COLTA');
            $mail->addAddress($email);

            // Content
            $mail->isHTML(true);
            $mail->Subject = 'Restablecer contraseña';
            $mail->Body    = '
                <!DOCTYPE html>
                    <html lang="es">
                    <head>
                        <meta charset="UTF-8">
                        <meta name="viewport" content="width=device-width, initial-scale=1.0">
                        <title>Recuperar contraseña</title>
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
                            .container {
                                text-align: center;
                                color: #0046ba;
                                border-radius: 15px;
                                padding: 30px;
                                box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
                                max-width: 600px;
                                width: 100%;
                                box-sizing: border-box;
                            }
                            .icon {
                                font-size: 48px;
                                margin-bottom: 20px;
                            }
                            h1 {
                                font-size: 24px;
                                margin: 0;
                            }
                            h2 {
                                font-size: 24px;
                                margin: 10px 0;
                            }
                            h3 {
                                font-size: 36px;
                                margin: 10px 0;
                                color: black;
                            }
                            p {
                                font-size: 18px;
                                margin: 10px 0;
                            }
                            .logo {
                                font-size: 14px;
                                margin-top: 20px;
                            }
                            h1, p {
                                color: #FFD700;
                            }
                            .button {
                                display: inline-block;
                                padding: 10px 20px;
                                font-size: 18px;
                                color: #f0f8ff;
                                background-color: #0046ba;
                                border: none;
                                border-radius: 5px;
                                text-decoration: none;
                                margin-top: 20px;
                                transition: background-color 0.3s, color 0.3s;
                            }
                            .button:hover {
                                background-color: #FFD700;
                                color: #f0f8ff;
                            }
                            .responsive-img {
                                max-width: 100%;
                                height: auto;
                            }
                        </style>
                    </head>
                    <body>
                        <div class="container">
                            <img class="responsive-img" src="https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEi9RNo0KE0CdL59xOkIOF3779QTPGOjqB6SYXxbUA2K95NAJUSfYjrV4wqLivZLj0e2PCeO8z-4FEh_jeH6VRAGUHbc5ra9OkcAKq5wL1BSf1RHp1ULY37oz5yyOw0uLd5_Yu5lXqJAHMkXntwgWqfgQSdZrWQbHg0XqQbo5_9HWBHQjg9Z2VM0kQAY_Sc/s16000/gad-encabezado.png" alt="Encabezado">
                            <h2>GAD MUNICIPAL DEL CANTÓN COLTA</h2>
                            <div class="icon">
                                <img class="responsive-img" src="https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhNim466X23SkUGAbQxblKm4qtsU36028SvzJK6GLCQbeSee5m8sNTOhm-4xo562NrxvXZIZn14dodxOscW7JjnAq8-YduRH8cNDRLts8j2o9_7HoXm660WK0pAHFHtaNEojoNG40qIkI1KSdAN1x4fEgS-WseTBraLGJ4egbsIbSL3dDLjekLuhmXgUag/s320/Logo%20Colta.png" alt="Icono">
                            </div>
                            <h1>Su contraseña fue restablecida</h1>
                            <h2>Nueva contraseña: </h2>
                            <h3>' . htmlspecialchars($constasena2, ENT_QUOTES, 'UTF-8') . '</h3>
                            <a class="button" href="https://' . $_SERVER['SERVER_NAME'] . '/programa">Ingresar</a>
                            <img class="responsive-img" src="https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiP_rquwd9NMvy1ddahLYeO6Z-6RF0kWqODR4nKHcLCt9MZ2XJFZKuugQtjcztvxMENbRplEwr9JUCpvVZXzBDLji8TSJgGGBcWsDiXvydzwtmQQbwtIa2GUz2EDyA5gnt-8jpyKH1XDMSRipYFXqlK1Sa2pKnWPY6GAsm4Y5bo1nhmbzjp8zb8GvTm1Bw/s16000/gad-pie%20pagina.png" alt="Pie de página">
                        </div>
                    </body>
                    </html>';
            $mail->AltBody = 'Su contraseña fue restablecida. Nueva contraseña: ' . $constasena2;

            $mail->send();
            
        } catch (Exception $e) {
            echo "Message could not be sent. Mailer Error: {$mail->ErrorInfo}";
        }
    } else {
        echo $consulta;
    }
} else {
    header('Location: ../../index.php');
}
