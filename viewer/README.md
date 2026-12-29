# Viewer inspeksi 3D Lintas KRL

Viewer menampilkan model GLB KRL, prefab tiga stasiun dan data rel Depok–Citayam–Bojong Gede. Model, data dan library disajikan secara lokal. Tampilan memerlukan browser dengan WebGL2.

## Menjalankan

Dari root proyek, gunakan Node.js 22 dan jalankan:

```powershell
npm.cmd --prefix viewer ci
npm.cmd --prefix viewer start
```

Buka [viewer lokal](http://127.0.0.1:5173/). Instalasi dependensi pertama memerlukan koneksi npm. Setelah itu viewer memakai aset lokal. Jika port 5173 sedang dipakai, set `$env:KRL_VIEWER_PORT = '5181'` sebelum menjalankan server.

## Inspeksi

- **Model KRL** menampilkan kereta kepala atau tengah pada LOD 0–3. Tombol **Kiri** dan **Kanan** memainkan klip GLB untuk sisi masing-masing. **Lihat kiri** dan **Lihat kanan** mengarahkan kamera ke sisi pintu yang dipilih.
- Pilih **Depok**, **Citayam**, atau **Bojong Gede**, lalu ganti **Rel uji** untuk memindahkan kereta ke marker stasiun di jalur terkait. **Atas** membantu membandingkan prefab dengan garis peron OSM yang berwarna magenta. Kedua layer dapat disembunyikan secara terpisah.
- **Koridor rel** menampilkan dua jalur penuh. Pilih label stasiun di tampilan 3D untuk pindah ke inspeksi stasiun. Di luar marker ujung rute, rel konteks yang terbaca di tampilan stasiun berasal dari way utama di snapshot OSM yang sama.

## Membaca hasil cek peron

Jarak OSM diukur pada potongan horizontal di tengah empat pintu setiap sisi. Viewer mencari tepi geometri sampai 12 m dari sumbu kereta dan menampilkan rentang serta jumlah pintu yang memiliki potongan terpetakan. Kolom prefab menggunakan batas deck konkret dari GLB. Tanda minus berarti deck atau tepi berada di dalam lebar visual kereta, sedangkan tanda `—` berarti tidak ada potongan pada sisi tersebut dalam jangkauan ukur. Overlay OSM ditampilkan pada tinggi bantu untuk keterbacaan.

Pada marker Depok, dua jalur uji OSM terpisah sekitar 23,39 m, sedangkan acuan prefab 4,70 m. Pada Citayam, acuan prefab lebih sempit daripada jarak jalur OSM dan deck beririsan dengan lebar model pada sisi tertentu. Bojong Gede memiliki jarak sumbu lebih dekat ke acuan prefab, dengan perbedaan posisi tepi antara prefab dan geometri terpetakan. Angka ini dipakai untuk memprioritaskan koreksi tata letak prefab. Tinggi peron, zona berhenti dan kecocokan naik-turun penumpang memerlukan verifikasi tersendiri.

Data geografis © OpenStreetMap contributors. [Lisensi OpenStreetMap](https://www.openstreetmap.org/copyright) · [Paket aset](../docs/ASET_DEPOK_CITAYAM_BOJONG_GEDE.md) · [Three.js](https://threejs.org/)
