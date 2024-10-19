<?php
	$host = "mysql:host=localhost;dbname=webloom";
	$username = "root";
	$password = "";

    try{
        $pdo = new PDO($host, $username, $password);
        $pdo -> setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    }catch (PDOException $e){
        echo "Connection Failed: ". $e->getMessage();
    }
?>