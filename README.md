# SortEdu - Game Sorting Buah Interaktif Real-time 🍌🍅🍏

SortEdu adalah aplikasi web edukasi interaktif yang dirancang khusus untuk anak-anak dengan gangguan motorik. Menggunakan webcam dan sistem AI **YOLOv8** untuk deteksi objek secara real-time, anak-anak dapat bermain sambil melatih koordinasi motorik kasar dan spasial melalui game menyortir buah yang menyenangkan.

Desain UI game ini mengadopsi gaya visual yang ramah anak, terinspirasi dari estetika **Gartic.io** (warna pastel, font gelembung, border tebal kartun, animasi dinamis, serta efek suara instan).

---

## Fitur Utama

1.  **Deteksi Real-time YOLOv8**: Menganalisis frame kamera secara langsung untuk mendeteksi:
    *   `yellow_banana` (Pisang Kuning 🍌)
    *   `red_tomato` (Tomat Merah 🍅)
    *   `green_tomato` (Tomat Hijau / belum matang 🍏)
2.  **Mode Sandbox / Fallback Otomatis**: Jika Anda belum melatih model custom, server akan otomatis menggunakan model default `yolov8n.pt` dan memetakan objek di sekitar (misalnya pisang standard, apel/jeruk sebagai pengganti tomat merah, serta bola hijau/brokoli sebagai pengganti tomat hijau). Dilengkapi dengan **analisis warna HSV** untuk membedakan tomat merah dan tomat hijau secara instan!
3.  **Aksesibilitas Tinggi untuk Gangguan Motorik**:
    *   **Bantuan Suara (TTS)**: Instruksi game dibacakan keras-keras dalam Bahasa Indonesia ("Cari Pisang Kuning!").
    *   **Tombol Besar & Spasi Lebar**: Memudahkan penekanan tombol dan mencegah klik yang tidak sengaja.
    *   **Mode Sabar (Timer Mati)**: Menghapus batas waktu bermain untuk mengurangi kecemasan dan tekanan pada anak.
    *   **Sensitivitas Deteksi Dinamis**: Slider untuk mempermudah deteksi di ruangan yang kurang cahaya.
4.  **Tingkat Permainan Edukatif (Level 1-5)**:
    *   **Level 1-3**: Menemukan buah satu per satu (Pisang Kuning, Tomat Merah, Tomat Hijau).
    *   **Level 4**: Menemukan 2 buah sekaligus (Pisang Kuning + Tomat Merah) untuk melatih koordinasi tangan ganda.
    *   **Level 5 (Sortir Spasial)**: Memilah buah ke keranjang kiri (Tomat Hijau) atau keranjang kanan (Tomat Merah) berdasarkan posisi visual di layar kamera.
5.  **Log Aktivitas & Skor ala Gartic.io**: Menampilkan log aksi real-time dan teman bermain AI ("Robot Pintar 🤖") untuk menyemangati anak.

---

## Cara Menjalankan Aplikasi Web

Project ini sudah dilengkapi script otomatis untuk mengunduh modul Python, mengompilasi frontend React, dan menjalankan server web.

### Langkah-langkah:

1.  Buka terminal/PowerShell di direktori project ini.
2.  Jalankan perintah berikut:
    ```bash
    python run.py
    ```
3.  Script akan secara otomatis:
    *   Menginstal pustaka Python yang diperlukan dari `requirements.txt`.
    *   Mengompilasi aset frontend React menggunakan Vite ke folder `backend/dist`.
    *   Menjalankan server web FastAPI pada alamat `http://localhost:8000`.
    *   Membuka browser Anda secara otomatis ke halaman game.

*Catatan: Pastikan Node.js sudah terinstal di komputer Anda untuk proses kompilasi frontend pertama kali.*

---

## Struktur Folder Project

```text
SortEdu/
├── README.md                 # Petunjuk penggunaan utama (file ini)
├── requirements.txt          # Daftar pustaka Python backend
├── run.py                    # Script startup otomatis sekali klik
│
├── backend/
│   ├── app.py                # Server FastAPI & WebSocket deteksi YOLOv8
│   ├── dist/                 # Folder hasil kompilasi frontend (HTML/CSS/JS)
│   └── model/
│       ├── collect_data.py   # Alat pengambil foto dataset lewat webcam
│       ├── train.py          # Script untuk melatih model YOLOv8 custom
│       ├── README.md         # Panduan cara melatih model & format dataset
│       └── custom_yolo.pt    # File model hasil training (dibuat setelah training)
│
├── frontend/
│   ├── package.json          # Library & dependencies React
│   ├── vite.config.js        # Konfigurasi compiler Vite
│   ├── index.html            # File HTML utama
│   └── src/
│       ├── main.jsx          # Entry point React
│       ├── App.jsx           # Logika game, level, dan layout dashboard
│       ├── index.css         # Desain UI tema kartun & HSL styling
│       ├── components/
│       │   ├── GameScreen.jsx   # Stream webcam, WebSocket, & kotak pembatas
│       │   ├── ScoreBoard.jsx   # Papan skor pemain dan Robot Pintar 🤖
│       │   ├── ActivityLog.jsx  # Obrolan aktivitas log game ala Gartic.io
│       │   └── ControlPanel.jsx # Menu aksesibilitas dan pengaturan
│       └── utils/
│           ├── audio.js         # Sintesis suara beeps, clicks, & victory (Web Audio API)
│           └── tts.js           # Mesin pengucap instruksi Bahasa Indonesia (SpeechSynthesis)
```

---

## Melatih Model YOLO Custom Anda Sendiri

Untuk melatih model agar secara presisi mendeteksi pisang kuning, tomat merah, dan tomat hijau Anda:
1.  Kumpulkan gambar menggunakan webcam Anda dengan menjalankan:
    ```bash
    python backend/model/collect_data.py
    ```
    Tekan tombol `1`, `2`, atau `3` untuk memotret buah Anda.
2.  Buka [backend/model/README.md](file:///d:/Penyimpanan%20Utama/Documents/4_Study%20Documents/1_Politeknik%20Elektronika%20Negeri%20Surabaya/Semester%202/PRAKTIKUM%20/%20PRAK.%20PEMROSESAN%20DATA/SortEdu/backend/model/README.md) untuk melihat panduan lengkap pelabelan di Roboflow dan cara menjalankan training (`train.py`).

Selamat bermain dan belajar! 🎮🌟
