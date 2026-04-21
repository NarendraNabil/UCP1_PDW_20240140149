function prosesPemesanan(event) {
    event.preventDefault(); // Mencegah pindah halaman saat tombol ditekan

    // Ambil data dari form
    let nama = document.getElementById('nama').value;
    let wa = document.getElementById('whatsapp').value;
    let jenis = document.getElementById('jenis').value;
    let kendaraan = document.getElementById('kendaraan').value;
    let tanggal = document.getElementById('tanggal').value;

    // Buat teks notifikasi
    let pesanAlert = "PEMESANAN BERHASIL DITERIMA!\n\n" +
                     "Nama: " + nama + "\n" +
                     "WhatsApp: " + wa + "\n" +
                     "Jenis: " + jenis + "\n" +
                     "Kendaraan: " + kendaraan + "\n" +
                     "Tanggal Sewa: " + tanggal + "\n\n" +
                     "Terima kasih! Kami akan segera menghubungi Anda.";

    // Tampilkan alert pop-up
    alert(pesanAlert);

    // Kosongkan form kembali setelah tombol OK ditekan
    document.getElementById('formSewa').reset();
}

// FUNGSI UNTUK HALAMAN KATALOG
function mainkanVideo() {
    let videoSewa = document.getElementById("videoPromosi");
    if (videoSewa) {
        videoSewa.play();
    }
}

function hentikanVideo() {
    let videoSewa = document.getElementById("videoPromosi");
    if (videoSewa) {
        videoSewa.pause();
    }
}