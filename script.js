/* ============================================================
   DESA DAWUAN — Kec. Suboh, Kab. Situbondo, Jawa Timur
   script.js — Main JavaScript
   ============================================================ */

/* ===== PARTICLES (Hero Background) ===== */
(function () {
  const container = document.getElementById('particles');
  if (!container) return;
  for (let i = 0; i < 20; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.cssText = `
      left:${Math.random() * 100}%;
      width:${2 + Math.random() * 4}px;
      height:${2 + Math.random() * 4}px;
      animation-delay:${Math.random() * 8}s;
      animation-duration:${6 + Math.random() * 8}s;
      opacity:${0.3 + Math.random() * 0.5};
    `;
    container.appendChild(p);
  }
})();

/* ===== NAVBAR: Scroll Effect ===== */
window.addEventListener('scroll', () => {
  document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 60);
});

/* ===== NAVBAR: Active Link Highlight on Scroll ===== */
const allSections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
  let current = '';
  allSections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 100) current = s.getAttribute('id');
  });
  document.querySelectorAll('.nav-links a').forEach(a => {
    a.style.color = a.getAttribute('href') === '#' + current ? 'var(--green-light)' : '';
  });
});

/* ===== HAMBURGER MENU ===== */
const hamburger = document.getElementById('hamburger');
const navMobile = document.getElementById('navMobile');

hamburger.addEventListener('click', () => {
  navMobile.classList.toggle('open');
  // Animate hamburger bars
  const spans = hamburger.querySelectorAll('span');
  if (navMobile.classList.contains('open')) {
    spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
    spans[1].style.opacity = '0';
    spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
  } else {
    spans[0].style.transform = '';
    spans[1].style.opacity = '';
    spans[2].style.transform = '';
  }
});

function closeMobile() {
  navMobile.classList.remove('open');
  const spans = hamburger.querySelectorAll('span');
  spans[0].style.transform = '';
  spans[1].style.opacity = '';
  spans[2].style.transform = '';
}

/* ===== REVEAL ON SCROLL ===== */
const reveals = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });
reveals.forEach(r => revealObserver.observe(r));

/* ===== TABS (Pasar Desa) ===== */
function switchTab(id, el) {
  document.querySelectorAll('.tab-content').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  const target = document.getElementById('tab-' + id);
  if (target) target.classList.add('active');
  if (el) el.classList.add('active');
}

