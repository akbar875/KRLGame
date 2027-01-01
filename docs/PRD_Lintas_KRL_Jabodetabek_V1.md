# PRODUCT REQUIREMENTS DOCUMENT (PRD)
# LINTAS KRL: JABODETABEK RAIL SIMULATOR

| Informasi | Keterangan |
|---|---|
| Versi | 1.2 |
| Tanggal | 29 Desember 2026 |
| Status | Draft pengembangan |
| Platform | Web browser, desktop, tablet dan mobile |
| Genre | Single-player 3D commuter train simulator, anonymous play |
| Wilayah | Jaringan KRL Jabodetabek |
| Nama produk | Lintas KRL (nama sementara) |
| Bahasa | Indonesia |

---

## 1. Ringkasan produk

Lintas KRL adalah simulator masinis berbasis web yang memungkinkan pemain mengoperasikan rangkaian kereta rel listrik pada jaringan Jabodetabek. Pemain memilih lintas, titik awal, perjalanan terjadwal dan rangkaian KRL, kemudian mengoperasikan kereta hingga tujuan akhir dengan memperhatikan ketepatan waktu, pemberhentian, pertukaran penumpang, batas kecepatan simulasi, persinyalan dan lalu lintas kereta lain.

Dunia dibangun dari geometri rel, posisi stasiun, jalan, bangunan dan perlintasan di Jabodetabek yang hak distribusinya telah diverifikasi. Dunia memiliki NPC kereta, penumpang, pejalan kaki, mobil dan motor yang bergerak. Pemain dapat berpindah antara empat mode kamera.

**Lintas KRL adalah proyek independen yang tidak memiliki izin dari PT Kereta Api Indonesia (KAI) maupun KAI Commuter.** Untuk V1, gunakan identitas, model kereta dan stasiun, livery, papan nama, UI, efek suara dan pengumuman orisinal. Keluarkan logo, livery, peta, foto, rekaman, jadwal dan materi resmi KAI dan KAI Commuter. Paket awal menggunakan geografi yang boleh didistribusikan dan jadwal buatan proyek berlabel **Jadwal simulasi (sintetis)**.

**Gunakan hanya aset dan data buatan proyek atau sumber eksternal gratis dengan lisensi publik yang sudah mengizinkan penggunaan dan redistribusi di web dan repositori publik.** Pengadaan tidak mencakup pengajuan izin, permohonan arsip, atau menghubungi pihak mana pun untuk mendapatkan persetujuan. Jika sumber mensyaratkan izin tambahan, berbayar, atau lisensinya tidak jelas, pilih pengganti gratis atau buat sendiri. Catat sumber, lisensi dan atribusi. Utamakan alat dan layanan gratis jika memenuhi kebutuhan proyek.

Game dapat langsung dimainkan melalui browser tanpa instalasi, login, registrasi, nama pemain atau akun. Seluruh state permainan hanya berada dalam memori selama halaman terbuka dan tidak dipersistenkan. Rendering menyesuaikan kemampuan perangkat dan tidak memuat seluruh jaringan sekaligus. Dunia disusun dalam paket geospasial dan chunk sehingga perangkat hanya merender bagian relevan di sekitar sudut pandang dan perjalanan aktif.

Referensi pengalaman adalah NYELIP! dari INSYNTIVE, khususnya konsep game kendaraan 3D bertema lokasi Indonesia yang mudah diakses melalui browser. Identitas visual, model 3D, HUD, aset, audio, kode, kontrol serta aturan permainan Lintas KRL dibuat sendiri. Produk tidak menyalin game atau aset referensi.

## 2. Tujuan produk

- Menghadirkan pengalaman mengemudi KRL yang menyenangkan dan terasa sesuai konteks perjalanan di Jabodetabek.
- Membuat jaringan stasiun dan percabangan dari data geografis yang boleh didistribusikan, serta urutan perjalanan dari jadwal simulasi yang divalidasi terhadap jaringan.
- Menyediakan dunia 3D yang hidup tanpa mengorbankan performa perangkat kelas rendah.
- Menyediakan kontrol intuitif di desktop, tablet dan ponsel landscape.
- Memisahkan engine simulasi, rendering, data jaringan dan UI agar penambahan lintas, rangkaian dan jadwal mudah dilakukan tanpa menulis ulang gameplay.
- Memiliki pipeline aset, data, pengujian, keamanan, deployment dan pemeliharaan yang dapat dilanjutkan oleh tim pengembang.

Game adalah simulasi hiburan independen. Aturan dan persinyalan di dalamnya merupakan model gameplay yang disederhanakan, bukan perangkat kontrol perkeretaapian atau panduan pengoperasian kereta sungguhan.

## 3. Target pengguna

- Penggemar KRL dan kereta api Indonesia.
- Pemain simulator kendaraan yang menyukai perjalanan realistis.
- Pengguna web kasual yang ingin bermain tanpa mengunduh aplikasi.
- Pemain perangkat mobile, tablet dan desktop.

### 3.1 User stories utama

| ID | User story |
|---|---|
| US-01 | Sebagai pemain, saya ingin memilih lintas dan asal perjalanan yang valid. |
| US-02 | Saya ingin memilih perjalanan, melihat jam dan stasiun pemberhentian, serta mengetahui jika jadwalnya sintetis. |
| US-03 | Saya ingin memilih model dan formasi rangkaian KRL yang kompatibel. |
| US-04 | Saya ingin mengoperasikan kereta dari dipo atau ujung lintas menuju stasiun tujuan. |
| US-05 | Saya ingin berhenti, membuka pintu, menaikkan dan menurunkan penumpang, lalu melanjutkan perjalanan. |
| US-06 | Saya ingin melihat KRL AI, lalu lintas jalan dan aktivitas stasiun seperti lingkungan perkotaan. |
| US-07 | Saya ingin berpindah kamera selama perjalanan tanpa kehilangan kendali. |
| US-08 | Saya ingin memilih kualitas grafis agar game tetap lancar di perangkat saya. |
| US-09 | Saya ingin langsung bermain tanpa registrasi, login, identitas atau penyimpanan progres. |
| US-11 | Saya ingin melihat kondisi gerbong berubah sesuai jumlah penumpang aktual dalam simulasi, termasuk gerbong sepi, ramai dan penuh. |
| US-10 | Saya ingin melihat evaluasi ketepatan waktu, kenyamanan dan disiplin perjalanan. |

## 4. Lingkup produk

### 4.1 Cakupan akhir versi pertama

- Lima lintas pada §5.1, dengan geometri yang boleh didistribusikan serta skenario dan jadwal tervalidasi. Jadwal sintetis berlabel memenuhi cakupan jadwal V1.
- Pemilihan titik awal berupa ujung layanan atau dipo yang tersedia pada skenario.
- Pilihan rangkaian berbeda, masing-masing memiliki konfigurasi visual dan dinamika permainan sendiri.
- Sistem jadwal, perhentian stasiun, pintu, penumpang, sinyal dan perlintasan sebidang.
- Dunia 3D berbasis geografi publik dan simulasi lalu lintas sekitar.
- Empat kamera dan tiga preset grafis.
- Dukungan keyboard, mouse, touch dan layar landscape.
- Laporan hasil perjalanan sementara di layar, tanpa menyimpan riwayat atau progres.
- Jumlah, posisi visual dan ambience penumpang dihitung per gerbong selama sesi.
- Pengadaan, pembuatan, verifikasi dan optimalisasi seluruh aset cakupan rilis sebelum pengembangan gameplay.

### 4.2 Di luar cakupan V1

Multiplayer, intervensi pada sistem KRL sungguhan, streaming kamera asli, kontrol fasilitas operasional nyata, pembelian kereta, ekonomi kompleks dan peta negara lain tidak diperlukan. Login, registrasi, akun, profil, database pemain, leaderboard, cloud save, autosave, resume lintas tab dan riwayat perjalanan berada di luar cakupan. Tidak direncanakan sebagai fitur lanjutan kecuali pengguna secara eksplisit mengganti kebutuhan ini.

Single-player berjalan sepenuhnya di browser. Hosting hanya menyajikan file publik statis (HTML, JavaScript, aset dan dataset). Tidak ada server gameplay, basis data pemain atau identitas. Koneksi diperlukan untuk mengambil aset yang belum tersedia; permainan yang sedang berlangsung tidak bergantung pada server simulasi.

## 5. Cakupan lintas dan dunia

### 5.1 Katalog lintas

Katalog awal memakai nama geografis dan struktur jaringan yang dapat diverifikasi dari sumber yang boleh didistribusikan. Validasi terminus, arah dan urutan stasiun terhadap graf rel. Pola berhenti dan jam pada paket sintetis ditetapkan sebagai skenario gim. Peta dalam gim digambar dari data geografis tersebut dengan gaya visual orisinal.

| Kode internal | Lintas | Cakupan geografis utama |
|---|---|---|
| B | Bogor | Jakarta Kota, Manggarai, Depok, Citayam, Bogor; cabang Nambo |
| C | Cikarang | Cikarang, Bekasi, Jatinegara, Manggarai, Tanah Abang, Duri, Angke, Kampung Bandan; jalur lingkar melalui Pasar Senen |
| R | Rangkasbitung | Tanah Abang, Serpong, Parung Panjang, Maja, Rangkasbitung |
| T | Tangerang | Duri hingga Tangerang |
| TP | Tanjung Priok | Jakarta Kota hingga Tanjung Priok |

Tabel merupakan ikhtisar lintas, bukan daftar pemberhentian lengkap atau jaminan seluruh pola berhenti identik. Nomor perjalanan menentukan itinerary yang sebenarnya di dalam simulasi. Commuter Line Merak dan kereta bandara tidak menjadi layanan pemain V1.

### 5.2 Titik awal

- Start dari ujung lintas mengikuti terminus yang tervalidasi pada graf dan perjalanan yang tersedia pada paket skenario untuk arah tersebut.
- Start dari dipo: pemain memulai di area dipo versi game, menyelesaikan persiapan sederhana dan melanjutkan menuju layanan yang dipilih jika tersedia.
- Depok, Bogor dan Bukit Duri adalah kandidat skenario dipo berdasarkan geometri dari sumber yang boleh didistribusikan.
- Buat perjalanan persiapan dipo dengan waktu dan geometri yang digeneralisasi. Tampilkan label **Jadwal simulasi (sintetis)** untuk perjalanan tersebut.
- Jika pilihan tidak kompatibel dengan lintas, waktu, formasi atau paket dunia, UI menonaktifkan pilihan beserta alasan singkat.
- Arah perjalanan, titik balik dan stasiun tujuan mengikuti trip terpilih. Tidak ada pemindahan instan antarlintas yang tidak terhubung.

### 5.3 Model dunia

Dunia harus mempertahankan posisi geografis relatif, urutan stasiun, arah rel, percabangan, tikungan, jarak perjalanan, jalan dan bentuk lingkungan yang didukung sumber dengan hak distribusi terverifikasi.

