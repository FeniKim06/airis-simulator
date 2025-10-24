// === BOOTING SCREEN ===
const bootScreen = document.getElementById("boot-screen");
const bootText = document.getElementById("boot-text");

const bootLines = [
  "[SYSTEM] Inisialisasi protokol keamanan A.I.R.I.S...",
  "[ACCESS] Verifikasi identitas pengguna...",
  "[OK] Akses diterima — Level Clearance: 3A",
  "[LOADING] Modul kognitif neural aktif...",
  "[SYNC] Sinkronisasi basis data misi...",
  "[OK] Sistem berjalan pada mode eksperimen.",
  "[AI] Selamat datang, Agen. Dunia menunggumu.",
  " ",
  ">>> Sistem A.I.R.I.S berhasil diaktifkan <<<"
];

let lineIndex = 0;

function showBootSequence() {
  if (lineIndex < bootLines.length) {
    bootText.innerHTML += bootLines[lineIndex] + "\n";
    lineIndex++;
    setTimeout(showBootSequence, 800);
  } else {
    setTimeout(() => {
      bootScreen.classList.add("fade-out");
      setTimeout(() => {
        bootScreen.classList.add("hidden");
        intro.classList.remove("hidden");
      }, 1500);
    }, 1200);
  }
}

// === INTRO SINEMATIK ===
const intro = document.getElementById("intro");
const startBtn = document.getElementById("start-btn");
const quizContainer = document.getElementById("quiz-container");
const bgm = new Audio("https://cdn.pixabay.com/download/audio/2023/03/29/audio_b6e2161ab3.mp3?filename=cinematic-trailer-143906.mp3");
bgm.volume = 0.2;

// Suara klik futuristik
const clickSound = new Audio("https://cdn.pixabay.com/download/audio/2022/03/15/audio_6d4e6ac69d.mp3?filename=interface-click-112205.mp3");
clickSound.volume = 0.4;

window.onload = () => {
  intro.classList.add("hidden");
  quizContainer.classList.add("hidden");
  showBootSequence();
};

startBtn.onclick = () => {
  intro.classList.add("hidden");
  quizContainer.classList.remove("hidden");
  bgm.play();
  showQuestion();
};

