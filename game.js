const C = config;

document.documentElement.style.setProperty('--tombol', C.tombol);

// ==================================================
// LOAD QUEST CSS
// ==================================================

const css = document.createElement('link');
css.rel = 'stylesheet';
css.href = 'quest.css';
document.head.append(css);

// ==================================================
// NOTIFICATION
// ==================================================

const notice = document.createElement('div');
notice.id = 'notice';
notice.setAttribute('role', 'status');
document.body.append(notice);

let toastTimer;

function toast(text) {
  clearTimeout(toastTimer);

  notice.textContent = text;

  toastTimer = setTimeout(() => {
    notice.textContent = '';
  }, 3200);
}

// ==================================================
// MUSIC PLAYER
// ==================================================

const player = new Audio();
const sound = $('#sound');

const tracks = [
  '1',
  '2',
  '3',
  'birthday'
];

const missing = new Set();

let enabled = true;
let begun = false;
let current = -1;
let resumeIndex = 0;
let resumeTime = 0;
let epoch = 0;

function label() {
  sound.textContent = enabled && begun
    ? '♫ ' + (current === 3 ? '★' : (current + 1) + '/3') + ' Ⅱ'
    : '♫ ▶';

  sound.setAttribute(
    'aria-pressed',
    String(enabled && begun)
  );

  sound.setAttribute(
    'aria-label',
    enabled && begun ? 'Jeda musik' : 'Putar musik'
  );
}

function busy() {
  const video = $('video');

  return video && !video.paused && !video.ended;
}

function play() {
  label();

  if (!enabled || !begun || busy()) return;

  const token = ++epoch;

  player.play().catch(err => {
    if (token !== epoch || err.name === 'AbortError') {
      return;
    }

    if (err.name === 'NotAllowedError') {
      enabled = false;

      label();

      toast('Ketuk ♫ untuk memutar musik.');
    } else if (!player.error) {
      skip();
    }
  });
}

function select(i, time = 0) {
  epoch++;

  player.pause();

  current = i;

  player.src = 'audio/' + tracks[i] + '.mp3';

  // Volume soundtrack dan lagu ulang tahun
  player.volume = i === 3 ? 0.8 : 0.42;

  if (time > 0) {
    player.currentTime = time;
  }

  play();
}

function nextSong(i, time = 0) {
  for (let n = 0; n < 3; n++) {
    const k = (i + n) % 3;

    if (!missing.has(k)) {
      return select(k, n === 0 ? time : 0);
    }
  }

  current = -1;
  begun = false;

  label();

  toast('Musik belum tersedia. Kamu tetap bisa lanjut.');
}

function advance() {
  if (current === 3) {
    nextSong(resumeIndex, resumeTime);
  } else {
    nextSong((current + 1) % 3);
  }
}

function skip() {
  if (current < 0 || missing.has(current)) return;

  missing.add(current);

  advance();
}

player.onerror = () => {
  if (player.error) skip();
};

player.onended = advance;

function pause() {
  epoch++;
  player.pause();
}

function begin() {
  if (!begun && enabled) {
    begun = true;
    nextSong(0);
  }
}

function birthdaySong() {
  if (current >= 0 && current < 3) {
    resumeIndex = current;
    resumeTime = player.currentTime;
  }

  begun = true;

  missing.delete(3);

  select(3);
}

function leaveFinal() {
  if (current === 3) {
    advance();
  }
}

// Tombol musik

sound.onclick = () => {
  if (!begun) {
    missing.clear();

    enabled = true;

    if ($('.reveal') || $('.letter')) {
      birthdaySong();
    } else {
      begin();
    }
  } else {
    enabled = !enabled;

    if (enabled) {
      play();
    } else {
      pause();
    }
  }

  label();
};

label();

// ==================================================
// VIDEO & BACKGROUND MUSIC SYNC
// ==================================================

// Ketika video diputar, musik berhenti

document.addEventListener('play', e => {
  if (e.target.tagName === 'VIDEO') {
    pause();
  }
}, true);