Lapisan:
1. Rel utama dan jalur percabangan sebagai track graph.
2. Stasiun, peron, atap, papan nama dan bangunan publik.
3. Permukaan tanah, elevasi yang tersedia, jembatan, jalur layang dan terowongan bila relevan.
4. Jaringan jalan, trotoar, perlintasan sebidang yang terverifikasi.
5. Gedung, rumah, pertokoan, pepohonan dan landmark publik dengan representasi orisinal. Komponen generik pihak ketiga dapat digunakan sesuai §13.4.
6. Infrastruktur visual generik seperti tiang, pagar, overhead line, kabel dan lampu.
7. Entitas bergerak: kereta AI, penumpang, pejalan kaki, mobil dan motor.

Gunakan bentuk lingkungan semi-realistis pada preset rendah dan sedang, serta material PBR, pencahayaan dan detail lebih tinggi pada preset tinggi. Tidak perlu membuat setiap rumah unik atau menyalin foto jalan tanpa izin. Bangunan generik dibuat dari aturan prosedural dan metadata geospasial. Stasiun penting memperoleh aset khusus dengan tingkat akurasi yang dicatat.

### 5.4 Peta interaktif dalam game

- Menampilkan seluruh lintas yang tersedia dalam paket data.
- Menampilkan stasiun berurutan, arah perjalanan dan koneksi lintas.
- Menyorot posisi pemain, stasiun berikutnya, progres dan stasiun yang sudah dilewati.
- Pemain dapat membuka minimap atau peta penuh tanpa menggandakan proses render 3D.
- Peta menggunakan polyline geografis yang disederhanakan untuk UI; graf rel simulasi tetap memakai data presisi lebih tinggi.
- Label diperbarui ketika dataset berubah.

## 6. Alur penggunaan

### 6.1 Menu awal

1. Pemain membuka website dan langsung dapat menekan Mulai Perjalanan tanpa input nama atau identitas.
2. Sistem melakukan pemeriksaan kemampuan GPU, WebGL2, layar dan memori berdasarkan sinyal yang tersedia.
3. Sistem merekomendasikan preset grafis; pemain dapat mengubahnya.
4. Pemain memilih Mulai Perjalanan, Cara Bermain atau Pengaturan.
5. Pemain masuk ke pemilihan lintas.

### 6.2 Konfigurasi sesi

1. Pilih lintas melalui peta atau daftar kartu.
2. Pilih arah dan asal yang diizinkan, terminus atau dipo.
3. Pilih tanggal dalam kalender skenario dan nomor perjalanan dari paket jadwal.
4. Pilih rangkaian serta formasi kompatibel.
5. Lihat ringkasan perjalanan, stasiun pemberhentian, durasi, jam keberangkatan, tujuan dan label jadwal sintetis bila berlaku.
6. Pilih preset grafis dan kamera awal.
7. Muat paket lintas dan model kereta, dengan progres dan tombol batal.
8. Mulai sesi setelah chunk awal, track graph, sinyal simulasi dan aset penting siap.

### 6.3 Siklus gameplay

Persiapan simulasi → menunggu waktu keberangkatan → perjalanan antarstasiun → mendekati peron → berhenti tepat → buka pintu → penumpang turun dan naik → tutup pintu → tunggu keberangkatan valid → perjalanan selanjutnya → terminus → hasil perjalanan.

Kereta AI bergerak bersamaan mengikuti waktu sesi. Pemain tidak otomatis diteleportasi jika terlambat. Simulasi mencatat keterlambatan dan menyesuaikan konflik antarkereta secara aman.

## 7. Functional requirements

Prioritas: P0 wajib pada vertical slice/MVP; P1 wajib sebelum peluncuran cakupan lengkap; P2 peningkatan opsional. Semua kebutuhan inti pengguna masuk P0 atau P1.

### FR-01 Pemilihan lintas dan skenario (P0)

- Katalog alur perjalanan bersumber dari data jaringan, bukan array UI yang di-hardcode.
- Menampilkan lintas, tujuan, arah, ketersediaan paket dan status dataset.
- Mendukung pemilihan ujung lintas dan keberangkatan dipo yang tervalidasi.
- Menampilkan hanya trip sesuai hari layanan dan arah.
- Input dipertahankan ketika pemain kembali ke langkah sebelumnya.

Kriteria penerimaan: pemain tidak dapat memulai trip dengan asal yang salah atau data belum tersedia; semua stasiun trip ditampilkan sesuai urutan dataset.

### FR-02 Pemilihan rangkaian KRL (P0/P1)

Pemain memilih rangkaian fiktif dari katalog dengan model, kabin, nama dan livery orisinal. Rancang dari karakteristik umum kereta komuter dan dokumentasikan parameter gameplay sintetis, termasuk panjang, kapasitas dan formasi.

Setiap TrainDefinition memiliki:
- ID, nama produk dalam game, era, data sumber dan status verifikasi.
- Formasi tersedia, misalnya 8, 10 atau 12 kereta hanya bila cocok dengan rute, peron dan data.
- Panjang tiap kereta, posisi bogie, sambungan, offset pintu dan konfigurasi kabin.
- Percepatan, kurva perlambatan dan respons kendali permainan.
- Model eksterior, interior kabin, LOD, tekstur, animasi pintu dan audio set khusus.

Pada layar seleksi tersedia preview 3D yang dapat diputar, informasi formasi dan kompatibilitas. Tampilkan nama rangkaian dalam gim dan identitas visual orisinal.

Kriteria penerimaan: kereta terdiri atas sejumlah unit visual yang tepat, sambungan mengikuti rel, pintu sesuai peron, dan formasi yang tidak cocok tidak dapat dipilih.

### FR-03 Kendali kereta dan simulasi gerak (P0)

Kontrol gameplay meliputi traksi, rem, rem darurat simulasi, klakson, pintu kiri/kanan, kamera, lihat sekeliling dan pause. UI menyediakan speedometer, target batas kecepatan simulasi dan indikator status.

Model fisika ringan menggunakan pergerakan satu dimensi di sepanjang lintasan:
- Posisi berupa track edge dan jarak sepanjang edge (meter).
- Kecepatan dan percepatan memakai satuan SI.
- Kurva traksi/rem per tipe kereta, resistansi sederhana dan pengaruh gradien bila data tersedia.
- Simulasi berjalan pada fixed timestep 30 Hz awal; render menginterpolasi posisi.
- Pose unit kereta dihitung dari jarak pada track spline/polyline.
- Bogie dan coupler memanfaatkan posisi sepanjang rel, bukan rigid-body untuk setiap gerbong.
- Tidak boleh melompat posisi, menembus blok kereta lain atau keluar lintasan akibat frame rate rendah.

Engine tidak mereplikasi kendali internal perangkat kereta sungguhan; label dan parameter yang tidak bersumber adalah simplifikasi permainan.

### FR-04 Jadwal dan kalender layanan (P0)

Jadwal menjadi basis sesi. Selama hak penggunaan dan redistribusi jadwal resmi belum terdokumentasi, sediakan jadwal sintetis untuk lintas yang dirilis.
- Dataset memuat service date, kalender operasi, nomor perjalanan, urutan stop, waktu kedatangan/keberangkatan dan pola lintas.
- Susun jadwal sintetis dari graf yang tervalidasi, durasi tempuh simulasi, dwell dan interval buatan proyek. Gunakan nomor perjalanan internal dan tandai paket dengan `scheduleSourceClass: synthetic`.
- Tampilkan **Jadwal simulasi (sintetis)** pada pemilihan perjalanan, ringkasan pra-sesi dan HUD yang menampilkan jam target. Jadwal berlaku untuk permainan.
- Zona waktu Asia/Jakarta; waktu disimpan sebagai offset dari hari layanan untuk perjalanan melewati tengah malam.
- Jam virtual dimulai sebelum keberangkatan berdasarkan skenario.
- UI menampilkan waktu sekarang, waktu target tiba/berangkat, keterlambatan dan countdown berhenti.
- Jika paket resmi kelak disetujui dan sumber hanya memuat waktu keberangkatan, biarkan waktu kedatangan tidak diketahui. Tandai nilai dwell yang dihitung gim sebagai estimasi simulasi.
- Paket jadwal diberi version ID dan tanggal mulai berlaku. Sesi mengunci versi hingga perjalanan selesai.

Aturan keterlambatan:
- Perjalanan yang terlambat tidak mengubah jadwal referensi.
- Waktu aktual dipertahankan terpisah di memori sesi dan tidak dikirim ke server.
- Kereta AI mengikuti jadwal semula bila dapat berjalan; konflik diselesaikan scheduler simulasi dengan antrean dan propagasi keterlambatan.
- Mode standar berjalan 1× waktu virtual. Pause membekukan seluruh dunia dalam single-player.
- Mode tutorial dapat memiliki kecepatan waktu alternatif, tetapi tidak dicampurkan dengan skor perjalanan standar.

### FR-05 Operasi stasiun dan penumpang (P0)

State machine pemberhentian:

APPROACH → STOPPED → DOORS_OPENING → ALIGHTING/BOARDING → DWELL → DOORS_CLOSING → READY → DEPARTED.

- Sistem mendeteksi zona peron, sisi peron, toleransi berhenti simulasi dan kecepatan nol.
- Pemain hanya dapat membuka pintu ketika keadaan aman di dalam aturan gameplay.
- Pintu sisi salah ditolak dengan umpan balik.
- Penumpang turun terlebih dahulu, lalu antrean naik.
- Model penumpang dihitung per gerbong dan per pintu, bukan sekadar jumlah global satu rangkaian. Permintaan berubah mengikuti profil sintetis stasiun, jam layanan, arah, tujuan NPC, posisi peron dan kapasitas tersedia.
- Waktu pertukaran penumpang mencocokkan dwell target selama memungkinkan. Jika waktu terlalu singkat atau penumpang terlalu banyak, proses dapat terlambat.
- Pintu tidak dapat menyelesaikan penutupan saat animasi penumpang melintasi area yang ditetapkan; model ini disederhanakan.
- Berangkat setelah pintu tertutup dan waktu/izin simulasi memenuhi syarat.
- Aktivitas tidak berhenti karena pemain memindahkan kamera.
- Dwell target mengikuti paket jadwal yang aktif. Gunakan parameter simulasi terdokumentasi untuk nilai yang belum tersedia.

Kriteria penerimaan: pemain tidak dapat berangkat dengan pintu terbuka; total penumpang sebelum + naik - turun = total sesudah pada setiap gerbong; perubahan jadwal dan jumlah penumpang hanya tercatat di state aktif.

#### FR-05A Kepadatan penumpang dinamis per gerbong (P0)

Setiap gerbong mempunyai kapasitas kursi, kapasitas berdiri, titik tempat duduk, standing zones, jalur aisle, posisi pintu dan kapasitas maksimal gameplay yang dikonfigurasi di TrainDefinition. Kapasitas aktual hanya dinyatakan resmi bila bersumber; angka pengisi profil permainan harus ditandai sintetis.

