// Semua nama file dihitung dari folder media. Pertahankan urutan bab.
const config = {
  nama: "Azahra Putia Aura Dermawan",
  panggilan: "Jahra Tubles",
  umur: 18,
  langit: ["#ffa2ca","#ffc4db","#ffe3ce"],
  tombol: "#df286e",
  stiker: ["♥","★","♫"],
  pembuka: "Hampir 12 tahun temenan. Sekali ini aja, coba kamu panggil aku pakai nama asli.",
  kuis: [
    {
      tanya: "Kalau waktu SD kamu Gehi, aku siapa?",
      pilihan: ["Cireng","Gehu","Pak Doni"],
      benar: 1,
      salah: ["Ini ulang tahun kamu, bukan lagi pesen gorengan.", "", "Pak Doni kok ikut masuk pilihan jawaban. Maaf ya, Pak."],
      balasan: "Gehi sama Gehu. Aku tadinya mau jelasin asal-usulnya di sini. Tapi coba kamu yang cerita dulu, aku mau denger versi kamu wkwk."
    },
    {
      tanya: "Sejak SMP, aku manggil kamu Jahra Tubles. Kamu manggil aku…",
      pilihan: ["Ferdinan","Kak Ferdinan","Peler"],
      benar: 2,
      salah: ["Bagus. Coba dibiasain mulai hari ini. Sekarang jawab yang jujur.", "Sopan banget. Kamu siapa?", ""],
      balasan: "Nah kan. Nama aku bagus-bagus, nasibnya begini. Buat yang ikut baca, e-nya pakai e Sumatra ya. Udah, jangan dibahas lagi."
    }
  ],
  bab: [
    { nama: "Gehi & Gehu", isi: [
      ["pas.jpg","Foto resmi dulu","Empat kata, bagus semua. Terus aku lihat nama kamu dan mikir, kok bisa berakhir jadi Jahra Tubles, ya?"],
      ["1.mp4","Lagu yang lagi viral","Tadinya aku mau cari tahu lagu favorit kamu. Terus aku nemu ini. Kayaknya aku perlu tanya langsung sama artisnya."]
    ]},
    { nama: "Sebelas detik", isi: [
      ["jalan.jpg","17.09.58","11 Agustus 2023. Ada yang udah nyaman nyender. Kamu sendiri kayak lagi mikirin masa depan. Coba tebak, berapa lama kamu bisa serius?"],
      ["4.mp4","17.10.09","Sebelas detik, Jah. Udah senyum, udah peace. Terus kameranya pindah dan ternyata ada yang tidurnya lebih niat lagi."],
      ["5.mp4","Bentar, ada artis.","Kacamata gelap, HP, sama selimut ungu. Jujur aku bingung, kamu mau menghindari paparazi atau mau tidur?"]
    ]},
    { nama: "Mood hari ini", isi: [
      ["pojok.jpg","Pojok kelas","Aku kalau mau ngajak kamu ngobrol serius suka mikir dulu. Hari ini dapet Jahra yang bisa diajak diskusi atau yang habis ini jawabnya bikin aku bengong?"],
      ["2.mp4","Harusnya tinggal meluncur","Sempat kepikiran buat motong bagian nunggu di atas. Tapi justru itu bagian yang bikin aku ketawa. Ayo, Jah. Aku tungguin."],
      ["3.mp4","Ada botol, ada topi…","Aku kasih kamu kesempatan buat jelasin sendiri kenapa dari dua botol air bisa sampai ketawa begini. Silakan. Aku dengerin."]
    ]},
    { nama: "Satu foto lagi", isi: [
      ["kaca.jpg","17 Desember 2025","Dari semua foto, aku malah pengin nyimpen yang ini. Gunungnya bagus, lampunya bagus, terus kita milih foto di cermin yang bikin muka ke mana-mana. Ya, cocok sih."]
    ]}
  ],
  surat: [
    "Jah, aku dari tadi ngebayangin kamu baca ini sambil cengengesan. Terus kalau aku tanya, pasti bilangnya “apaan sih”.",
    "Pas nyari foto sama video buat ini, aku baru kepikiran. Dari 18 tahun kamu hidup, hampir 12 tahunnya aku udah kenal kamu. Lama juga ya, Gehi.",
    "Aku seneng bisa ngobrol serius sama kamu. Aku juga seneng kalau obrolannya tiba-tiba nggak jelas sampai aku lupa tadi kita lagi bahas apa. Dua-duanya bakal aku kangenin kalau suatu hari kita udah makin sibuk.",
    "Di umur 18 ini, semoga kamu punya banyak kesempatan buat nyobain hal yang dari dulu kamu pengin. Kalau ternyata kamu berubah pikiran di tengah jalan, ya gapapa. Lagu favorit kamu aja aku udah nyerah ngikutinnya.",
    "Kalau lagi capek dan pengin cerita, aku masih mau dengerin. Kalau cuma mau ngirim video aneh juga boleh. Tapi kamu sekarang tau risikonya. Bisa jadi website.",
    "Selamat ulang tahun, Jahra. Makasih udah jadi temen aku selama ini. Nanti kalau genap 12 tahun, kita foto bareng ya. Sekali aja yang bener."
  ],
  tanda: "Gehu, sebelum namanya diganti lagi."
};
