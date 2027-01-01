# Viewer inspeksi 3D Lintas KRL

Viewer menampilkan model GLB KRL, rel dan prefab Depok–Citayam–Bojong Gede, serta katalog model bersama lima lintas V1. Model, data dan library disajikan secara lokal. Tampilan memerlukan browser dengan WebGL2.

## Menjalankan

Dari root proyek, gunakan Node.js 22 dan jalankan:

```powershell
npm.cmd --prefix viewer ci
npm.cmd --prefix viewer start
```

Buka [viewer lokal](http://127.0.0.1:5173/). Instalasi dependensi pertama memerlukan koneksi npm. Setelah itu viewer memakai aset lokal. Jika port 5173 sedang dipakai, set `$env:KRL_VIEWER_PORT = '5181'` sebelum menjalankan server.

## Inspeksi

- **Model KRL** menampilkan kereta kepala atau tengah pada LOD 0–3 dengan tiga varian Komuter Modular dan Sagara. Tombol **Kiri** dan **Kanan** memainkan klip GLB untuk sisi masing-masing. Centang **Putar efek pintu** untuk menyertakan WAV saat pintu bergerak.
- Pilih **Depok**, **Citayam**, atau **Bojong Gede**, lalu ganti **Rel uji** untuk memindahkan kereta ke marker stasiun di jalur terkait. **Atas** membantu membandingkan prefab dengan garis peron OSM yang berwarna magenta. Kedua layer dapat disembunyikan secara terpisah.
- Centang **Bandingkan aset CC0 di marker** untuk memasang peron dan rel pendek Tevy pada marker simulasi. Gunakan **Adegan uji** untuk beralih antara kendaraan, dipo, perlintasan, lingkungan stasiun dan NPC. Opsi **Angkat palang uji** muncul di adegan perlintasan. Filter **Kit CC0** pada katalog membuka model sumber secara terpisah.
- **Koridor rel** menampilkan dua jalur penuh. Pilih label stasiun di tampilan 3D untuk pindah ke inspeksi stasiun. Di luar marker ujung rute, rel konteks yang terbaca di tampilan stasiun berasal dari way utama di snapshot OSM yang sama.
- **Katalog aset V1** menampilkan modul rel, stasiun, dipo, jalan, perlintasan, ruko, kendaraan dan penumpang. Pilih **Lintas** untuk menyaring stasiun, atau **Kit bersama**. Model palang dan penumpang berjalan dapat diputar dengan **Putar animasi**. Di bagian audio, pilih efek suara atau buka **Pengumuman Bahasa Indonesia**, pilih stasiun dan jenis, lalu tekan **Putar pengumuman**.

## Mengukur performa viewer

Buka [viewer dengan pengukuran render](http://127.0.0.1:5173/?benchmark). Pilih adegan, LOD dan kamera, tunggu sampai model tampil, lalu tekan **Ukur render**. Biarkan tab aktif dan adegan tetap selama pengukuran. Viewer membuang 30 frame awal lalu mencatat 120 interval frame. Hasil mencakup p50 dan p95, draw calls, segitiga yang dirender, resolusi internal, serta GPU yang dilaporkan browser.

Ulangi pada Model KRL LOD 0 dan 3, Citayam LOD 0 dan 1, koridor dua jalur, serta satu adegan CC0 dengan tekstur KTX2. Catat browser, perangkat, adegan, LOD, resolusi dan hasil tiap pengulangan. Periksa kaca dan kedua sisi pintu pada Model KRL, lalu baca papan nama prefab stasiun pada LOD yang menyediakannya. Pengukuran ini menguji adegan yang sudah dimuat. Pengukuran durasi pemuatan awal dan sesi panjang dicatat terpisah.

## Membaca hasil cek peron

Jarak OSM diukur pada potongan horizontal di tengah empat pintu setiap sisi. Viewer mencari tepi geometri sampai 12 m dari sumbu kereta dan menampilkan rentang serta jumlah pintu yang memiliki potongan terpetakan. Kolom prefab menggunakan profil tepi deck yang juga dipakai untuk membangun mesh GLB. Tanda minus berarti deck atau tepi berada di dalam lebar visual kereta, sedangkan tanda `—` berarti tidak ada potongan pada sisi tersebut dalam jangkauan ukur. Overlay OSM ditampilkan pada tinggi bantu untuk keterbacaan.

Prefab mengikuti kurva rel uji pada sisi naik yang dipilih. Jarak minimum di tengah pintu satu unit adalah 0,19–0,22 m. Uji model rangkaian delapan kereta memakai sumbu dan elevasi sintetis di enam kombinasi stasiun dan jalur. Posisi berhenti dan tinggi peron aktual masih memerlukan verifikasi.

**Titik berhenti terpetakan** menampilkan node berhenti OSM yang berada pada way rel terpilih dan selisih sepanjang rel dari marker simulasi. Tinggi deck prefab dan status pengukuran aktual ditampilkan di panel yang sama. [Bukti geometri dan metode](../docs/ASET_DEPOK_CITAYAM_BOJONG_GEDE.md#verifikasi-titik-berhenti-dan-tinggi-peron)

Data geografis © OpenStreetMap contributors. [Lisensi OpenStreetMap](https://www.openstreetmap.org/copyright) · [Paket aset](../docs/ASET_DEPOK_CITAYAM_BOJONG_GEDE.md) · [Three.js](https://threejs.org/)