- Pada tiap stasiun, generator demand menghasilkan antrean berdasarkan jam virtual, arah, karakter stasiun, pola perjalanan dan seeded randomness. Profil jam keberangkatan kerja, jam pulang dan periode sepi merupakan simulasi, bukan hitungan penumpang aktual.
- Setiap penumpang logis atau cohort memiliki stasiun tujuan, jumlah, gerbong tujuan dan state. Alight berdasarkan tujuan, lalu board menggunakan bobot zona peron, akses tangga, daya tampung, posisi pintu dan kepadatan gerbong. Distribusi antarunit tidak harus merata.
- Penumpang turun dari gerbong yang sesuai; antrean yang tidak memperoleh tempat tetap di peron dan dapat meneruskan ke kedatangan kereta NPC lain, selama model logis aktif.
- Gunakan occupancyRatio = passengers / configuredCapacity. Terapkan state visual awal: Kosong (0), Sepi (>0–25%), Normal (>25–60%), Ramai (>60–85%), Padat (>85–<100%), Penuh (100%). Ambang adalah parameter gameplay, bukan standar kepadatan resmi.
- Kursi terisi sesuai jumlah penumpang; jika kursi habis, penumpang berdiri di slot berdiri. Jangan menempatkan NPC di luar volume gerbong, menembus satu sama lain atau menjadi penghalang pintu permanen. Pergerakan di interior terbatas pada transition boarding, alighting atau perpindahan slot.
- Gerbong dengan okupansi rendah memiliki banyak kursi kosong dan ambience pelan. Gerbong padat menampilkan lebih banyak NPC berdiri, antrean pintu lebih banyak serta ambience ramai. Waktu pertukaran penumpang dapat bertambah sesuai jumlah antrean aktual.
- Model 3D interior menggunakan kursi, grab handle, pintu, tiang dan jendela transparan yang memungkinkan kepadatan terlihat dari kamera luar. Kamera inspeksi tidak menghapus penumpang. Cab view tetap memakai kamera kabin, bukan mode kamera tambahan.
- Tampilkan indikator jumlah/kepadatan per gerbong di panel opsional inspeksi. Contoh sintetis: unit 1 berisi 25/120 orang, unit 2 89/120, unit 3 115/120. Profil tiap unit dihitung dari state, tidak di-hardcode.
- Pisahkan logical occupancy dari visual occupancy. Preset rendah menggunakan model/silhouette jarak jauh, jumlah representative mesh terbatas dan animasi bersama; preset sedang menggunakan jumlah visual lebih banyak; preset tinggi menggunakan detail, ragam pakaian, skinning dan gerakan lebih banyak. Kepadatan yang terlihat harus sebanding dengan rasio penumpang; tidak boleh memperlihatkan gerbong kosong ketika state padat.
- Gunakan pooling, texture atlas, LOD, shared animation dan interior visibility culling per gerbong. Jika gerbong jauh/tidak terlihat, hapus representasi visual tetapi pertahankan hitungan logis, komposisi boarding, antrean dan audio state. Saat kamera kembali, representasi muncul sesuai state saat ini.
- Suara crowd per gerbong melakukan crossfade dari ambience sepi ke padat berdasarkan okupansi dan jarak pendengar. Batasi voice count; suara tidak dipicu untuk setiap NPC.
- Pengaturan kualitas tidak memengaruhi jumlah penumpang, waktu dwell, skor atau tujuan. Seed sama dan input sama menghasilkan hasil logis sama.

Invarian: 0 ≤ car.passengers ≤ car.capacity; jumlah seluruh car.passengers = occupancy rangkaian. Setelah alighting/boarding, tiap jumlah merupakan nilai integer, tidak negatif dan bounded. Penumpang yang belum dapat naik tidak menghilang karena perubahan kamera/preset.

Kriteria penerimaan FR-05A: gerbong sepi dan padat dapat terjadi dalam rangkaian yang sama; penumpang naik/turun tepat pada stop sesuai cohort; gerbong penuh menolak masuk tambahan; perpindahan kamera dan preset tidak mengubah nilai logis; jumlah penumpang berubah sesuai demand, bukan spawn acak setiap frame; audio dan visual mencerminkan okupansi.

### FR-06 Aturan lintas, persinyalan dan konflik kereta (P0/P1)

Gunakan model gameplay berbasis blok abstrak, okupansi, rute yang dipilih scheduler, batas kecepatan permainan dan izin perjalanan virtual. Parameter yang bukan data publik terverifikasi diberi label sebagai nilai simulasi.

- Batas kecepatan per segmen tersimpan di dataset, bukan logika kondisi khusus per stasiun.
- Kereta AI dan pemain berbagi reservasi blok permainan.
- Konflik pada percabangan dan jalur bersama ditangani dispatcher lokal.
- Ketika akses terhalang, kereta menunggu sesuai model permainan.
- HUD memberi indikasi sinyal virtual dan kecepatan yang sesuai.
- Pelanggaran mencatat penalti. Mode bantuan dapat memberlakukan penghentian otomatis permainan.
- Tidak ada sistem pembuatan atau pengendalian sinyal dunia nyata.

Kriteria penerimaan: tidak ada dua kereta yang dapat menempati blok yang dinyatakan eksklusif pada tick yang sama. Pemberhentian akibat konflik tidak menghapus perjalanan maupun membekukan AI.

### FR-07 NPC kereta (P0/P1)

- Kereta NPC dipilih dari trip pada jam simulasi dan lintas yang beririsan dengan dunia aktif.
- Simulasikan posisi, progres stop, status pintu, reservasi blok, keterlambatan dan perubahan arah secara logis meski model 3D tidak terlihat.
- Ketika masuk area visual, NPC memakai interpolasi posisi dan aset LOD yang cocok.
- Ketika jauh, representasi logis tetap berjalan; tidak perlu mesh, skeleton atau audio.
- Gunakan prioritas update: dekat pemain dan konflik aktif lebih sering; perjalanan jauh dievaluasi secara coarse dengan event scheduler.
- Jadwal yang sama dan seed yang sama menghasilkan simulasi konsisten.
- Pengendali NPC tidak membuat rangkaian muncul tiba-tiba di depan pemain; prefetch berdasarkan perkiraan lintasan.

### FR-08 NPC penumpang, trotoar dan jalan (P1)

Peron:
- Penumpang berjalan menuju antrean, menunggu, naik, turun dan meninggalkan peron.
- Waypoint atau navmesh lokal untuk area stasiun.
- Gunakan state machine, pooling, instancing atau representasi LOD untuk kerumunan.

Jalan:
- Motor dan mobil mengikuti lane graph, kecepatan sintetis, jarak aman, persimpangan dan lampu model permainan.
- Kepadatan lalu lintas dipengaruhi waktu virtual dan karakter jalan.
- Kendaraan yang menunggu palang membentuk antrean dan bergerak kembali secara bertahap setelah perlintasan terbuka.

Trotoar:
- Pejalan kaki mengikuti waypoint trotoar, berhenti secara wajar dan bergerak kembali.
- NPC tidak berjalan secara acak ke rel atau melintasi batas yang dilarang di dalam dunia permainan.

Semua populasi berbasis profil sintetis, bukan data pergerakan orang atau kendaraan sungguhan. Visual NPC dapat dikurangi oleh preset grafis, tetapi statistik boarding dan status antrean tetap konsisten.

### FR-09 Perlintasan sebidang (P1)

- Lokasi perlintasan berasal dari data geospasial publik yang telah diperiksa.
- Model palang dan bunyinya dibuat original atau berlisensi.
- State machine virtual: OPEN → WARNING → CLOSING → CLOSED → OPENING → OPEN.
- Palang ditutup oleh kondisi kedatangan kereta dalam simulasi.
- Kendaraan berhenti sebelum garis virtual dan antre di lane graph.
- Sistem memperhitungkan kereta lain yang ikut melintas sebelum membuka palang.
- Alarm yang berbeda dapat dikonfigurasi per kelompok aset perlintasan.
- Hindari memodelkan pengaturan perangkat dan prosedur kendali perlintasan yang sebenarnya; gunakan parameter permainan generik.

Kriteria penerimaan: tidak terjadi teleport kendaraan menembus palang, antrean terurai setelah semua kereta berlalu, dan suara tidak terus berbunyi setelah state selesai.

### FR-10 Empat mode kamera (P0)

| Kamera | Perilaku |
|---|---|
| 1. Cab View | First-person dari area kabin. Pemain melihat rel, panel simulasi dan lingkungan depan. Bisa menoleh dengan mouse atau drag touch. |
| 2. Chase / Exterior View | Kamera mengikuti bagian depan atau belakang rangkaian dengan elevasi rendah-menengah. Orbit dan zoom dibatasi sekitar rangkaian pemain. |
| 3. Overhead Inspection View | Kamera dari atas untuk melihat keseluruhan satu rangkaian pemain. Pemain dapat menggeser posisi sepanjang rangkaian, melihat kepala, gerbong tengah dan ekor, tanpa keluar dari volume inspeksi. |
| 4. Free Roam Camera | Kamera bebas terpisah dari kereta untuk melihat stasiun dan koridor sekitar, dengan batas area streaming dan kontrol kembali ke kereta. |

Interpretasi kebutuhan: dua kamera eksternal (chase dan overhead) berfokus pada satu rangkaian pemain; free roam adalah pengecualian dengan batas jarak yang dapat dikonfigurasi agar performa terjaga.

- Pergantian kamera tidak mereset posisi atau simulasi.
- Mode kamera berbagi satu renderer dan satu clock; tidak merender empat kamera bersamaan.
- Cab dan exterior mendukung kontrol sentuh.
- Kamera tidak menembus objek utama semampunya melalui raycast sederhana.
- Free roam menyediakan indikator jarak, tombol kembali ke kereta, dan zona prefetch. Perjalanan tetap berlangsung atau pemain dapat pause.
- Kamera jauh tidak menyebabkan jalur aktif pemain kehilangan collision atau state.
- Pengaturan sensitivitas, invert dan motion smoothing dapat disesuaikan.

### FR-11 Audio imersif (P0/P1)

Kategori:
- Suara traksi, motor listrik, gesekan roda, sambungan rel, rem dan angin.
- Klakson per keluarga kereta dalam game.
- Suara pintu membuka, menutup dan peringatan.
- Kerumunan peron, percakapan latar nonspesifik, penumpang naik dan turun.
- Ambience stasiun, jalan, kendaraan dan perlintasan.
- Pengumuman nama stasiun berikutnya, tiba di stasiun dan arah tujuan.
- Alarm palang perlintasan dengan varian suara permainan.

Gunakan Web Audio API dengan mixer master, train, environment, passengers, announcements dan UI. Suara spasial mengikuti posisi listener kamera. Traksi/rel dan ambience memakai loop yang crossfade dengan kecepatan dan area. Pengumuman memiliki prioritas dan tidak saling menumpuk tanpa kontrol. Saat tab tidak aktif, audio dihentikan atau diredam sesuai state.

