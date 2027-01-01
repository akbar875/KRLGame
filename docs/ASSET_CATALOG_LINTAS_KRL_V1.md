# ASSET CATALOG & PROCUREMENT PLAN
# LINTAS KRL: JABODETABEK RAIL SIMULATOR

Tanggal pencarian: 29 Desember 2026  
Status: pra-produksi, Asset & Data Gate BELUM LULUS.  
Dokumen terkait [PRD Lintas KRL versi 1.2](PRD_Lintas_KRL_Jabodetabek_V1.md).

Paket awal segmen latihan tersedia di [Aset Depok–Citayam–Bojong Gede](ASET_DEPOK_CITAYAM_BOJONG_GEDE.md). Paket ini mencakup model modular KRL, prefab tiga stasiun, dan data rel OSM dengan status pra-produksi.

[Register aset dan audit sumber ASSET-001](ASSET_REGISTER_LINTAS_KRL_V1.md) memetakan kebutuhan katalog ke lima lintas V1 dan mencatat file pra-produksi, bukti izin web serta verifikasi yang masih terbuka.

## 1. Prinsip pengadaan

Sebelum mengembangkan game, tim wajib mencari, memperoleh, membuat, menormalisasi dan memeriksa semua aset sesuai cakupan yang disepakati. Katalog ini mencakup kategori aset lengkap untuk kebutuhan yang disebut dalam PRD, dilengkapi kandidat sumber spesifik jika ditemukan. Ini BUKAN bundel file aset yang sudah diunduh. Tautan yang tersedia bukan bukti bahwa aset sudah siap pakai. Jangan mulai pengembangan game hingga kebutuhan wajib benar-benar tersedia.

Produksi identitas, kereta, livery, stasiun, papan nama, UI, efek suara dan pengumuman orisinal. Ambil komponen generik pihak ketiga hanya dari sumber gratis dengan lisensi publik yang sudah mencakup penggunaan, modifikasi yang diperlukan dan distribusi. Catat kewajiban atribusi. Jika perlu persetujuan terpisah atau syaratnya tidak jelas, gunakan alternatif gratis atau buat sendiri. Sumber S38–S43 dicatat untuk audit. Materi resmi dan model armada pihak ketiga pada daftar tersebut dikecualikan, dan foto S40 hanya menjadi referensi observasi.

Status:
- FOUND: halaman kandidat dan informasi lisensi ditemukan, tetapi file belum diperoleh/diuji.
- ADAPT: kandidat dasar ditemukan, perlu modifikasi atau penggantian untuk konteks Indonesia.
- CREATE: harus dibuat sendiri oleh proyek; belum ada file siap pakai terverifikasi.
- DATA: sumber data ditemukan, belum diunduh/normalisasi/validasi hak distribusi.
- REVIEW: referensi ditemukan tetapi izin distribusi model belum terbukti, tidak boleh dimasukkan ke game sekarang.
- READY: file aktual diperoleh/diterima, lisensi dan hash dicatat, lulus QA. Saat pencarian ini belum ada aset yang dapat ditandai READY.

Tidak ada transaksi/pembelian aset, pengambilan aset game lain, maupun download massal dilakukan. Beberapa situs sumber mungkin memerlukan akun pengembang untuk memperoleh file; pemain game tetap tidak login atau menyimpan data apa pun.

## 2. Daftar sumber kandidat yang telah ditelusuri

