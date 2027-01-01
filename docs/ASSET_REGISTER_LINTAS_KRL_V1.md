# Register aset dan audit sumber V1

Register [ASSET-001](https://github.com/akbar875/KRLGame/issues/1) mengikuti PRD 1.2 dan mencakup lima lintas di [PRD §5.1](PRD_Lintas_KRL_Jabodetabek_V1.md#51-katalog-lintas). ID kebutuhan dan sumber S01–S43 mengikuti [katalog aset](ASSET_CATALOG_LINTAS_KRL_V1.md).

Untuk kelima lintas, pilih karya milik proyek atau sumber eksternal gratis dengan lisensi publik yang sudah mencakup penggunaan, modifikasi yang diperlukan, serta distribusi di web dan repositori publik. Penuhi kewajiban atribusi dan pemberitahuan lisensi. Aset berbayar, berlisensi tidak jelas, atau memerlukan persetujuan terpisah dikeluarkan dari pilihan. Gunakan pengganti dari daftar berikut atau buat karya milik proyek. Materi resmi KAI dan KAI Commuter dikecualikan dari V1.

Audit mencakup file yang terbit di `main` pada [2a012d4](https://github.com/akbar875/KRLGame/tree/2a012d4474fc70cda15d37b98e69825a0e6568e6) serta halaman sumber kandidat. Model pra-produksi dapat ditelusuri ke kode model prosedural di repo. Bukti pemegang hak dan izin untuk menyajikan model melalui situs gim belum tercatat. Data OSM memiliki dasar redistribusi bersyarat ODbL. Materi KAI Commuter dikecualikan karena proyek belum memiliki izin. Jadwal sintetis tersedia untuk segmen latihan Depok–Citayam–Bojong Gede.

**Status file** membedakan file yang tersedia, pra-produksi, dan belum dibuat atau diperoleh. **Status hak** membedakan sumber kandidat, izin bersyarat, izin proyek belum terverifikasi, dan sumber yang dikecualikan. Status `READY` memerlukan file aktual, bukti hak untuk distribusi yang direncanakan, dan hasil QA. Audit ini mencatat gap untuk [produksi aset #2](https://github.com/akbar875/KRLGame/issues/2), [validasi #3](https://github.com/akbar875/KRLGame/issues/3) dan [Asset & Data Gate #4](https://github.com/akbar875/KRLGame/issues/4).

## Inventaris per lintas dan kategori

ID kebutuhan per lintas memakai format `<kode lintas>-<ID kategori>`, misalnya `B-ST-02` untuk prefab stasiun di lintas Bogor. Rentang ID mencakup setiap ID di antaranya. Satu file dapat memenuhi beberapa kebutuhan setelah kecocokan dan hak pakainya dicatat. Aset bersama tetap ditautkan ke kebutuhan tiap lintas yang memakainya.

| Kategori dan ID | B Bogor | C Cikarang | R Rangkasbitung | T Tangerang | TP Tanjung Priok |
| --- | --- | --- | --- | --- | --- |
| Kereta, kabin, interior, formasi, animasi dan slot penumpang · TR-01–TR-08 | Dua modul fiktif pra-produksi. Lengkapi katalog orisinal dan uji formasi | Buat/pilih armada orisinal bersama dan uji formasi | Buat/pilih armada orisinal bersama dan uji formasi | Buat/pilih armada orisinal bersama dan uji formasi | Buat/pilih armada orisinal bersama dan uji formasi |
| Stasiun, peron, landmark, signage, props, dipo dan terminus · ST-01–ST-06 | Tiga prefab pra-produksi. Buat stasiun, dipo dan signage orisinal yang tersisa | Buat prefab dan signage orisinal | Buat prefab dan signage orisinal | Buat prefab dan signage orisinal | Buat prefab dan signage orisinal |
| Rel visual, struktur, buffer, listrik dekoratif, terrain · RL-01–RL-05 | Buat, peroleh, verifikasi. Sumbu awal tercatat di DATA-01 | Buat, peroleh, verifikasi | Buat, peroleh, verifikasi | Buat, peroleh, verifikasi | Buat, peroleh, verifikasi |
| Lingkungan, jalan dan kendaraan · CITY-01–CITY-08 | Buat, peroleh, verifikasi | Buat, peroleh, verifikasi | Buat, peroleh, verifikasi | Buat, peroleh, verifikasi | Buat, peroleh, verifikasi |
| Perlintasan jalan · CROSS-01–CROSS-02 | Buat palang orisinal, validasi lokasi dan geometri berizin | Buat palang orisinal, validasi lokasi dan geometri berizin | Buat palang orisinal, validasi lokasi dan geometri berizin | Buat palang orisinal, validasi lokasi dan geometri berizin | Buat palang orisinal, validasi lokasi dan geometri berizin |
| Karakter, crowd dan animasi · NPC-01–NPC-06 | Peroleh/adaptasi NPC-01–05, buat NPC-06, verifikasi | Peroleh, buat, verifikasi | Peroleh, buat, verifikasi | Peroleh, buat, verifikasi | Peroleh, buat, verifikasi |
| Material PBR, marka, interior dan terrain · MAT-01–MAT-05 | Material bawaan pada GLB pra-produksi. Pilih/peroleh atau buat material rilis, verifikasi | Peroleh atau buat, verifikasi | Peroleh atau buat, verifikasi | Peroleh atau buat, verifikasi | Peroleh atau buat, verifikasi |
| HDRI dan pencahayaan · LIGHT-01–LIGHT-02 | Peroleh HDRI, buat lampu, verifikasi | Peroleh, buat, verifikasi | Peroleh, buat, verifikasi | Peroleh, buat, verifikasi | Peroleh, buat, verifikasi |
| Audio kereta, stasiun, crowd, perlintasan, pengumuman dan UI · AUD-01–AUD-12 | Buat efek dan pengumuman orisinal, audit komponen generik | Buat pengumuman lintas dan petakan efek bersama | Buat pengumuman lintas dan petakan efek bersama | Buat pengumuman lintas dan petakan efek bersama | Buat pengumuman lintas dan petakan efek bersama |
| Identitas, ikon, font dan peta · UI-01–UI-03 | Buat identitas, UI dan peta orisinal, audit ikon/font generik | Pakai UI bersama dan buat peta lintas | Pakai UI bersama dan buat peta lintas | Pakai UI bersama dan buat peta lintas | Pakai UI bersama dan buat peta lintas |
| Graph rel, stasiun dan peron · DATA-01 | Pra-produksi Depok–Citayam–Bojong Gede. Peroleh dan verifikasi segmen sisanya, termasuk Nambo | Peroleh dan verifikasi | Peroleh dan verifikasi | Peroleh dan verifikasi | Peroleh dan verifikasi |
| Dataset jadwal · DATA-02 | Jadwal segmen latihan tersedia. Perluas ke koridor Bogor dan Nambo | Buat jadwal sintetis, termasuk skenario jalur lingkar | Buat jadwal sintetis | Buat jadwal sintetis | Buat jadwal sintetis |
| Dataset jalan, bangunan dan perlintasan · DATA-03 | Peroleh dan verifikasi | Peroleh dan verifikasi | Peroleh dan verifikasi | Peroleh dan verifikasi | Peroleh dan verifikasi |
| Armada dan konfigurasi · DATA-04 | Contoh sintetis di manifest. Lengkapi konfigurasi dan uji kecocokan peron | Buat parameter sintetis dan uji kecocokan peron | Buat parameter sintetis dan uji kecocokan peron | Buat parameter sintetis dan uji kecocokan peron | Buat parameter sintetis dan uji kecocokan peron |
| Demand sintetis · DATA-05 | Buat, verifikasi cakupan | Buat, verifikasi cakupan | Buat, verifikasi cakupan | Buat, verifikasi cakupan | Buat, verifikasi cakupan |
| Manifest dan checksum · DATA-06 | Manifest pra-produksi tersedia. Buat manifest rilis dan verifikasi isi dan izin | Buat dan verifikasi | Buat dan verifikasi | Buat dan verifikasi | Buat dan verifikasi |

Sel yang hanya berisi pekerjaan pengadaan menandakan file rilis belum tercatat. Rincian pekerjaan untuk setiap ID ada di [katalog §3](ASSET_CATALOG_LINTAS_KRL_V1.md#3-inventaris-kategori-aset-wajib-dan-gap). `B` memakai prototipe di bawah untuk kebutuhan yang tercakup. Status pra-produksi berlaku untuk file yang disebut secara eksplisit.

### Pemetaan kebutuhan yang bergantung pada lintas

Nama di bawah adalah titik awal inventaris dari PRD dan paket lokal. Validasi daftar stasiun lengkap, geometri rel, peron dan persilangan jalan terhadap snapshot yang boleh didistribusikan. Tetapkan pola berhenti, perjalanan dan kompatibilitas rangkaian sebagai konfigurasi gim lalu uji terhadap graf lintas.

| Lintas | Prefab serta nama untuk signage, peta dan pengumuman · ST, UI-03, AUD-10 | Rel, lingkungan dan dataset · RL, CITY, CROSS, DATA |
| --- | --- | --- |
| B | Buat atau cocokkan Jakarta Kota, Manggarai, Depok, Citayam, Bojong Gede, Bogor dan stasiun cabang Nambo. Depok, Citayam, Bojong Gede sudah punya prefab awal. | Perluas graph di luar segmen latihan dan ke cabang Nambo. Cocokkan dipo kandidat Depok, Bogor dan Bukit Duri dengan data dan skenario. Verifikasi jalur, peron dan pola layanan. |
| C | Buat atau cocokkan Cikarang, Bekasi, Jatinegara, Manggarai, Tanah Abang, Duri, Angke, Kampung Bandan dan Pasar Senen. | Siapkan graph dan lingkungan untuk lintas utama serta jalur melalui Pasar Senen. Verifikasi cabang rute yang dipakai tiap perjalanan, titik balik dan peron. |
| R | Buat atau cocokkan Tanah Abang, Serpong, Parung Panjang, Maja dan Rangkasbitung. | Siapkan koridor Tanah Abang–Rangkasbitung. Cocokkan pola terminus dan lokasi perlintasan dengan dataset. |
| T | Buat atau cocokkan Duri, Tangerang dan stasiun antara. | Siapkan koridor Duri–Tangerang. Verifikasi sambungan Duri, peron dan perjalanan tiap arah. |
| TP | Buat atau cocokkan Jakarta Kota, Tanjung Priok dan stasiun antara. | Siapkan koridor Jakarta Kota–Tanjung Priok. Verifikasi peron dan pola berhenti tiap arah. |

Kandidat prefab bersama dicatat sekali setelah versi file dipilih. Manggarai relevan untuk B/C, Tanah Abang untuk C/R, Duri untuk C/T dan Jakarta Kota untuk B/TP. Verifikasi posisi peron, orientasi dan rute masuk untuk masing-masing lintas.

### Gap aset orisinal bersama

| Kebutuhan | Sudah tercatat | Hasil yang masih harus dibuat |
| --- | --- | --- |
| TR-01–TR-08, DATA-04 | Kepala, gerbong tengah, animasi pintu dan contoh formasi delapan unit | Katalog rangkaian fiktif dan livery orisinal, panel kabin, varian formasi, konfigurasi fisika dan uji kecocokan peron tiap lintas |
| ST-01–ST-06, CITY-01–CITY-08, CROSS-01–CROSS-02 | Tiga prefab stasiun dengan peron, fasilitas dasar dan papan nama | Prefab stasiun/terminus/dipo untuk cakupan rilis, papan nama dan landmark orisinal, representasi lingkungan serta model palang orisinal. Komponen generik perlu audit per file |
| UI-01–UI-03 | Geometri referensi GeoJSON segmen latihan | Identitas grafis, menu, HUD, gaya peta dan simbol orisinal. Font dan ikon generik opsional dicatat bersama lisensinya |
| AUD-01–AUD-12 | File audio rilis belum ada | Efek kereta, pintu, palang, UI, dan pengumuman orisinal. Catat pembuat, izin pengisi suara atau ketentuan keluaran TTS, dan asal setiap komponen generik |
| DATA-02, DATA-05 | Jadwal dan profil permintaan penumpang belum ada | Konfigurasi jadwal dan permintaan sintetis yang dapat dihasilkan ulang, termasuk kalender, pola berhenti, interval dan parameter simulasi |

## File aktual · Depok–Citayam–Bojong Gede

Paket `depok-bojonggede` berstatus **PREPRODUCTION**. Nama file runtime di bawah relatif terhadap [manifest](../runtime-assets/depok-bojonggede/manifest.json). Manifest mencatat 231 GLB dan 390 file pendamping beserta ukuran dan SHA-256. Snapshot koridor dan ekstrak anggota relasi V1 memiliki checksum terpisah. [Catatan paket](ASET_DEPOK_CITAYAM_BOJONG_GEDE.md)

| ID aset | Kebutuhan | File dan status | Sumber / pembuat | Lisensi / atribusi | Bukti dan status izin web |
| --- | --- | --- | --- | --- | --- |
| B-DCBG-TR-CAB | B-TR-01–TR-08, B-MAT-03/04 | `krl-cab-car-lod0..3.glb`, `krl-cab-car.json` · pra-produksi | [Source model](../source-art/depok-bojonggede/models.mjs), model original proyek | Lisensi, pemegang hak dan kredit rilis belum dicatat | **Verifikasi** · ORIG |
| B-DCBG-TR-MIDDLE | B-TR-02/03/05/06/07/08, B-MAT-03/04 | `krl-middle-car-lod0..3.glb`, `krl-middle-car.json` · pra-produksi | Source model yang sama, model original proyek | Lisensi, pemegang hak dan kredit rilis belum dicatat | **Verifikasi** · ORIG |
| B-DCBG-ST-DEPOK | B-ST-01–ST-05 | `station-depok-lod0..1.glb`, `station-depok.json` · pra-produksi | Source model yang sama, prefab original proyek | Lisensi, pemegang hak dan kredit rilis belum dicatat | **Verifikasi** · ORIG |
| B-DCBG-ST-CITAYAM | B-ST-01–ST-05 | `station-citayam-lod0..1.glb`, `station-citayam.json` · pra-produksi | Source model yang sama, prefab original proyek | Lisensi, pemegang hak dan kredit rilis belum dicatat | **Verifikasi** · ORIG |
| B-DCBG-ST-BOJONGGEDE | B-ST-01–ST-05 | `station-bojong-gede-lod0..1.glb`, `station-bojong-gede.json` · pra-produksi | Source model yang sama, prefab original proyek | Lisensi, pemegang hak dan kredit rilis belum dicatat | **Verifikasi** · ORIG |
| V1-TR-LIVERY | TR-01/02/04/06 | Komuter Modular hijau dan terakota, Sagara biru, kepala dan gerbong tengah LOD 0–3 · pra-produksi | [Master armada dan livery](../source-art/depok-bojonggede/models.mjs) | Kredit proyek | **Verifikasi** · ORIG |
| B-DCBG-RL-PROFILE | RL-01 | `track-straight-lod0.glb` dan `track-straight.json` · pra-produksi | [Master profil](../source-art/depok-bojonggede/track.mjs) | Profil asli proyek. Mesh kurva viewer memakai sumbu OSM dengan atribusi | **Verifikasi** · ORIG dan OSM |
| V1-ST-CITY-NPC | ST-02/03/06, RL-02/03/04, CITY-01/02/03/04/05/07/08, CROSS-01/02, NPC-01/02/03/04/05 | `library` pada manifest · 79 prefab stasiun dan 25 model kit tambahan · pra-produksi | [Master katalog](../source-art/depok-bojonggede/v1-library.mjs) | Kredit proyek dan, untuk keanggotaan lintas, OSM | **Verifikasi** · ORIG dan OSM |
| V1-UI-IDENTITY | UI-01, UI-03 | Identitas, navigasi katalog dan skema koridor di viewer · pra-produksi | [Master visual](../viewer/public/styles.css) dan [markup](../viewer/public/index.html) | Kredit proyek. Atribusi OSM untuk skema yang menampilkan chainage | **Verifikasi** · ORIG dan OSM |
| V1-AUD-SUBTITLE | AUD-10 | `announcements.id-ID.json` · subtitle pra-produksi | [Naskah asli Bahasa Indonesia](../source-art/depok-bojonggede/announcements.id-ID.json) | Kredit proyek | **Verifikasi** · ORIG |
| V1-AUD-PA | AUD-10 | WAV tiba, stasiun berikutnya dan tujuan akhir untuk 82 stasiun | Naskah proyek dan suara formant Indonesia [eSpeak NG 1.52.0](https://github.com/espeak-ng/espeak-ng/releases/tag/1.52.0). Arsip master dan pemberitahuan lisensi tercatat di manifest. | GPL-3.0-or-later berlaku pada mesin authoring. Mesin berjalan lokal dan tidak disertakan. GPLv3 §2 menjelaskan kapan keluaran termasuk karya tercakup. | WAV sintetis untuk paket lokal, izin publikasi materi proyek masih terbuka. [Pemberitahuan sumber](../source-art/depok-bojonggede/audio/espeak-announcements-notice.txt) · [GPLv3 §2](https://gcc.gnu.org/onlinedocs/gcc-14.2.0/libstdc%2B%2B/manual/manual/appendix_gpl.html) |
| V1-AUD-KENNEY | AUD-04/11 | `audio-door-open.wav`, `audio-door-close.wav`, `audio-ui-click.wav` dan `kenney-interface-license.txt` | [Kenney Interface Sounds 1.0](https://kenney.nl/assets/interface-sounds). OGG asli dan master WAV mono tersimpan dalam [source audio](../source-art/depok-bojonggede/audio) | CC0 1.0. Repo dan web dapat menyalin, mengonversi dan mendistribusikan file. Kredit sukarela dicatat dalam manifest. | **Terverifikasi per file**. Buka/tutup adalah efek antarmuka sintetis untuk simulasi. |
| V1-AUD-RAIL | AUD-01/02/08 | `audio-traction-acceleration.wav`, `audio-station-passby.wav` dan `rail-recordings-license.txt` | Potongan rekaman [E217](https://commons.wikimedia.org/wiki/File:E233-3000Accelerate.ogg) dan [ezwa](https://commons.wikimedia.org/wiki/File:Trains_through_a_railwa.ogg) | CC0 1.0 untuk E217. Pelepasan public domain dan izin dari pembuat untuk ezwa. Perubahan level, durasi dan fade dicatat dalam manifest. | **Terverifikasi per file**. Efek generik untuk simulasi. |
| V1-UI-INTER | UI-02 | `InterVariable.woff2` dan `inter-ofl.txt` | [Inter v4.1](https://github.com/rsms/inter/tree/v4.1), The Inter Project Authors | OFL 1.1. Bundel font dengan teks lisensi asli dan pemberitahuan hak cipta. Font dipakai byte demi byte tanpa modifikasi. | **Terverifikasi per file** untuk bundel web dan repo. |
| V1-MODEL-CC0 | ST, RL, CITY, CROSS, NPC | 17 GLB dari 13 model generik, metadata dan teks lisensi | Tevy dan Mint. Versi, pembuat, URL unduhan dan checksum tercatat di [manifest sumber](../source-art/depok-bojonggede/third-party/sources.json). | CC0 1.0. GLB sumber disertakan tanpa modifikasi. Viewer mengatur posisi dan skala di adegan uji. | **Terverifikasi per file** untuk web dan repo. [Pemberitahuan lisensi](../source-art/depok-bojonggede/third-party/cc0-models-notice.txt) |
| V1-OSM-STATION | ST-02, DATA-01 | `v1-station-catalogue.json` dan ekstrak sumber | [OpenStreetMap API](https://api.openstreetmap.org/api/0.6/) · [sumber relasi](https://wiki.openstreetmap.org/wiki/Public_transport_in_Jakarta) | ODbL 1.0 dan atribusi OSM | **Izin bersyarat** · OSM |
| B-DCBG-DATA-SNAPSHOT | B-DATA-01 | [`osm-overpass.json`](../source-art/depok-bojonggede/osm-overpass.json) · snapshot tersedia | OpenStreetMap contributors via [Overpass API](https://overpass-api.de/), respons bertimestamp 2026-12-29 12:07:20 UTC | ODbL 1.0, © OpenStreetMap contributors | **Izin bersyarat** · OSM |
| B-DCBG-DATA-GRAPH | B-DATA-01, acuan B-RL-01 | `track-graph.json` · pra-produksi | Snapshot OSM dan [build koridor](../tools/build-krl-corridor.mjs) | ODbL 1.0, © OpenStreetMap contributors | **Izin bersyarat** · OSM |
| B-DCBG-DATA-GEOJSON | B-DATA-01, acuan B-UI-03 | `corridor.geojson` · pra-produksi | Snapshot OSM dan build koridor | ODbL 1.0, © OpenStreetMap contributors | **Izin bersyarat** · OSM |
| B-DCBG-DATA-MANIFEST | B-DATA-04, B-DATA-06 | [`manifest.json`](../runtime-assets/depok-bojonggede/manifest.json) · pra-produksi | [Build paket](../tools/build-depok-bojonggede-assets.mjs), tim proyek. Formasi contoh sintetis | Metadata proyek, mempertahankan kredit sumber OSM pada entri data | **Verifikasi** · ORIG untuk metadata proyek, OSM untuk file data yang dirujuk |

### Bukti untuk file aktual

#### Model original paket Depok–Citayam–Bojong Gede (ORIG)

Berlaku untuk dua model kereta, tiga prefab stasiun, lima file metadata model dan metadata original proyek pada manifest.

| Pemeriksaan | Bukti dan hasil |
| --- | --- |
| Asal file | Semua 14 GLB dan lima JSON metadata model cocok byte demi byte saat dihasilkan ulang di memori dari source model dan encoder repo. GLB memakai generator `Lintas KRL asset build`, tanpa image, tekstur atau buffer eksternal. [Source model](../source-art/depok-bojonggede/models.mjs) · [Encoder GLB](../tools/write-glb.mjs) · [Manifest dan checksum](../runtime-assets/depok-bojonggede/manifest.json) |
| Riwayat pembuat dan pemegang hak | Commit awal mencatat AkbarAndhika (`akbar875`) sebagai author dan committer Git. Repo publik tercatat atas nama `akbar875`. Identitas pembuat model dan kepemilikan hak model belum dikonfirmasi dalam riwayat. [Commit awal paket](https://github.com/akbar875/KRLGame/commit/0de3f1e67cff246555f8bd5a6ea8f2b2eb987d76) · [Repositori](https://github.com/akbar875/KRLGame) |
| Izin dan kredit rilis | Tidak ditemukan `LICENSE`, `COPYING`, `NOTICE`, pernyataan izin proyek, entri copyright pada GLB, atau bukti persetujuan di issue. Repository publik memberi hak melihat dan fork di GitHub sesuai ketentuannya. Audit ini belum menemukan pemberian izin untuk distribusi lewat situs game/CDN. [Dokumentasi lisensi GitHub](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/licensing-a-repository#choosing-the-right-license) · [ASSET-001](https://github.com/akbar875/KRLGame/issues/1) |

**Keputusan ORIG — hak publikasi web belum terverifikasi.** Periksa bukti yang sudah tersedia tentang asal karya dan hak publikasi GLB, metadata serta turunannya. File paket tetap berstatus **PREPRODUCTION** selama bukti itu belum ada. Untuk rilis, ganti file yang memerlukan persetujuan terpisah dengan karya baru milik proyek atau aset gratis berlisensi publik yang sesuai.

#### Data OpenStreetMap (OSM)

| Pemeriksaan | Bukti dan hasil |
| --- | --- |
| Sumber dan hak | Snapshot Overpass berisi pemberitahuan ODbL. `osmSource` pada manifest mencatat versi sumber, timestamp, URL, atribusi, kueri dan checksum snapshot. Dasar penyalinan dan redistribusi data OSM berlaku dengan syarat lisensi. [Lisensi OpenStreetMap](https://www.openstreetmap.org/copyright) |
| Data turunan | `track-graph.json` dan `corridor.geojson` menyatakan ODbL 1.0 dan atribusi. Publikasi repo memuat kedua file dalam format mesin, beserta snapshot, [kueri Overpass](../source-art/depok-bojonggede/corridor.overpassql) dan script transformasi. Pertahankan pemisahan dari model, jadwal buatan proyek dan kode aplikasi. [ODbL §§4.2–4.6](https://opendatacommons.org/licenses/odbl/1-0/) |
| Syarat paket web | Pada rilis, tampilkan `© OpenStreetMap contributors` dengan tautan copyright pada peta dan sediakan kredit yang dapat diakses. Tawarkan salinan basis data turunan yang sesuai dengan versi yang ditampilkan, atau sarana pembuatannya sesuai §4.6, secara gratis melalui internet. Publikasi runtime/CDN dan keterbacaan kredit dalam gim masih perlu diuji di #4. [Panduan atribusi OSMF](https://osmfoundation.org/wiki/Licence/Attribution_Guidelines#Computer_games_and_simulations) · [ODbL §4.6](https://opendatacommons.org/licenses/odbl/1-0/) |

Validasi paket terbaru mencakup 231 GLB, dua rute, 238 segmen tersambung dan 621 checksum file. Khronos glTF Validator melaporkan nol error dan 155 peringatan pada model CC0 eksternal. Entri model hasil pencocokan mencantumkan sumber data OSM dalam `dataUsed`. [Hasil uji GLB eksternal](ASET_DEPOK_CITAYAM_BOJONG_GEDE.md#uji-aset-cc0-di-koridor)

Viewer lokal menampilkan atribusi OSM di bawah adegan 3D dengan tautan ke halaman hak cipta. Validator menguji kedua jalur pada kedua LOD prefab. Hasil ASSET-002 mengoreksi irisan deck Citayam pada marker uji. [Hasil inspeksi 3D](ASET_DEPOK_CITAYAM_BOJONG_GEDE.md#hasil-inspeksi-viewer-3d)

### Cakupan produksi ASSET-002

[Temuan geometri publik dan kandidat aset gratis](ASSET_002_PERMINTAAN_DATA_DAN_IZIN.md)

| Kriteria | Status |
| --- | --- |
| Master dan file aktual | Tersedia 82 prefab untuk nama unik dalam 24 relasi OSM pada lima lintas. Tiga prefab koridor memakai sumbu rel uji dan 79 prefab katalog masih berupa stasiun sintetis. Snapshot mencatat keanggotaan relasi, termasuk entri yang status layanannya belum diverifikasi. Aset tambahan mencakup dua keluarga KRL, dipo, modul rel, lingkungan, dua palang beranimasi, kendaraan, serta NPC berpose dan animasi berjalan. Kit lingkungan masih perlu penempatan dan detail spesifik tiap lintas. |
| Paket Depok–Citayam–Bojong Gede | Rel, bantalan dan ballast tersedia. Rangkaian delapan kereta diuji pada kedua jalur tiap stasiun. Celah 0,198–0,244 m dari 576 sampel bukaan pintu dengan beda tinggi sintetis 0,05 m. Enam node berhenti OSM dikonfirmasi berada di rel uji. Posisi marker operasional dan tinggi deck aktual tetap memerlukan sumber per jalur. [Audit geometri](ASET_DEPOK_CITAYAM_BOJONG_GEDE.md#verifikasi-titik-berhenti-dan-tinggi-peron) |
| Asal karya dan izin | Manifest menyebut master, sumber eksternal, dan atribusi data. Kenney, Inter, dan rekaman dari Wikimedia Commons memiliki bukti izin per file. Three.js 0.180.0 membawa teks MIT di dependensi viewer. Izin publikasi artwork proyek belum dapat dikonfirmasi. Status paket tetap pra-produksi. |
| Identitas, livery, signage, audio | Tiga livery, signage, subtitle dan pengumuman sintetis WAV untuk 82 stasiun serta lima efek WAV tersedia. Variasi efek dan ambience tambahan masih terbuka. |

## Audit sumber kandidat untuk semua lintas

ID sumber menautkan ke URL model, paket atau rekaman di [katalog §2](ASSET_CATALOG_LINTAS_KRL_V1.md#2-daftar-sumber-kandidat-yang-telah-ditelusuri). Nama di kolom sumber merujuk pada pembuat jika diketahui, atau penerbit/akun unggah yang masih perlu dikonfirmasi sebagai pemegang hak. Lisensi yang dilaporkan berlaku sebagai bukti kandidat sampai berkas dan versi yang dipilih ditautkan ke bukti sumbernya.

| ID sumber | Sumber / pembuat yang tercatat | Status file | Lisensi dan atribusi | Bukti web dan tindakan |
| --- | --- | --- | --- | --- |
| S01–S10 | Quaternius | Peroleh/adaptasi, belum ada file dipilih | CC0 dilaporkan. Atribusi tidak diwajibkan oleh CC0 | S01 menampilkan CC0. **Verifikasi** syarat tiap paket, cakupan tier dan komponen pada file yang dipilih. [S01](https://quaternius.com/packs/publictransport.html) · [CC0](https://creativecommons.org/publicdomain/zero/1.0/) |
| S11–S15 | Tevy | S11 dan S12 dipilih, diunduh, dan diuji di viewer. S13–S15 masih kandidat. | CC0 1.0 pada halaman model. Atribusi tidak diwajibkan oleh CC0. | Versi, LOD dan checksum S11–S12 tercatat di manifest. S13–S14 tetap referensi untuk merancang palang orisinal. [S11](https://tevy.dev/models/station-platform) · [S12](https://tevy.dev/models/rail-track-straight) · [S13](https://tevy.dev/models/railway-crossing) · [S14](https://tevy.dev/models/level-crossing-gate) · [S15](https://tevy.dev/models/rail-buffer-stop) |
| S16–S17 | Innerscene dan Mint, pembuat spesifik belum dikonfirmasi | Peroleh/adaptasi, belum ada file dipilih | CC0 dilaporkan. Atribusi tidak diwajibkan bila CC0 terkonfirmasi | **Verifikasi** pembuat, model spesifik dan teks lisensinya. S17 menautkan koleksi, sehingga perlu tautan ke model yang dipilih. |
| S18–S23 | Poly Haven, kredit kreator mengikuti halaman aset | Peroleh/adaptasi, belum ada file dipilih | CC0. Atribusi tidak diwajibkan oleh CC0 | Kebijakan aset menyatakan CC0. **Verifikasi** ID/author, versi dan file spesifik, terutama material yang masih berupa tautan katalog S21. [Lisensi Poly Haven](https://polyhaven.com/license) |
| S24–S32, S34 | Akun Freesound sesuai masing-masing ID di katalog | Kandidat komponen generik, belum ada file dipilih | CC0 terkonfirmasi untuk S24. Lisensi kandidat lain mengikuti halaman masing-masing | **Verifikasi** lisensi dan asal rekaman per file. Untuk komponen yang dipilih, periksa kandungan ucapan, musik, pengumuman atau materi pihak lain sebelum penggunaan. [Rekaman S24](https://freesound.org/people/C-V/sounds/528427/) · [Panduan lisensi Freesound](https://freesound.org/help/faq/#licenses) |
| S33 | designerschoice / Nicholas Judy, Freesound | Referensi kandidat, belum ada file | CC BY 4.0 dilaporkan. Catat kredit pembuat, tautan sumber dan lisensi, serta perubahan | **Verifikasi** lisensi pada rekaman dan kecocokan izin untuk hasil edit. [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| S35 | Lucide Icons dan contributors. Lacak kredit upstream untuk ikon terkait | Peroleh ikon dan versi yang dipilih | ISC dan MIT untuk ikon turunan tertentu. Sertakan notice hak cipta dan izin yang berlaku | Lisensi upstream mengizinkan distribusi dengan notice. **Verifikasi** ikon, versi dan notice yang ikut bundel. [Lisensi Lucide](https://lucide.dev/license) |
| S36 | The Inter Project Authors | Peroleh WOFF2 dari rilis resmi | SIL OFL 1.1. Sertakan copyright dan teks OFL. Periksa reserved font name bila memodifikasi | Lisensi upstream memberi dasar distribusi font bersama bundel. **Verifikasi** rilis, varian WOFF2 dan notice yang cocok. [Lisensi Inter](https://github.com/rsms/inter/blob/master/LICENSE.txt) |
| S37 | OpenStreetMap contributors, Geofabrik sebagai penyedia ekstrak Java | Peroleh untuk perluasan lintas dan data jalan | ODbL 1.0, © OpenStreetMap contributors | **Izin bersyarat** · OSM. **Verifikasi** ekstrak yang dipilih, tanggal, checksum, cakupan dan pemenuhan lisensi pada hasil turunan. [Ekstrak Java](https://download.geofabrik.de/asia/indonesia/java/index.html) |
| S38 | PT Kereta Commuter Indonesia, penerbit jadwal publik | **Dikecualikan** · tidak ada snapshot resmi pada paket | Hak penggunaan dan redistribusi belum terdokumentasi | Buat jadwal sintetis berlabel. Lihat [keputusan jadwal](#jadwal-sintetis-dan-status-sumber-resmi). |
| S39 | PT Kereta Commuter Indonesia, penerbit ilustrasi peta | **Dikecualikan** · ilustrasi resmi | Hak penggunaan dan redistribusi belum terdokumentasi | Gambar peta orisinal dari geometri yang boleh didistribusikan. |
| S40 | Andra Radithya, Wikimedia Commons | Referensi observasi. Foto tidak termasuk paket | CC BY-SA 4.0 dilaporkan pada katalog. Hak atas foto dan materi yang tampak di dalamnya dicatat terpisah bila ada usulan pemakaian | Aset visual kereta dan tekstur dibuat orisinal. [Ketentuan CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| S41–S43 | raunicilo18, Affandi F., dan pengunggah S43 yang masih perlu dikonfirmasi | **Dikecualikan** · model pihak ketiga yang menggambarkan armada nyata | Hak redistribusi web belum tercatat | Gunakan rangkaian fiktif dengan model dan identitas orisinal. |
| ORIG baru | Tim proyek atau sumber produksi gratis dengan hak publikasi yang sudah tercatat | Buat model, audio dan pengumuman milik proyek | Catat pembuat, kredit dan dasar hak publikasi | Jika bukti hak yang tersedia tidak mencakup rilis web dan repo publik, buat pengganti milik proyek atau pilih sumber gratis berlisensi publik yang sesuai. |

Saat memilih atau membuat file, catat ID varian, ID kebutuhan lintas, nama pembuat dan pemegang hak, sumber dan versi file, lisensi atau dokumen persetujuan, kewajiban kredit, status file dan checksum. Catat cakupan izin untuk salinan mentah, hasil modifikasi yang diperlukan, repo publik dan artefak web/CDN yang dapat diunduh jika relevan. Simpan bukti yang mengikat file pilihan dan versi lisensinya. Daftar kandidat di atas belum mewakili file yang diunduh atau disetujui untuk rilis.

### Kandidat prefab dan rel dengan versi sumber

Peron v2 dan rel v1 sudah diuji pada tiga stasiun dan dua jalur uji di koridor. Paket juga menyertakan kendaraan, dipo, perlintasan, furnitur dan NPC generik dari Tevy dan Mint. CC0 mengizinkan penyalinan, adaptasi, dan distribusi melalui repo publik maupun web tanpa kewajiban atribusi berdasarkan hak cipta yang tercakup. Versi, URL, dan checksum tiap GLB tercatat di manifest. [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) · [Hasil uji aset CC0](ASET_DEPOK_CITAYAM_BOJONG_GEDE.md#uji-aset-cc0-di-koridor)

| Sumber dan kebutuhan | File kandidat | Adaptasi yang perlu diuji |
| --- | --- | --- |
| S11 · tevy · ST-01, ST-05 | Station Platform v2, GLB LOD 0, CC0 1.0. [Halaman aset dan lisensi](https://tevy.dev/models/station-platform) · [File versi tetap](https://tevy.dev/models/station-platform/v2/lod0.glb) | Sesuaikan dimensi, bentuk dan posisi tepi peron berdasarkan rel serta sisi berhenti di tiap stasiun. Uji jarak di setiap pintu dan tinggi deck. |
| S12 · tevy · RL-01 | Railway Track, Straight v1, GLB LOD 0, CC0 1.0. [Halaman aset dan lisensi](https://tevy.dev/models/rail-track-straight) · [File versi tetap](https://tevy.dev/models/rail-track-straight/v1/lod0.glb) | Model sumber memakai sepur standar. Cocokkan lebar sepur dengan kebutuhan rute, lalu evaluasi sambungan, kurva, dan biaya render. |

### Jadwal sintetis dan status sumber resmi

Paket awal kelima lintas memakai jadwal buatan proyek. Jadwal S38, peta S39, logo, livery, foto dan rekaman resmi KAI Commuter dikecualikan dari impor serta publikasi selama hak penggunaan, pengolahan dan redistribusinya belum terdokumentasi. Tautan PPID membuktikan bahwa informasi jadwal tersedia untuk publik. [Daftar informasi publik PPID](https://kip.kci.id/info-publik)

| ID kebutuhan | Skenario awal | Status file |
| --- | --- | --- |
| B-DATA-02 | Segmen latihan Depok–Citayam–Bojong Gede, lalu koridor Bogor dan cabang Nambo | [Tersedia untuk segmen latihan](../runtime-assets/depok-bojonggede/schedule.synthetic.json). Koridor sisanya belum tercakup. |
| C-DATA-02 | Cikarang dan skenario jalur lingkar yang lolos validasi graf | Belum dibuat |
| R-DATA-02 | Tanah Abang–Rangkasbitung sesuai paket graf | Belum dibuat |
| T-DATA-02 | Duri–Tangerang sesuai paket graf | Belum dibuat |
| TP-DATA-02 | Jakarta Kota–Tanjung Priok sesuai paket graf | Belum dibuat |

Untuk #4, catat sumber dan versi graf berizin, versi konfigurasi/generator, interval buatan proyek, durasi perjalanan, dwell, kalender dan nomor perjalanan internal. Validasi jalur kontinu, urutan stop, kedua arah yang tersedia dan waktu perjalanan. Catat `scheduleSourceClass: synthetic` pada paket dan persyaratan label **Jadwal simulasi (sintetis)** untuk pemilihan trip, ringkasan dan HUD. [PRD §7 · FR-04](PRD_Lintas_KRL_Jabodetabek_V1.md#fr-04-jadwal-dan-kalender-layanan-p0)

## Status kriteria ASSET-001

| Kriteria issue #1 | Bukti dan pekerjaan yang terbuka |
| --- | --- |
| Inventaris per lintas dan kategori | Lima lintas tercatat dengan ID kebutuhan. Entri paket aktual menghubungkan file ke kebutuhan dan sumber. Pemilik hak serta izin web model prosedural masih perlu dikonfirmasi. |
| Status file dan pengadaan | Paket Depok–Citayam–Bojong Gede berstatus `PREPRODUCTION`. Tabel inventaris mencatat pekerjaan buat, peroleh, dan verifikasi untuk kebutuhan yang tersisa. |
| Aset khas orisinal dan materi resmi | Livery, kereta, stasiun, signage, UI dan pengumuman tercatat untuk produksi orisinal. Materi resmi KAI dan KAI Commuter dikecualikan dari V1. Paket segmen latihan menggunakan jadwal sintetis. |
| Bukti distribusi komponen eksternal | Data OSM yang sudah ada memiliki bukti lisensi, sumber, atribusi, dan checksum. Pembuktian pemenuhan syarat ODbL pada rilis web masuk #4. Paket generik lain tercatat sebagai kandidat dengan tindakan verifikasi per file sebelum diadopsi pada #2. |

### Pilihan gratis untuk pengadaan

| Kebutuhan bersama kelima lintas | Pilihan dan status | Pekerjaan sebelum dipakai |
| --- | --- | --- |
| ST-01/ST-05, RL-01 | Peron Tevy v2 dan rel Tevy v1, CC0 1.0. File dan checksum tercatat. [Manifest sumber](../source-art/depok-bojonggede/third-party/sources.json) | Uji tinggi dan posisi peron pada marker. Sesuaikan lebar sepur serta sambungan rel. |
| CITY-07, NPC-01/03/04 | Quaternius Cars Pack dan Ultimate Animated Character Pack, CC0. Alternatif paket gratis. [Cars Pack](https://quaternius.com/packs/cars.html) · [Ultimate Animated Character Pack](https://quaternius.com/packs/ultimatedanimatedcharacter) | Pilih file dari unduhan CC0, catat versi dan checksum, lalu uji skala kendaraan dan animasi NPC. |
| MAT-01, LIGHT-01 | Poly Haven Asphalt 01 dan Syferfontein 0d Clear (Pure Sky), CC0. Kandidat unduh. [Aspal](https://polyhaven.com/a/asphalt_01) · [HDRI](https://polyhaven.com/a/syferfontein_0d_clear_puresky) · [Lisensi](https://polyhaven.com/license) | Pilih resolusi, catat pembuat dan checksum file, lalu uji material serta pencahayaan. |
| AUD-04, AUD-11 | Kenney Interface Sounds, CC0. Lisensi dan sumber audio tersedia. [Lisensi paket](../source-art/depok-bojonggede/audio/kenney-interface-license.txt) | Uji sinkronisasi efek dengan animasi dan level audio. |
| DATA-01, DATA-03 | OpenStreetMap, ODbL 1.0. Snapshot koridor tersedia. [Lisensi dan atribusi](https://www.openstreetmap.org/copyright) | Penuhi atribusi dan ketentuan akses basis data turunan sebelum publikasi. |