// Ketika video dijeda, musik dilanjutkan

document.addEventListener('pause', e => {
  if (e.target.tagName === 'VIDEO' && player.paused) {
    play();
  }
}, true);

// Ketika video selesai, musik dilanjutkan

document.addEventListener('ended', e => {
  if (e.target.tagName === 'VIDEO' && player.paused) {
    play();
  }
}, true);

// ==================================================
// AUTOPLAY VIDEO
// ==================================================

async function autoPlayVideo(video) {
  if (!video) return;

  video.playsInline = true;
  video.preload = 'auto';

  try {
    // Coba autoplay dengan suara

    video.muted = false;

    await video.play();

  } catch (error) {
    if (!video.isConnected || error.name === 'AbortError') {
      return;
    }

    // Jika browser memblokir autoplay dengan suara

    if (error.name === 'NotAllowedError') {
      video.muted = true;

      try {
        await video.play();

        if (video.isConnected) {
          toast('Ketuk ikon speaker di video untuk menyalakan suara.');
        }

        return;

      } catch {
        if (!video.isConnected) return;
      }
    }

    // Jika autoplay tetap gagal

    if (player.paused) {
      play();
    }

    toast('Ketuk ▶ di video untuk menonton.');
  }
}

// ==================================================
// FIREWORKS EFFECT
// ==================================================

const sparks = document.createElement('canvas');

sparks.id = 'sparks';
sparks.setAttribute('aria-hidden', 'true');

document.body.append(sparks);

const brush = sparks.getContext('2d');

let frame;
let pending = [];

function stopFX() {
  pending.forEach(clearTimeout);

  pending = [];

  cancelAnimationFrame(frame);

  brush.clearRect(
    0,
    0,
    sparks.width,
    sparks.height
  );
}

function burst(big = false) {
  stopFX();

  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return;
  }

  const w = sparks.width = innerWidth;
  const h = sparks.height = innerHeight;

  const colors = [
    '#f51f79',
    '#fffad1',
    '#ffbc14',
    '#8857ec',
    '#22bcaf',
    '#ff7356'
  ];

  const particles = [];

  function bloom(x, y) {
    const count = big ? 44 : 24;

    for (let n = 0; n < count; n++) {
      const a = 2 * Math.PI * n / count;

      const s = (
        0.42 + Math.random() * 0.7
      ) * Math.min(w * 0.52, 310);

      particles.push({
        x: x * w,
        y: y * h,
        vx: Math.cos(a) * s,
        vy: Math.sin(a) * s - 60,
        color: colors[n % colors.length],
        born: performance.now(),
        size: 3 + Math.floor(Math.random() * 5)
      });
    }
  }

  const points = big
    ? [
        [0.5, 0.31],
        [0.16, 0.24],
        [0.82, 0.38],
        [0.24, 0.58],
        [0.78, 0.18],
        [0.5, 0.44],
        [0.1, 0.42],
        [0.9, 0.56]
      ]
    : [[0.5, 0.4]];

  points.forEach(([x, y], i) => {
    pending.push(
      setTimeout(() => bloom(x, y), i * 300)
    );
  });

  const end = performance.now()
    + points.length * 300
    + 1300;

  function draw(now) {
    brush.clearRect(0, 0, w, h);

    for (const p of particles) {
      const t = (now - p.born) / 1000;

      if (t < 0 || t > 1.18) continue;

      brush.fillStyle = p.color;

      for (let j = 0; j < 3; j++) {
        const u = Math.max(0, t - j * 0.03);

        brush.globalAlpha =
          Math.min(1, (1.18 - t) * 2)
          / (1 + j * 1.8);

        brush.fillRect(
          Math.round(p.x + p.vx * u),
          Math.round(p.y + p.vy * u + 145 * u * u),
          p.size,
          p.size
        );
      }
    }

    if (now < end) {
      frame = requestAnimationFrame(draw);
    } else {
      stopFX();
    }
  }

  frame = requestAnimationFrame(draw);
}