Aktifkan AudioContext melalui interaksi pemain. Gunakan subtitle/teks pengumuman, volume tiap kategori, mute dan opsi mengurangi suara mendadak. Gunakan rekaman dan voice-over buatan proyek, TTS yang memenuhi ketentuan sumber, atau audio gratis dengan lisensi publik yang sesuai. Keluarkan rekaman pengumuman dan efek resmi KAI dan KAI Commuter.

### FR-12 HUD dan evaluasi perjalanan (P0)

HUD hanya menampilkan informasi yang diperlukan:
- Kecepatan saat ini dan batas permainan.
- Notch traksi/rem dan status pintu.
- Jam virtual dan selisih jadwal.
- Stasiun berikutnya, jarak dan arah tujuan.
- Indikator blok/sinyal virtual.
- Kontrol kamera, klakson dan pause.
- Minimap opsional.

Hasil perjalanan:
- Jumlah stop berhasil, ketepatan waktu rata-rata, keterlambatan, akurasi berhenti, jumlah penumpang naik/turun.
- Pelanggaran batas kecepatan, berangkat terlalu dini, pelanggaran pintu dan pengereman kasar.
- Nilai transparan berdasarkan kategori yang jelas. Bobot awal dapat dikonfigurasi: ketepatan waktu 35%, disiplin 35%, kenyamanan 20%, akurasi stop 10%.
- Tidak ada bonus trik berbahaya. Selesaikan perjalanan tanpa pelanggaran keselamatan simulasi menjadi prioritas.

### FR-13 Pengaturan, tutorial dan sesi tanpa penyimpanan (P0)

- Preset grafis Rendah, Sedang, Tinggi dan Auto.
- Sensitivitas kamera, ukuran HUD, volume, subtitle, reduced motion, layout kontrol.
- Tutorial interaktif sederhana dan mode latihan dengan trip pendek.
- Pause dan lanjutkan hanya berlaku pada halaman/sesi yang masih aktif. Ulangi perjalanan atau kembali ke menu membuang progres sesi sebelumnya.
- Semua konfigurasi, pilihan perjalanan, seed, skor dan hasil berjalan sebagai state in-memory. Tidak ada autosave, checkpoint permanen, riwayat, file progress, cloud save, localStorage, sessionStorage, IndexedDB, cookies permainan maupun service worker yang menyimpan data pemain.
- Reload, menutup tab atau membuka tab baru menghapus progres dan pengaturan aktif. Tampilkan dialog konfirmasi ketika pemain menekan kembali/menu saat sesi berjalan, bukan janji bahwa sesi dapat ditemukan lagi.
- File publik statis boleh menggunakan cache HTTP normal browser/CDN untuk performa. Cache hanya berisi aplikasi, aset dan data publik, bukan data pemain dan tidak dibuat sebagai fitur offline/persistent save.
- Tidak ada login, registrasi, nama pengguna, email, ID stabil lintas sesi, analytics SDK atau pelacakan perilaku pemain. Hasil perjalanan hanya muncul sesaat di layar.

Kriteria penerimaan: pemain dapat membuka URL dan bermain tanpa akun; setelah reload tidak ada progres, pengaturan, skor, riwayat atau identifier pemain yang dipulihkan; tidak ada request tulis gameplay ke server maupun akses penyimpanan persisten dari kode game.

## 8. Rancangan halaman dan UI

### 8.1 Alur halaman

| Halaman | Isi utama |
|---|---|
| / | Menu awal: Mulai, Pengaturan, Cara Bermain |
| /play/setup | Wizard lintas → asal/arah → trip/jadwal → rangkaian → ringkasan |
| /play/session | Canvas game 3D penuh dengan HUD dan kontrol |
| /results | Ringkasan perjalanan dan tombol ulangi/kembali |
| /settings | Grafis, kontrol, audio dan aksesibilitas |
| /about | Informasi game independen, versi data, sumber dan atribusi |

### 8.2 Arahan desain

Identitas visual original: antarmuka simulator transportasi modern, dasar gelap charcoal/navy, aksen warna lintas, tipografi terbaca dan indikator konsisten. Preview kereta dan peta menjadi fokus di menu. Pada permainan, HUD mengambil ruang minimal agar pemandangan rel dominan.

- Desktop: panel informasi ringkas di sudut layar, kontrol keyboard dan mouse.
- Tablet: tombol kontrol sentuh di sisi layar, minimap dapat diperkecil.
- Mobile: kontrol jempol kiri untuk traksi/rem dan sisi kanan untuk pintu, klakson serta kamera; HUD di tepi atas.
- Kontrol sentuh minimal 44 × 44 CSS px, jarak antar tombol memadai, memperhatikan safe-area.
- Jangan hanya mengandalkan warna untuk semafor/indikator. Tambahkan ikon atau label.
- Tidak ada UI yang menyerupai persis antarmuka NYELIP! maupun aplikasi resmi KAI Commuter.

## 9. Kontrol lintas perangkat

| Aksi | Desktop | Mobile/tablet |
|---|---|---|
| Tambah/kurangi traksi | W / S | Tuas traksi virtual |
| Kendali rem | A / D atau tombol rem yang dapat dipetakan | Tuas rem virtual |
| Rem darurat simulasi | Space | Tombol terpisah dengan konfirmasi singkat/tahan |
| Klakson | H | Tombol klakson |
| Buka/tutup pintu | Q / E sesuai sisi terpilih | Tombol kiri/kanan sesuai konteks |
| Ganti kamera | 1–4, C untuk siklus | Tombol kamera |
| Orbit / lihat | Mouse drag | Drag pada area pandang |
| Zoom exterior | Mouse wheel | Pinch |
| Pause | Esc | Tombol pause |
| Free roam | WASD saat mode kamera memiliki fokus, dengan modifier agar kontrol tidak konflik | Joystick kamera dan drag |

Pemetaan ditetapkan per action, bukan per komponen. InputManager menangani keyboard, pointer, multitouch dan gamepad opsional. Input traksi tetap aman saat kehilangan fokus. Tombol rem tetap dapat diakses saat camera input aktif.

Landscape:
- Deteksi orientasi melalui viewport.
- Pada portrait, tampilkan overlay putar perangkat; pause gameplay lokal.
- Coba fullscreen/Screen Orientation API setelah gesture pemain jika didukung.
- Jangan mengandalkan paksa orientasi karena dukungan browser bervariasi. Jika gagal, gunakan overlay responsif.
- Atur resize tanpa menginisialisasi ulang world.
- Gunakan pointer events, cegah scroll browser hanya di area kontrol game, dan reset tombol yang tertahan ketika pointer batal.

## 10. Arsitektur teknis

### 10.1 Keputusan teknologi

Rekomendasi utama: TypeScript game engine modular menggunakan Three.js, dipadukan dengan UI React dan Vite. Simulasi berjalan lokal dengan Web Worker bila hasil profiling menunjukkan manfaat. WebGL2 menjadi baseline rendering supaya jangkauan perangkat luas. WebGPU adalah jalur peningkatan opsional, bukan syarat untuk memainkan game.

| Layer | Teknologi | Alasan |
|---|---|---|
| Bahasa | TypeScript strict | Kontrak domain jelas, refactor dan pengujian mudah |
| UI browser | React + Vite | Menu, pengaturan, HUD, lazy chunks dan build SPA |
| Render engine | Three.js, WebGLRenderer (WebGL2) | Kontrol langsung atas render loop, kamera, LOD, instancing dan streaming |
| Render alternatif | Three.js WebGPURenderer, setelah uji kompatibilitas | Fitur graphics modern dan fallback yang harus diuji, bukan dipakai sebelum stabil |
| State UI | Zustand atau React external store | State UI kecil dan subscription terpilih; bukan tempat state simulasi setiap tick |
| Simulation | TypeScript data-oriented + spatial indexing + fixed step | Deterministik untuk rel, jadwal dan entitas tanpa physics engine berat |
| Worker | Web Workers, transferable typed arrays | Offload parsing, preprocessing, scheduler/AI jika diperlukan |
| Aset | Blender, glTF/GLB, KTX2/Basis, Meshopt | Pipeline model, tekstur GPU compressed, mesh dan paket web kecil |
| Audio | Web Audio API | Mixer, positional audio, loop, variasi dan pengumuman |
| Data geospasial | OpenStreetMap dari ekstrak berizin, GeoJSON/GeoPackage saat build | Geografi publik dan sumber data terpisah |
| Data build | Python + GeoPandas/Shapely/PyProj atau pipeline Node teruji | ETL, proyeksi, normalisasi, pembuatan chunk dan audit provenance |
| Geospatial build opsional | PostgreSQL + PostGIS atau GeoPackage lokal pada mesin pengembang | Alat ETL offline, bukan database website dan tidak menyimpan data pemain |
| Kontrak konten | Zod / JSON Schema | Validasi manifest dan dataset statis tanpa API server |
| State sesi | TypeScript in-memory / Zustand non-persist | Clock, konfigurasi, penumpang, skor dan hasil sementara |
| Hosting | Static CDN + object storage S3-compatible | Mengirim build web dan route pack tanpa backend per frame |
| Tooling | pnpm workspace, ESLint, Prettier, Vitest, Playwright | Konsistensi monorepo dan otomatisasi |
| CI/CD | GitHub Actions, build artefak immutable | Test, audit, deploy preview, staging dan rollback |
| Observability | DevTools, profiler dan pengujian lokal/staging | Analisis frame, crash dan regresi tanpa SDK pelacakan pemain di produksi |

Pemilihan versi library mengikuti versi stabil yang kompatibel saat implementasi. Pin versi melalui pnpm-lock.yaml dan update dengan pull request yang melewati pengujian perangkat. Tidak perlu memasang backend aplikasi, database pemain, authentication, server WebSocket, microservices, ECS framework berat, Next.js atau physics engine penuh. Gunakan SPA statis di CDN. Tool ETL berjalan pada lingkungan pengembang/build.

### 10.2 Diagram arsitektur

```mermaid
flowchart TD
    U[Browser pemain] --> UI[React UI dan HUD]
    UI --> INPUT[Input adapter]
    INPUT --> SIM[Simulation core]
    SIM --> RENDER[Three.js render adapter]
    SIM --> AUDIO[Web Audio adapter]
    SIM --> UI
    SIM --> MEMORY[State sementara dalam RAM]
    RENDER --> STREAM[World streaming dan asset manager]
    SIM --> SIMDATA[Track graph dan timetable package]
    STREAM --> CDN[CDN immutable route packs]
    SIMDATA --> CDN
    SOURCE[Jadwal simulasi dan data peta berizin] --> BUILD[ETL dan validasi dataset]
    BUILD --> PACK[Versioned world dan schedule packs]
    PACK --> CDN
    MODELS[Aset orisinal dan komponen generik berlisensi] --> PACK
```

### 10.3 Pemisahan engine