/* ===== MODAL SYSTEM ===== */
const modalTemplates = {
  sewa: {
    title: '🚜 Sewa Alat Pertanian',
    subtitle: 'Pesan alat pertanian desa dengan harga terjangkau untuk kelancaran usaha tani Anda.',
    label: 'Pemesanan alat pertanian',
    fields: `
      <div class="form-row">
        <div class="form-group"><label class="form-label">Nama Pemesan</label><input type="text" class="form-input" placeholder="Nama lengkap Anda"></div>
        <div class="form-group"><label class="form-label">No. HP / WA</label><input type="tel" class="form-input" placeholder="08xx-xxxx-xxxx"></div>
      </div>
      <div class="form-group"><label class="form-label">Jenis Alat</label>
        <select class="form-select">
          <option>Pilih alat pertanian...</option>
          <option>Traktor Roda Dua (Rp 150.000/hari)</option>
          <option>Traktor Roda Empat (Rp 350.000/hari)</option>
          <option>Mesin Tanam Padi (Rp 200.000/hari)</option>
          <option>Combine Harvester (Rp 500.000/hari)</option>
          <option>Mesin Pompa Air (Rp 75.000/hari)</option>
        </select>
      </div>
      <div class="form-row">
        <div class="form-group"><label class="form-label">Tanggal Pakai</label><input type="date" class="form-input"></div>
        <div class="form-group"><label class="form-label">Durasi (Hari)</label><input type="number" class="form-input" placeholder="1" min="1"></div>
      </div>
      <div class="form-group"><label class="form-label">Lokasi Lahan</label><input type="text" class="form-input" placeholder="Kampung / blok sawah"></div>
    `
  },
  pupuk: {
    title: '🌱 Cek & Daftar Pupuk Subsidi',
    subtitle: 'Stok pupuk bersubsidi hari ini tersedia untuk petani terdaftar Desa Dawuan.',
    label: 'Pendaftaran pengambilan pupuk',
    fields: `
      <div class="stok-info">
        <div class="stok-grid">
          <div class="stok-item"><div class="val">2.400 kg</div><div class="key">Urea Subsidi</div></div>
          <div class="stok-item"><div class="val">1.800 kg</div><div class="key">NPK Subsidi</div></div>
        </div>
      </div>
      <div class="form-row">
        <div class="form-group"><label class="form-label">NIK Petani</label><input type="text" class="form-input" placeholder="16 digit NIK"></div>
        <div class="form-group"><label class="form-label">Nama Lengkap</label><input type="text" class="form-input" placeholder="Sesuai KTP"></div>
      </div>
      <div class="form-group"><label class="form-label">Jenis Pupuk</label>
        <select class="form-select"><option>Pilih jenis pupuk...</option><option>Urea Subsidi</option><option>NPK Subsidi</option><option>Bibit Inpari 32</option></select>
      </div>
      <div class="form-group"><label class="form-label">Jumlah Kebutuhan (kg)</label><input type="number" class="form-input" placeholder="Sesuai luas lahan" min="1"></div>
      <div class="form-group"><label class="form-label">Nama Poktan</label><input type="text" class="form-input" placeholder="Nama kelompok tani Anda"></div>
    `
  },
  izin: {
    title: '📄 Izin Pengambilan Material',
    subtitle: 'Ajukan izin resmi pengambilan pasir/batu sungai untuk mendapatkan nomor izin dan kuota harian.',
    label: 'Permohonan izin material',
    fields: `
      <div class="form-row">
        <div class="form-group"><label class="form-label">Nama Pemohon</label><input type="text" class="form-input" placeholder="Nama lengkap"></div>
        <div class="form-group"><label class="form-label">No. KTP</label><input type="text" class="form-input" placeholder="16 digit NIK"></div>
      </div>
      <div class="form-group"><label class="form-label">Jenis Material</label>
        <select class="form-select"><option>Pilih material...</option><option>Pasir Halus</option><option>Pasir Kasar / Urug</option><option>Batu Belah</option><option>Batu Kali Besar</option></select>
      </div>
      <div class="form-row">
        <div class="form-group"><label class="form-label">Zona Pengambilan</label>
          <select class="form-select"><option>Pilih zona...</option><option>Zona A — Hulu Dakon</option><option>Zona B — Tengah Dakon</option><option>Zona C — Dekat Jembatan (terbatas)</option></select>
        </div>
        <div class="form-group"><label class="form-label">Volume (truk)</label><input type="number" class="form-input" placeholder="Jumlah truk" min="1"></div>
      </div>
      <div class="form-group"><label class="form-label">Tanggal Pengambilan</label><input type="date" class="form-input"></div>
      <div class="form-group"><label class="form-label">Tujuan Penggunaan</label><textarea class="form-textarea" placeholder="Untuk keperluan pembangunan / dijual, dll."></textarea></div>
    `
  },
  'surat-jalan': {
    title: '🚛 Surat Jalan Angkutan Material',
    subtitle: 'Dapatkan surat jalan resmi untuk sopir truk pengangkut pasir dan batu dari Desa Dawuan.',
    label: 'Pembuatan surat jalan',
    fields: `
      <div class="form-row">
        <div class="form-group"><label class="form-label">Nama Sopir</label><input type="text" class="form-input" placeholder="Nama lengkap sopir"></div>
        <div class="form-group"><label class="form-label">No. SIM</label><input type="text" class="form-input" placeholder="Nomor SIM sopir"></div>
      </div>
      <div class="form-row">
        <div class="form-group"><label class="form-label">Plat Nomor Truk</label><input type="text" class="form-input" placeholder="cth: P 1234 AB"></div>
        <div class="form-group"><label class="form-label">Kapasitas Truk</label>
          <select class="form-select"><option>Pilih kapasitas...</option><option>4 ton (engkel)</option><option>6 ton (tronton kecil)</option><option>8 ton (tronton)</option><option>10 ton+ (trailer)</option></select>
        </div>
      </div>
      <div class="form-group"><label class="form-label">Muatan</label>
        <select class="form-select"><option>Pilih muatan...</option><option>Pasir Halus</option><option>Pasir Kasar</option><option>Batu Belah</option><option>Batu Kali</option></select>
      </div>
      <div class="form-row">
        <div class="form-group"><label class="form-label">Tujuan Pengiriman</label><input type="text" class="form-input" placeholder="Kota / daerah tujuan"></div>
        <div class="form-group"><label class="form-label">Tanggal Jalan</label><input type="date" class="form-input"></div>
      </div>
      <div class="form-group"><label class="form-label">No. Izin Pengambilan Material</label><input type="text" class="form-input" placeholder="Nomor izin yang diterbitkan desa"></div>
    `
  },
  poktan: {
    title: '🌾 Pendaftaran / Update Poktan',
    subtitle: 'Daftarkan atau perbarui data kelompok tani Anda untuk mendapatkan akses program bantuan desa.',
    label: 'Pendaftaran kelompok tani',
    fields: `
      <div class="form-group"><label class="form-label">Nama Kelompok Tani</label><input type="text" class="form-input" placeholder="Nama poktan Anda"></div>
      <div class="form-row">
        <div class="form-group"><label class="form-label">Nama Ketua</label><input type="text" class="form-input" placeholder="Nama ketua poktan"></div>
        <div class="form-group"><label class="form-label">No. HP Ketua</label><input type="tel" class="form-input" placeholder="08xx-xxxx-xxxx"></div>
      </div>
      <div class="form-row">
        <div class="form-group"><label class="form-label">Kampung</label>
          <select class="form-select"><option>Pilih kampung...</option><option>Tegal Wangkal</option><option>Mojolangun</option><option>Dakon</option></select>
        </div>
        <div class="form-group"><label class="form-label">Jumlah Anggota</label><input type="number" class="form-input" placeholder="Orang" min="1"></div>
      </div>
      <div class="form-group"><label class="form-label">Luas Lahan Total (Ha)</label><input type="number" class="form-input" placeholder="Total lahan semua anggota" step="0.1"></div>
      <div class="form-group"><label class="form-label">Komoditas Utama</label>
        <select class="form-select"><option>Pilih komoditas...</option><option>Padi</option><option>Jagung</option><option>Kedelai</option><option>Palawija</option><option>Campuran</option></select>
      </div>
      <div class="form-group"><label class="form-label">Kebutuhan Bantuan</label><textarea class="form-textarea" placeholder="Jenis bantuan yang dibutuhkan poktan..."></textarea></div>
    `
  },
  ktp: {
    title: '📄 Surat Pengantar Umum',
    subtitle: 'Ajukan surat keterangan domisili, pengantar KTP, KK, dan dokumen administrasi lainnya.',
    label: 'Pengajuan surat pengantar',
    fields: `
      <div class="form-row">
        <div class="form-group"><label class="form-label">Nama Lengkap</label><input type="text" class="form-input" placeholder="Sesuai KTP"></div>
        <div class="form-group"><label class="form-label">NIK</label><input type="text" class="form-input" placeholder="16 digit NIK"></div>
      </div>
      <div class="form-row">
        <div class="form-group"><label class="form-label">Kampung</label>
          <select class="form-select"><option>Pilih...</option><option>Tegal Wangkal</option><option>Mojolangun</option><option>Dakon</option></select>
        </div>
        <div class="form-group"><label class="form-label">No. HP</label><input type="tel" class="form-input" placeholder="08xx-xxxx-xxxx"></div>
      </div>
      <div class="form-group"><label class="form-label">Jenis Surat</label>
        <select class="form-select"><option>Pilih jenis surat...</option><option>Surat Keterangan Domisili</option><option>Surat Pengantar KTP</option><option>Surat Pengantar KK</option><option>Surat Keterangan Usaha</option><option>Surat Keterangan Tidak Mampu</option><option>Surat Keterangan Belum Menikah</option></select>
      </div>
      <div class="form-group"><label class="form-label">Keperluan / Tujuan</label><textarea class="form-textarea" placeholder="Jelaskan keperluan surat ini untuk apa..."></textarea></div>
    `
  },
  order: {
    title: '🛒 Pesan Produk / Material',
    subtitle: 'Isi formulir pemesanan dan kami akan menghubungi Anda untuk konfirmasi dan jadwal pengiriman.',
    label: 'Pemesanan produk',
    fields: `
      <div class="form-row">
        <div class="form-group"><label class="form-label">Nama Pembeli</label><input type="text" class="form-input" placeholder="Nama lengkap"></div>
        <div class="form-group"><label class="form-label">No. HP / WA</label><input type="tel" class="form-input" placeholder="08xx-xxxx-xxxx"></div>
      </div>
      <div class="form-group"><label class="form-label">Produk yang Dipesan</label>
        <select class="form-select"><option>Pilih produk...</option><option>Batu Belah (Rp 1.200.000/truk)</option><option>Pasir Halus (Rp 950.000/truk)</option><option>Batu Kali Besar (Rp 1.500.000/truk)</option><option>Pasir Urug (Rp 750.000/truk)</option><option>Beras Organik (Rp 14.500/kg)</option><option>Jagung Manis (Rp 5.000/kg)</option><option>Beras Merah (Rp 18.000/kg)</option></select>
      </div>
      <div class="form-row">
        <div class="form-group"><label class="form-label">Jumlah (truk/kg)</label><input type="number" class="form-input" placeholder="Jumlah" min="1"></div>
        <div class="form-group"><label class="form-label">Tanggal Pengiriman</label><input type="date" class="form-input"></div>
      </div>
      <div class="form-group"><label class="form-label">Alamat Pengiriman</label><textarea class="form-textarea" placeholder="Alamat lengkap tujuan pengiriman..."></textarea></div>
    `
  },
  wisata: {
    title: '🌾 Reservasi Wisata Edukasi',
    subtitle: 'Booking paket agrowisata untuk rombongan sekolah, komunitas, atau keluarga. Min. 15 orang, Rp 35.000/orang.',
    label: 'Reservasi wisata edukasi',
    fields: `
      <div class="form-row">
        <div class="form-group"><label class="form-label">Nama PIC / Guru</label><input type="text" class="form-input" placeholder="Nama penanggung jawab"></div>
        <div class="form-group"><label class="form-label">No. HP / WA</label><input type="tel" class="form-input" placeholder="08xx-xxxx-xxxx"></div>
      </div>
      <div class="form-group"><label class="form-label">Asal Rombongan / Institusi</label><input type="text" class="form-input" placeholder="Nama sekolah / komunitas"></div>
      <div class="form-row">
        <div class="form-group"><label class="form-label">Jumlah Peserta</label><input type="number" class="form-input" placeholder="Orang (min. 15)" min="15"></div>
        <div class="form-group"><label class="form-label">Tanggal Kunjungan</label><input type="date" class="form-input"></div>
      </div>
      <div class="form-group"><label class="form-label">Paket Wisata</label>
        <select class="form-select"><option>Pilih paket...</option><option>Edukasi Tanam Padi (3 jam)</option><option>Tour Bendungan Mojolangun & Sungai (2 jam)</option><option>Paket Full Day (6 jam, termasuk makan siang)</option></select>
      </div>
      <div class="form-group"><label class="form-label">Catatan Khusus</label><textarea class="form-textarea" placeholder="Kebutuhan khusus, alergi, dll."></textarea></div>
    `
  }
};

