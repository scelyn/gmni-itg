<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>DPK GMNI ITG</title>

    <link rel="stylesheet" href="style.css">
</head>
<body>

<!-- NAVBAR -->
<nav>
    <div class="logo">DPK GMNI ITG</div>

    <ul>
        <li><a href="#home">Home</a></li>
        <li><a href="#about">Tentang</a></li>
        <li><a href="#kegiatan">Kegiatan</a></li>
    </ul>
</nav>

<!-- HERO -->
<section class="hero" id="home">
    <h1>Pejuang Pemikir - Pemikir Pejuang</h1>

    <p>
        DPK GMNI ITG adalah wadah kaderisasi, intelektualitas, dan perjuangan mahasiswa nasionalis.
    </p>

    <button onclick="document.getElementById('join').scrollIntoView({behavior:'smooth'})">
    Gabung Sekarang
    </button>
</section>

<!-- ABOUT -->
<section class="about" id="about">
    <h2>Tentang GMNI ITG</h2>

    <p>
        DPK GMNI ITG bergerak dalam kaderisasi, intelektualitas, dan pengabdian masyarakat berdasarkan Marhaenisme.
    </p>
</section>

<!-- KEGIATAN -->
<section class="kegiatan" id="kegiatan">

    <h2>Kegiatan & Kajian</h2>

    <div class="card-container">

        <div class="card">
            <h3>Diskusi Rutin</h3>
            <p>Kajian ideologi dan isu sosial mahasiswa.</p>
        </div>

        <div class="card">
            <h3>Pelatihan Kader</h3>
            <p>Pembentukan karakter dan intelektual kader GMNI.</p>
        </div>

        <div class="card">
            <h3>Aksi Sosial</h3>
            <p>Pengabdian langsung ke masyarakat.</p>
        </div>

    </div>
</section>
<!-- GALERI -->
<section class="galeri">

    <h2>Galeri Kegiatan</h2>

    <div class="galeri-container">

<img src="gambar/foto1.jpeg" class="foto">
<img src="gambar/foto2.jpeg" class="foto">
<img src="gambar/foto3.jpeg" class="foto">

</div>

</div>

</section>
<!-- FORM PENDAFTARAN -->
<section class="join" id="join">

    <h2>Form Gabung GMNI ITG</h2>

     <form class="join-form" action="proses.php" method="POST">

     <input type="text" name="nama" placeholder="Nama Lengkap" required>

     <input type="text" name="kampus" placeholder="Kampus Asal" required>

     <input type="text" name="jurusan" placeholder="Jurusan" required>
     <input type="text" name="no_hp" placeholder="Nomor HP / WhatsApp" required>

        <button type="submit">Kirim Data</button>

    </form>

</section>
<!-- FOOTER -->
<footer>
    <p>© 2026 DPK GMNI ITG</p>
</footer>

</body>
</html>