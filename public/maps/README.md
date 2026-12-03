# Panduan Menambahkan Peta QGIS ke Patikraja Map

Folder ini (`public/maps/`) disiapkan untuk menampung hasil ekspor peta dari **QGIS**.
Aplikasi React sudah dikonfigurasi agar dapat membaca file peta secara langsung melalui 2 cara:

## Cara 1 — Menggunakan Plugin `qgis2web` (Direkomendasikan)
1. Di QGIS, buka plugin **qgis2web** (`Web -> qgis2web -> Create web map`).
2. Ekspor peta ke folder sementara, lalu salin seluruh isi folder hasil ekspor (`index.html`, `layers/`, `styles/`, `resources/`, dll) ke salah satu subfolder berikut:
   - Peta Kecamatan Patikraja: `public/maps/kecamatan-patikraja/`
   - Peta Desa Sidabowa: `public/maps/sidabowa/`
   - Peta Desa Patikraja: `public/maps/patikraja/`
   - Peta Desa Notog: `public/maps/notog/`
   - Peta Desa Kedungrandu: `public/maps/kedungrandu/`
3. Pastikan di dalam masing-masing folder terdapat file `index.html`.
4. Di file `src/data/mapsData.js`, ubah properti `qgisReady: true` atau biarkan sistem mendeteksi otomatis saat tombol/mode **QGIS Embed** dipilih.

## Cara 2 — Menggunakan File `GeoJSON`
1. Di QGIS, klik kanan layer -> **Export -> Save Features As...**
2. Pilih format **GeoJSON** dengan CRS **EPSG:4326 (WGS 84)**.
3. Simpan ke folder `public/maps/` sesuai nama file di `src/data/mapsData.js`:
   - `public/maps/kecamatan-patikraja.geojson`
   - `public/maps/sidabowa.geojson`
   - `public/maps/patikraja.geojson`
   - `public/maps/notog.geojson`
   - `public/maps/kedungrandu.geojson`
4. Website akan otomatis memuat dan menampilkan layer GeoJSON tersebut di atas peta interaktif Leaflet.