function openModal(type) {
  const data = modalTemplates[type];
  if (!data) return;

  const content = document.getElementById('modal-content');
  content.innerHTML = `
    <div class="modal-title">${data.title}</div>
    <p class="modal-subtitle">${data.subtitle}</p>
    ${data.fields}
    <button class="form-submit" onclick="submitForm('${type}')">✅ Kirim Permohonan</button>
  `;

  document.getElementById('modal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('modal').classList.remove('open');
  document.body.style.overflow = '';
}

function closeModalOut(e) {
  if (e.target === document.getElementById('modal')) closeModal();
}

/* ===== FORM SUBMIT ===== */
function submitForm(type) {
  const label = modalTemplates[type]?.label || 'Pengajuan';
  const ticketNum = 'DWN-' + Date.now().toString().slice(-6);

  document.getElementById('modal-content').innerHTML = `
    <div class="success-box">
      <div class="icon">✅</div>
      <h3>${label} berhasil!</h3>
      <p style="color:var(--text-light); margin-bottom:0.5rem; font-size:0.9rem;">Nomor tiket Anda:</p>
      <div class="ticket-num">${ticketNum}</div>
      <p>Petugas desa akan menghubungi Anda via WhatsApp dalam <strong>1×24 jam</strong>.<br>Simpan nomor tiket di atas sebagai referensi.</p>
      <button class="success-close" onclick="closeModal()">Tutup</button>
    </div>
  `;
}

/* ===== ANIMATE DEBIT BARS ON LOAD ===== */
window.addEventListener('load', () => {
  setTimeout(() => {
    document.querySelectorAll('.debit-fill').forEach(bar => {
      const w = bar.style.width;
      bar.style.width = '0';
      setTimeout(() => { bar.style.width = w; }, 100);
    });
  }, 500);
});

/* ===== KOMODITAS LIVE TIME UPDATE ===== */
function updateTime() {
  const now = new Date();
  const jam = now.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
  const tgl = now.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
  const el = document.getElementById('komoditas-time');
  if (el) el.textContent = `🕐 Update: ${tgl}, ${jam} WIB`;
}
updateTime();
setInterval(updateTime, 60000);