Game simulation core tidak mengimpor React, Three.js, DOM, audio atau jaringan. Core menerima command tervalidasi dan data immutable, menghasilkan state dan domain event. Renderer tidak menjadi sumber kebenaran posisi kereta.

Pisahkan:
- Domain: entity, value object, aturan perjalanan, pure functions.
- Application: session controller, use cases, scheduler.
- Adapters: input, audio, rendering, dataset loading.
- UI: presentasi dan interaksi.
- Content: aset, definisi kendaraan, graf rel, jadwal dan profil kualitas.

SimulationCore.step(dt, commands) mengeluarkan event seperti TrainStopped, DoorsOpened, PassengerBoarded, StopDeparted, CrossingStateChanged. Adapter membaca snapshot render terinterpolasi. UI menerima snapshot ringkas sekitar 5–10 Hz, bukan mengubah React state untuk setiap vertex atau setiap tick.

### 10.4 Struktur repository

```text
lintas-krl/
  apps/
    web/
      src/
        app/
        features/
          setup/
          game-hud/
          settings/
          results/
        routes/
        providers/
        styles/
  packages/
    domain/
      src/
        rail/
        timetable/
        train/
        station/
        passengers/
        traffic/
        crossings/
        scoring/
    simulation/
      src/
        clock/
        systems/
        scheduler/
        dispatch/
        state/
        events/
    renderer/
      src/
        cameras/
        scene/
        world-streaming/
        train-models/
        lod/
        shaders/
        performance/
    input/
    audio/
    contracts/
      src/schemas/
    ui/
    test-fixtures/
  tools/
    geo-etl/
    timetable-import/
    asset-pipeline/
    pack-builder/
  content/
    schemas/
    catalogs/
    route-manifests/
    licenses/
    fixtures/
  tests/
    integration/
    e2e/
    performance/
  docs/
    adr/
    accessibility/
    data-provenance/
    game-design/
  .github/workflows/
  pnpm-workspace.yaml
  pnpm-lock.yaml
  tsconfig.base.json
  AGENTS.md
```

Arah dependensi antar package: UI dan adapters bergantung pada contracts/application/domain. Domain tidak bergantung pada adapter. Simulation tidak mengakses browser secara langsung. Gunakan exports resmi per package agar import internal tidak bocor lintas modul.

### 10.5 Game loop

- Gunakan satu animation loop pada renderer.
- Akumulasi delta frame, clamp delta ekstrem, step simulasi interval tetap.
- Batasi jumlah catch-up tick per frame agar tidak terjadi spiral of death. Jika tab tersembunyi, pause single-player; jangan mengejar waktu nyata secara ekstrem.
- Interpolasi snapshot sebelumnya dan terkini untuk rendering.
- Event audio dan gameplay deduplikasi dengan ID tick/event.
- Input command memiliki tick, tipe, nilai, dan ID.
- Jika worker digunakan untuk simulation, main thread menerima ring-buffer atau snapshot typed array melalui transferable buffer. Jangan memerlukan SharedArrayBuffer; COOP/COEP dan dukungan lintas browser perlu pengujian jika dipakai.
- Gunakan seeded pseudo-random untuk demand penumpang dan traffic. Pertahankan seed dalam memori sesi; reset saat sesi dihentikan.

## 11. Strategi rendering dunia besar

### 11.1 Prinsip utama

Permintaan agar bagian dunia di luar pandangan tidak dirender diterapkan dengan multi-layer culling dan streaming. Tidak cukup hanya memberi properti visible=false pada semua objek. Perlu memisahkan logical simulation, aset yang sudah dimuat, scene graph, draw calls dan pelepasan memori.

World bukan sebuah file GLB raksasa. Track graph ringan tetap tersedia untuk rute. Geometri visual dipecah menjadi tile grid/chunk, koridor dan cell stasiun yang dapat dimuat independen.

### 11.2 World partition dan floating origin

- Import koordinat publik dari WGS84.
- Transform ke koordinat meter yang konsisten dengan proyeksi lokal yang tepat; dokumentasikan CRS dan metadata.
- Pertahankan geometri track dalam koordinat dunia presisi tinggi.
- Render dengan floating origin atau origin rebasing terkoordinasi berdasarkan pemain/kamera. Hindari jitter floating point untuk lintas panjang.
- Simpan objek relatif terhadap origin chunk. Rebase tidak mengubah chainage atau state fisika.
- Chunk awal dapat berupa ukuran 256–512 m atau lebih besar sesuai kepadatan dan hasil profiling. Stasiun besar memiliki cell tersendiri.

### 11.3 Tahapan streaming

1. Ambil manifest route pack sesuai versi sesi.
2. Hitung frustum kamera, radius minimum dunia aktif, perkiraan lintasan kereta pada beberapa detik ke depan dan area kereta pemain.
3. Tentukan chunk prioritas: kamera saat ini, chunk inti rel, stasiun berikutnya dan area yang segera terlihat.
4. Fetch aset dengan concurrency terbatas, AbortController untuk prioritas lama, cache berbasis hash.
5. Decode model/texture terkompresi secara asynchronous; gunakan worker bila mendukung dan terbukti membantu.
6. Tambahkan scene secara bertahap agar upload GPU tidak menimbulkan frame spike.
7. Culling: objek keluar frustum tidak dikirim untuk draw, lalu LOD berdasarkan ukuran/jarak layar.
8. Simpan chunk tetangga sementara dengan hysteresis waktu/jarak agar menoleh tidak menyebabkan hilang-muncul.
9. Unload chunk visual jauh melalui LRU berbasis memori. Dispose geometry, material dan texture setelah referensi terakhir dilepas.
10. Jika jaringan lambat, pertahankan proxy terrain/geometri rel, prioritaskan chunk keselamatan visual dan tampilkan status loading tanpa kehilangan state. Jangan gerakkan pemain ke area inti yang belum siap tanpa mekanisme penanganan yang jelas.

Perlu dua zona terpisah: active simulation neighborhood untuk kereta/player dan render neighborhood untuk kamera. Free-roam memengaruhi visual residency saja; collision virtual, occupancy dan jadwal tidak boleh hilang.

### 11.4 Teknik penghematan

| Teknik | Implementasi |
|---|---|
| Frustum culling | Gunakan bounding volume instanced batch/chunk dan mesh yang sesuai |
| Distance culling | Sembunyikan detail kecil jauh dari kamera, bukan rel kritis |
| LOD | 3–4 tingkat detail, material sederhana pada jarak jauh |
| Occlusion | Gunakan pemisahan ruang/cell dan occluder konservatif bila efektif; jangan menganggap Three.js otomatis melakukannya |
| Instancing | Tiang, rel dekoratif, pohon, lampu, pagar, kendaraan/NPC yang berbagi mesh dan material |
| Batching | Gabungkan static geometry per material dan per chunk, bukan satu mesh seluruh kota |
| Texture compression | KTX2/Basis untuk GPU texture, atlas dengan mipmap |
| Mesh compression | Meshopt atau alternatif yang diuji untuk download dan decode |
| Dynamic resolution | Atur render scale secara bertahap berdasarkan frame time, tanpa mengubah ukuran HUD |
| Object pooling | Gerbong representasi AI, partikel, penumpang, kendaraan dan komponen sementara |
| LOD AI | Agent penuh di area dekat, coarse/event state di area jauh |
| Audio culling | Prioritas listener, voice cap dan attenuasi |
| Profiling | Pantau draw calls, triangles, frame time, JS heap indikatif, jumlah aset resident dan hitch |

Jangan mengurangi akurasi clock, reservasi blok atau boarding demi FPS. Turunkan detail visual dan frekuensi update NPC dekoratif terlebih dahulu.

## 12. Preset kualitas dan anggaran performa

Angka berikut adalah target awal berdasarkan desain, bukan klaim hasil pengujian. Konfirmasi dan sesuaikan dengan benchmark cold start, sesi 30 menit dan perjalanan penuh pada perangkat aktual.

| Parameter | Rendah | Sedang | Tinggi |
|---|---|---|---|
| Sasaran FPS | 30 stabil | 30–60 | 60 pada desktop GPU memadai |
| Render scale awal | 0,55–0,75 | 0,75–1,0 | 1,0 dengan DPR cap |
| Jarak detail visual awal | 150–300 m | 300–600 m | 600–1.200 m |
| Model | Low-poly, LOD agresif | Detail sedang | Detail tinggi + LOD |
| Tekstur umum | 256–512 px | 512–1024 px | 1024–2048 px selektif |
| Pencahayaan | Baked/ambient sederhana | PBR ringan, shadow selektif | PBR, lighting lebih kaya, tone mapping |
| Bayangan | Off atau blob shadow | Satu shadow light terbatas | Shadow lebih detail, radius terkontrol |
| Refleksi/efek | Minimal, tanpa SSAO | Refleksi environment statis | Refleksi PBR, AO atau efek post-processing yang terbukti efisien |
| Kepadatan visual NPC | 15–30 dekat | 40–80 dekat | 80–150 dekat |
| Lalu lintas dekat | 10–25 | 25–50 | 50–100 |
| Target draw calls terlihat | ≤120 | ≤250 | ≤500 |
| Target triangle terlihat | ≤150k | ≤350k | ≤900k |
| Perkiraan target aset GPU resident | ≤128 MB | ≤256 MB | ≤512 MB |

Semua angka anggaran dapat berubah berdasarkan hardware, driver, scene dan profil. Jangan gunakan user-agent atau nama perangkat sebagai satu-satunya pemilih kualitas. Driver yang gagal WebGL2 harus mendapat layar kompatibilitas, tidak memaksa bermain. WebGPU tidak berarti otomatis lebih cepat; pertahankan feature parity minimum pada baseline.

Target tambahan:
- Game shell JS awal terkompresi ≤500 KB, bundle engine lazy-loaded, target total sebelum paket dunia ≤2 MB.
- First playable chunk + kereta awal rendah target ≤8 MB terkompresi dan dimuat progresif.
- Time-to-play target ≤15 detik pada koneksi 10 Mbps stabil untuk paket rendah cold cache, setelah diukur.
- Target p95 frame time ≤40 ms pada preset rendah dan ≤22 ms preset tinggi pada perangkat acuan yang memenuhi kemampuan.
- Tidak ada crash atau pertumbuhan jumlah aset resident tanpa batas pada sesi 60 menit dan rute penuh.
- Dynamic quality menggunakan moving average frame time dengan cooldown/hysteresis. Turunkan render scale, shadow, LOD, lalu NPC visual. Naikkan bertahap setelah frame stabil.
- Render ketika perlu untuk menu; pada pause turunkan frekuensi atau hentikan loop sesuai kebutuhan.

## 13. Data dan sumber

### 13.1 Strategi data

Produk menggunakan snapshot paket data. Geometri rel, stasiun dan lingkungan berasal dari ekstrak OpenStreetMap atau sumber lain yang hak penggunaan dan redistribusinya telah diverifikasi untuk paket web dan repositori publik. Penuhi ketentuan lisensi dan atribusi tiap sumber.

