/* ==========================================================================
   DATA WEBSITE — XII TKJ 2
   Edit file ini untuk mengubah foto, caption, perjalanan, pesan, atau data
   anggota kelas tanpa perlu menyentuh HTML, CSS, atau logika JS.
   ========================================================================== */

window.SITE = {
  // ---------- IDENTITAS ----------
  className: 'XII TKJ 2',
  major: 'Teknik Komputer & Jaringan',
  // Opsional: isi tanggal kelulusan format 'YYYY-MM-DD' untuk menampilkan
  // hitung mundur otomatis di bagian hero. Biarkan '' untuk menyembunyikan.
  graduationDate: '',

  // ---------- FOTO HERO (3 foto di kartu 3D bagian atas) ----------
  heroPhotos: [
    { src: 'foto/foto-11.jpeg', pos: '50% 34%', alt: 'Foto bersama seluruh siswa XII TKJ 2 dan wali kelas' },
    { src: 'foto/foto-10.jpeg', pos: '50% 24%', alt: 'Selfie penuh senyum anak-anak XII TKJ 2' },
    { src: 'foto/foto-13.jpeg', pos: '50% 58%', alt: 'Foto bareng ibu wali kelas di taman sekolah' }
  ],

  // ---------- GALERI FOTO ----------
  // Taruh foto baru di folder /foto lalu tambahkan baris baru di bawah ini.
  // pos : titik fokus crop saat tampilan Grid/Bento/Strip (misal '50% 25%')
  // span: opsional untuk tampilan Bento ('wide', 'tall', 'hero')
  photos: [
    {
      src: 'foto/foto-11.jpeg',
      w: 1600, h: 900,
      pos: '50% 34%',
      span: 'hero',
      album: 'satukelas',
      caption: 'Satu Kelas, Satu Keluarga'
    },
    {
      src: 'foto/foto-10.jpeg',
      w: 1600, h: 900,
      pos: '50% 24%',
      album: 'selfie',
      caption: 'Senyum Paling Lebar'
    },
    {
      src: 'foto/foto-13.jpeg',
      w: 900, h: 1600,
      pos: '50% 56%',
      span: 'tall',
      album: 'squad',
      caption: 'Jempol Bareng Bu Wali'
    },
    {
      src: 'foto/foto-06.jpeg',
      w: 1600, h: 1200,
      pos: '50% 32%',
      album: 'formasi',
      caption: 'Pose Paling Kompak'
    },
    {
      src: 'foto/foto-12.jpeg',
      w: 1600, h: 900,
      pos: '50% 32%',
      span: 'wide',
      album: 'satukelas',
      caption: 'Ekspresi Bebas!'
    },
    {
      src: 'foto/foto-09.jpeg',
      w: 1600, h: 900,
      pos: '50% 22%',
      album: 'selfie',
      caption: 'Selfie Rame-rame di Depan Kelas'
    },
    {
      src: 'foto/foto-07.jpeg',
      w: 1600, h: 1200,
      pos: '50% 32%',
      album: 'formasi',
      caption: 'Santai Tapi Tetap Kece'
    },
    {
      src: 'foto/foto-15.jpeg',
      w: 900, h: 1600,
      pos: '50% 60%',
      span: 'tall',
      album: 'squad',
      caption: 'Rapi di Dalam Ruangan'
    },
    {
      src: 'foto/foto-14.jpeg',
      w: 900, h: 1600,
      pos: '50% 56%',
      album: 'squad',
      caption: 'Pose Andalan di Halaman'
    },
    {
      src: 'foto/foto-08.jpeg',
      w: 1600, h: 1200,
      pos: '50% 32%',
      album: 'formasi',
      caption: 'Formasi Rapi Jali'
    },
    {
      src: 'foto/foto-16.jpeg',
      w: 900, h: 1600,
      pos: '50% 58%',
      album: 'squad',
      caption: 'Mode Kalem Sebentar'
    },
    {
      src: 'foto/foto-02.jpeg',
      w: 1280, h: 960,
      pos: '50% 34%',
      album: 'formasi',
      caption: 'Siap-siap Gaya Terbaik'
    },
    {
      src: 'foto/foto-01.jpeg',
      w: 1280, h: 960,
      pos: '50% 34%',
      album: 'formasi',
      caption: 'Masih Belum Siap, Cekrek!'
    },
    {
      src: 'foto/foto-03.jpeg',
      w: 1280, h: 960,
      pos: '50% 34%',
      album: 'formasi',
      caption: 'Take Ulang Biar Makin Pas'
    },
    {
      src: 'foto/foto-04.jpeg',
      w: 1280, h: 960,
      pos: '50% 34%',
      album: 'formasi',
      caption: 'Momen Candid Bareng'
    },
    {
      src: 'foto/foto-05.jpeg',
      w: 1280, h: 960,
      pos: '50% 34%',
      album: 'formasi',
      caption: 'Mode Serius Satu Detik'
    }
  ],

  // ---------- ALBUM (filter galeri) ----------
  albums: [
    { id: 'all',       label: 'Semua' },
    { id: 'satukelas', label: 'Satu Kelas' },
    { id: 'selfie',    label: 'Selfie' },
    { id: 'formasi',   label: 'Formasi' },
    { id: 'squad',     label: 'Squad Kecil' }
  ],

  // ---------- TEKS BERJALAN ----------
  marquee: [
    'XII TKJ 2',
    'MENUJU LULUS',
    'SATU KELUARGA',
    'KENANGAN ABADI',
    'TEKNIK KOMPUTER & JARINGAN',
    'SAMPAI JUMPA DI PUNCAK'
  ],

  // ---------- PERJALANAN ----------
  timeline: [
    {
      tag: 'Kelas X',
      title: 'Awal Cerita',
      text: 'Pertama kali masuk kelas, duduk sebelah-sebelahan, masih canggung dan saling hafal nama. Siapa sangka kita bakal sedekat ini.'
    },
    {
      tag: 'Kelas XI',
      title: 'Makin Solid',
      text: 'Dari crimping kabel LAN, otak-atik konfigurasi jaringan yang bikin pusing, sampai ketawa bareng di sela praktik dan tugas menumpuk.'
    },
    {
      tag: 'Kelas XII',
      title: 'Menuju Garis Akhir',
      text: 'Ujian, praktik akhir, pakai kemeja rapi dan jas, lalu foto bareng sebanyak mungkin. Semua terasa lebih berharga saat waktu makin sempit.'
    },
    {
      tag: 'Lulus',
      title: 'Bab Baru Dimulai',
      text: 'Kita bakal berpencar mengejar mimpi masing-masing, tapi kelas ini dan semua ceritanya akan selalu jadi tempat pulang.'
    }
  ],

  // ---------- PESAN / QUOTES ----------
  quotes: [
    {
      text: 'Teman datang dan pergi, tapi teman sekelas yang sudah jadi keluarga akan selalu punya tempat khusus di hati.',
      by: 'XII TKJ 2'
    },
    {
      text: 'Jangan sedih karena masa sekolah berakhir. Tersenyumlah karena kita pernah punya kelas sehebat dan seseru ini.',
      by: 'Untuk semua anak XII TKJ 2'
    },
    {
      text: 'Suatu hari nanti kita pasti kangen suasana kelas yang berisik, kabel yang kusut, dan obrolan receh tiap istirahat.',
      by: 'Salam dari bangku belakang'
    },
    {
      text: 'Terima kasih banyak untuk ibu wali kelas dan para guru yang selalu sabar membimbing kami sampai di titik ini.',
      by: 'Siswa XII TKJ 2'
    }
  ],

  // ---------- ANGGOTA KELAS (opsional) ----------
  // Isi array di bawah untuk memunculkan bagian "Keluarga".
  // Biarkan kosong [] jika ingin menyembunyikannya.
  // Contoh:
  // { name: 'Rizky Pratama', role: 'Ketua Kelas', photo: 'foto/rizky.jpeg' }
  // 'photo' boleh dikosongkan ('') agar tampil inisial nama secara otomatis.
  members: []
};