// ==================================================
// GUIDE
// ==================================================

function guide(t) {
  return `
    <aside class="guide">
      <b>★ Gehu</b> · ${esc(t)}
    </aside>
  `;
}

// ==================================================
// PAGE RENDERER
// ==================================================

function show(content, cls = 'panel') {
  const v = $('video');

  stopFX();

  // Hentikan video sebelumnya

  if (v) {
    v.pause();

    v.removeAttribute('src');

    v.load();
  }

  main.innerHTML = `
    <section class="${cls}">
      ${content}
    </section>
  `;

  main.focus({
    preventScroll: true
  });

  window.scrollTo(0, 0);

  // Lanjutkan musik jika halaman baru tidak berisi video

  if (v && !main.querySelector('video') && player.paused) {
    play();
  }
}

function btn(text, action, cls = 'cta') {
  return `
    <button class="${cls}" onclick="${action}">
      ${text}
    </button>
  `;
}

function esc(value) {
  const el = document.createElement('span');

  el.textContent = value;

  return el.innerHTML;
}

// ==================================================
// GAME PROGRESS
// ==================================================

let progress = 0;

// ==================================================
// OPENING
// ==================================================

function start() {
  leaveFinal();

  progress = 0;

  show(`
    <div class="tag">
      LEVEL ${C.umur}
    </div>

    <h1>${esc(C.panggilan)}!</h1>

    <p>${esc(C.pembuka)}</p>

    <canvas id="art"></canvas>

    ${btn('▶ Mulai berburu', 'identity()')}
  `, 'intro');

  art();
}

// ==================================================
// IDENTITY VERIFICATION
// ==================================================

function identity() {
  begin();

  show(`
    <small>CEK IDENTITAS</small>

    <h2>${esc(C.nama)}?</h2>

    <img
      class="media"
      src="media/pas.jpg"
      alt="Pasfoto berseragam"
    >

    <p>
      Yang di foto ini hari ini umur
      ${C.umur} tahun. Kamu kenal?
    </p>

    <div class="row">
      ${btn('Iya, buka peta', 'mapView()')}
      ${btn('Salah orang', 'deny()', '')}
    </div>

    <p id="hint" role="status"></p>
  `);
}

function deny() {
  $('.media').src = 'media/pojok.jpg';

  $('#hint').textContent =
    'Oh, maaf. Kalau yang di pojokan ini kenal nggak, Gehi?';
}

// ==================================================
// MEMORY MAP
// ==================================================

function mapView() {
  leaveFinal();

  const directions = [
    'jawab dua pertanyaan.',
    'lihat foto dan video.',
    'main kartu.',
    'buka foto terakhir.'
  ];

  const instruction = progress === 4
    ? 'Empat bintang lengkap! Ketuk Buka kado di bawah.'
    : 'Ketuk “' + C.bab[progress].nama +
      '” untuk ' + directions[progress];

  const chapters = C.bab.map((b, i) => {
    const cls =
      i < progress
        ? 'done'
        : i === progress
          ? 'cta'
          : '';

    const icon =
      i < progress
        ? '★'
        : i === progress
          ? '▶'
          : '◇';

    return `
      <button
        class="${cls}"
        ${i > progress ? 'disabled' : ''}
        onclick="openChapter(${i})"
      >
        ${icon} ${i + 1}. ${esc(b.nama)}
      </button>
    `;
  }).join('');

  show(`
    <small>
      PETA KENANGAN · ${progress} / 4
    </small>

    <h2>
      ${progress === 4
        ? 'Kadonya ketemu!'
        : 'Cari empat bintang'}
    </h2>

    ${guide(instruction)}

    <div class="path">
      ${chapters}
    </div>

    ${progress === 4
      ? btn('Buka kado', 'wish()')
      : ''}
  `);
}

function openChapter(i) {
  if (i > progress) return;

  if (i < progress || i === 1) {
    return page(i, 0);
  }

  if (i === 2) {
    return match();
  }

  if (i === 3) {
    return page(i, 0);
  }

  quiz(0);
}

