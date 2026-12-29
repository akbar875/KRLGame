# Paket aset pra-produksi Depok–Citayam–Bojong Gede

Paket ini menyiapkan model KRL original, prefab tiga stasiun, dan geometri dua jalur utama untuk segmen latihan. Paket berstatus **PREPRODUCTION**. Cakupan ini mengikuti segmen kandidat pada roadmap PRD.

[Register ASSET-001](ASSET_REGISTER_LINTAS_KRL_V1.md#file-aktual--depokcitayambojong-gede) mencatat ID file paket, dasar izin ODbL untuk data, dan verifikasi izin web untuk model original.

## Isi paket

| Kebutuhan katalog | Yang tersedia | Yang perlu diselesaikan |
| --- | --- | --- |
| TR-01–TR-08 | GLB modular kepala dan kereta tengah, empat LOD per model, kabin, interior, kaca, bogie, coupler, slot penumpang dan klip pintu kiri/kanan. Unit kepala yang diputar 180° menjadi ekor pada contoh formasi delapan kereta. | Verifikasi keluarga armada dan formasi sesuai tanggal layanan, penataan detail eksterior, validasi visual, mekanik pintu dan benchmark. |
| ST-01–ST-05 | Tiga prefab stasiun dengan dua LOD. Setiap prefab berisi peron samping modular, kanopi, bangku, bangunan masuk dan papan nama. LOD 0 memiliki nama dalam geometri papan. | Cocokkan bentuk dan posisi bangunan, tipe peron, elevasi, sisi berhenti dan skala terhadap geometri stasiun. Tata letak Depok memerlukan penyesuaian khusus karena data OSM mencatat peron dengan referensi 1;2 dan 3;4. |
| DATA-01 | Ekstrak OpenStreetMap, kueri asal, graph lokal dua jalur, koordinat stasiun, 10 geometri peron terpetakan, dan GeoJSON WGS84. | Validasi titik dan zona berhenti dengan sumber tambahan, tambah buffer ujung sebelum kereta dirangkai penuh di titik awal, dan siapkan metadata arah layanan serta elevasi. |
| RL-01–RL-05 | Geometri sumbu rel dan chainage untuk dua jalur latihan. | Produksi mesh rel dan ballast, infrastruktur visual dan sambungan ke cabang, dipo atau segmen tetangga. Fitur-fitur itu berada di luar paket aset awal ini. |

Model KRL menggunakan desain komuter fiktif dengan badan baja dan aksen hijau kebiruan. Panjang 20 m per unit, kapasitas visual, formasi contoh, dan posisi pintu adalah parameter sintetis. Sumber model yang dapat diedit ada di `source-art/depok-bojonggede/models.mjs`. Ekspor runtime memakai GLB dengan material bawaan. Master Blender dan tekstur KTX2 belum dibuat.

Prefab stasiun memakai sumbu peron dan panjang nominal 170 m. Pasang terhadap rel hanya setelah memeriksa orientasi, jarak tepi peron dan kecocokannya dengan data geografis. Pola kanopi dan pintu masuk merupakan variasi visual sintetis. Posisi stasiun dan geometri peron terpetakan tersedia di dataset untuk tahap pencocokan. Foto kategori Wikimedia Commons adalah bahan observasi dengan lisensi per file. Paket ini tidak menyertakan foto atau model pihak ketiga.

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

Pemeriksaan mencakup 14 GLB, 21 checksum file, klip dan node pintu, dua rute, 238 segmen rel, urutan marker stasiun, serta 10 geometri peron. Seluruh GLB lolos Khronos glTF Validator versi `2.0.0-dev.3.10`. Script validasi menerima path absolut paket npm `gltf-validator` sebagai argumen opsional untuk mengulangi pemeriksaan Khronos. [Khronos glTF Validator](https://github.com/KhronosGroup/glTF-Validator)

Viewer inspeksi lokal tersedia untuk memeriksa tampilan GLB, klip pintu, posisi prefab terhadap peron OSM serta jalur. [Petunjuk viewer](../viewer/README.md)

### Hasil inspeksi viewer 3D

Kereta kepala dan kereta tengah berhasil dimuat pada LOD 0–3. Kontrol kiri dan kanan masing-masing mencapai kondisi terbuka dan tertutup pada semua LOD. Pada LOD 0 terlihat bodi, jendela, bogie, dan bukaan pintu pada kedua tipe model. Inspeksi stasiun memakai kereta kepala dan prefab LOD 0 di marker berhenti simulasi yang sudah ada.

Semua angka di tabel dalam meter. Kolom OSM mencatat rentang jarak horizontal ke garis atau tepi terdekat yang ditemukan pada empat potongan pintu per sisi. Semua sel OSM berangka mencakup 4 dari 4 pintu. Tanda `—` berarti viewer tidak menemukan potongan dalam jangkauan pencarian 12 m dari sumbu kereta. Angka prefab adalah jarak minimum ke deck. Angka negatif menunjukkan deck beririsan dengan lebar model pada potongan pintu.

| Stasiun | Jalur uji | OSM kiri | OSM kanan | Prefab kiri | Prefab kanan | Jarak sumbu OSM / prefab |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| Depok | 1 | 3,11–3,12 | — | 2,39 | — | 23,39 / 4,70 |
| Depok | 2 | — | 1,85–1,90 | — | 2,39 | 23,39 / 4,70 |
| Citayam | 1 | 8,20–8,56 | 3,30–3,42 | 6,13 | −1,14 | 7,27 / 4,70 |
| Citayam | 2 | 0,93–1,29 | — | −1,14 | 6,13 | 7,27 / 4,70 |
| Bojong Gede | 1 | 6,82–6,86 | 4,70–4,85 | 4,94 | 0,05 | 4,88 / 4,70 |
| Bojong Gede | 2 | 1,94–1,98 | 9,59–9,73 | 0,05 | 4,94 | 4,88 / 4,70 |

- **Depok.** Selisih jarak sumbu mencapai 18,69 m antara dua jalur uji dan acuan prefab. Cocokkan pemilihan rel dan marker berhenti dengan kelompok peron Depok sebelum menyusun ulang tata letak prefab.
- **Citayam.** Deck sintetis beririsan 1,14 m pada kanan Jalur 1 dan kiri Jalur 2. Sesuaikan posisi deck terhadap masing-masing sumbu rel, lalu uji ulang keempat pintu di kedua sisi.
- **Bojong Gede.** Jarak sumbu prefab berselisih 0,18 m dari dua jalur uji. Deck sintetis berjarak 0,05 m di sisi dekat, sementara potongan geometri OSM di sisi yang sama menunjukkan 4,70–4,85 m pada Jalur 1 dan 1,94–1,98 m pada Jalur 2. Verifikasi tepi peron dan marker sebelum memakai jarak deck untuk skenario naik-turun.

Inspeksi ini menguji satu unit kereta pada setiap marker. Tinggi peron, elevasi rel dan cakupan pintu satu rangkaian penuh masih memerlukan verifikasi. Hasil diteruskan ke produksi prefab dan validasi aset. [Produksi aset #2](https://github.com/akbar875/KRLGame/issues/2) · [Validasi aset #3](https://github.com/akbar875/KRLGame/issues/3)

Benchmark perangkat, penyesuaian prefab terhadap posisi dan elevasi aktual, serta verifikasi jadwal tetap terbuka. **Asset & Data Gate** V1 belum lulus.