| ID | Kandidat | Sumber langsung (halaman model/paket) | Lisensi yang ditampilkan | Pemakaian |
|---|---|---|---|---|
| S01 | Quaternius Public Transport Pack | https://quaternius.com/packs/publictransport.html | CC0 | Kandidat bus dan kendaraan lingkungan generik. Model kereta gim diproduksi orisinal |
| S02 | Quaternius Cars Pack | https://quaternius.com/packs/cars.html | CC0 | 8 model mobil generik, traffic |
| S03 | Quaternius Downtown City MegaKit | https://quaternius.com/packs/downtowncitymegakit.html | CC0 | Modular gedung/jalan; bagian gratis saja, gaya Boston/NYC perlu adaptasi |
| S04 | Quaternius Simple Nature Pack | https://quaternius.com/packs/simplenature.html | CC0 | Pohon, semak, rumput, batu low |
| S05 | Quaternius Stylized Nature MegaKit | https://quaternius.com/packs/stylizednaturemegakit.html | CC0 | Bagian gratis untuk variasi vegetasi; full kit mungkin berbayar |
| S06 | Quaternius Ultimate Animated Character Pack | https://quaternius.com/packs/ultimatedanimatedcharacter | CC0 | Model dan animasi crowd ringan |
| S07 | Quaternius Animated Women Pack | https://quaternius.com/packs/animatedwomen.html | CC0 | Variasi penumpang dan pedestrian |
| S08 | Quaternius Ultimate Modular Men Pack | https://quaternius.com/packs/ultimatemodularcharacters.html | CC0 | Variasi pakaian/rig; cek apakah sesuai tampilan lokal |
| S09 | Quaternius Universal Base Characters | https://quaternius.com/packs/universalbasecharacters | CC0 | Rig humanoid untuk NPC detail; bagian gratis, sekitar 13k tris rata-rata menurut sumber, perlu LOD |
| S10 | Quaternius Universal Animation Library | https://quaternius.com/packs/universalanimationlibrary.html | CC0 | Bagian gratis walk/idle/sit sesuai isi unduhan, retarget rig |
| S11 | Tevy Station Platform | https://tevy.dev/models/station-platform | CC0 1.0 | Peron modular generik, 3 LOD GLB |
| S12 | Tevy Railway Track, Straight | https://tevy.dev/models/rail-track-straight | CC0 1.0 | Rel dasar generik, 3 LOD GLB, dimensi/geometri harus disesuaikan |
| S13 | Tevy Level Crossing Barrier | https://tevy.dev/models/railway-crossing | CC0 1.0 | Referensi mekanisme palang untuk model orisinal |
| S14 | Tevy Level Crossing Gate | https://tevy.dev/models/level-crossing-gate | CC0 1.0 | Referensi mekanisme palang untuk model orisinal |
| S15 | Tevy Buffer Stop | https://tevy.dev/models/rail-buffer-stop | CC0 1.0 | Dekorasi ujung rel; base generik |
| S16 | Innerscene Road motorcycle | https://www.innerscene.com/tools/library/3d-parts/road-motorcycle-f2519759 | CC0 berdasarkan halaman | GLB 627 KB, motor generik tanpa merek, roda perlu dipisah |
| S17 | Mint Low-Poly Motorcycle & Scooter | https://mint.gg/free-3d-models/collection/motorcycles/low-poly | CC0 1.0 berdasarkan halaman | Kandidat motor dan skuter; sekitar 19k tris, wajib optimasi untuk banyak NPC |
| S18 | Poly Haven Asphalt 01 | https://polyhaven.com/a/asphalt_01 | CC0, https://polyhaven.com/license | PBR aspal |
| S19 | Poly Haven Asphalt 02 | https://polyhaven.com/a/asphalt_02 | CC0 | Variasi aspal |
| S20 | Poly Haven Concrete | https://polyhaven.com/a/concrete | CC0 | PBR dinding/peron; perlu variasi permukaan lantai |
| S21 | Poly Haven katalog tekstur | https://polyhaven.com/textures | CC0 | Kandidat material ballast, batu, metal, kaca, plastik, paving, tanah; pilih file spesifik sebelum gate |
| S22 | Poly Haven Syferfontein 0d Clear (Pure Sky) | https://polyhaven.com/a/syferfontein_0d_clear_puresky | CC0 | HDRI lighting pagi; turunkan resolusi |
| S23 | Poly Haven Hausdorf Clear Sky | https://polyhaven.com/a/hausdorf_clear_sky | CC0 | HDRI lighting siang; bukan gambar lokasi Jakarta |
| S24 | Freesound, Electric train.wav (C-V) | https://freesound.org/people/C-V/sounds/528427/ | CC0 | Traksi/kereta meninggalkan platform; trim, bukan suara KRL resmi |
| S25 | Freesound, Electric train passing by (Globofonia) | https://freesound.org/people/Globofonia/sounds/551001/ | CC0 | KRL NPC pass-by generik |
| S26 | Freesound, trainarrive.wav (Mihacappy) | https://freesound.org/people/Mihacappy/sounds/828151/ | CC0 | Suara datang/rem generik, tidak untuk pelatihan AI |
| S27 | Freesound, Train Door Opening (iamaviolin) | https://freesound.org/people/iamaviolin/sounds/439499/ | CC0 | Pintu buka |
| S28 | Freesound, Train Door Closing (iamaviolin) | https://freesound.org/people/iamaviolin/sounds/439494/ | CC0 | Pintu tutup |
| S29 | Freesound, Rail Station Ambiance (one_moment) | https://freesound.org/people/one_moment/sounds/840654/ | CC0 | Suasana stasiun dan kereta; pilih potongan yang tidak berisi musik/ucapan teridentifikasi |
| S30 | Freesound, Medium Crowd Chatter (thetrain1919) | https://freesound.org/people/thetrain1919/sounds/182738/ | CC0 | Ambience kerumunan; buat variasi sepi, normal, ramai dan padat |
| S31 | Freesound, footsteps on concrete (NachtmahrTV) | https://freesound.org/people/NachtmahrTV/sounds/553226/ | CC0 | Footsteps peron, trotoar dan gerbong |
| S32 | Freesound, two trains and a level crossing (soundofsong) | https://freesound.org/people/soundofsong/sounds/641665/ | CC0 | Kandidat ambience/bell/horn; bukan alarm lokal yang akurat, hindari potongan pengumuman pihak lain |
| S33 | Freesound, TRNDiesl Train Passing By (designerschoice/Nicholas Judy) | https://freesound.org/people/designerschoice/sounds/811060/ | CC BY 4.0 | Referensi sound rail clack/bell; diesel bukan KRL; atribusi wajib jika dipakai |
| S34 | Freesound, PassingMotorCycle02 (Pingel) | https://freesound.org/people/Pingel/sounds/3187/ | CC0 | Audio motor lewat; bukan rekaman spesifik Jakarta |
| S35 | Lucide icons | https://lucide.dev/license | ISC dan MIT pada ikon turunan tertentu | Camera, audio, settings, pause, controls, map; simpan notices |
| S36 | Inter font | https://rsms.me/inter/ | SIL OFL 1.1 | Font UI self-hosted, sertakan lisensi |
| S37 | Geofabrik public Java OSM extract | https://download.geofabrik.de/asia/indonesia/java/ | OSM ODbL dengan kewajiban atribusi dan database turunan | Geometri rel, stasiun, jalan, bangunan, crossing; PBF, crop build-time, bukan download oleh pemain |
| S38 | KAI Commuter, jadwal | https://kip.kci.id/info-publik | Hak penggunaan dan redistribusi belum terdokumentasi | Dikecualikan. Gunakan jadwal sintetis berlabel |
| S39 | KAI Commuter, peta jaringan publik | https://www.kci.id/files/download/annual_report/AR%20KCI%2019082024%20LR%20-%20LK%20under%2010MB.pdf#page=70 | Hak penggunaan dan redistribusi belum terdokumentasi | Dikecualikan. Gambar peta orisinal dari geometri berizin |
| S40 | Wikimedia Commons, foto KRL (Andra Radithya) | https://commons.wikimedia.org/wiki/File:KRL_Commuter_Line_yang_merupakan_kereta_api_komuter_di_wilayah_Jabodetabek.jpg | CC BY-SA 4.0 | Referensi observasi, patuhi atribusi dan share-alike bila memakai/mengadaptasi foto; jangan menjadikannya tekstur identik |
| S41 | Sketchfab, KRL Commuter Line JR 205 (raunicilo18) | https://sketchfab.com/3d-models/krl-commuter-line-jr-205-42a0349e6eec4864ba7bffe8ee20d144 | Hak redistribusi belum terverifikasi | Dikecualikan. Produksi model fiktif orisinal |
| S42 | 3D Warehouse, KRL JR 205 TC (Affandi F.) | https://embed-3dwarehouse-classic.sketchup.com/model/674c11d8-78e4-4468-825e-557244145939/KRL-JR-205-TC | Hak redistribusi belum terverifikasi | Dikecualikan. Produksi model fiktif orisinal |
| S43 | 3D Warehouse, Indo KRL Tokyo Metro 6000 | https://3dwarehouse.sketchup.com/model/4209f1b4-83f2-49b5-98ea-d803329cc075/Indonesian-Commuter-line-KRL-Tokyo-Metro-6000-Series | Hak redistribusi belum terverifikasi | Dikecualikan. Produksi model fiktif orisinal |

