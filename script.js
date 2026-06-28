/**
 * 1. FUNGSI NAVIGASI APLIKASI (Single Page App)
 * Mengatur pergantian tampilan halaman tanpa reload web
 */
function pindahHalaman(namaHalaman) {
    // Menyembunyikan seluruh halaman
    const semuaHalaman = document.querySelectorAll('.page');
    semuaHalaman.forEach(halaman => {
        halaman.classList.remove('active-page');
    });

    // Menghapus efek garis bawah/aktif pada seluruh menu navigasi
    const semuaNav = document.querySelectorAll('nav a');
    semuaNav.forEach(nav => {
        nav.classList.remove('active-nav');
    });

    // Menampilkan halaman yang diklik
    const halamanTujuan = document.getElementById('halaman-' + namaHalaman);
 
    // Reset trik animasi agar berulang setiap kali diklik
    halamanTujuan.style.animation = 'none';
    halamanTujuan.offsetHeight; // trigger reflow
    halamanTujuan.style.animation = null;

    halamanTujuan.classList.add('active-page');
 
    // Memberi efek aktif pada tombol navigasi yang diklik
    document.getElementById('nav-' + namaHalaman).classList.add('active-nav');
}


/**
 * 2. FUNGSI PENGELOLAAN DATA TRANSAKSI
 * Mengambil data form, validasi kekosongan, kalkulasi, lalu mencetak ke dalam tabel
 */
let nomorUrut = 1;
/**
 * FUNGSI AUTO-FILL: MENGISI FORM OTOMATIS SAAT BUKU DIKLIK
 * Mempermudah interaksi pengguna pada halaman transaksi
 */
function pilihBuku(judul, harga) {
    // Memasukkan parameter judul dan harga ke dalam kotak input form
    document.getElementById('judulBuku').value = judul;
    document.getElementById('harga').value = harga;
 
    // Otomatis mengarahkan kursor/fokus ke kotak "Jumlah (Qty)" agar user tinggal ketik angka
    document.getElementById('jumlah').focus();
}
function tambahTransaksi() {
    // Menarik nilai dari HTML
    const judul = document.getElementById('judulBuku').value;
    const jumlah = document.getElementById('jumlah').value;
    const harga = document.getElementById('harga').value;

    // Validasi data kosong
    if (judul === "" || jumlah === "" || harga === "") {
        alert("Peringatan: Formulir transaksi tidak boleh ada yang kosong!");
        return;
    }

    // Kalkulasi matematika
    const totalHarga = parseInt(jumlah) * parseInt(harga);

    // Mencari elemen tbody dalam tabel HTML
    const tabelBody = document.getElementById('tabelTransaksi').getElementsByTagName('tbody')[0];
 
    // Menambahkan baris (tr) baru
    const barisBaru = tabelBody.insertRow();

    // Menambahkan sel (td) baru pada baris tersebut
    barisBaru.insertCell(0).innerText = nomorUrut++;
    barisBaru.insertCell(1).innerText = judul;
    barisBaru.insertCell(2).innerText = jumlah;
 
    // .toLocaleString('id-ID') digunakan untuk merubah format angka ke standar Rupiah
    barisBaru.insertCell(3).innerText = "Rp " + parseInt(harga).toLocaleString('id-ID');
    barisBaru.insertCell(4).innerText = "Rp " + totalHarga.toLocaleString('id-ID');

    // Mengosongkan form setelah berhasil
    document.getElementById('formTransaksi').reset();
}


/**
 * 3. FUNGSI AUTENTIKASI / LOGIN (Versi HTML 1 - Multi Page)
 * Mengecek ketersediaan username dan password lalu pindah file HTML
 */
function validasiLogin() {
    const user = document.getElementById('username').value;
    const pass = document.getElementById('password').value;

    if (user === "" || pass === "") {
        alert("Akses Ditolak: Username dan Password harus diisi dengan benar!");
    } else {
        alert("Login Sukses! Selamat bertugas mengelola katalog, " + user + ".");
        
        // HAPUS baris ini karena ini khusus untuk HTML 2 (Single Page)
        // pindahHalaman('beranda'); 
        
        // GANTI dengan baris ini untuk HTML 1 (Pindah ke file fisik)
        window.location.href = 'home-262.html'; 
    }
}