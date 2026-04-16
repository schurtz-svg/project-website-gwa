/* ============================================
   SCRIPT.JS - JavaScript untuk Website Makanan
   Penjelasan: File ini berisi fungsi-fungsi 
   sederhana untuk keranjang belanja.
   ============================================ */

// ---- DATA KERANJANG ----
// Mengambil data keranjang dari localStorage (penyimpanan browser)
// Jika belum ada, buat array kosong []
let keranjang = JSON.parse(localStorage.getItem('keranjang')) || [];

// ---- FUNGSI: Simpan keranjang ke localStorage ----
// Agar data tidak hilang saat halaman di-refresh
function simpanKeranjang() {
  localStorage.setItem('keranjang', JSON.stringify(keranjang));
  updateBadge(); // update angka di ikon keranjang
}

// ---- FUNGSI: Update badge (angka) di navbar ----
// Menampilkan jumlah total item di keranjang
function updateBadge() {
  var badges = document.querySelectorAll('.cart-badge');
  // Hitung total qty semua item
  var total = 0;
  for (var i = 0; i < keranjang.length; i++) {
    total += keranjang[i].qty;
  }
  // Update semua badge di halaman
  for (var j = 0; j < badges.length; j++) {
    badges[j].textContent = total;
    // Sembunyikan badge jika 0
    if (total === 0) {
      badges[j].style.display = 'none';
    } else {
      badges[j].style.display = 'inline';
    }
  }
}

// ---- FUNGSI: Tambah item ke keranjang ----
// Parameter: nama (string), harga (number), emoji (string)
function tambahKeKeranjang(nama, harga, emoji) {
  // Cek apakah item sudah ada di keranjang
  var ditemukan = false;
  for (var i = 0; i < keranjang.length; i++) {
    if (keranjang[i].nama === nama) {
      keranjang[i].qty += 1; // tambah jumlah
      ditemukan = true;
      break;
    }
  }
  // Jika belum ada, tambahkan sebagai item baru
  if (!ditemukan) {
    keranjang.push({
      nama: nama,
      harga: harga,
      emoji: emoji,
      qty: 1
    });
  }
  simpanKeranjang();
  tampilkanNotifikasi(nama + ' ditambahkan ke keranjang!');
}

// ---- FUNGSI: Tampilkan notifikasi popup ----
// Muncul di kanan bawah selama 2 detik
function tampilkanNotifikasi(pesan) {
  var notif = document.getElementById('notifikasi');
  if (notif) {
    notif.textContent = pesan;
    notif.classList.add('show');
    // Hilangkan setelah 2 detik
    setTimeout(function () {
      notif.classList.remove('show');
    }, 2000);
  }
}

// ---- FUNGSI: Ubah jumlah item di keranjang ----
// Parameter: index (posisi item), perubahan (+1 atau -1)
function ubahQty(index, perubahan) {
  keranjang[index].qty += perubahan;
  // Jika qty jadi 0 atau kurang, hapus item
  if (keranjang[index].qty <= 0) {
    keranjang.splice(index, 1); // hapus 1 item dari array
  }
  simpanKeranjang();
  tampilkanKeranjang(); // render ulang halaman keranjang
}

// ---- FUNGSI: Hapus item dari keranjang ----
function hapusItem(index) {
  keranjang.splice(index, 1);
  simpanKeranjang();
  tampilkanKeranjang();
}

// ---- FUNGSI: Render halaman keranjang ----
// Fungsi ini hanya dipanggil di halaman cart.html
function tampilkanKeranjang() {
  var container = document.getElementById('cart-list');
  var summaryDiv = document.getElementById('cart-summary');
  if (!container) return; // bukan di halaman keranjang

  // Jika keranjang kosong
  if (keranjang.length === 0) {
    container.innerHTML =
      '<div class="cart-empty">' +
      '<div class="cart-empty-icon">🛒</div>' +
      '<h2>Keranjang Kosong</h2>' +
      '<p>Belum ada makanan di keranjang Anda</p>' +
      '<a href="menu.html" class="btn btn-orange">Lihat Menu</a>' +
      '</div>';
    if (summaryDiv) summaryDiv.style.display = 'none';
    return;
  }

  // Render setiap item di keranjang
  var html = '';
  var subtotal = 0;

  for (var i = 0; i < keranjang.length; i++) {
    var item = keranjang[i];
    var itemTotal = item.harga * item.qty;
    subtotal += itemTotal;

    html +=
      '<div class="cart-item">' +
      '<div class="cart-item-img">' + item.emoji + '</div>' +
      '<div class="cart-item-info">' +
      '<h3>' + item.nama + '</h3>' +
      '<p>Rp ' + item.harga.toLocaleString('id-ID') + '</p>' +
      '</div>' +
      '<div class="cart-item-qty">' +
      '<button class="qty-btn" onclick="ubahQty(' + i + ', -1)">−</button>' +
      '<span>' + item.qty + '</span>' +
      '<button class="qty-btn" onclick="ubahQty(' + i + ', +1)">+</button>' +
      '</div>' +
      '<button class="cart-item-remove" onclick="hapusItem(' + i + ')" title="Hapus">✕</button>' +
      '</div>';
  }

  container.innerHTML = html;

  // Tampilkan ringkasan belanja
  if (summaryDiv) {
    var ongkir = 10000;
    var total = subtotal + ongkir;
    summaryDiv.style.display = 'block';
    summaryDiv.innerHTML =
      '<div class="cart-summary-row">' +
      '<span>Subtotal</span>' +
      '<span>Rp ' + subtotal.toLocaleString('id-ID') + '</span>' +
      '</div>' +
      '<div class="cart-summary-row">' +
      '<span>Ongkos Kirim</span>' +
      '<span>Rp ' + ongkir.toLocaleString('id-ID') + '</span>' +
      '</div>' +
      '<div class="cart-summary-row total">' +
      '<span>Total</span>' +
      '<span>Rp ' + total.toLocaleString('id-ID') + '</span>' +
      '</div>' +
      '<br>' +
      '<button class="btn btn-orange" style="width:100%" onclick="checkout()">Pesan Sekarang</button>';
  }
}

// ---- FUNGSI: Checkout (pesan) ----
function checkout() {
  alert('Terima kasih! Pesanan Anda sedang diproses. 🎉');
  keranjang = []; // kosongkan keranjang
  simpanKeranjang();
  tampilkanKeranjang();
}

// ---- FUNGSI: Validasi form kontak ----
function validasiForm(event) {
  event.preventDefault(); // cegah form terkirim otomatis
  var nama = document.getElementById('nama').value;
  var email = document.getElementById('email').value;
  var pesan = document.getElementById('pesan').value;

  // Cek apakah semua field sudah diisi
  if (nama === '' || email === '' || pesan === '') {
    alert('Mohon lengkapi semua data!');
    return false;
  }

  alert('Pesan Anda telah terkirim, ' + nama + '! Kami akan segera menghubungi Anda.');
  // Reset form
  document.getElementById('contact-form').reset();
  return false;
}

// ---- JALANKAN SAAT HALAMAN DIMUAT ----
// Update badge dan render keranjang jika di halaman cart
window.onload = function () {
  updateBadge();
  tampilkanKeranjang();
};
