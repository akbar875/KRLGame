# Register aset dan audit sumber V1

Register [ASSET-001](https://github.com/akbar875/KRLGame/issues/1) mencakup lima lintas di [PRD §5.1](PRD_Lintas_KRL_Jabodetabek_V1.md#51-katalog-lintas). ID kebutuhan dan ID sumber S01–S43 mengikuti [katalog aset](ASSET_CATALOG_LINTAS_KRL_V1.md). Kolom status file dan izin web dibaca terpisah. Aset yang tercatat di register tetap tunduk pada Asset & Data Gate.

Audit izin web 29 Desember 2026 mengonfirmasi asal teknis model pra-produksi dan periode kandidat jadwal GAPEKA 2026. Izin distribusi keduanya masih **belum terverifikasi**. Bukti dan kekurangannya dicatat di [audit model original](#model-original-paket-depokcitayambojong-gede-orig) dan [audit jadwal KAI Commuter](#jadwal-kai-commuter-s38).

## Inventaris per lintas dan kategori

ID kebutuhan per lintas memakai format `<kode lintas>-<ID kategori>`, misalnya `B-ST-02` untuk prefab stasiun di lintas Bogor. Rentang ID mencakup setiap ID di antaranya. Satu file dapat memenuhi beberapa kebutuhan setelah kecocokan dan hak pakainya dicatat. Aset bersama tetap ditautkan ke kebutuhan tiap lintas yang memakainya.

| Kategori dan ID | B Bogor | C Cikarang | R Rangkasbitung | T Tangerang | TP Tanjung Priok |
| --- | --- | --- | --- | --- | --- |
| Kereta, kabin, interior, formasi, animasi dan slot penumpang · TR-01–TR-08 | Pra-produksi sebagian, buat dan verifikasi sisanya | Buat, verifikasi armada | Buat, verifikasi armada | Buat, verifikasi armada | Buat, verifikasi armada |
| Stasiun, peron, landmark, signage, props, dipo dan terminus · ST-01–ST-06 | ST-01–ST-05 pra-produksi sebagian. Buat, peroleh dan verifikasi sisanya | Buat, peroleh, verifikasi | Buat, peroleh, verifikasi | Buat, peroleh, verifikasi | Buat, peroleh, verifikasi |
| Rel visual, struktur, buffer, listrik dekoratif, terrain · RL-01–RL-05 | Buat, peroleh, verifikasi. Sumbu awal tercatat di DATA-01 | Buat, peroleh, verifikasi | Buat, peroleh, verifikasi | Buat, peroleh, verifikasi | Buat, peroleh, verifikasi |
| Lingkungan, jalan dan kendaraan · CITY-01–CITY-08 | Buat, peroleh, verifikasi | Buat, peroleh, verifikasi | Buat, peroleh, verifikasi | Buat, peroleh, verifikasi | Buat, peroleh, verifikasi |
| Perlintasan jalan · CROSS-01–CROSS-02 | Peroleh, adaptasi, verifikasi lokasi dan izin | Peroleh, adaptasi, verifikasi lokasi dan izin | Peroleh, adaptasi, verifikasi lokasi dan izin | Peroleh, adaptasi, verifikasi lokasi dan izin | Peroleh, adaptasi, verifikasi lokasi dan izin |
| Karakter, crowd dan animasi · NPC-01–NPC-06 | Peroleh/adaptasi NPC-01–05, buat NPC-06, verifikasi | Peroleh, buat, verifikasi | Peroleh, buat, verifikasi | Peroleh, buat, verifikasi | Peroleh, buat, verifikasi |
| Material PBR, marka, interior dan terrain · MAT-01–MAT-05 | Material bawaan pada GLB pra-produksi. Pilih/peroleh atau buat material rilis, verifikasi | Peroleh atau buat, verifikasi | Peroleh atau buat, verifikasi | Peroleh atau buat, verifikasi | Peroleh atau buat, verifikasi |
| HDRI dan pencahayaan · LIGHT-01–LIGHT-02 | Peroleh HDRI, buat lampu, verifikasi | Peroleh, buat, verifikasi | Peroleh, buat, verifikasi | Peroleh, buat, verifikasi | Peroleh, buat, verifikasi |
| Audio kereta, stasiun, crowd, perlintasan, pengumuman dan UI · AUD-01–AUD-12 | Peroleh atau buat efek, buat pengumuman, verifikasi | Peroleh, buat, verifikasi | Peroleh, buat, verifikasi | Peroleh, buat, verifikasi | Peroleh, buat, verifikasi |
| Identitas, ikon, font dan peta · UI-01–UI-03 | Buat identitas dan peta, peroleh ikon/font, verifikasi | Buat, peroleh, verifikasi | Buat, peroleh, verifikasi | Buat, peroleh, verifikasi | Buat, peroleh, verifikasi |
| Graph rel, stasiun dan peron · DATA-01 | Pra-produksi Depok–Citayam–Bojong Gede. Peroleh dan verifikasi segmen sisanya, termasuk Nambo | Peroleh dan verifikasi | Peroleh dan verifikasi | Peroleh dan verifikasi | Peroleh dan verifikasi |
| Dataset jadwal · DATA-02 | S38 · peroleh snapshot, izin belum terverifikasi | S38 · peroleh snapshot, izin belum terverifikasi | S38 · peroleh snapshot, izin belum terverifikasi | S38 · peroleh snapshot, izin belum terverifikasi | S38 · peroleh snapshot, izin belum terverifikasi |
| Dataset jalan, bangunan dan perlintasan · DATA-03 | Peroleh dan verifikasi | Peroleh dan verifikasi | Peroleh dan verifikasi | Peroleh dan verifikasi | Peroleh dan verifikasi |
| Armada dan konfigurasi · DATA-04 | Contoh sintetis di manifest. Buat konfigurasi rilis dan verifikasi sumber armada | Buat, verifikasi sumber armada | Buat, verifikasi sumber armada | Buat, verifikasi sumber armada | Buat, verifikasi sumber armada |
| Demand sintetis · DATA-05 | Buat, verifikasi cakupan | Buat, verifikasi cakupan | Buat, verifikasi cakupan | Buat, verifikasi cakupan | Buat, verifikasi cakupan |
| Manifest dan checksum · DATA-06 | Manifest pra-produksi tersedia. Buat manifest rilis dan verifikasi isi dan izin | Buat dan verifikasi | Buat dan verifikasi | Buat dan verifikasi | Buat dan verifikasi |

Sel yang hanya berisi pekerjaan pengadaan menandakan file rilis belum tercatat. Rincian pekerjaan untuk setiap ID ada di [katalog §3](ASSET_CATALOG_LINTAS_KRL_V1.md#3-inventaris-kategori-aset-wajib-dan-gap). `B` memakai prototipe di bawah untuk kebutuhan yang tercakup. Status pra-produksi berlaku untuk file yang disebut secara eksplisit.

### Pemetaan kebutuhan yang bergantung pada lintas

Nama di bawah adalah titik awal inventaris dari PRD dan paket lokal. Daftar stasiun lengkap, geometri, pemberhentian, persilangan jalan, perjalanan, dan keluarga armada yang berlaku masih perlu diverifikasi terhadap snapshot data yang hak pakainya sesuai. Peta KCI membantu mencocokkan koridor. [Peta jaringan KAI Commuter](https://www.kci.id/files/download/annual_report/AR%20KCI%2019082024%20LR%20-%20LK%20under%2010MB.pdf#page=70)

| Lintas | Prefab serta nama untuk signage, peta dan pengumuman · ST, UI-03, AUD-10 | Rel, lingkungan dan dataset · RL, CITY, CROSS, DATA |
| --- | --- | --- |
| B | Buat atau cocokkan Jakarta Kota, Manggarai, Depok, Citayam, Bojong Gede, Bogor dan stasiun cabang Nambo. Depok, Citayam, Bojong Gede sudah punya prefab awal. | Perluas graph di luar segmen latihan dan ke cabang Nambo. Cocokkan dipo kandidat Depok, Bogor dan Bukit Duri dengan data dan skenario. Verifikasi jalur, peron dan pola layanan. |
| C | Buat atau cocokkan Cikarang, Bekasi, Jatinegara, Manggarai, Tanah Abang, Duri, Angke, Kampung Bandan dan Pasar Senen. | Siapkan graph dan lingkungan untuk lintas utama serta jalur melalui Pasar Senen. Verifikasi cabang rute yang dipakai tiap perjalanan, titik balik dan peron. |
| R | Buat atau cocokkan Tanah Abang, Serpong, Parung Panjang, Maja dan Rangkasbitung. | Siapkan koridor Tanah Abang–Rangkasbitung. Cocokkan pola terminus dan lokasi perlintasan dengan dataset. |
| T | Buat atau cocokkan Duri, Tangerang dan stasiun antara. | Siapkan koridor Duri–Tangerang. Verifikasi sambungan Duri, peron dan perjalanan tiap arah. |
| TP | Buat atau cocokkan Jakarta Kota, Tanjung Priok dan stasiun antara. | Siapkan koridor Jakarta Kota–Tanjung Priok. Verifikasi peron dan pola berhenti tiap arah. |

Kandidat prefab bersama dicatat sekali setelah versi file dipilih. Manggarai relevan untuk B/C, Tanah Abang untuk C/R, Duri untuk C/T dan Jakarta Kota untuk B/TP. Verifikasi posisi peron, orientasi dan rute masuk untuk masing-masing lintas.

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

**OSM.** Tautan lisensi resmi dan snapshot di manifest merupakan bukti dasar izin menyalin, mengadaptasi dan mendistribusikan data dengan syarat ODbL. Catat `© OpenStreetMap contributors` dengan tautan copyright pada peta interaktif dan kredit dalam game. Pertahankan pemberitahuan lisensi pada ekstrak dan data turunannya. Saat publikasi, sediakan basis data turunan di bawah ODbL dan periksa cara menyediakan salinan atau sarana pembuatannya sesuai §4.6, termasuk untuk tampilan yang memakai basis data turunan. Kueri [`corridor.overpassql`](../source-art/depok-bojonggede/corridor.overpassql), snapshot dan script build menautkan produk lokal ke sumbernya. **Masih perlu diverifikasi** apakah paket web menerapkan atribusi yang terlihat, pemberitahuan lisensi dan akses ke data turunannya. [Lisensi OpenStreetMap](https://www.openstreetmap.org/copyright) · [ODbL §§4.2–4.6](https://opendatacommons.org/licenses/odbl/1-0/) · [Panduan atribusi OSMF](https://osmfoundation.org/wiki/Licence/Attribution_Guidelines)

## Audit sumber kandidat untuk semua lintas

ID sumber menautkan ke URL model, paket atau rekaman di [katalog §2](ASSET_CATALOG_LINTAS_KRL_V1.md#2-daftar-sumber-kandidat-yang-telah-ditelusuri). Nama di kolom sumber merujuk pada pembuat jika diketahui, atau penerbit/akun unggah yang masih perlu dikonfirmasi sebagai pemegang hak. Lisensi yang dilaporkan berlaku sebagai bukti kandidat sampai berkas dan versi yang dipilih ditautkan ke bukti sumbernya.

| ID sumber | Sumber / pembuat yang tercatat | Status file | Lisensi dan atribusi | Bukti web dan tindakan |
| --- | --- | --- | --- | --- |
| S01–S10 | Quaternius | Peroleh/adaptasi, belum ada file dipilih | CC0 dilaporkan. Atribusi tidak diwajibkan oleh CC0 | S01 menampilkan CC0. **Verifikasi** syarat tiap paket, cakupan tier dan komponen pada file yang dipilih. [S01](https://quaternius.com/packs/publictransport.html) · [CC0](https://creativecommons.org/publicdomain/zero/1.0/) |
| S11–S15 | Tevy | Peroleh/adaptasi, belum ada file dipilih | CC0 1.0 terverifikasi pada halaman kelima model. Atribusi tidak diwajibkan oleh CC0 | Dasar izin kandidat terkonfirmasi. **Verifikasi** versi, LOD dan checksum berkas yang akhirnya dipilih. [S11](https://tevy.dev/models/station-platform) · [S12](https://tevy.dev/models/rail-track-straight) · [S13](https://tevy.dev/models/railway-crossing) · [S14](https://tevy.dev/models/level-crossing-gate) · [S15](https://tevy.dev/models/rail-buffer-stop) |
| S16–S17 | Innerscene dan Mint, pembuat spesifik belum dikonfirmasi | Peroleh/adaptasi, belum ada file dipilih | CC0 dilaporkan. Atribusi tidak diwajibkan bila CC0 terkonfirmasi | **Verifikasi** pembuat, model spesifik dan teks lisensinya. S17 menautkan koleksi, sehingga perlu tautan ke model yang dipilih. |
| S18–S23 | Poly Haven, kredit kreator mengikuti halaman aset | Peroleh/adaptasi, belum ada file dipilih | CC0. Atribusi tidak diwajibkan oleh CC0 | Kebijakan aset menyatakan CC0. **Verifikasi** ID/author, versi dan file spesifik, terutama material yang masih berupa tautan katalog S21. [Lisensi Poly Haven](https://polyhaven.com/license) |
| S24–S32, S34 | Akun Freesound sesuai masing-masing ID di katalog | Peroleh/adaptasi, belum ada file dipilih | CC0 dilaporkan. Atribusi tidak diwajibkan bila CC0 terkonfirmasi | **Verifikasi** lisensi pada rekaman spesifik, asal rekaman dan adanya materi pihak ketiga sebelum memilih potongan. |
| S33 | designerschoice / Nicholas Judy, Freesound | Referensi kandidat, belum ada file | CC BY 4.0 dilaporkan. Catat kredit pembuat, tautan sumber dan lisensi, serta perubahan | **Verifikasi** lisensi pada rekaman dan kecocokan izin untuk hasil edit. [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| S35 | Lucide Icons dan contributors. Lacak kredit upstream untuk ikon terkait | Peroleh ikon dan versi yang dipilih | ISC dan MIT untuk ikon turunan tertentu. Sertakan notice hak cipta dan izin yang berlaku | Lisensi upstream mengizinkan distribusi dengan notice. **Verifikasi** ikon, versi dan notice yang ikut bundel. [Lisensi Lucide](https://lucide.dev/license) |
| S36 | The Inter Project Authors | Peroleh WOFF2 dari rilis resmi | SIL OFL 1.1. Sertakan copyright dan teks OFL. Periksa reserved font name bila memodifikasi | Lisensi upstream memberi dasar distribusi font bersama bundel. **Verifikasi** rilis, varian WOFF2 dan notice yang cocok. [Lisensi Inter](https://github.com/rsms/inter/blob/master/LICENSE.txt) |
| S37 | OpenStreetMap contributors, Geofabrik sebagai penyedia ekstrak Java | Peroleh untuk perluasan lintas dan data jalan | ODbL 1.0, © OpenStreetMap contributors | **Izin bersyarat** · OSM. **Verifikasi** ekstrak yang dipilih, tanggal, checksum, cakupan dan pemenuhan lisensi pada hasil turunan. [Ekstrak Java](https://download.geofabrik.de/asia/indonesia/java/index.html) |
| S38 | PT Kereta Commuter Indonesia, penerbit jadwal publik | GAPEKA 2026 terkonfirmasi sebagai periode kandidat. Snapshot untuk paket V1 belum diperoleh | Akses publik terkonfirmasi. Lisensi redistribusi dan persyaratan kredit belum ditemukan | **Izin web belum terverifikasi.** Lihat [audit jadwal](#jadwal-kai-commuter-s38). |
| S39 | PT Kereta Commuter Indonesia, penerbit ilustrasi peta | Referensi koridor | Izin distribusi ilustrasi belum tercatat | **Verifikasi** pemegang hak, izin penggunaan dan kredit jika ilustrasi akan disertakan. [Peta resmi](https://www.kci.id/files/download/annual_report/AR%20KCI%2019082024%20LR%20-%20LK%20under%2010MB.pdf#page=70) |
| S40 | Andra Radithya, Wikimedia Commons | Referensi observasi, foto belum dipilih untuk runtime | CC BY-SA 4.0 dilaporkan. Kredit, sumber, lisensi, perubahan dan share-alike bila adaptasi dibagikan | **Verifikasi** halaman file dan hak terkait jika foto akan dipakai. [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| S41–S43 | raunicilo18, Affandi F., dan pengunggah S43 yang masih perlu dikonfirmasi | Referensi, model belum diperoleh | Izin redistribusi web belum tercatat | **Verifikasi** identitas pemegang hak, izin ekspor/adaptasi dan penyajian file runtime yang dapat diunduh. Gunakan jalur produksi original bila izin tidak diperoleh. |
| ORIG baru | Tim proyek, kontraktor, pengisi suara atau penyedia TTS sesuai aset | Buat, atau peroleh hasil produksi yang disepakati | Kredit sesuai ketentuan proyek, perjanjian atau lisensi layanan yang dipakai | **Verifikasi** dan arsipkan persetujuan tertulis atau versi ketentuan TTS yang memberi hak distribusi hasil audio di game web. |

Saat memilih atau membuat file, catat satu ID varian per aset, tautkan kebutuhan lintasnya, lalu isi nama pembuat, URL atau dokumen persetujuan, versi lisensi, kredit, status file dan checksum. Simpan bukti yang mengikat file tersebut dengan izin. Kandidat generik, aset original pra-produksi, dan data berizin bersyarat masih memiliki pekerjaan verifikasi sebelum rilis.

### Jadwal KAI Commuter (S38)

Berlaku untuk `B-DATA-02`, `C-DATA-02`, `R-DATA-02`, `T-DATA-02` dan `TP-DATA-02`.

| Pemeriksaan | Bukti dan hasil |
| --- | --- |
| Penerbit dan akses | PPID PT Kereta Commuter Indonesia mencantumkan Jadwal Commuterline di daftar informasi publik. Tautannya mengarah ke halaman jadwal penumpang. Portal PPID juga menampilkan pencarian jadwal per stasiun. Halaman jadwal utama terindeks, tetapi tidak dapat dibuka langsung selama audit, sehingga isi unduhan atau ketentuan yang mungkin menyertainya belum diperiksa. [Daftar informasi publik PPID](https://kip.kci.id/info-publik) · [Portal PPID dan pencarian jadwal](https://kip.kci.id/) · [Halaman jadwal yang ditautkan PPID](https://commuterline.id/perjalanan-krl/jadwal-kereta) |
| Periode dan revisi | PT KAI mengonfirmasi pemberlakuan GAPEKA 2026 mulai 1 Desember 2026 untuk layanan Jabodetabek dan penambahan perjalanan Bogor pada 4 Desember. Catat tanggal berlaku dan revisi aktual pada snapshot yang diterima. [Konfirmasi PT KAI, 4 Desember 2026](https://www.kai.id/publikasi/artikel-berita/dirut-kai-tinjau-layanan-krl-empat-perjalanan-bogor-line-mulai-ditambahkan) |
| Cakupan izin | Daftar informasi publik dan pengumuman PT KAI menyatakan ketersediaan informasi dan perubahan layanan. Pencarian sumber resmi belum menemukan lisensi untuk mengambil jadwal lima lintas, mengubahnya menjadi JSON/CSV dan menyajikan salinannya dari browser/CDN. Pemberitahuan hak cipta pada portal PPID belum menetapkan syarat pakai dataset tertentu. |

**Keputusan S38 — sumber resmi teridentifikasi, izin web belum terverifikasi.** Bukti yang dibutuhkan adalah snapshot bertanggal dan persetujuan tertulis atau lisensi dataset dari pihak yang berwenang. Cakupannya perlu menjawab izin untuk memperoleh dan mengonversi jadwal lima lintas, membundel dataset statis game dan mendistribusikan file yang dapat diunduh dari browser, termasuk syarat kredit, pembaruan dan batas penggunaan. PPID KAI Commuter menyediakan jalur permohonan informasi. Tautan prosedurnya dicatat sebagai jalur memperoleh bukti. [Prosedur permohonan informasi PPID KAI Commuter](https://kip.kci.id/prosedur-ppid)