// ==================================================
// QUIZ
// ==================================================

function quiz(i) {
  const q = C.kuis[i];

  const options = q.pilihan.map((v, j) => {
    return btn(
      esc(v),
      `answer(${i},${j})`,
      ''
    );
  }).join('');

  show(`
    <small>
      ARSIP NAMA · ${i + 1} / ${C.kuis.length}
    </small>

    <h2>${esc(q.tanya)}</h2>

    <div class="row">
      ${options}
    </div>

    <p id="hint" role="status"></p>
  `);
}

function answer(i, j) {
  const q = C.kuis[i];

  if (q.benar !== j) {
    $('#hint').textContent = q.salah[j];

    return;
  }

  const next = i < C.kuis.length - 1
    ? `quiz(${i + 1})`
    : 'page(0,0)';

  show(`
    <small>BETUL ★</small>

    <h2>${esc(q.pilihan[j])}</h2>

    <p>${esc(q.balasan)}</p>

    ${btn('Lanjut →', next)}
  `);
}

// ==================================================
// MEMORY CARD GAME
// ==================================================

let first;
let lock;
let pairs;

function match() {
  first = null;
  lock = false;
  pairs = 0;

  const deck = [
    ...C.stiker,
    ...C.stiker
  ];

  // Acak kartu

  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(
      Math.random() * (i + 1)
    );

    [deck[i], deck[j]] = [deck[j], deck[i]];
  }

  const cards = deck.map((v, i) => `
    <button aria-label="Kartu ${i + 1}">
      ?
    </button>
  `).join('');

  show(`
    <small>BAB 03 · INGAT LETAKNYA</small>

    <h2>Masih ingat letaknya?</h2>

    ${guide(
      'Ketuk dua kartu. Cari semua pasangannya untuk membuka foto berikutnya.'
    )}

    <div class="grid">
      ${cards}
    </div>

    <p id="hint" role="status">
      0 / ${C.stiker.length} pasang
    </p>
  `);

  document.querySelectorAll('.grid button')
    .forEach((b, i) => {
      b.dataset.v = deck[i];

      b.onclick = () => flip(b);
    });
}

function flip(b) {
  if (lock || first === b || b.disabled) {
    return;
  }

  b.textContent = b.dataset.v;

  b.setAttribute('aria-label', b.dataset.v);

  if (!first) {
    first = b;

    return;
  }

  const a = first;

  first = null;

  if (a.dataset.v === b.dataset.v) {
    a.disabled = true;
    b.disabled = true;

    pairs++;

    $('#hint').textContent =
      pairs + ' / ' + C.stiker.length + ' pasang';

    if (pairs === C.stiker.length) {
      setTimeout(() => {
        page(2, 0);
      }, 550);
    }

  } else {
    lock = true;

    setTimeout(() => {
      for (const el of [a, b]) {
        el.textContent = '?';

        el.setAttribute(
          'aria-label',
          'Kartu tertutup'
        );
      }

      lock = false;
    }, 700);
  }
}

// ==================================================
// MEMORY GALLERY + VIDEO AUTOPLAY
// ==================================================

