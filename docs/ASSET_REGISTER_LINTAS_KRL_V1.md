# Register aset dan audit sumber V1

Register [ASSET-001](https://github.com/akbar875/KRLGame/issues/1) mengikuti PRD 1.2 dan mencakup lima lintas di [PRD §5.1](PRD_Lintas_KRL_Jabodetabek_V1.md#51-katalog-lintas). ID kebutuhan dan sumber S01–S43 mengikuti [katalog aset](ASSET_CATALOG_LINTAS_KRL_V1.md).

Audit mencakup file yang terbit di `main` pada [2a012d4](https://github.com/akbar875/KRLGame/tree/2a012d4474fc70cda15d37b98e69825a0e6568e6) serta halaman sumber kandidat. Model pra-produksi dapat ditelusuri ke kode model prosedural di repo. Bukti pemegang hak dan izin untuk menyajikan model melalui situs gim belum tercatat. Data OSM memiliki dasar redistribusi bersyarat ODbL. Materi KAI Commuter dikecualikan karena proyek belum memiliki izin. Paket jadwal sintetis masih perlu dibuat.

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
| Dataset jadwal · DATA-02 | Buat jadwal sintetis, termasuk skenario Nambo | Buat jadwal sintetis, termasuk skenario jalur lingkar | Buat jadwal sintetis | Buat jadwal sintetis | Buat jadwal sintetis |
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

Paket `depok-bojonggede` berstatus **PREPRODUCTION**. Nama file runtime di bawah relatif terhadap [manifest](../runtime-assets/depok-bojonggede/manifest.json). Rentang LOD inklusif. Manifest mencatat 14 GLB, 5 metadata model dan 2 file data runtime beserta ukuran dan SHA-256. SHA-256 snapshot OSM dicatat di `osmSource`. Detail fitur dan keterbatasan ada di [catatan paket](ASET_DEPOK_CITAYAM_BOJONG_GEDE.md).

| ID aset | Kebutuhan | File dan status | Sumber / pembuat | Lisensi / atribusi | Bukti dan status izin web |
| --- | --- | --- | --- | --- | --- |
| B-DCBG-TR-CAB | B-TR-01–TR-08, B-MAT-03/04 | `krl-cab-car-lod0..3.glb`, `krl-cab-car.json` · pra-produksi | [Source model](../source-art/depok-bojonggede/models.mjs), model original proyek | Lisensi, pemegang hak dan kredit rilis belum dicatat | **Verifikasi** · ORIG |
| B-DCBG-TR-MIDDLE | B-TR-02/03/05/06/07/08, B-MAT-03/04 | `krl-middle-car-lod0..3.glb`, `krl-middle-car.json` · pra-produksi | Source model yang sama, model original proyek | Lisensi, pemegang hak dan kredit rilis belum dicatat | **Verifikasi** · ORIG |
| B-DCBG-ST-DEPOK | B-ST-01–ST-05 | `station-depok-lod0..1.glb`, `station-depok.json` · pra-produksi | Source model yang sama, prefab original proyek | Lisensi, pemegang hak dan kredit rilis belum dicatat | **Verifikasi** · ORIG |
| B-DCBG-ST-CITAYAM | B-ST-01–ST-05 | `station-citayam-lod0..1.glb`, `station-citayam.json` · pra-produksi | Source model yang sama, prefab original proyek | Lisensi, pemegang hak dan kredit rilis belum dicatat | **Verifikasi** · ORIG |
| B-DCBG-ST-BOJONGGEDE | B-ST-01–ST-05 | `station-bojong-gede-lod0..1.glb`, `station-bojong-gede.json` · pra-produksi | Source model yang sama, prefab original proyek | Lisensi, pemegang hak dan kredit rilis belum dicatat | **Verifikasi** · ORIG |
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

**Keputusan ORIG — izin web belum terverifikasi.** Bukti yang dibutuhkan adalah konfirmasi pembuat dan pemegang hak, persetujuan pemegang hak untuk meng-host serta menyajikan GLB, metadata dan turunan yang dapat diunduh oleh browser, serta ketentuan kredit. Izin khusus untuk proyek dapat dicatat jika pemegang hak memilih tetap memegang hak atas model. File paket tetap berstatus **PREPRODUCTION**.

#### Data OpenStreetMap (OSM)

| Pemeriksaan | Bukti dan hasil |
| --- | --- |
| Sumber dan hak | Snapshot Overpass berisi pemberitahuan ODbL. `osmSource` pada manifest mencatat versi sumber, timestamp, URL, atribusi, kueri dan checksum snapshot. Dasar penyalinan dan redistribusi data OSM berlaku dengan syarat lisensi. [Lisensi OpenStreetMap](https://www.openstreetmap.org/copyright) |
| Data turunan | `track-graph.json` dan `corridor.geojson` menyatakan ODbL 1.0 dan atribusi. Publikasi repo memuat kedua file dalam format mesin, beserta snapshot, [kueri Overpass](../source-art/depok-bojonggede/corridor.overpassql) dan script transformasi. Pertahankan pemisahan dari model, jadwal buatan proyek dan kode aplikasi. [ODbL §§4.2–4.6](https://opendatacommons.org/licenses/odbl/1-0/) |
| Syarat paket web | Pada rilis, tampilkan `© OpenStreetMap contributors` dengan tautan copyright pada peta dan sediakan kredit yang dapat diakses. Tawarkan salinan basis data turunan yang sesuai dengan versi yang ditampilkan, atau sarana pembuatannya sesuai §4.6, secara gratis melalui internet. Publikasi runtime/CDN dan keterbacaan kredit dalam gim masih perlu diuji di #4. [Panduan atribusi OSMF](https://osmfoundation.org/wiki/Licence/Attribution_Guidelines#Computer_games_and_simulations) · [ODbL §4.6](https://opendatacommons.org/licenses/odbl/1-0/) |

Validasi paket mencakup 14 GLB, dua rute, 238 segmen tersambung dan 21 checksum file, ditambah pemeriksaan terpisah untuk checksum snapshot OSM. Validasi teknis tersebut menjadi bukti integritas file yang diaudit.

Viewer lokal menampilkan atribusi OSM di bawah adegan 3D dengan tautan ke halaman hak cipta. Pemeriksaan mencakup dua model KRL pada LOD 0–3 dan kedua jalur di setiap stasiun. Citayam memerlukan koreksi posisi deck karena prefab masuk ke lebar model di kanan Jalur 1 dan kiri Jalur 2. [Hasil inspeksi 3D](ASET_DEPOK_CITAYAM_BOJONG_GEDE.md#hasil-inspeksi-viewer-3d)

## Audit sumber kandidat untuk semua lintas

ID sumber menautkan ke URL model, paket atau rekaman di [katalog §2](ASSET_CATALOG_LINTAS_KRL_V1.md#2-daftar-sumber-kandidat-yang-telah-ditelusuri). Nama di kolom sumber merujuk pada pembuat jika diketahui, atau penerbit/akun unggah yang masih perlu dikonfirmasi sebagai pemegang hak. Lisensi yang dilaporkan berlaku sebagai bukti kandidat sampai berkas dan versi yang dipilih ditautkan ke bukti sumbernya.

| ID sumber | Sumber / pembuat yang tercatat | Status file | Lisensi dan atribusi | Bukti web dan tindakan |
| --- | --- | --- | --- | --- |
| S01–S10 | Quaternius | Peroleh/adaptasi, belum ada file dipilih | CC0 dilaporkan. Atribusi tidak diwajibkan oleh CC0 | S01 menampilkan CC0. **Verifikasi** syarat tiap paket, cakupan tier dan komponen pada file yang dipilih. [S01](https://quaternius.com/packs/publictransport.html) · [CC0](https://creativecommons.org/publicdomain/zero/1.0/) |
| S11–S15 | Tevy | Kandidat modul generik, belum ada file dipilih | CC0 1.0 pada halaman model. Atribusi tidak diwajibkan oleh CC0 | **Verifikasi** versi, LOD dan checksum file pilihan. S12 menyediakan URL versi v1. S13–S14 tetap referensi untuk merancang palang orisinal. [S11](https://tevy.dev/models/station-platform) · [S12](https://tevy.dev/models/rail-track-straight) · [S13](https://tevy.dev/models/railway-crossing) · [S14](https://tevy.dev/models/level-crossing-gate) · [S15](https://tevy.dev/models/rail-buffer-stop) |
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
| ORIG baru | Tim proyek, kontraktor, pengisi suara atau penyedia TTS sesuai aset | Buat, atau peroleh hasil produksi yang disepakati | Kredit sesuai ketentuan proyek, perjanjian atau lisensi layanan yang dipakai | **Verifikasi** dan arsipkan persetujuan tertulis atau versi ketentuan TTS yang memberi hak distribusi hasil audio di game web. |

Saat memilih atau membuat file, catat ID varian, ID kebutuhan lintas, nama pembuat dan pemegang hak, sumber dan versi file, lisensi atau dokumen persetujuan, kewajiban kredit, status file dan checksum. Catat cakupan izin untuk salinan mentah, hasil modifikasi yang diperlukan, repo publik dan artefak web/CDN yang dapat diunduh jika relevan. Simpan bukti yang mengikat file pilihan dan versi lisensinya. Daftar kandidat di atas belum mewakili file yang diunduh atau disetujui untuk rilis.

### Kandidat prefab dan rel dengan versi sumber

Kandidat ini tercatat untuk dievaluasi pada kelima lintas. CC0 mengizinkan penyalinan, adaptasi, dan distribusi melalui repo publik maupun web tanpa kewajiban atribusi berdasarkan hak cipta yang tercakup. Kedua file masih berstatus **Peroleh dan uji**. Catat checksum dari unduhan yang benar-benar dipakai. [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)

| Sumber dan kebutuhan | File kandidat | Adaptasi yang perlu diuji |
| --- | --- | --- |
| S11 · tevy · ST-01, ST-05 | Station Platform v2, GLB LOD 0, CC0 1.0. [Halaman aset dan lisensi](https://tevy.dev/models/station-platform) · [File versi tetap](https://tevy.dev/models/station-platform/v2/lod0.glb) | Sesuaikan dimensi, bentuk dan posisi tepi peron berdasarkan rel serta sisi berhenti di tiap stasiun. Uji jarak di setiap pintu dan tinggi deck. |
| S12 · tevy · RL-01 | Railway Track, Straight v1, GLB LOD 0, CC0 1.0. [Halaman aset dan lisensi](https://tevy.dev/models/rail-track-straight) · [File versi tetap](https://tevy.dev/models/rail-track-straight/v1/lod0.glb) | Model sumber memakai sepur standar. Cocokkan lebar sepur dengan kebutuhan rute, lalu evaluasi sambungan, kurva, dan biaya render. |

### Jadwal sintetis dan status sumber resmi

Paket awal kelima lintas memakai jadwal buatan proyek. Jadwal S38, peta S39, logo, livery, foto dan rekaman resmi KAI Commuter dikecualikan dari impor serta publikasi selama hak penggunaan, pengolahan dan redistribusinya belum terdokumentasi. Tautan PPID membuktikan bahwa informasi jadwal tersedia untuk publik. [Daftar informasi publik PPID](https://kip.kci.id/info-publik)

| ID kebutuhan | Skenario awal | Status file |
| --- | --- | --- |
| B-DATA-02 | Segmen latihan Depok–Citayam–Bojong Gede, lalu koridor Bogor dan cabang Nambo | Belum dibuat. Tersedia graf pra-produksi untuk segmen latihan |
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
| Aset khas orisinal dan materi resmi | Livery, kereta, stasiun, signage, UI dan pengumuman tercatat untuk produksi orisinal. Materi resmi KAI dan KAI Commuter dikecualikan dari V1. Jadwal simulator direncanakan sebagai data sintetis. |
| Bukti distribusi komponen eksternal | Data OSM yang sudah ada memiliki bukti lisensi, sumber, atribusi, dan checksum. Pembuktian pemenuhan syarat ODbL pada rilis web masuk #4. Paket generik lain tercatat sebagai kandidat dengan tindakan verifikasi per file sebelum diadopsi pada #2. |