Tidak semua paket gratis memiliki seluruh isi gratis. Cek halaman download, license file, asal file dan syarat web distribution untuk setiap aset aktual. Jangan mengandalkan kata 'free' semata. Pada Freesound, sebagian unduhan membutuhkan akun developer; jangan membuat akun atau mengunduh melalui jalur yang tidak diizinkan. Sampel audio dari berbagai negara merupakan bahan sound design generik, bukan bukti keaslian audio KRL Indonesia.

## 3. Inventaris kategori aset wajib dan gap

Setiap baris mewakili paket kebutuhan. Setelah menentukan semua rute dan jenis kereta aktual, pecah paket menjadi baris per model/suara/stasiun dan per varian, lalu isi jumlah aktual, filename serta hash. Target jumlah di bawah adalah anggaran awal, bukan file yang sudah tersedia.

| ID | Kategori / aset | Sumber kandidat | Status | Pekerjaan sebelum coding |
|---|---|---|---|---|
| TR-01 | Model kepala rangkaian KRL per keluarga fiktif | Produksi orisinal | CREATE | Buat kabin, badan, bogie dan detail eksterior dalam satu paket tiap keluarga fiktif |
| TR-02 | Gerbong tengah dan akhir kompatibel tiap keluarga | S01 sebagai inspirasi generic | CREATE | Model modular original dan variasi per jenis car |
| TR-03 | Interior gerbong: kursi, aisle, handrail, grab handle, pintu, jendela, lantai, panel | Blender original, S20/S21 untuk material | CREATE | Interior lengkap dan dapat terlihat dari luar |
| TR-04 | Kabin masinis: panel permainan, kursi, kaca, wiper, instrumen visual | Blender original | CREATE | Desain original dan simplified gameplay; bukan panel resmi yang disalin |
| TR-05 | Detail bogie, roda, coupler, pantograf dekoratif | Blender original | CREATE | Pisahkan pivot, rigid mesh, material; tidak memodelkan sistem operasional sebenarnya |
| TR-06 | Set formasi dan varian livery independen | Blender original | CREATE | Data unit, panjang, pintu, aset original tanpa logo resmi tanpa izin |
| TR-07 | Pintu kiri/kanan, lampu, animasi roda dan indikator | Blender original | CREATE | Node/clip konsisten dan event marker |
| TR-08 | Slot duduk, berdiri, waypoint interior dan area pintu per gerbong | Buat metadata internal | CREATE | Seat/standing slot, car capacity, door side; non-overlapping dan bisa divalidasi |
| ST-01 | Peron datar modular, edging, safety line, bangku/kanopi | S11 | ADAPT | Ubah bentuk dan skala untuk setiap tipe stasiun Indonesia |
| ST-02 | Semua stasiun publik pada dataset lintas | S37–39 + observasi berizin | CREATE | Inventaris per station ID, bangunan/peron/tangga, landmark sesuai sumber; prefab generik untuk non-landmark |
| ST-03 | Stasiun besar dan transit (mis. Manggarai, Tanah Abang, Jakarta Kota) | S37–39 | CREATE | Model original prioritas detail, audit bentuk publik |
| ST-04 | Papan nama stasiun, display, info arah dan signage | S35/S36 + grafis sendiri | CREATE | Template papan original, data nama otomatis, tanpa menyalin branding |
| ST-05 | Props stasiun (tiang, pintu, tempat sampah, pagar, kursi, tangga, vending generik) | S03, S11 | ADAPT | Cari atau buat modular props dan LOD |
| ST-06 | Area dipo permainan dan terminus | S37 dan desain orisinal | CREATE | Buat visual dipo dari geografi berizin dan skenario persiapan sintetis |
| RL-01 | Rel lurus, kurva dan ballast | S12, S21 | ADAPT | Rel prosedural dari geometrical track graph; modular base generik perlu penyesuaian skala |
| RL-02 | Percabangan, elevasi/jembatan dan penyangga | S37, Blender original | CREATE | Spline mesh dan modular structures, parameter gameplay |
| RL-03 | Buffer stop dan end props | S15 | ADAPT | Pastikan cocok dengan skala rel dan tampilan lokal |
| RL-04 | Tiang overhead line, kabel, pagar, signage/sinyal virtual | Blender original + S21 | CREATE | Props dekoratif dan variasi virtual original, bukan data interlocking asli |
| RL-05 | Terrain, elevasi, ground plane, material ballast | S37, S21 | ADAPT/DATA | Perlu kandidat sumber elevasi berizin bila dipakai; placeholder elevasi datar harus ditandai simulasi |
| CITY-01 | Jalan, gang, marka, trotoar, persimpangan | S03, S18, S19, S37 | ADAPT | Jalan prosedural berdasarkan data lane/road, style Indonesia |
| CITY-02 | Rumah, ruko, kios, pagar tembok dan fasad permukiman Indonesia | S03 generik, Blender original | CREATE | Kit modular lokal minimal beberapa tipe fasad dan atap; jangan menyalin signage merek |
| CITY-03 | Gedung tinggi, kantor, apartemen | S03 | ADAPT | Variasi bentuk perkotaan, atlas material |
| CITY-04 | Lampu jalan, traffic light virtual, tiang, halte dan props umum | S03 | ADAPT | Modifikasi bentuk dan pivot |
| CITY-05 | Pohon, semak, rumput, batu | S04, S05 | ADAPT | Variasi vegetasi tropis; mesh & billboard LOD |
| CITY-06 | Jembatan jalan, jalur layang, underpass, tanggul visual | S37, Blender original | CREATE | Modular environment sesuai data publik |
| CITY-07 | Mobil (sedan, hatchback, MPV, van) dan bus | S01, S02 | ADAPT | Varian kategori kendaraan, roda terpisah, penumpang/pengemudi generik |
| CITY-08 | Motor jalan (skuter, motor bebek, motor sport) | S16, S17 | ADAPT | Decimate, rig roda/pivot kemudi; buat motor bebek/skuter lokal original jika kandidat kurang |
| CROSS-01 | Palang, housing, lampu dan warning post | Desain orisinal, S13 dan S14 sebagai referensi mekanisme | CREATE | Buat dua varian palang dengan pivot dan klip animasi |
| CROSS-02 | Aspal crossing dan marka virtual, antrean area | S18, S19, S37 | ADAPT | Prop dan boundary road graph; state game-only |
| NPC-01 | Penumpang pria/wanita dengan pakaian kasual/kerja | S06–S09 | ADAPT | Pilih subset, variasi warna/penampilan lokal nonstereotip, LOD |
| NPC-02 | Model duduk di interior | S09, S10 | ADAPT | Sit pose, seat slot, kaki sesuai posisi kursi |
| NPC-03 | Model berdiri, pegangan, menunggu | S06, S09, S10 | ADAPT | Idle/standing pose, grip pose original bila tidak tersedia |
| NPC-04 | Boarding/alighting dan jalan kaki | S06, S10 | ADAPT | Retarget walk, stop, queue, masuk peron, transition animation |
| NPC-05 | Pengendara motor dan pengemudi mobil | S06, S09 | ADAPT | Pose duduk kendaraan, helmet generik original |
| NPC-06 | Crowd silhouette/billboard dan low-detail impostor | Turunan model S06–09 yang disetujui | CREATE | Buat LOD mesh/impostor, atur seating/standing visual density |
| MAT-01 | Aspal dan marka | S18, S19 | FOUND/ADAPT | Bake peta PBR sesuai tier, marka buatan sendiri |
| MAT-02 | Beton peron, dinding, pilar, paving | S20, S21 | ADAPT | Material tileable, 512–2048 px sesuai kebutuhan |
| MAT-03 | Logam cat, stainless steel, karet, rel, kaca transparan | S21 dan material original | CREATE | Pilih aset spesifik atau material prosedural, roughness/normal dan transparansi |
| MAT-04 | Kursi, tekstur lantai kereta dan plastik interior | S21 dan material original | CREATE | Buat set atlas interior per keluarga, tanpa logo pihak lain |
| MAT-05 | Ballast, tanah, rumput, atap, tembok lokal | S21 | ADAPT | Pilih file spesifik dan optimasi |
| LIGHT-01 | HDRI langit, pencahayaan siang/pagi | S22, S23 | FOUND/ADAPT | Environment reflection/lighting, jangan jadikan foto lingkungan asing sebagai backplate autentik |
| LIGHT-02 | Lampu kereta, stasiun dan indikator visual | Original shader/material | CREATE | Emissive, bake/lighting generik sesuai tier |
| AUD-01 | Loop traksi kereta, accel/decel | Produksi orisinal, S24–S26 sebagai kandidat bahan generik berizin | CREATE | Buat loop dan varian traksi tiap keluarga |
| AUD-02 | Rel/rattle/rolling, angin, rem, pass-by | Produksi orisinal, S25/S26/S33 sebagai kandidat bahan generik berizin | CREATE | Buat variasi nonmusik dan normalisasi level |
| AUD-03 | Klakson/air horn generik per keluarga | Produksi orisinal | CREATE | Buat atau rekam klakson untuk keluarga rangkaian fiktif |
| AUD-04 | Pintu buka dan tutup | Produksi orisinal, S27 dan S28 sebagai kandidat bahan generik berizin | CREATE | Buat efek pintu kiri/kanan dan sesuaikan durasi dengan animasi |
| AUD-05 | Chime pintu dan peringatan nonmusik | Original sound design | CREATE | Efek original, bukan melodi khas pihak lain |
| AUD-06 | Crowd peron dan gerbong: sepi, normal, ramai, padat | S30 | ADAPT | Buat ambience looping/variasi; tidak menggunakan dialog pribadi teridentifikasi |
| AUD-07 | Langkah kaki naik/turun dan peron | S31 | FOUND/ADAPT | Potong one-shots, random pitch kecil |
| AUD-08 | Ambience stasiun dan jalan | S29, S34 | ADAPT | Layer keramaian dan lalu lintas; original bila tidak tersedia |
| AUD-09 | Suara alarm palang berbeda | S32/S33 hanya referensi bahan generik | CREATE | Buat efek nonmusik asli per varian palang permainan |
| AUD-10 | Pengumuman kedatangan, tujuan, stasiun berikutnya (Bahasa Indonesia) | Voice-over original berizin/TTS berlisensi | CREATE | Rekam narasi asli untuk seluruh nama stasiun dari dataset; teks/subtitle, tanpa menyalin rekaman pengumuman asli |
| AUD-11 | UI click, notifikasi, tombol dan ambience kabin | Original sound design | CREATE | Efek sederhana, tidak memerlukan musik |
| AUD-12 | Mesin mobil/motor, lalu lintas bergerak dan idle | S34 untuk motor, suara original mobil | ADAPT/CREATE | Varian motor/mobil idle & pass-by |
| UI-01 | Logo Lintas KRL, cover, ikon kamera, minimap dan button design | S35 untuk ikon, artwork original | CREATE | Identitas independen, UI responsive |
| UI-02 | Font HUD (angka tabular, label), menu | S36 | FOUND | Self-host WOFF2 dan lisensi |
| UI-03 | Route map vector dan label | S37, gaya visual orisinal | DATA/CREATE | Gambar skema jaringan dan label dari geometri yang boleh didistribusikan |
| DATA-01 | Seluruh graph rel, node, edge, koordinat stasiun dan area peron | S37, ekstrak OSM atau sumber setara yang hak distribusinya terverifikasi | DATA | Potong dan bersihkan ekstrak koridor saat build, periksa kontinuitas dan sertakan atribusi |
| DATA-02 | Seluruh trip, stop times, kalender, tujuan, nomor perjalanan | Konfigurasi jadwal sintetis proyek | CREATE | Gunakan nomor internal dan graf yang boleh didistribusikan. Validasi pola berhenti, durasi dan kalender. Tandai paket `scheduleSourceClass: synthetic` dan tampilkan **Jadwal simulasi (sintetis)** |
| DATA-03 | Road graph, trotoar, bangunan, crossing | S37 | DATA | Geometri publik, spatial validation, ODbL |
| DATA-04 | Katalog armada, konfigurasi formasi, kapasitas dan performa | Konfigurasi rangkaian fiktif proyek | CREATE | Tandai parameter sintetis dan validasi kecocokan formasi dengan lintas serta peron |
| DATA-05 | Demand per stasiun/jam, tujuan dan distribusi per gerbong | Model sintetis original | CREATE | Preset sepi–ramai, arah, kapasitas tiap car, seed deterministik |
| DATA-06 | Manifest assets, route packs, license register dan checksums | Tim build | CREATE | Seluruh file terversi, schema validated |