function page(i, j) {
  const b = C.bab[i];

  const [file, name, text] = b.isi[j];

  const last = j === b.isi.length - 1;

  const src = 'media/' + encodeURIComponent(file);

  const isVideo = file.toLowerCase().endsWith('.mp4');

  let media;

  if (isVideo) {
    media = `
      <video
        class="media"
        controls
        playsinline
        preload="auto"
        poster="${src.replace(/\\.mp4$/i, '.jpg')}"
        src="${src}"
        aria-label="Video kenangan ${j + 1}"
      ></video>
    `;
  } else {
    media = `
      <img
        class="media"
        src="${src}"
        alt="Foto kenangan ${j + 1}"
      >
    `;
  }

  let instruction;

  if (last) {
    instruction = progress > i
      ? 'Ketuk Ke peta untuk memilih bab lainnya.'
      : 'Ketuk Ambil ★ untuk mengumpulkan bintang dan kembali ke peta.';
  } else if (j > 0) {
    instruction =
      'Ketuk Balik untuk melihat kenangan sebelumnya atau Lanjut untuk meneruskan perjalanan.';
  } else {
    instruction =
      'Peta untuk memilih bab. Lanjut untuk melihat kenangan berikutnya.';
  }

  const backButton = btn(
    j > 0 ? '← Balik' : 'Peta',
    j > 0
      ? `page(${i},${j - 1})`
      : 'mapView()',
    ''
  );

  const nextButton = btn(
    last
      ? (progress > i ? 'Ke peta' : 'Ambil ★')
      : 'Lanjut →',

    last
      ? `finish(${i})`
      : `page(${i},${j + 1})`
  );

  show(`
    <small>
      ${esc(b.nama)} · ${j + 1} / ${b.isi.length}
    </small>

    <h2>${esc(name)}</h2>

    ${media}

    <p>${esc(text)}</p>

    ${guide(instruction)}

    <div class="row">
      ${backButton}
      ${nextButton}
    </div>
  `);

  // Otomatis putar video setelah halaman dirender

  const video = main.querySelector('video');

  if (video) {
    autoPlayVideo(video);
  }
}

// ==================================================
// FINISH CHAPTER
// ==================================================

function finish(i) {
  const fresh = i === progress;

  progress = Math.max(progress, i + 1);

  mapView();

  if (fresh) {
    burst();
  }
}

// ==================================================
// MAKE A WISH
// ==================================================

function wish() {
  show(`
    <small>★ ★ ★ ★</small>

    <h2>Satu permintaan dulu, Jah.</h2>

    ${btn('🎂', 'reveal()', 'cake')}

    <p>
      Yang ini simpan sendiri aja.
      Kalau udah, ketuk kuenya buat tiup lilin.
    </p>

    ${btn('Tiup lilin', 'reveal()')}
  `);
}

// ==================================================
// HAPPY BIRTHDAY REVEAL
// ==================================================

function reveal() {
  // Putar lagu birthday.mp3

  birthdaySong();

  show(`
    <canvas
      id="title"
      role="img"
      aria-label="Happy Birthday!"
    ></canvas>

    <h1>${esc(C.panggilan)}!</h1>

    <canvas id="art"></canvas>

    <p>
      ${C.umur} tahun, Jah.
      Aku boleh serius sebentar?
    </p>

    ${btn('Baca surat dari Gehu →', 'letter()')}
  `, 'reveal');

  title();

  art();

  // Kembang api besar

  burst(true);
}

// ==================================================
// FINAL LETTER
// ==================================================

function letter() {
  const paragraphs = C.surat.map(p => {
    return `<p>${esc(p)}</p>`;
  }).join('');

  show(`
    <small>DARI GEHU UNTUK GEHI</small>

    <h2>
      Selamat ulang tahun ke-${C.umur}!
    </h2>

    <img
      class="media"
      src="media/kaca.jpg"
      alt="Foto di cermin"
    >

    ${paragraphs}

    <p>
      <b>${esc(C.tanda)}</b>
    </p>

    <div class="row">
      ${btn('Lihat arsip', 'mapView()')}
      ${btn('Main lagi', 'start()', 'link')}
    </div>
  `, 'panel letter');

  // Animasi hati dan bintang jatuh

  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return;
  }

  for (let i = 0; i < 32; i++) {
    const e = document.createElement('i');

    e.className = 'fall';

    e.textContent = i % 2 ? '♥' : '★';

    e.style.left = Math.random() * 93 + '%';

    e.style.color = [
      '#fc518c',
      '#fab625',
      '#ae72ee'
    ][i % 3];

    e.style.animationDelay =
      Math.random() + 's';

    document.body.append(e);

    setTimeout(() => {
      e.remove();
    }, 4200);
  }
}

// ==================================================
// INITIALIZE WEBSITE
// ==================================================

start();