# Backlog Game
 
Mini Project 1 Back End. Aplikasi web sederhana untuk mencatat game yang mau, sedang, atau sudah dimainkan.
 
## Fitur
- Tambah game lewat form dengan validasi (judul, platform, jam main, status)
- Edit dan hapus game
- Simulasi loading dan error saat menyimpan (async/await, Promise, setTimeout, try...catch)
- Data disimpan sementara di array (in-memory)
 
## Cara Menjalankan
1. Clone repository ini
2. Buka folder project di VS Code
3. Install extension **Live Server**
4. Klik kanan `index.html`, pilih **Open with Live Server**
 
## Struktur Folder
```
├── index.html
├── css/
│   └── style.css
├── src/
│   ├── data/
│   │   └── state.js       # data dan fungsi tambah/edit/hapus
│   ├── utils/
│   │   ├── helpers.js     # validasi form
│   │   └── asyncSim.js    # simulasi delay dan error
│   ├── ui/
│   │   └── render.js      # tampilan (DOM)
│   └── app.js             # event handler, penghubung semua file
├── .gitignore
├── package.json
└── README.md
```
 
## Teknologi
HTML, CSS, Vanilla JavaScript (ES Modules)
 