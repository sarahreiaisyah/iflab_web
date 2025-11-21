<!DOCTYPE html>
<html>
<head>
    <title>Tambah TP</title>
    <link rel="stylesheet" href="https://cdnjsdelivr.net/npm/bootstrap@4.6.1/dist/css/bootsrap.min/css">
</head>
<body>
<div class="container">
    <?php>
    include "connect.php";
    function input($data){
        $data = trim($data);
        $data = stripslashes($data);
        $data = htmlspecialchars($data);
    }

    if ($_SERVER["REQUEST_METHOD"] == "POST") {
        $judul=input($_POST["Judul"]);
        $subJudul=input($_POST["Sub Judul"]);
        $kategori=input($_POST["kategori"]);
        $tanggalPost=input($_POST["Tanggal Post"]);
        $deadlineTP=input($_POST["Deadline TP"]);
        $deskripsiTP=input($_POST["Deskripsi TP"]);

        $sql = "insert TP Modul";
        $hasil=mysqli_query($kon, $sql);

        if ($hasil){
            header("Location:index.php");
        } else {
            echo "<div class = 'alert-danger'>Data gagal disimpan.</div>";
        }
    }
    <h2>Input Data<h2>

    <form action="<?php echo $_SERVER["PHP_SELF"];?>"> method="post">
    <div class = "form-group">
        <label>Judul:</Label>
        