Paket jadwal V1 dibuat oleh proyek untuk skenario simulasi, dengan waktu, kalender dan nomor perjalanan sintetis. Gunakan label **Jadwal simulasi (sintetis)** dan keluarkan materi resmi KAI dan KAI Commuter dari paket V1.

### 13.2 Data pipeline

1. Periksa sumber geometri dan bukti hak pakai sebelum impor. Masukkan dataset eksternal ke repositori publik dan paket web hanya dalam cakupan yang diizinkan.
2. Catat versi, checksum, URL, tanggal akses, lisensi, bukti hak distribusi dan atribusi. Untuk data sintetis, catat konfigurasi pembuat jadwal, versinya, dan parameter yang dipakai.
3. Buat trip dan stop time sintetis yang dapat dihasilkan ulang.
4. Import ekstrak OSM koridor Jabodetabek pada tahap build, bukan Overpass query untuk setiap pemain.
5. Bersihkan rel, stasiun, jalan, crossing dan geometri. Snap stasiun secara konservatif dengan pemeriksaan manual, bukan nearest-neighbor tanpa validasi.
6. Bentuk directed graph, segment chainage, koneksi, crossing refs dan station platform proxy.
7. Validasi setiap trip memiliki jalur graph kontinu, urutan stasiun benar, waktu tidak mundur kecuali lewat hari layanan dan tidak ada stasiun orphan.
8. Laporkan data hilang/konflik, tandai sebagai unknown atau synthetic. Jangan mengisi kekosongan sebagai data resmi.
9. Bentuk manifest dan world chunks sesuai preset. Generate hash dan ukuran aset.
10. Jalankan test golden route, audit visual stasiun, manual sampling data, kemudian publish dataset immutable.
11. Update katalog latest setelah paket lulus validasi. Sesi lama mempertahankan hash paket awal.

### 13.3 Entity utama

| Entitas | Kolom/kontrak inti |
|---|---|
| DatasetVersion | id, effectiveFrom, sourceRefs, contentHash, publishedAt, validationStatus, scheduleSourceClass (synthetic atau official-approved untuk paket jadwal) |
| SourceProvenance | id, sourceRef (URL atau path konfigurasi), retrievedAt, license, redistributionEvidenceRef, attribution, checksum, accuracyClass |
| Line | id, code, name, color, routePatternIds |
| RoutePattern | id, lineId, orderedEdgeIds, origin, destination, direction |
| Station | id, publicName, coordinates, lineIds, verifiedStatus |
| Platform | id, stationId, trackEdgeId, stopMarker, usableLength, side, accuracyClass |
| TrackNode | id, coordinate, graphType |
| TrackEdge | id, fromNodeId, toNodeId, geometry, length, simulationSpeedProfile, blockId, sourceRef |
| DepotScenario | id, depotLabel, allowedTrainIds, allowedTripIds, syntheticApproach, spawnRef |
| ServiceCalendar | id, dateRanges, exceptions, timezone |
| Trip | id, serviceNumber (internal untuk jadwal sintetis), lineId, patternId, calendarId, stopTimeIds |
| StopTime | tripId, stationId, sequence, arrivalSec(optional), departureSec(optional), sourceRef, estimateFlag |
| TrainDefinition | id, family, era, allowedFormations, performanceProfile, assetRefs, licenseRef |
| Consist | id, trainDefinitionId, units[], length, doorLayout |
| Crossing | id, coordinates, attachedEdges, roadLanes, assetVariant, provenance |
| WorldChunk | id, bounds, tierRefs, dependencies, sizes, contentHashes |
| PassengerDemand | stationId, virtualHour, profile, sourceClass=synthetic |
| TrafficProfile | roadClass, virtualHour, densityPreset, seed |
| CarOccupancy | vehicleUnitIndex, capacity, seats, standingSlots, passengerCount, destinationCohorts, occupancyRatio |
| PassengerCohort | count, destinationStopId, carIndex, boardingState, seed |
| PlatformQueue | stationId, platformZoneId, destinationCohorts, waitingCount |
| RuntimeSession | datasetHash, simulatorVersion, tick, seed, trainState, clock, summary; in-memory only |
| JourneyResult | stopResults, delayMetrics, ruleEvents, score; in-memory only |

Gunakan ID stabil, tipe enum, satuan eksplisit (meter, detik, m/s), referential integrity saat build, dan validation schema yang digunakan bersama oleh tool import serta runtime.

### 13.4 Atribusi dan lisensi

- Pisahkan database turunan OSM dari aset proprietary dan kode game. Tampilkan atribusi © OpenStreetMap contributors serta https://www.openstreetmap.org/copyright. Evaluasi kewajiban ODbL sebelum menyediakan database turunan.
- Jangan mengunduh massal tile dari tile server publik OSM untuk paket offline; gunakan ekstrak atau penyedia yang mengizinkan kebutuhan tersebut.
- Gunakan aset identitas dan aset khas KRL yang orisinal. Komponen generik pihak ketiga, seperti font, tekstur atau props, boleh digunakan setelah hak distribusi dan modifikasi yang diperlukan untuk proyek diverifikasi.
- Catat pembuat, sumber dan lisensi per file. Simpan bukti hak distribusi dan atribusi yang berlaku untuk salinan publik, termasuk hasil konversi dan file yang dapat diunduh dari browser.
- Build rilis dan publikasi menolak aset atau dataset eksternal dengan status hak distribusi belum disetujui. Untuk jadwal sintetis, validasi asal-usul, klasifikasi dan label di manifest serta UI.

## 14. Kontrak konten statis dan paket dunia

Game hanya menggunakan static content delivery. Path berikut adalah URL file publik statis yang didesain sendiri, bukan endpoint KAI atau API aplikasi.

| Endpoint | Fungsi |
|---|---|
| GET /content/catalog.json | Daftar versi lintas, train pack dan schedule pack publik |
| GET /content/{version}/manifest.json | Hash, dependensi, ukuran, schema version dan tier |
| GET /content/{hash}/asset.glb | Aset immutable berdasarkan content hash |
| GET /content/{hash}/chunk.bin | Chunk geometri dan metadata |
| GET /content/{hash}/timetable.json | Snapshot jadwal tervalidasi dengan klasifikasi sumber dan metadata label |

Tidak ada POST/PUT/PATCH/DELETE gameplay, API login, API riwayat atau endpoint penyimpanan. Gunakan JSON Schema/Zod untuk manifest/payload, batas ukuran dan checksum paket. CDN menyajikan ETag dan cache-control immutable pada aset hash; katalog latest memiliki TTL pendek. Jangan memakai service worker untuk menyimpan data pemain. Tidak menjanjikan dukungan offline persistensi.

## 15. Best practice penulisan kode

### 15.1 Standar kode wajib

- TypeScript strict, noImplicitAny dan strictNullChecks. Hindari any tanpa justifikasi terdokumentasi.
- Gunakan nama yang menjelaskan domain: TrainState, TrackCursor, ServiceClock, StopTime, RenderChunk.
- Pure functions untuk perhitungan fisika, jadwal, skor dan validasi. Side effect di adapter.
- Composition lebih disukai daripada hierarki kelas panjang.
- Hindari god object, singleton global mutable, circular dependencies, fitur campur dalam satu file dan hardcode per lintas/kereta.
- Semua aturan konfigurasi berada pada data versioned. Tidak ada switch-case raksasa berdasarkan nama stasiun.
- Validasi boundary data dengan Zod/schema. Nilai internal bertipe aman.
- Gunakan discriminated union untuk event/state, return Result pada error yang dapat dipulihkan, structured error code.
- Tidak ada alokasi besar, string formatting, React setState atau parsing JSON berulang di inner loop.
- Cache objek temporer, typed arrays dan pooling pada jalur yang terbukti hot melalui profiler.
- Hindari optimasi prematur; prioritaskan bottleneck terukur.
- Semua timer, subscription, event listener, worker dan GPU resource dibersihkan saat sesi berakhir.
- Setiap perubahan skema wajib memiliki migrasi atau compatibility gate yang diuji.
- ESLint, Prettier, formatting dan typecheck harus lulus CI.

### 15.2 Contoh pemisahan interface

```ts
export type TrackCursor = Readonly<{ edgeId: string; distanceM: number }>;

export type DriverCommand =
  | { type: 'SET_TRACTION'; value: number; tick: number }
  | { type: 'SET_BRAKE'; value: number; tick: number }
  | { type: 'REQUEST_DOOR'; side: 'left' | 'right'; tick: number }
  | { type: 'SOUND_HORN'; tick: number };

export interface RailSimulation {
  step(fixedDeltaSec: number, commands: readonly DriverCommand[]): void;
  getSnapshot(): SimulationSnapshot;
  drainEvents(): readonly DomainEvent[];
}

export interface WorldStreamer {
  update(request: StreamRequest): Promise<void>;
  dispose(): void;
}
```

Kontrak sengaja tidak memuat import Three.js, React atau DOM pada simulation. Hindari menjadikan interface contoh di atas sebagai implementasi final sebelum state machine dan schemas dibuat.

### 15.3 Dokumentasi dan workflow Git

- README root: prasyarat, instalasi, cara menjalankan, test, build dan debug.
- ADR untuk keputusan engine, CRS, streaming, worker, penyimpanan dan versi dataset.
- AGENTS.md: aturan arsitektur, coding conventions, perintah CI, larangan dependency dan checklist test bagi kontributor/Codex.
- Branch pendek, conventional commits, small pull requests, code review.
- Setiap issue mencantumkan status proyek tanpa izin dari KAI maupun KAI Commuter. Gunakan hanya aset dan data buatan proyek atau sumber eksternal gratis dengan lisensi publik yang mengizinkan penggunaan dan redistribusi tanpa permohonan izin terpisah. Catat atribusi yang diwajibkan.
- Definition of Ready: acceptance criteria, data/assets tersedia, risiko teridentifikasi.
- Definition of Done: kode, test, dokumen, data provenance, accessibility dan performance impact lengkap.
- CI memblokir merge pada type errors, test gagal, lint gagal, data validation gagal atau vulnerability kritis yang belum ditangani.

## 16. Keamanan dan privasi

Tidak ada arsitektur yang menjamin keamanan mutlak. Targetnya defense-in-depth dengan ancaman, kontrol dan evaluasi yang jelas.