## 4. Urutan kerja pengadaan sebelum coding

1. Tetapkan daftar stasiun dan rute dari geometri yang boleh didistribusikan, lalu tentukan rangkaian fiktif dan formasi yang cocok. Beri setiap kebutuhan file satu asset ID.
2. Peroleh aset FOUND/ADAPT melalui halaman sumber. Simpan master file dan bukti lisensi jika diizinkan. Jangan membeli aset tanpa persetujuan.
3. Produksi aset CREATE di Blender atau perangkat lunak material/audio. Siapkan brief per keluarga kereta dan stasiun.
4. Produksi aset khas dan identitas orisinal sesuai register.
5. Olah geometri dari sumber yang boleh didistribusikan. Buat jadwal dan demand sintetis beserta provenance dan klasifikasi.
6. Audit material, model dan audio. Buang aset duplikat, berlogo pihak lain tanpa izin, malware atau script tersemat.
7. Bake dan export runtime optimized assets. Uji model di viewer/benchmark terisolasi. Ini merupakan pekerjaan aset, bukan implementasi gameplay.
8. Cek setiap baris daftar wajib memiliki file READY dan semua route packs ditandatangani reviewer. Jangan membuka backlog KRL-001 jika ASSET-004 belum lulus.
9. Jika kebutuhan aset besarnya tidak memungkinkan, minta persetujuan perubahan lingkup. Tidak mengubah target lintas secara diam-diam.

