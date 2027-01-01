# ASSET-002 · Sumber publik dan kandidat aset gratis

Lintas KRL adalah proyek independen yang tidak memiliki izin dari PT KAI maupun KAI Commuter. Gunakan aset dan data buatan proyek atau sumber eksternal gratis dengan lisensi publik yang sudah mencakup penggunaan dan redistribusi. Pengadaan dilakukan tanpa mengajukan permohonan arsip atau meminta izin kepada pihak mana pun.

## Temuan geometri publik

Penelusuran arsip publik pada 1 Januari 2027 menemukan gambar teknik historis untuk ketiga stasiun. Pada dokumen yang diperiksa, posisi tanda henti operasional dan tinggi peron aktual terhadap kepala rel belum bisa diverifikasi pada satu pun dari delapan jalur yang tercatat dalam buku saku 2022. Angka dalam viewer tetap berstatus simulasi. [Audit titik dan tinggi peron](ASET_DEPOK_CITAYAM_BOJONG_GEDE.md#verifikasi-titik-berhenti-dan-tinggi-peron) · [Issue ASSET-002](https://github.com/akbar875/KRLGame/issues/2)

### Bukti per jalur operasi

Penomoran mengikuti *Buku Saku Informasi Penggunaan Jalur dan Peron Stasiun Wilayah Kerja BTP Jakarta dan Banten Tahun 2022*, halaman cetak 14. Salinan terbaca ada di FlipHTML5 dan belum ditemukan pada portal penerbit. Arah berikut adalah catatan tahun 2022. Dua nomor rel uji viewer adalah indeks rute dan belum dipadankan dengan nomor jalur operasi. [Buku saku, halaman PDF 14](https://fliphtml5.com/osouu/amqn/BUKU_SAKU_INFORMASI_PENGGUNAAN_JALUR_DAN_PERON_STASIUN_WILAYAH_KERJA_BTP_JAKARTA_DAN_BANTEN_TAHUN_2022/)

| Stasiun | Jalur operasi | Arah layanan yang tercatat pada 2022 | Posisi henti aktual | Tinggi peron aktual |
| --- | ---: | --- | --- | --- |
| Depok | 1 | Jakarta Kota | Belum terverifikasi | Belum terverifikasi |
| Depok | 2 | Jakarta Kota / Bogor | Belum terverifikasi | Belum terverifikasi |
| Depok | 3 | Jakarta Kota / Bogor | Belum terverifikasi | Belum terverifikasi |
| Depok | 4 | Bogor | Belum terverifikasi | Belum terverifikasi |
| Citayam | 1 | Jakarta Kota | Belum terverifikasi | Belum terverifikasi |
| Citayam | 2 | Bogor / Cibinong | Belum terverifikasi | Belum terverifikasi |
| Bojong Gede | 1 | Bogor | Belum terverifikasi | Belum terverifikasi |
| Bojong Gede | 2 | Jakarta Kota | Belum terverifikasi | Belum terverifikasi |

### Gambar dan catatan yang diperiksa

| Sumber publik | Bukti yang dapat dipakai untuk audit |
| --- | --- |
| JICA/Bappenas, *SITRAMP Tahap I*, Januari 2001, Gambar 9.3.6, Depok Lama | Denah rencana mencantumkan acuan km 32+580, peron dan usulan bangunan di atas rel. Gambar tidak menunjukkan tanda henti per formasi atau beda tinggi terukur pada muka peron. [Sampul dan penerbit](https://openjicareport.jica.go.jp/pdf/11640604_01.PDF#page=1) · [Gambar Depok, hlm. 9-19](https://openjicareport.jica.go.jp/pdf/11640604_04.PDF#page=112) |
| JICA/Bappenas, Gambar 9.3.5, Citayam | Denah memakai acuan km 37+768. Potongan A–A di km 37+800 dan label `RH 119.274` berada pada gambar rencana peninggian dan perpanjangan peron. Label elevasi referensi itu tidak menyatakan beda tinggi peron terhadap kepala rel untuk tiap jalur. [Hlm. 9-18](https://openjicareport.jica.go.jp/pdf/11640604_04.PDF#page=111) |
| JICA/Bappenas, Gambar 9.3.4, Bojong Gede | Denah memakai acuan km 42+955. Potongan A–A di km 42+900 dan label `RH 140.935` berada pada gambar rencana. Rujukan kilometer menunjukkan lokasi gambar pada lintas dan tidak mengidentifikasi posisi henti tiap formasi. [Hlm. 9-17](https://openjicareport.jica.go.jp/pdf/11640604_04.PDF#page=110) |
| KAI Commuter, laporan tahunan 2017, hlm. 84–85 | Mencatat pengoperasian terowongan penyeberangan Citayam dan Bojong Gede pada September 2017. Catatan ini memberi tanggal perubahan fasilitas setelah studi 2001. [Laporan tahunan](https://www.commuterline.id/files/download/annual_report/Annual%20Report%20%202017.pdf#page=86) |
| BPTJ, laporan 2022–2023 dan RUP Kemenhub 2024 | Survei lapangan 2022 membahas akses dan utilitas. Laporan 2023 mencatat penyelesaian jembatan penghubung terminal. RUP 2024 memuat paket DED perluasan jembatan dan tidak menyertakan gambar hasil pekerjaan. [Survei BPTJ](https://ppid.dephub.go.id/fileupload/informasi-berkala/20240322112534.Laporan_Monitoring_Capaian_Kinerja_Triwulan_I_Tahun_2022_BPTJ_-_Gabungan.pdf#page=187) · [Laporan BPTJ 2023](https://ppid.dephub.go.id/fileupload/informasi-berkala/20240813144124.LAPTAH_BPTJ_Tahun_2023.pdf#page=28) · [RUP 2024](https://hubdat.dephub.go.id/documents/623/RUP_Kemenhub_2024_snEIpsj.pdf#page=22) |
| Snapshot OpenStreetMap | Enam node `stop_position` terhubung dengan rel uji. Di Depok, way `151411098` berlabel `1;2` dan way `28994183` berlabel `3;4`. Label peron membantu identifikasi, tetapi snapshot tidak menyediakan tinggi muka peron relatif terhadap kepala rel atau hubungan node ke tanda henti per arah dan formasi. [Bukti relasi dan node](../runtime-assets/depok-bojonggede/stop-evidence.json) · [ODbL dan atribusi](https://www.openstreetmap.org/copyright) |

Penelusuran mencakup arsip JICA, PPID/JDIH dan portal DJKA Kemenhub, laporan KAI Commuter, serta indeks SPSE dan RUP. Kata kunci menggabungkan nama stasiun dan variasi `Bojonggede` dengan `as-built`, `gambar kerja`, `potongan`, `DED`, `emplasemen`, `elevasi peron`, `tanda berhenti` dan padanannya dalam bahasa Inggris. Halaman detail LPSE lama tidak dapat dibuka saat pemeriksaan. Dokumen eksternal di atas dirujuk lewat tautan, tanpa menyalin gambar ke paket.

Validasi aktual memerlukan gambar terpasang atau hasil ukur bertanggal yang mengidentifikasi jalur dan sisi peron, posisi henti berdasarkan arah serta formasi, dan beda tinggi dari kepala rel ke permukaan peron pada posisi yang sama. Acuan kilometer stasiun, kelas tinggi nominal, dan hasil uji celah pintu sintetis belum memenuhi syarat tersebut.

## Kandidat aset generik gratis

| Kebutuhan | Kandidat berlabel CC0 |
| --- | --- |
| Peron | [Station Platform v2 oleh Tevy](https://tevy.dev/models/station-platform) |
| Rel | [Railway Track Straight v1 oleh Tevy](https://tevy.dev/models/rail-track-straight) |
| Kendaraan generik | [Public Transport Pack oleh Quaternius](https://quaternius.com/packs/publictransport) |

Sebelum mengimpor kandidat, cocokkan file yang dipilih dengan lisensi pada sumbernya. Catat versi, pembuat, tautan lisensi dan atribusi yang berlaku, lalu uji penyesuaian aset pada viewer. Gunakan aset buatan proyek atau pengganti gratis jika sumber yang ada mensyaratkan persetujuan tambahan atau lisensinya tidak jelas. Lisensi font, audio dan aset lain yang sudah tercatat dapat dilihat di [manifest paket](../runtime-assets/depok-bojonggede/manifest.json).
