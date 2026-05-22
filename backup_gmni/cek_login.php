<?php
session_start();
include 'koneksi.php';

$username = $_POST['username'];
$password = $_POST['password'];

$sql = "SELECT * FROM admin WHERE username='$username' AND password='$password'";
$query = mysqli_query($conn, $sql);

if(!$query){
    die("Query error: " . mysqli_error($conn));
}

if(mysqli_num_rows($query) > 0){
    $_SESSION['login'] = true;
    header("Location: admin.php");
} else {
    echo "<script>
        alert('Login gagal');
        window.location='admin_login.php';
    </script>";
}
?>