## 5. Standar file dan budget awal

| Jenis | Master | Runtime web | Persyaratan |
|---|---|---|---|
| KRL | .blend | .glb + .ktx2 | Cab/gerbong modular dengan pivot dan door nodes, LOD0–3, konsisten meter |
| Interior | .blend | .glb | Seat slots, standing slots, aisle, pintu, kaca, culling per car |
| Stasiun | .blend | GLB prefab/chunk | Landmark khusus dan kit generik; bounds/pivot; batch material |
| Rel | .blend/metadata | GLB modul + procedural mesh params | Chainage/curve consistency dan dimensi game tervalidasi |
| Props | .blend | GLB instanced variants | Material atlas, ukuran dan orientasi seragam |
| NPC | .blend/FBX | GLB rig/animations | Joint count bounded, LOD, texture atlas, clips named, retarget |
| Kendaraan | .blend/FBX | GLB | Body/roda/pivot dan LOD, tidak harus high-poly di kejauhan |
| Material | PNG/TIFF/EXR | KTX2 + fallback yang terbukti | 256–2048 px sesuai tier, mipmaps, PBR channel packing |
| HDRI | HDR/EXR | Environment lighting optimal | 1–2K awal, bukan tekstur background lokasi asing |
| Audio | WAV/FLAC | Ogg/Opus atau AAC fallback sesuai hasil uji | Mono untuk positional, stereo ambience, trim, loop seamless |
| Announcement | WAV/TTS legal | Audio clip per stasiun + JSON subtitle | Nama stasiun tepat, tanpa musik resmi |
| Font/icons | OFL/ISC/MIT sources | WOFF2, ikon SVG/library | Self-host, license notices, tidak melacak pengguna |
| Data | PBF/GeoJSON/GeoPackage/PDF jadwal yang diizinkan | JSON/bin static + manifest hash | CRS, waktu layanan, version/provenance, validasi |

