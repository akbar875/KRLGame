# Paket aset pra-produksi Depok–Citayam–Bojong Gede

Paket ini menyiapkan model KRL original, prefab tiga stasiun, dan geometri dua jalur utama untuk segmen latihan. Paket berstatus **PREPRODUCTION**. Cakupan ini mengikuti segmen kandidat pada roadmap PRD.

[Register ASSET-001](ASSET_REGISTER_LINTAS_KRL_V1.md#file-aktual--depokcitayambojong-gede) mencatat ID file paket, dasar izin ODbL untuk data, dan verifikasi izin web untuk model original.

## Isi paket

| Kebutuhan katalog | Yang tersedia | Yang perlu diselesaikan |
| --- | --- | --- |
| TR-01–TR-08 | GLB kepala dan gerbong tengah Komuter Modular dan Sagara. Tiga livery, empat LOD per model/livery, kabin, interior, bogie, slot dan klip pintu. Unit kepala yang diputar 180° menjadi ekor pada contoh formasi delapan kereta. | Animasi roda/lampu, parameter fisika dan formasi tambahan, serta benchmark. |
| ST-01–ST-05 | Tiga prefab dengan dua LOD. Peron sintetis masing-masing mengikuti kurva jalur uji dan memakai sisi peron yang dipilih saat inspeksi. LOD 0 memuat nama dalam mesh papan. | Verifikasi pemilihan jalur, marker, geometri bangunan, dan tinggi peron aktual. |
| DATA-01 | Ekstrak OpenStreetMap, kueri asal, graph lokal dua jalur, koordinat stasiun, 10 geometri peron terpetakan, dan GeoJSON WGS84. | Validasi titik dan zona berhenti dengan sumber tambahan, tambah buffer ujung sebelum kereta dirangkai penuh di titik awal, dan siapkan metadata arah layanan serta elevasi. |
| RL-01–RL-05 | Geometri sumbu dan chainage, profil rel, bantalan dan ballast, serta satu modul lurus GLB. Viewer menyapu profil yang sama di sepanjang rel uji. | Tambah modul wesel, buffer, jembatan, infrastruktur listrik dekoratif dan sambungan lintas. |

Model KRL menggunakan desain komuter fiktif dengan badan baja dan aksen hijau kebiruan. Panjang 20 m per unit, kapasitas visual, formasi contoh, dan posisi pintu adalah parameter sintetis. Sumber model yang dapat diedit ada di `source-art/depok-bojonggede/models.mjs`. Ekspor runtime memakai GLB dengan material bawaan. Master Blender dan tekstur KTX2 belum dibuat.

Prefab peron sepanjang 170 m mengikuti geometri sumbu rel lokal. Tepi deck digeser 1,675 m dari sumbu, pada sisi yang dipilih untuk simulasi. Pola kanopi, pintu masuk dan tinggi deck 1,10 m adalah parameter sintetis. Geometri peron OSM ditampilkan sebagai lapisan pembanding terpisah. Paket tidak menyertakan foto atau model pihak ketiga.

- Referensi visual [Depok](https://commons.wikimedia.org/wiki/Category:Depok_Station), [Citayam](https://commons.wikimedia.org/wiki/Category:Citayam_Station) dan [Bojong Gede](https://commons.wikimedia.org/wiki/Category:Bojong_Gede_Station).
- Kandidat dasar generik dalam katalog mencantumkan CC0. Paket ini menggunakan geometri original. [Quaternius Public Transport Pack](https://quaternius.com/packs/publictransport.html)

## Data rel

| Jalur | Chainage Depok | Chainage Citayam | Chainage Bojong Gede |
| --- | ---: | ---: | ---: |
| track-1 | 0 m | 5.175,950 m | 10.396,273 m |
| track-2 | 0 m | 5.175,560 m | 10.394,277 m |

Dua jalur mengikuti way utama Jakarta Kota–Bogor dan terhubung melalui node OSM. Kedua rute tidak berbagi edge. Panjang dihitung dari geometri lokal dan dibulatkan untuk serialisasi. Angka bukan kilometer patok operasional. Stasiun diproyeksikan ke rel sebagai marker awal untuk simulasi. Arah sampel adalah Depok menuju Bojong Gede, sementara arah operasi aktual belum ditetapkan. Cabang Citayam–Nambo, jalur dipo, jadwal, sinyal, dan rel di luar marker awal/akhir tidak masuk graph runtime. Elevasi runtime memakai bidang datar sintetis.

- `source-art/depok-bojonggede/osm-overpass.json` dan `corridor.overpassql` mengarsipkan respons publik Overpass dan kuerinya. Timestamp OSM adalah **2026-12-29 12:07:20 UTC**.
- `runtime-assets/depok-bojonggede/track-graph.json` menyimpan node dalam meter lokal, edge, urutan sampel, chainage dan marker stasiun. X mengarah ke timur, Y ke atas, dan Z ke selatan. Untuk model KRL, hidung mengarah ke +Z dan sisi kanan masinis ke −X.
- `runtime-assets/depok-bojonggede/corridor.geojson` menyediakan dua garis rute, tiga titik stasiun dan sepuluh geometri peron dalam urutan bujur–lintang. Geometri peron dapat berupa garis atau poligon mengikuti way sumber.
- `runtime-assets/depok-bojonggede/manifest.json` mencatat file, ukuran, jumlah triangle, provenance dan checksum SHA-256, termasuk checksum snapshot sumber.

Data rel dan stasiun **© OpenStreetMap contributors**, tersedia menurut **ODbL 1.0**. Sertakan atribusi saat memberi tampilan data kepada publik dan pertahankan pemberitahuan lisensi untuk ekstrak serta turunannya. Geometri model original dibuat terpisah dari data OSM. [Lisensi dan atribusi OpenStreetMap](https://www.openstreetmap.org/copyright)

## Build dan hasil pemeriksaan

Jalankan dari root workspace dengan Node.js 22. Build memakai snapshot lokal.

```powershell
node tools/build-depok-bojonggede-assets.mjs
node tools/validate-depok-bojonggede-assets.mjs
```

Pemeriksaan mencakup 231 GLB, 621 checksum file, klip dan node pintu, dua rute, 238 segmen rel, 10 geometri peron, kesesuaian mesh dengan profil rel, katalog lima lintas, lima WAV efek berlisensi dan 246 WAV pengumuman sintetis. Khronos glTF Validator `2.0.0-dev.3.10` melaporkan 0 error dan 155 peringatan pada 17 GLB eksternal. Peringatan berkaitan dengan pengenalan tekstur KTX2 oleh validator dan pembuatan tangent space saat runtime. Uji browser memuat GLB eksternal dalam adegan uji tanpa error. [Khronos glTF Validator](https://github.com/KhronosGroup/glTF-Validator)

Viewer inspeksi lokal tersedia untuk memeriksa tampilan GLB, klip pintu, posisi prefab terhadap peron OSM serta jalur. [Petunjuk viewer](../viewer/README.md)

### Pemeriksaan distribusi ASSET-003

Untuk merakit paket distribusi, jalankan `node tools/build-depok-bojonggede-release.mjs <direktori-baru>`. Perintah memerlukan persetujuan per file yang cocok dengan checksum manifest, mencakup web dan repositori publik, dan menyebutkan bukti izin di [daftar persetujuan](../source-art/depok-bojonggede/distribution-approvals.json). Daftar mencakup 40 file model generik, audio, font dan dokumen pendamping yang sudah didukung register. Persetujuan yang kosong atau kedaluwarsa menggagalkan build sebelum membuat direktori keluaran. Paket dengan persetujuan lengkap tetap menjalani validator yang sama. Validasi distribusi ini merupakan satu syarat Asset & Data Gate.

Uji regresi pemeriksaan izin dijalankan dengan `node --test tools/release-asset-rights.test.mjs`. Tata cara pengukuran tersedia di [petunjuk benchmark viewer](../viewer/README.md#mengukur-performa-viewer).

### Benchmark viewer ASSET-003

Pengukuran pada desktop Windows dengan GPU AMD Radeon Graphics, WebGL2 melalui ANGLE Direct3D11. Tiap adegan diukur sekali setelah model termuat. Viewer membuang 30 frame awal dan mencatat 120 interval frame. KRL menggunakan kepala Komuter Modular hijau kebiruan. Citayam memakai jalur 1, kamera Orbit, dan KRL LOD 0. Draw calls dan segitiga mencakup seluruh adegan terlihat.

| Adegan | Resolusi internal | p50 (ms) | p95 (ms) | Draw calls | Segitiga |
| --- | ---: | ---: | ---: | ---: | ---: |
| Kepala KRL LOD 0 | 545 × 614 | 16,70 | 16,90 | 92 | 5.482 |
| Kepala KRL LOD 3 | 545 × 614 | 16,70 | 16,80 | 87 | 3.614 |
| Citayam LOD 0 | 549 × 614 | 16,70 | 16,90 | 121 | 16.822 |
| Citayam LOD 1 | 549 × 614 | 16,70 | 16,90 | 113 | 13.430 |
| Citayam LOD 1 dengan kit CC0 | 549 × 614 | 16,70 | 16,80 | 272 | 51.546 |
| Koridor dua jalur | 545 × 614 | 16,70 | 16,90 | 7 | 1.342 |

Kaca KRL LOD 0 memperlihatkan sebagian interior. Pintu kiri dan kanan mencapai posisi terbuka lewat kontrol masing-masing. Papan Citayam muncul di prefab LOD 0 dan terlihat kecil dalam kamera Orbit. Kit CC0 tampil tanpa error konsol, tetapi melebihi target awal 250 draw calls untuk preset sedang di PRD. Frame time di atas mengukur interval render yang terlihat pada satu desktop. Pemuatan awal, perangkat seluler, dan sesi panjang masih perlu pengukuran.

Pengumuman dibuat dari naskah proyek dengan suara formant `id` bawaan eSpeak NG 1.52.0 dan FFmpeg. Build biasa memakai arsip master lokal dan tidak perlu menginstal mesin suara. Setelah mengubah naskah atau daftar stasiun, jalankan perintah berikut sebelum mengulang build. [Sumber naskah](../source-art/depok-bojonggede/announcements.id-ID.json) · [Rilis eSpeak NG](https://github.com/espeak-ng/espeak-ng/releases/tag/1.52.0)

```powershell
node tools/render-krl-announcements.mjs 'C:\path\espeak-ng.exe' 'C:\path\ffmpeg.exe'
```

### Hasil inspeksi viewer 3D

Angka berikut dihitung dari model dan fungsi inspeksi di marker berhenti sintetis. Viewer juga menyediakan pilihan livery dan katalog model bersama V1.

Semua angka di tabel dalam meter. Kolom OSM mencatat rentang jarak horizontal ke garis atau tepi terdekat yang ditemukan pada empat potongan pintu per sisi. Semua sel OSM berangka mencakup 4 dari 4 pintu. Tanda `—` berarti viewer tidak menemukan potongan dalam jangkauan pencarian 12 m dari sumbu kereta. Angka prefab adalah jarak minimum ke deck. Angka negatif menunjukkan deck beririsan dengan lebar model pada potongan pintu.

| Stasiun | Jalur uji | OSM kiri | OSM kanan | Prefab kiri | Prefab kanan | Jarak sumbu OSM / prefab |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| Depok | 1 | 3,11–3,12 | — | 0,19 | — | 23,39 / 23,39 |
| Depok | 2 | — | 1,85–1,90 | — | 0,19 | 23,39 / 23,39 |
| Citayam | 1 | 8,20–8,56 | 3,30–3,42 | 7,46 | 0,19 | 7,27 / 7,27 |
| Citayam | 2 | 0,93–1,29 | — | 0,19 | 7,46 | 7,27 / 7,27 |
| Bojong Gede | 1 | 6,82–6,86 | 4,70–4,85 | 5,10 | 0,22 | 4,88 / 4,88 |
| Bojong Gede | 2 | 1,94–1,98 | 9,59–9,73 | 0,21 | 5,10 | 4,88 / 4,88 |

Validator memeriksa titik awal, tengah dan akhir bukaan keempat pintu di sisi naik, dengan rentang celah horizontal 0,16–0,28 m sebagai batas uji desain sintetis. Selisih terhadap kolom OSM menandai marker atau tepi peron yang masih perlu dikonfirmasi sebelum simulasi naik-turun.

Selain pengukuran satu unit, validator memasang rangkaian contoh delapan kereta sepanjang 160 m pada kurva lokal, termasuk unit belakang yang diputar 180°. Sebanyak 576 titik awal, tengah, dan akhir bukaan di enam kombinasi stasiun/jalur menghasilkan celah lateral 0,198–0,244 m dan beda tinggi deck ke ambang 0,05 m pada model datar sintetis. Elevasi dan posisi berhenti aktual masih perlu verifikasi. [Produksi aset #2](https://github.com/akbar875/KRLGame/issues/2) · [Validasi aset #3](https://github.com/akbar875/KRLGame/issues/3)

Benchmark desktop awal tercatat di atas. Penyesuaian prefab terhadap posisi dan elevasi aktual masih terbuka. **Asset & Data Gate** V1 belum lulus.

### Jadwal simulasi (sintetis)

Paket memuat 130 perjalanan sintetis dua arah Depok–Citayam–Bojong Gede, setiap 15 menit dari 06.00 sampai 22.00 WIB, dengan dwell Citayam 45 detik tiap arah. Durasi dihitung dari chainage graf dengan kecepatan rata-rata desain 45 km/jam. Waktu disimpan dalam detik sejak tengah malam WIB. Kalender berlaku setiap hari. Jadwal ini memakai label dan `scheduleSourceClass: synthetic` pada manifest. Validator memeriksa regenerasi, urutan stasiun, interval, durasi, kalender dan nomor internal. [Jadwal runtime](../runtime-assets/depok-bojonggede/schedule.synthetic.json) · [Generator jadwal](../tools/build-krl-schedule.mjs)

### Verifikasi titik berhenti dan tinggi peron

Ekstrak OSM tanggal 29 Desember 2026 mengonfirmasi enam node `public_transport=stop_position`. Tiap node merupakan anggota way rel terkait dan dicantumkan sebagai pemberhentian dalam relasi Bogor. Selisih diukur sepanjang way, dari marker sintetis dalam graph ke node terpetakan. Nomor jalur dalam tabel mengikuti urutan dua rute viewer. [Ekstrak dan versi objek](../source-art/depok-bojonggede/osm-stop-evidence.json) · [Arti tag OSM](https://wiki.openstreetmap.org/wiki/Tag:public_transport%3Dstop_position)

| Stasiun | Jalur viewer | Node berhenti OSM | Selisih sepanjang rel |
| --- | --- | ---: | ---: |
| Depok | 1 | [1642327182](https://www.openstreetmap.org/node/1642327182) | 24,49 m |
| Depok | 2 | [1642327827](https://www.openstreetmap.org/node/1642327827) | 228,21 m |
| Citayam | 1 | [7801985487](https://www.openstreetmap.org/node/7801985487) | 138,22 m |
| Citayam | 2 | [204526024](https://www.openstreetmap.org/node/204526024) | 94,70 m |
| Bojong Gede | 1 | [10067186908](https://www.openstreetmap.org/node/10067186908) | 87,16 m |
| Bojong Gede | 2 | [10067186907](https://www.openstreetmap.org/node/10067186907) | 141,86 m |

`stop-evidence.json` menyimpan bukti titik terpetakan. Belum ada sumber yang menghubungkan node tersebut ke tanda berhenti operasional untuk arah layanan dan panjang formasi tertentu. Kesepuluh way peron OSM juga tidak mencatat tinggi deck terhadap kepala rel. PM 29/2011 mencantumkan tinggi nominal 1.000, 430, dan 180 mm untuk tiga kelas peron. Angka dalam peraturan adalah standar pembangunan; nilai yang dilaporkan untuk prefab tetap 1,10 m sintetis. [Bukti runtime](../runtime-assets/depok-bojonggede/stop-evidence.json) · [PM 29/2011, lampiran §4.4.1](https://jdih.dephub.go.id/api/media?data=9HiuI1RXXqW9p3vBvEvIe78W3jCiRmubh4ObN0CINJxo8hgc9NKq65O4fSt557PgRx8gfDwwZ1v1h4jn27xgFmOQ8n0Oga0FtWz4KEObIj03M5066226RCLDfIul287xDk5E2j72BZgAISKC15YHHyJb4H8tCwNjHPix13mNxc1IwwAuFHJyPJWuX3A9gDQ21lIrpGAfCDfcI0Mi1JBJzoY6dWzF#page=12)

Arsip JICA/Bappenas Januari 2001 memuat denah Depok Lama serta denah dan potongan rencana di Citayam dan Bojong Gede. Buku saku BTP 2022 mencatat empat jalur operasi di Depok serta dua di masing-masing stasiun lain. Nomor rel uji pada tabel adalah indeks viewer dan belum dipadankan dengan nomor jalur operasi. Penelusuran publik belum menemukan gambar terpasang atau hasil survei terbitan resmi yang menetapkan tanda henti per arah/formasi dan tinggi peron terhadap kepala rel di titik tersebut. [Matriks delapan jalur dan audit sumber publik](ASSET_002_PERMINTAAN_DATA_DAN_IZIN.md#bukti-per-jalur-operasi)

### Uji aset CC0 di koridor

Aktifkan **Bandingkan aset CC0 di marker** pada salah satu dari tiga stasiun. Mode ini menggunakan peron pendek 24 m, rel lurus 30 m dan satu kendaraan pada area uji di luar rel. Setelan dapat dimatikan untuk kembali ke prefab dan mesh rel proyek. **Katalog aset V1 → Kit CC0** menampilkan bentuk dan dimensi model sumber pada tiap LOD. [Manifest file, versi, URL dan SHA-256](../runtime-assets/depok-bojonggede/manifest.json)

| Aset | Hasil uji terhadap model simulasi | Sumber |
| --- | --- | --- |
| Peron Tevy v2 | Dua modul 12 m. Deck sumber sekitar 1,19 m digeser vertikal ke 1,10 m. Sisi naik pada keenam kombinasi stasiun/jalur menampilkan celah horizontal 0,22 m di tengah pintu. | [Halaman model](https://tevy.dev/models/station-platform) |
| Rel lurus Tevy v1 | Sepur model sekitar 1,434 m. Skala melintang 74,39% menghasilkan 1,067 m. Kepala rel dijadikan datum Y=0. Tiga modul 10 m diuji sebagai cuplikan lurus; kurva atau wesel belum memakai modul ini. | [Halaman model](https://tevy.dev/models/rail-track-straight) |
| Bus dan sepeda Tevy v1 | Ukuran asli dipertahankan. Panjang bounding box bus sekitar 12,40 m termasuk detail bodi, dan sepeda sekitar 1,87 m. | [Bus](https://tevy.dev/models/city-bus) · [Sepeda](https://tevy.dev/models/city-bicycle) |
| Taksi generik Mint | Model sumber sekitar 1,90 m panjangnya, sehingga skala seragam 2,32× dipakai di area uji agar panjangnya sekitar 4,40 m. | [Halaman model](https://mint.gg/free-3d-models/low-poly-taxi) |

GLB dari Tevy dan Mint dipertahankan byte demi byte. Transformasi hanya berlangsung di viewer. Paket kendaraan Quaternius tidak masuk build karena unduhan Drive publik mengembalikan batas kuota. [Pemberitahuan CC0 dan kredit](../source-art/depok-bojonggede/third-party/cc0-models-notice.txt)

#### Dipo, perlintasan, lingkungan dan NPC

Pilih kategori pada **Adegan uji** setelah mengaktifkan pembanding CC0. Delapan GLB tambahan dimuat dari file asli penerbit. Setiap model memiliki catatan pembuat, versi atau tanggal pengambilan, URL, bukti CC0 dan SHA-256. [Sumber dan checksum](../source-art/depok-bojonggede/third-party/sources.json)

| Adegan uji | Aset dan batas pemakaian | Bukti lisensi |
| --- | --- | --- |
| Dipo | Bangunan kayu diskalakan 7,8× sebagai eksterior generik di area terpisah dari rel. Forklift LOD 1 dipertahankan pada skala sumber. Uji ini menilai tampilan dan ruang parkir di luar bangunan. | [Bangunan Mint](https://mint.gg/free-3d-models/wooden-train-depot) · [Forklift Tevy](https://tevy.dev/models/forklift) |
| Perlintasan | Dua model ditempatkan di dua sisi jalan uji sintetis. Kontrol viewer memutar tiap node `barrier_arm` dari 0° ke 78°. Posisi perlintasan dan logika persinyalan operasional belum diuji. | [Palang Tevy](https://tevy.dev/models/level-crossing-gate) · [Varian palang dan lampu](https://tevy.dev/models/railway-crossing) |
| Lingkungan stasiun | Bangku 1,80 m memakai skala sumber. Lampu 8,10 m diperkecil ke sekitar 5,27 m untuk jalur pejalan kaki uji. | [Bangku Tevy](https://tevy.dev/models/park-bench) · [Lampu Tevy](https://tevy.dev/models/street-lamp) |
| NPC peron | Dua karakter ditempatkan pada deck dengan tinggi sekitar 1,72 m dan 1,65 m. GLB yang dipilih berpose statis dan tidak membawa rig atau klip animasi. | [NPC pria Mint](https://mint.gg/free-3d-models/low-poly-man) · [NPC wanita Mint](https://mint.gg/free-3d-models/low-poly-woman) |
