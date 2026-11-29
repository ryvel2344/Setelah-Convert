// Interaksi dasar halaman admin (tampilan contoh, belum terhubung database)

// Tanggal hari ini
document.querySelectorAll('[data-today]').forEach(function (el) {
  el.textContent = new Date().toLocaleDateString('id-ID', {
    day: '2-digit',
    month: 'long',
    year: 'numeric'
  });
});

// Login contoh -> dashboard
var login = document.getElementById('loginForm');
if (login) {
  login.addEventListener('submit', function (e) {
    e.preventDefault();
    window.location.href = 'dashboard.html';
  });
}

// Tampilkan / sembunyikan password
var pwBtn = document.getElementById('togglePw');
if (pwBtn) {
  pwBtn.addEventListener('click', function () {
    var input = document.getElementById('password');
    input.type = input.type === 'password' ? 'text' : 'password';
  });
}

// Cari di tabel
document.querySelectorAll('[data-search]').forEach(function (input) {
  input.addEventListener('input', function () {
    var q = input.value.toLowerCase();
    var table = document.querySelector(input.dataset.search);
    table.querySelectorAll('tbody tr').forEach(function (row) {
      row.style.display = row.textContent.toLowerCase().indexOf(q) > -1 ? '' : 'none';
    });
  });
});

// Hapus baris (konfirmasi dulu)
document.querySelectorAll('[data-delete]').forEach(function (btn) {
  btn.addEventListener('click', function () {
    if (confirm('Hapus data ini?')) {
      btn.closest('tr').remove();
    }
  });
});

// Switch status tampil / sembunyi
document.querySelectorAll('.switch input').forEach(function (cb) {
  cb.addEventListener('change', function () {
    var label = cb.closest('.switch-row').querySelector('.status-text');
    if (label) {
      label.textContent = cb.checked ? 'Tampil' : 'Sembunyi';
    }
  });
});

// Pratinjau foto yang dipilih
document.querySelectorAll('input[type=file][data-preview]').forEach(function (input) {
  input.addEventListener('change', function () {
    var file = input.files[0];
    var img = document.querySelector(input.dataset.preview);
    if (file && img) {
      img.src = URL.createObjectURL(file);
      img.style.display = 'block';
    }
  });
});

// Simpan form contoh -> kembali ke halaman daftar
document.querySelectorAll('form[data-next]').forEach(function (form) {
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    alert('Data tersimpan (tampilan contoh).');
    window.location.href = form.dataset.next;
  });
});