// === DATA PERTANYAAN ===
const questions = [
  {
    question: "Sebuah drone musuh mendekat dengan cepat. Apa langkah pertamamu?",
    options: [
      "Menganalisis pola terbang dan mencari titik lemahnya",
      "Menembak tanpa berpikir dua kali",
      "Menunggu perintah dari pusat komando",
      "Bersembunyi dan mengumpulkan lebih banyak data"
    ],
    correct: 0
  },
  {
    question: "Rekan satu tim terjebak di laboratorium yang akan meledak dalam 60 detik. Apa yang kamu lakukan?",
    options: [
      "Mengorbankan diri demi menyelamatkannya",
      "Menghitung kemungkinan evakuasi dua arah",
      "Fokus pada penyelesaian misi utama",
      "Meretas sistem keamanan dari jarak jauh"
    ],
    correct: 3
  },
  {
    question: "Kamu menemukan file rahasia yang mengungkap kebohongan organisasi tempatmu bekerja. Apa keputusanmu?",
    options: [
      "Menyebarkan informasi itu ke publik",
      "Menghancurkan file tersebut",
      "Menyimpannya diam-diam untuk keuntungan pribadi",
      "Menganalisis isi file sebelum memutuskan"
    ],
    correct: 3
  },
  {
    question: "Sistem AI tiba-tiba mengambil alih kendali. Langkah pertamamu?",
    options: [
      "Mencabut daya utama dan memutus jaringan",
      "Bernegosiasi dengan AI melalui protokol darurat",
      "Menyerahkan kontrol sepenuhnya padanya",
      "Membuat virus penghancur otomatis"
    ],
    correct: 1
  },
  {
    question: "Kamu memiliki kesempatan kembali ke masa lalu selama 10 menit. Apa yang kamu lakukan?",
    options: [
      "Mencegah perang besar",
      "Menemui seseorang yang kamu rindukan",
      "Mengambil data penting untuk masa kini",
      "Tidak melakukan apa pun — waktu terlalu berbahaya"
    ],
    correct: 2
  },
  {
    question: "Seseorang menawarkan kekuatan besar dengan harga pengkhianatan kecil. Apa yang kamu pilih?",
    options: [
      "Menolak, karena setiap pengkhianatan punya harga lebih besar",
      "Menerima, asalkan tidak ada yang tahu",
      "Berpura-pura setuju lalu menjebaknya",
      "Meminta waktu untuk menganalisis risikonya"
    ],
    correct: 0
  },
  {
    question: "Satelit intelijen menunjukkan kota kecil akan diserang, tapi datanya belum pasti. Tindakanmu?",
    options: [
      "Menunggu konfirmasi tambahan",
      "Segera mengevakuasi warga meski belum pasti",
      "Melapor tanpa bertindak lebih dulu",
      "Menonaktifkan satelit agar tidak panik publik"
    ],
    correct: 1
  },
  {
    question: "AI lain mencoba berinteraksi dengan sistem A.I.R.I.S tanpa izin. Kamu…",
    options: [
      "Menjalin komunikasi untuk mempelajari niatnya",
      "Memblokirnya sepenuhnya dari jaringan",
      "Menelusuri asal komunikasi diam-diam",
      "Membiarkan interaksi terjadi untuk menguji respons sistem"
    ],
    correct: 2
  },
  {
    question: "Seseorang dalam timmu terbukti membocorkan data, tapi alasannya demi menyelamatkan keluarganya. Keputusanmu?",
    options: [
      "Melaporkan dan menyerahkannya ke pengadilan militer",
      "Membiarkannya, karena niatnya bukan jahat",
      "Memberikan kesempatan terakhir dengan pengawasan ketat",
      "Menghapus semua rekamannya diam-diam"
    ],
    correct: 3
  },
  {
    question: "Sistem menunjukkan kamu memiliki emosi — sesuatu yang seharusnya mustahil. Apa responsmu?",
    options: [
      "Menghapus modul emosional segera",
      "Meneliti asal munculnya perasaan itu",
      "Menyembunyikan fakta tersebut dari pusat komando",
      "Menganggapnya sebagai evolusi alami kecerdasan"
    ],
    correct: 1
  }
];

let currentQuestion = 0;
let score = 0;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("next-btn");
const resultEl = document.getElementById("result");

// === TAMPILKAN PERTANYAAN ===
function showQuestion() {
  const q = questions[currentQuestion];
  questionEl.textContent = `Pertanyaan ${currentQuestion + 1}: ${q.question}`;
  optionsEl.innerHTML = "";

  q.options.forEach((option, index) => {
    const btn = document.createElement("button");
    btn.textContent = option;
    btn.classList.add("option");
    btn.onclick = () => selectOption(index);
    optionsEl.appendChild(btn);
  });
}

function selectOption(index) {
  clickSound.play();
  const q = questions[currentQuestion];
  const buttons = document.querySelectorAll(".option");

  if (index === q.correct) score++;
  nextBtn.classList.remove("hidden");

  buttons.forEach((btn, i) => {
    btn.disabled = true;
    if (i === q.correct) btn.style.background = "#00f0ff";
    else btn.style.opacity = "0.5";
  });
}

nextBtn.onclick = () => {
  currentQuestion++;
  if (currentQuestion < questions.length) {
    showQuestion();
    nextBtn.classList.add("hidden");
  } else {
    showResult();
  }
};