| Risiko | Kontrol |
|---|---|
| XSS dari nama/metadata | Escape text di UI, jangan menggunakan dangerouslySetInnerHTML untuk data luar, sanitize bila markup dibutuhkan, CSP ketat |
| Paket dunia rusak/berbahaya | Schema validation, manifest hash, allowlist format/asal, batas ukuran/decode, fail closed, jangan menjalankan script dari konten |
| Penyalahgunaan impor data | Hanya pipeline build terotorisasi, URL allowlist, batas fetch, validasi dan isolasi parser file |
| Supply chain | Lockfile, dependency audit, pemindaian secret, pin CI actions ke commit terverifikasi, review dependency baru |
| Kebocoran konfigurasi | Tidak ada secret di browser atau VITE_*; kredensial deployment hanya pada secret manager CI |
| Akses jaringan | HTTPS, HSTS setelah konfigurasi diuji, restrictive CORS, CSP connect-src/worker-src yang sesuai sumber asset |
| Privasi | Guest anonim tanpa nama, registrasi, akun, lokasi perangkat, microphone, kamera, identifier persisten, cookie gameplay, analytics atau telemetry pemain |
| Persistensi tak disengaja | Larang localStorage, sessionStorage, IndexedDB, persist middleware dan API tulis; audit cookie dan network requests |
| Cache poisoning | Aset publik immutable content-addressed, checksum dan namespace versi; cache HTTP aset publik saja |
| Hosting | Konfigurasi akses read-only, TLS, rate limiting CDN bila diperlukan, matikan akses/log analitik yang tidak dibutuhkan; bila infrastruktur menghasilkan log teknis bawaan, minimalkan retensi dan jangan gunakan untuk profil pemain |
| Denial of service lokal | Bound jumlah entitas, chunk, audio voices, input commands dan decoder; graceful degradation |

Security headers awal: Content-Security-Policy, X-Content-Type-Options, Referrer-Policy, Permissions-Policy dan frame-ancestors sesuai kebutuhan deployment. Hindari unsafe-eval. Uji CSP dengan decoder/worker Three.js. Jangan meminta permission lokasi pemain untuk memilih stasiun. Tidak ada penyimpanan data pemain yang perlu dihapus. Sesi dibuang ketika halaman ditutup atau di-refresh. Dependency scanning, threat model dan pengujian sebelum rilis tetap wajib.

Tidak ada koneksi ke persinyalan, data pengendali, GPS alat operasional, CCTV atau sistem kontrol transportasi nyata. Semua lalu lintas kereta dan infrastruktur merupakan simulasi dari data publik yang diizinkan dan konfigurasi buatan game.

## 17. Reliabilitas, aksesibilitas dan kompatibilitas

- Baseline WebGL2 dan ES target sesuai browser modern yang dipilih pada matriks dukungan; Chrome/Edge, Firefox, Safari desktop serta iOS Safari dan Android Chrome harus diuji.
- Dukungan perangkat tidak dijamin universal untuk semua browser lama, GPU/driver atau RAM terbatas. Buat feature detection dan pesan kompatibilitas.
- Jika WebGL context lost, pause sesi, pertahankan state di RAM selagi halaman masih aktif, tampilkan pemulihan dan muat kembali resource GPU. Jika harus reload, beri tahu bahwa sesi saat ini akan berakhir.
- Jika WebGPU gagal init pada jalur eksperimen, fallback ke WebGL2 baseline tanpa mengubah state domain.
- Jika paket chunk gagal, retry dengan exponential backoff dan batas percobaan; tampilkan alasan serta opsi ulang.
- Tab disembunyikan atau layar rotasi ke portrait: pause dan mute sesuai setting, aktifkan kembali secara eksplisit untuk mencegah lonjakan clock.
- Game menu keyboard navigable, focus terlihat, label accessible, kontras memadai dan teks pengumuman tersedia.
- Mode reduced motion mengurangi camera shake dan transisi. Preset rendah menonaktifkan efek berat.
- Tombol UI tidak bergantung pada hover di touch. Hindari gesture ganda yang bertabrakan dengan sistem browser.
- Terapkan anggaran RAM/GPU dan LRU in-memory untuk resource aktif; release aset saat tidak digunakan. Tidak ada cache aplikasi persisten yang menyimpan progres.

## 18. Strategi pengujian dan quality assurance

| Tipe test | Fokus |
|---|---|
| Unit (Vitest) | Clock, crossing state machine, physics step, chainage, occupancy, boarding conservation, scoring |
| Property-based | Graf, waktu monotonic, posisi tidak negatif, total penumpang, tidak ada double reservation |
| Integration | Trip import, scheduler multi-kereta, stop/pintu, okupansi per gerbong, session lifecycle in-memory, chunk load/unload, event audio |
| E2E (Playwright) | Pilih lintas → trip → kereta → main → berhenti → selesai, kontrol desktop/touch, rotasi, preset, reset setelah reload |
| Data tests | Station IDs unik, edge kontinu, stop-time valid, CRS, license metadata, manifest hash, sample rute manual |
| Visual regression | Screenshot original menu/HUD/kamera dan scene referensi pada viewport berbeda, toleransi GPU rendering |
| Performance | Device benchmark, FPS p50/p95 frame time, draw calls, triangle count, RAM/GPU indikatif, asset residency, cold load |
| Soak | Sesi 30–60 menit dan lintas panjang, pembebasan memory, context loss, rotasi berulang |
| Security | Audit deps, secrets scan, XSS input, malformed content, insecure origin, audit larangan storage dan request tulis gameplay |
| Accessibility | Fokus keyboard, label, contrast, size kontrol sentuh, subtitle, reduced motion |

Contoh kasus wajib:
1. Trip balik arah memuat urutan stop yang benar.
2. Cab/chase/overhead/free roam tidak menyebabkan perubahan posisi kereta.
3. Dua kereta meminta blok eksklusif bersamaan. Hanya satu menerima akses.
4. Pemain terlambat dan NPC menunggu; jadwal referensi tetap tidak berubah.
5. Pemain tiba terlalu cepat; belum dapat memulai departure sebelum waktu yang diizinkan.
6. Pintu terbuka ketika pemain meminta traksi; sistem menolak.
7. Boarding berkurang secara visual pada preset rendah tanpa mengubah jumlah logical passengers.
8. Dua kereta melewati satu crossing; palang tidak terbuka sebelum keduanya selesai.
9. Kamera berputar cepat dan chunk yang pernah terlihat kembali tanpa pop-in berlebihan.
10. Data chunk gagal fetch; game tidak crash dan state tetap tersedia selagi halaman masih terbuka.
11. Rotate mobile portrait → landscape dan kembali, without lost input.
12. Reload atau tab baru menghapus seluruh state pemain; tidak ada restore, cookie, storage persisten atau request POST gameplay.
13. Jam sibuk menghasilkan crowd berbeda dari jam sepi pada profil sintetis; tiap gerbong dapat memiliki kepadatan berbeda.
14. Alighting dan boarding memenuhi conservation per gerbong, kapasitas maksimal dan antrean tersisa.
15. Preset rendah, sedang dan tinggi menjaga logical occupancy yang identik; visual dan audio mencerminkan rasio aktual.
16. Semua aset yang dipakai lulus validasi lisensi, hash, GLB/glTF, material, animasi, LOD, audio dan performa sebelum implementasi gameplay.
17. Paket sintetis menampilkan label pada pemilihan trip, ringkasan dan HUD. Build rilis menolak paket yang diberi klasifikasi resmi tanpa bukti hak penggunaan dan distribusi, serta geometri atau aset eksternal tanpa status hak yang disetujui.

Ambang CI awal: coverage branch ≥80% pada modul domain/simulation kritis. Uji skenario dan invariant dengan golden fixture sintetis di CI dan jadwal sintetis berlabel di staging. Dataset resmi hanya masuk staging setelah pemeriksaan hak dan kualitas data lulus.

## 19. Roadmap pengembangan

Pengembangan seluruh Jabodetabek adalah proyek besar terutama untuk geometri, aset stasiun dan QA jadwal. Gunakan satu vertical slice untuk memastikan engine ringan sebelum memperluas coverage.

| Fase | Prioritas | Deliverable dan exit gate |
|---|---|---|
| 0A. Produksi dan verifikasi aset | P0 BLOCKER | Inventaris seluruh kategori aset rilis, produksi aset khas orisinal, audit komponen generik berlisensi, manifest dan quality gate |
| 0B. Data & preproduction validation | P0 BLOCKER | Paket geometri yang boleh didistribusikan, jadwal sintetis berlabel, validasi schema dan sumber, serta uji aset di viewer/benchmark terisolasi |
| 1A. Prototype teknis | P0 | Hanya setelah 0A/0B lulus: benchmark WebGL2, track graph, 1 kereta, 1 chunk |
| 1. Vertical slice | P0 | Segmen Depok–Citayam–Bojong Gede sebagai kandidat latihan, lintasan terverifikasi, fixed step, HUD, empat kamera, kontrol mobile |
| 2. Operasional | P0 | Jadwal, stop state machine, pintu/boarding, NPC train, blok abstrak, hasil sementara dan crowd per gerbong |
| 3. Dunia hidup | P1 | Stasiun, NPC peron dan trotoar, kendaraan, perlintasan, audio, streaming dan presets |
| 4. Lintas pertama lengkap | P1 | Bogor Line termasuk layanan relevan cabang Nambo dan terminus sesuai jadwal; validasi dari awal ke akhir |
| 5. Ekspansi jaringan | P1 | Cikarang, Rangkasbitung, Tangerang, Tanjung Priok; model data semua pola yang tersedia; pack terpisah |
| 6. Armada & visual | P1 | Katalog rangkaian kompatibel, LOD assets, interior kabin original, high preset yang telah diprofiling |
| 7. Rilis | P0 | QA semua perangkat acuan, audit keamanan, atribusi, deployment CDN, rollback dan dokumentasi |
| 8. Peningkatan | P2 | Variasi cuaca/day-night, gamepad dan tantangan tambahan tanpa penyimpanan data pemain |

Segmen prototipe adalah pilihan awal yang dapat diganti. Rute latihan pendek merupakan pengecualian terhadap aturan start terminus/dipo pada sesi standar. Skenario standar menggunakan start yang valid berdasarkan itinerary. Jangan memasarkan versi vertical slice sebagai seluruh Jabodetabek.

## 20. Backlog awal yang siap dijadikan issue