Budget model awal untuk benchmark (estimasi, bukan ukuran file yang telah diuji):
- Kereta satu car: high 15k–40k triangles, medium 5k–15k, low 1k–5k. Interior/cab terpisah dan dimuat sesuai jarak.
- Mobil NPC: high 3k–10k, medium 1k–3k, low 300–1.000 tris.
- Motor NPC: high 3k–8k, low 300–1.000 tris.
- Karakter: high 5k–13k, med 1k–4k, low 200–800 atau impostor. Batasi jumlah karakter dekat.
- Objek modular kecil: low 50–500, pilih detail high hanya pada objek dekat.
- Gunakan target scene-wide budget di PRD. Angka per aset tidak mengesampingkan target draw calls, triangle count, texture memory dan benchmark perangkat.

Contoh penamaan:
```
runtime-assets/
  trains/<family>/<unit>/body_lod0.glb
  trains/<family>/<unit>/interior_lod1.glb
  trains/<family>/<unit>/occupancy-slots.json
  stations/<station-id>/platform_lod0.glb
  rail/track/track-module_lod1.glb
  crossings/<variant>/barrier_lod1.glb
  npcs/<character-id>/standing_lod1.glb
  vehicles/<vehicle-id>/body_lod2.glb
  textures/materials/asphalt_01.ktx2
  audio/crowd/interior_sparse.ogg
  audio/crowd/interior_dense.ogg
  audio/announcements/<station-id>.ogg
  ui/fonts/inter.woff2
  data/<dataset-hash>/manifest.json
```