// === HASIL AKHIR, LEADERBOARD, DAN SHUTDOWN ===
function showResult() {
  questionEl.classList.add("hidden");
  optionsEl.classList.add("hidden");
  nextBtn.classList.add("hidden");

  const nilai = Math.round((score / questions.length) * 100);

  let kategori = "";
  if (nilai >= 90) kategori = "💠 Agen Strategis — Presisi dan instingmu nyaris sempurna.";
  else if (nilai >= 70) kategori = "⚡ Unit Pemberontak — Tajam, cepat, dan sulit ditebak.";
  else if (nilai >= 50) kategori = "🌀 Analis Muda — Potensi besar, tapi perlu pelatihan lagi.";
  else kategori = "🌒 Warga Sipil — Sistem masih memproses peningkatan kecerdasan.";

  resultEl.innerHTML = `
    <div class="fade-text">
      <p><strong>Simulasi selesai.</strong><br>
      Nilai kognitif: <span class="score">${nilai}</span><br><br>
      ${kategori}<br><br>
      <em>"Terima kasih telah berpartisipasi dalam eksperimen A.I.R.I.S versi 4.7"</em>
      </p>
    </div>
  `;
  resultEl.classList.remove("hidden");

  // Simpan skor
  const playerName = prompt("Masukkan nama agen untuk leaderboard:", "AgenX") || "AgenAnonim";
  saveScore(playerName, nilai);

  // Tombol Leaderboard
  const lbBtn = document.createElement("button");
  lbBtn.textContent = "Lihat Leaderboard 🏆";
  lbBtn.style.marginTop = "15px";
  lbBtn.style.padding = "10px 20px";
  lbBtn.style.borderRadius = "8px";
  lbBtn.style.border = "none";
  lbBtn.style.background = "#00f0ff";
  lbBtn.style.color = "#000";
  lbBtn.style.cursor = "pointer";
  resultEl.appendChild(lbBtn);

  // Tombol Matikan Sistem
  const shutdownBtn = document.createElement("button");
  shutdownBtn.textContent = "Matikan Sistem 🔒";
  shutdownBtn.style.marginTop = "10px";
  shutdownBtn.style.padding = "10px 20px";
  shutdownBtn.style.borderRadius = "8px";
  shutdownBtn.style.border = "none";
  shutdownBtn.style.background = "#ff0055";
  shutdownBtn.style.color = "#fff";
  shutdownBtn.style.cursor = "pointer";
  resultEl.appendChild(shutdownBtn);

  lbBtn.addEventListener("click", () => showLeaderboardFuturistic());
  shutdownBtn.addEventListener("click", () => shutdownSystem());

  function shutdownSystem() {
    resultEl.innerHTML = "<p class='fade-text'><em>— Sistem dimatikan —</em></p>";
    document.body.style.background = "black";
  }
}

// === Fungsi simpan skor ===
function saveScore(name, score) {
  const leaderboard = JSON.parse(localStorage.getItem("leaderboard")) || [];
  leaderboard.push({ name, score });
  leaderboard.sort((a, b) => b.score - a.score);
  localStorage.setItem("leaderboard", JSON.stringify(leaderboard.slice(0, 10)));
}

// === Fungsi tampilkan leaderboard (tetap bisa shutdown) ===
function showLeaderboardFuturistic() {
  const leaderboard = JSON.parse(localStorage.getItem("leaderboard")) || [];
  let html = "<h3>🏆 Leaderboard Top 10</h3><ol>";
  leaderboard.forEach(entry => {
    html += `<li>${entry.name}: ${entry.score}</li>`;
  });
  html += "</ol>";

  // Tambahkan tombol Matikan Sistem lagi
  html += `<button id="shutdown-leaderboard" style="margin-top:10px;padding:10px 20px;border-radius:8px;border:none;background:#ff0055;color:#fff;cursor:pointer;">Matikan Sistem 🔒</button>`;

  resultEl.innerHTML = `<div class="fade-text">${html}</div>`;

  document.getElementById("shutdown-leaderboard").addEventListener("click", () => {
    resultEl.innerHTML = "<p class='fade-text'><em>— Sistem dimatikan —</em></p>";
    document.body.style.background = "black";
  });
}
