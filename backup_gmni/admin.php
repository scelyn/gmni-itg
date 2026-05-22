<?php
session_start();

if(!isset($_SESSION['login'])){
    header("Location: admin_login.php");
    exit;
}
?>
<?php
include 'koneksi.php';

$data = mysqli_query($conn, "SELECT * FROM pendaftar");
?>

<!DOCTYPE html>
<html>
<head>
    <title>Admin Pendaftar GMNI ITG</title>

    <style>

        body{
            font-family: Arial;
            background:#f4f4f4;
            padding:40px;
        }

        h2{
            color:#b91c1c;
            margin-bottom:20px;
        }

        table{
            width:100%;
            border-collapse: collapse;
            background:white;
            box-shadow:0 5px 15px rgba(0,0,0,0.1);
        }

        th, td{
            padding:15px;
            border:1px solid #ddd;
            text-align:center;
        }

        th{
            background:#b91c1c;
            color:white;
        }

        tr:hover{
            background:#f8f8f8;
        }

    </style>

</head>
<body>

<h2>Data Pendaftar GMNI ITG</h2>

<table>

<tr>
    <th>No</th>
    <th>Nama</th>
    <th>Kampus</th>
    <th>Jurusan</th>
    <th>No HP</th>
</tr>

<?php
$no = 1;
while($row = mysqli_fetch_assoc($data)){
?>

<tr>
    <td><?= $no++; ?></td>
    <td><?= $row['nama']; ?></td>
    <td><?= $row['kampus']; ?></td>
    <td><?= $row['jurusan']; ?></td>
    <td><?= $row['no_hp']; ?></td>
</tr>

<?php } ?>

</table>

</body>
</html>