## 6. Manifest dan audit lisensi

Contoh record awal kandidat (bukan file yang telah diunduh):

```json
{
  "assetId": "rail-track-straight-base",
  "category": "rail",
  "sourceUrl": "https://tevy.dev/models/rail-track-straight",
  "reportedLicense": "CC0-1.0",
  "status": "ADAPT",
  "approved": false,
  "localFile": null,
  "sha256": null,
  "requiredLods": [0, 1, 2],
  "needsAdaptation": true,
  "licenseProofPath": null,
  "notes": "Base rel generik; sesuaikan dengan geometri dan skala simulasi."
}
```

Setelah file benar-benar diterima, isi author, sourceDate, exact license text/path, permission evidence, download date, file size, MIME, geometry stats, animation metadata, texture data, source hash, runtime derivatives dan hasil QA. Aset yang memiliki hak terbatas harus ditolak dari runtime pack sampai izin jelas.

Gunakan ID kategori di atas pada [register per lintas dan audit sumber](ASSET_REGISTER_LINTAS_KRL_V1.md). Tambahkan baris aktual per stasiun, unit kereta, model kendaraan, suara pengumuman dan varian aset setelah daftar dataset selesai. Status READY memerlukan file yang diperoleh, bukti lisensi untuk file tersebut, serta hasil QA.

