========================================================================
PORTAL WEB GRUP WHATSAPP: BLACK ROSE SOCIETY 𓆩V MARGA𓆪
========================================================================

STRUKTUR FILE:
1. index.html  -> Halaman utama (tampilan depan) untuk calon member. Bersifat
                  read-only (tidak bisa diedit langsung), menampilkan seluruh
                  info, rules, pengurus, link WA, dan kartu intro.
2. back.html   -> Halaman kontrol admin (belakang layar) untuk mengubah isi
                  rules, nama owner/admin/bot, link grup, dan kartu intro.
3. style.css   -> File desain bertema Dark Gothic Monokrom (sesuai logo).
4. app.js      -> Penghubung data antara back.html dan index.html.
5. admin.js    -> Pengaturan akun login admin & fungsi edit di back.html.
6. musik.js    -> File playlist & pemutar musik autoplay.
7. musik/      -> Folder tempat menaruh file lagu (.mp3).
8. assets/     -> Folder gambar logo (logo.jpg).

------------------------------------------------------------------------
CARA MENGATUR AKUN ADMIN (USERNAME & PASSWORD):
------------------------------------------------------------------------
Buka file `admin.js` menggunakan text editor (Notepad / VS Code / Acode).
Cari bagian paling atas:
const ADMIN_ACCOUNTS = [
  { username: "uyss", password: "blackrose123" },
  { username: "admin", password: "vmarga2026" }
];
Ubah atau tambahkan username dan password sesuai keinginan Anda.

------------------------------------------------------------------------
CARA MENAMBAH / MENGHAPUS LAGU AUTOPLAY:
------------------------------------------------------------------------
1. Masukkan file lagu (.mp3) ke dalam folder `musik/` (misal: `lagu1.mp3`).
2. Buka file `musik.js`, lalu edit daftar `PLAYLIST_MUSIK`:
   {
     title: "Judul Lagu Kamu",
     artist: "Nama Artis",
     src: "musik/lagu1.mp3"
   }
========================================================================
