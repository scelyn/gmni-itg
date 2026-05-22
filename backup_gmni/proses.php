<?php
include 'koneksi.php';

$nama = $_POST['nama'];
$kampus = $_POST['kampus'];
$jurusan = $_POST['jurusan'];

$query = "INSERT INTO pendaftar
(nama, kampus, jurusan)
VALUES
('$nama','$kampus','$jurusan')";

mysqli_query($conn, $query);

header("Location: index.php");
?>