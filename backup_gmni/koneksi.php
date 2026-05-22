<?php

$conn = mysqli_connect(
    "localhost",
    "root",
    "",
    "gmni_itg"
);

if (!$conn) {
    die("Koneksi gagal: " . mysqli_connect_error());
}

?>