## 7. Asset & Data Gate, checklist wajib

- [ ] Seluruh rute, stop, cabang dan trip yang dirilis telah divalidasi terhadap graf berizin. Jadwal sintetis memiliki metadata dan label **Jadwal simulasi (sintetis)**.
- [ ] Seluruh model KRL untuk rilis dibuat orisinal, termasuk interior, pintu, kabin dan slot penumpang.
- [ ] Semua stasiun/peron, lingkungan, rel, crossing, props, kendaraan, karakter dan animasi cakupan rilis tersedia.
- [ ] Efek suara dan pengumuman orisinal tersedia. Komponen generik, termasuk bahan crowd yang digunakan, memiliki bukti hak distribusi.
- [ ] Semua file source/runtime valid; provenance/lisensi dan checksum diisi.
- [ ] Aset telah diuji pada viewer untuk GLB parsing, pivot, dimensi, animasi, tekstur, transparansi dan LOD.
- [ ] Aset crowd mendukung gerbong sepi/ramai/penuh dan okupansi per car tanpa mempertahankan semua mesh setiap saat.
- [ ] Paket low/medium/high telah melalui benchmark terisolasi; aset yang berat telah dikurangi.
- [ ] Semua aset distribusi web terbukti legal; aturan ODbL, CC BY, OFL dan ISC/MIT diterapkan sesuai masing-masing.
- [ ] Tidak ada aset wajib berstatus FOUND, ADAPT, CREATE, DATA atau REVIEW.
- [ ] Komponen PRD dan backlog ASSET-004 telah disetujui.

Asset & Data Gate masih terbuka. Katalog mencatat 43 sumber atau referensi dan register memetakan kebutuhan lima lintas. Lengkapi aset orisinal, bukti hak distribusi, paket geometri dan jadwal sintetis sebelum penilaian gate.

## 8. Referensi lisensi

- Poly Haven license: https://polyhaven.com/license
- OpenStreetMap copyright dan ODbL: https://www.openstreetmap.org/copyright
- CC0: https://creativecommons.org/publicdomain/zero/1.0/
- CC BY 4.0: https://creativecommons.org/licenses/by/4.0/
- CC BY-SA 4.0: https://creativecommons.org/licenses/by-sa/4.0/
- Lisensi font Inter: https://rsms.me/inter/
- Lucide license: https://lucide.dev/license

Catatan: informasi lisensi katalog mencerminkan keterangan pada halaman publik saat pencarian. Pemilik hak dan izin setiap aset aktual wajib diverifikasi lagi setelah file diperoleh.