| ID | Judul | Dependensi |
|---|---|---|
| ASSET-001 | Inventaris seluruh aset, cari sumber legal, catat lisensi, status unduh dan gap | - |
| ASSET-002 | Produksi aset khas orisinal seluruh lintas dan verifikasi hak distribusi komponen generik | ASSET-001 |
| ASSET-003 | Siapkan LOD, GLB/KTX2/audio, rig, animasi, manifest hash, provenance dan benchmark aset | ASSET-002 |
| ASSET-004 | Siapkan jadwal sintetis berlabel dan geometri yang boleh didistribusikan, audit hak dan kualitas, lulus Asset & Data Gate | ASSET-001–003 |
| KRL-001 | Setup pnpm monorepo, TypeScript strict, lint, format dan CI | ASSET-004 (blocker) |
| KRL-002 | Define contracts untuk track, station, calendar, trip, train, manifest | 001 |
| KRL-003 | Buat ETL geometri dan validation report pada segmen latihan | 002 |
| KRL-004 | Parser jadwal versioned, klasifikasi sumber dan golden fixture sintetis | 002 |
| KRL-005 | Implement track cursor, spline sampling dan floating origin | 003 |
| KRL-006 | Simulation clock, input commands dan fixed step | 002 |
| KRL-007 | Train dynamics, bogie pose dan consist renderer | 005, 006 |
| KRL-008 | Original cab/exterior asset dan LOD pipeline | 007 |
| KRL-009 | Wizard lintas, asal, trip dan rangkaian dengan label jadwal sintetis | 002, 004 |
| KRL-010 | Empat camera modes + keyboard/touch adapters | 007 |
| KRL-011 | HUD, minimap dan landscape handling | 006, 009 |
| KRL-012 | World chunk streaming, culling dan LRU resource lifecycle | 003, 005 |
| KRL-013 | Preset Low/Medium/High dan dynamic resolution | 012 |
| KRL-014 | Station stop/door/boarding state machine | 006, 004 |
| KRL-014A | Kepadatan dan distribusi per gerbong, cohort penumpang, interior LOD, audio crowd dan HUD okupansi | 014, 008, 012 |
| KRL-015 | Block reservation, speed profile dan NPC train scheduler | 004, 006 |
| KRL-016 | Station NPC crowd dan pedestrian path | 012, 014 |
| KRL-017 | Road lane graph, mobil/motor dan traffic queue | 003, 012 |
| KRL-018 | Perlintasan virtual dan audio alarm | 015, 017 |
| KRL-019 | Web Audio mixer, horn dan announcement system | 006, 014 |
| KRL-020 | Skor sementara, session reset tanpa persistensi dan pemulihan context dalam RAM | 014, 015 |
| KRL-021 | Device test matrix, performance gate, security scan | 010–020 |
| KRL-022 | Publish Bogor route pack terverifikasi | 003–021 |
| KRL-023 | Ekspansi route packs lintas lainnya | 022 |
| KRL-024 | Full fleet catalog dan high-quality assets | 008, 022 |
| KRL-025 | Release checklist, CDN deploy dan audit tanpa storage/pelacakan | 021–024 |

## 21. Kriteria keberhasilan versi pertama

Produk dapat dinyatakan siap rilis apabila:
- Kelima lintas dalam ikhtisar cakupan tersedia sesuai sumber yang diverifikasi dan batas data dilaporkan.
- Pemain dapat memilih perjalanan valid, rangkaian, terminus/dipo kompatibel, menjalankan perjalanan dan menyelesaikannya.
- NPC kereta bergerak dan terkendali di lintasan yang sama berdasarkan jadwal virtual.
- Penumpang dapat naik/turun, kepadatan tiap gerbong berubah berdasarkan permintaan, pintu mengikuti state machine, dan waktu perjalanan dapat dievaluasi hanya di layar.
- Empat kamera berfungsi tanpa memengaruhi state simulasi.
- Dunia jalan/peron hidup, termasuk palang dan antrean kendaraan di perlintasan yang dimodelkan.
- Preset rendah/sedang/tinggi tersedia; hasil benchmark perangkat acuan memenuhi target yang disepakati atau deviasi dicatat.
- Ponsel dan tablet landscape serta desktop dapat menggunakan seluruh kontrol inti dengan browser yang didukung.
- Loading progresif, culling, LOD dan cleanup telah diuji pada perjalanan panjang.
- Pengumuman stasiun, klakson, pintu, penumpang, rel dan alarm terdengar dengan kontrol mute/subtitle yang sesuai.
- Aset khas dan identitas gim dibuat orisinal. Seluruh konten eksternal memiliki provenance dan bukti hak distribusi. Jadwal sintetis dapat dipakai untuk rilis setelah lulus QA serta pemeriksaan label di manifest dan UI.
- Tidak ada login, data pemain persisten, cookie gameplay, analytics, riwayat atau backend gameplay. Reset setelah reload dan audit network/storage berhasil.
- Asset & Data Gate lulus sebelum mulai pengembangan, tidak ada aset wajib berstatus pending.
- Tidak ada bug kritis keamanan/regresi yang belum ditangani dan rollback deployment berhasil diuji.

## 22. Risiko dan keputusan yang masih terbuka

| Risiko/keputusan | Penanganan |
|---|---|
| Jadwal resmi KAI dan KAI Commuter di luar cakupan V1 | Rilis jadwal sintetis berlabel pada lintas yang tervalidasi |
| Geometri rel/stasiun tidak sempurna | Audit koridor, metadata accuracyClass, validasi visual dan koreksi yang berizin |
| Simulasi dipo tidak memiliki jadwal pergerakan kosong publik | Skenario dipo disederhanakan dan ditandai simulasi |
| Mobile GPU dan RAM berbeda | Device benchmark, preset auto, dynamic resolution, low memory fallback |
| Aset realistis mahal dibuat | Mulai stasiun percontohan, reusable procedural kits, LOD, prioritas landmark |
| Banyak NPC dan kereta jadwal aktif | Simulation LOD, dispatcher abstrak, pooling, worker jika profiling membuktikan |
| Proyek tidak memiliki izin dari KAI maupun KAI Commuter | Gunakan identitas, model, livery, papan nama dan audio orisinal. Simpan bukti hak distribusi untuk setiap materi eksternal yang dipakai |
| Format jadwal berubah | Import adapter terpisah, schema/version migration, snapshot immutable |
| Jadwal tidak cocok dengan fisika standar | Review trip feasibility, proper dwell estimation yang dilabeli, jangan memalsukan waktu |
| Cakupan perangkat | Minimum support perlu ditetapkan sesudah benchmark; perangkat lawas tanpa WebGL2 tidak didukung |

Keputusan yang diambil dalam PRD tanpa spesifikasi lebih lanjut: nama sementara Lintas KRL, single-player V1, empat kamera ditafsirkan sebagai cab/chase/overhead/free roam, visual world bebas tetapi logic mempertahankan jalur, tanpa login atau persistensi data pemain, pengembangan bertahap mulai segmen latihan Depok. Bobot skor, ukuran chunk dan target performa adalah parameter awal yang harus diuji.

## 23. Asset-first preproduction: wajib sebelum pengembangan

Asset sourcing merupakan stage gate, bukan pekerjaan yang ditunda hingga fitur game selesai. Lihat dokumen pendamping ASSET_CATALOG_LINTAS_KRL_V1.md untuk inventaris semua kategori, tautan kandidat sumber, lisensi yang dilaporkan, kebutuhan modifikasi, daftar aset khusus yang harus dibuat dan acceptance checklist.

### 23.1 Urutan kerja yang wajib
1. Buat asset register yang mencakup semua lintas, semua formasi akan dirilis, stasiun/peron, kabin dan interior, material, rel, perlintasan, lingkungan, NPC, kendaraan, audio, UI, jadwal dan peta.
2. Untuk komponen generik pihak ketiga, gunakan sumber gratis dengan lisensi publik yang sesuai, misalnya CC0 atau CC BY. Periksa asal karya, syarat distribusi dan atribusi. Jika perlu menghubungi pihak lain untuk memperoleh persetujuan, ganti sumber atau buat aset orisinal.
3. Produksi aset khas orisinal untuk KRL, gerbong, dipo, stasiun, signage dan pengumuman. Gunakan hanya komponen generik dengan hak yang terverifikasi.
4. Verifikasi lisensi per file dan bukti sumber; catat asset ID, URL, pembuat, lisensi, versi/hash, format, ukuran, polygon, material, animasi, dimensi dan status.
5. Siapkan master source, runtime GLB/texture/audio serta LOD. Periksa orientation, scale, pivot, material, rig, animation clips dan metadata domain.
6. Validasi visual serta performa di viewer/benchmark terisolasi, tanpa mulai implementasi fitur permainan.
7. Validasi geometri yang boleh didistribusikan dan jadwal sintetis berlabel untuk seluruh cakupan. Buat paket statis dari snapshot dan input proyek yang terdokumentasi.
8. Asset & Data Gate lulus setelah semua file aset wajib orisinal atau berlisensi sesuai §13.4 dan berstatus APPROVED/READY, geometri memiliki bukti hak distribusi, serta jadwal lulus QA dan pemeriksaan klasifikasi. Jadwal sintetis berlabel memenuhi gate. Setup dan pengembangan game dimulai setelah gate lulus.
9. Jika cakupan perlu diturunkan, minta keputusan pengguna dahulu. Jangan mengklaim seluruh aset lengkap hanya karena ada model generik.

### 23.2 Struktur dan validasi
- source-art/ menyimpan master yang boleh disimpan untuk tim; runtime-assets/ berisi hasil optimasi yang boleh didistribusikan.
- KRL: komponen modular untuk cab car/middle car, bogie, pantograf dekoratif, pintu, kursi, tiang, jendela, slot penumpang, variasi formasi dan LOD; model tidak mengambil aset dari game lain.
- Stasiun: prefab modul peron, atap, tangga, papan nama original, bangku, area tunggu; landmark khusus per stasiun yang dibutuhkan.
- Lingkungan: rumah dan ruko Indonesia, vegetasi, trotoar, jalan, kendaraan, perlintasan, jembatan dan props yang sesuai koridor.
- Audio: loop traksi/roda/crowd sepi–ramai–padat, horn, pintu, alarm, traffic, announcer original; normalize, trim, crossfade dan encode format browser.
- Manifest memuat sourceRef, licenseRef, bukti hak distribusi untuk konten eksternal dan klasifikasi sumber jadwal. Proses build menolak konten yang gagal pemeriksaan.
- Untuk asset pack yang melarang distribusi file mentah, jangan gunakan pada web jika output dapat diunduh dan lisensinya tidak mengizinkan skenario itu. Catat keputusan per aset.

Status saat revisi: sumber kandidat telah ditelusuri, belum seluruh file diunduh atau diproduksi. Asset & Data Gate belum lulus dan pengembangan gameplay belum dimulai.

## 24. Referensi teknis dan data

- INSYNTIVE, NYELIP! TB Simatupang, referensi konsep game kendaraan browser (menu dan dukungan perangkat diperiksa): https://insyntive.com/tbsimatupang/
- Three.js, dokumentasi dan WebGPURenderer: https://threejs.org/docs/ dan https://threejs.org/manual/pages/webgpurenderer
- MDN, Screen Orientation API dan keterbatasan lock: https://developer.mozilla.org/en-US/docs/Web/API/ScreenOrientation/lock
- OpenStreetMap, penggunaan data dan atribusi: https://wiki.openstreetmap.org/wiki/Using_OpenStreetMap dan https://www.openstreetmap.org/copyright
- Sumber data lainnya yang belum didapatkan harus dicatat di data-provenance pada implementasi.

PRD ini adalah spesifikasi pengembangan, bukan aplikasi yang telah dibangun. Target performa, jadwal lengkap, cakupan stasiun aktual, hak penggunaan aset, dan kompatibilitas perangkat belum tervalidasi melalui pengujian implementasi. Dokumen pendamping merupakan katalog kandidat dan gap aset, bukan folder yang telah berisi seluruh file aset.
