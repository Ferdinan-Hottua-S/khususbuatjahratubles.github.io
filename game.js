const C = config;
document.documentElement.style.setProperty('--tombol', C.tombol);
let ctx, timer, tick = 0;
function beep(hz=660, duration=.16, level=.04) {
  if (!timer) return;
  const o=ctx.createOscillator(), g=ctx.createGain(), t=ctx.currentTime;
  o.frequency.value=hz;
  o.connect(g).connect(ctx.destination);
  g.gain.setValueAtTime(0,t);
  g.gain.linearRampToValueAtTime(level,t+.025);
  g.gain.exponentialRampToValueAtTime(.0001,t+duration);
  o.start(t);
  o.stop(t+duration);
}
function music() {
  if (document.hidden || ($('video') && !$('video').paused)) return;
  const chords=[[41,57,60,64,67],[40,55,59,62,67],[38,53,57,60,64],[43,53,59,62,69]];
  const notes=[72,0,69,67,0,64,0,67,71,0,0,67,64,0,62,0,65,0,69,0,72,0,76,74,0,71,69,67,0,0,62,0];
  const hz=n=>440*2**((n-69)/12);
  if(tick%8===0) chords[tick/8].forEach(n=>beep(hz(n),2.5,.034));
  if(notes[tick]) beep(hz(notes[tick]),.85,.045);
  tick=(tick+1)%32;
}
$('#sound').onclick=function(){
  if(timer){clearInterval(timer);timer=null;ctx.suspend()}
  else {
    try {
      ctx??=new (window.AudioContext||window.webkitAudioContext)();
      ctx.resume();
      timer=setInterval(music,355);
      music();
    } catch {this.textContent='—';return}
  }
  this.textContent=timer?'♫ ✓':'♫ ×';
  this.setAttribute('aria-pressed',!!timer);
};
function show(content,cls='panel'){
  const v=$('video');
  if(v){v.pause();v.removeAttribute('src');v.load()}
  main.innerHTML='<section class="'+cls+'">'+content+'</section>';
  main.focus({preventScroll:true});
  scrollTo(0,0);
  beep();
}
function btn(text, action, cls='cta'){
  return '<button class="'+cls+'" onclick="'+action+'">'+text+'</button>';
}
function esc(value) {
  const el=document.createElement('span');
  el.textContent=value;
  return el.innerHTML;
}
let progress=0;
function start(){
  progress=0;
  show('<div class=tag>LEVEL '+C.umur+'</div><canvas id=title role=img aria-label="Happy Birthday!"></canvas>'+
    '<h1>'+esc(C.panggilan)+'!</h1><p>'+esc(C.pembuka)+'</p><canvas id=art></canvas>'+
    btn('▶ Mulai berburu','identity()'),'');
  title(); art();
}
function identity(){
  show('<small>CEK IDENTITAS</small><h2>'+esc(C.nama)+'?</h2><img class=media src="media/pas.jpg" alt="Pasfoto berseragam">'+
    '<p>Yang di foto ini hari ini umur '+C.umur+' tahun. Kamu kenal?</p><div class=row>'+
    btn('Iya, aku','mapView()')+btn('Salah orang','deny()','')+'</div><p id=hint role=status></p>');
}
function deny(){
  $('.media').src='media/pojok.jpg';
  $('#hint').textContent='Oh, maaf. Kalau yang di pojokan ini kenal nggak, Gehi?';
}
function mapView(){
  show('<small>PETA KENANGAN · '+progress+' / 4</small><h2>'+ (progress===4?'Kadonya ketemu!':'Cari empat bintang')+'</h2>'+
    '<div class=path>'+C.bab.map((b,i)=>'<button class="'+(i<progress?'done':i===progress?'cta':'')+'" '+
    (i>progress?'disabled':'')+' onclick="openChapter('+i+')">'+(i<progress?'★ ':i===progress?'▶ ':'◇ ')+(i+1)+'. '+esc(b.nama)+'</button>').join('')+'</div>'+
    (progress===4?btn('Buka kado','wish()'):'<p>Ketuk bab warna pink.</p>'));
}
function openChapter(i){
  if(i<progress || i===1) return page(i,0);
  if(i===2) return match();
  if(i===3) return page(i,0);
  quiz(0);
}
function quiz(i){
  const q=C.kuis[i];
  show('<small>ARSIP NAMA · '+(i+1)+' / 2</small><h2>'+esc(q.tanya)+'</h2><div class=row>'+
    q.pilihan.map((v,j)=>btn(esc(v),'answer('+i+','+j+')','')).join('')+'</div><p id=hint role=status></p>');
}
function answer(i,j){
  const q=C.kuis[i];
  if(q.benar!==j){$('#hint').textContent=q.salah[j];return}
  show('<small>BETUL ★</small><h2>'+esc(q.pilihan[j])+'</h2><p>'+esc(q.balasan)+'</p>'+
    btn('Lanjut →',i===0?'quiz(1)':'page(0,0)'));
}
let first, lock, pairs;
function match() {
  first = null;
  lock = false;
  pairs = 0;
  const deck = [...C.stiker, ...C.stiker];
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  show('<small>BAB 03 · INGAT LETAKNYA</small><h2>Masih ingat letaknya?</h2>' +
    '<p>Temukan semua pasangan stiker buat membuka tiga arsip berikutnya.</p><div class=grid>' +
    deck.map((v,i) => '<button aria-label="Kartu '+(i+1)+'">?</button>').join('') +
    '</div><p id=hint role=status>0 / '+C.stiker.length+' pasang</p>');
  document.querySelectorAll('.grid button').forEach((b,i) => {
    b.dataset.v = deck[i];
    b.onclick = () => flip(b);
  });
}
function flip(b) {
  if (lock || first === b || b.disabled) return;
  b.textContent = b.dataset.v;
  b.setAttribute('aria-label', b.dataset.v);
  beep(880);
  if (!first) { first = b; return; }
  const a = first;
  first = null;
  if (a.dataset.v === b.dataset.v) {
    a.disabled = b.disabled = true;
    $('#hint').textContent = ++pairs + ' / ' + C.stiker.length + ' pasang';
    if (pairs === C.stiker.length) setTimeout(() => page(2,0), 550);
  } else {
    lock = true;
    setTimeout(() => {
      for (const el of [a,b]) {
        el.textContent = '?';
        el.setAttribute('aria-label','Kartu tertutup');
      }
      lock = false;
    }, 700);
  }
}
function page(i,j){
  const b=C.bab[i], [file,name,text]=b.isi[j], last=j===b.isi.length-1;
  const src='media/'+encodeURIComponent(file);
  const media=file.endsWith('.mp4')?
    '<video class=media controls playsinline preload=none poster="'+src.replace('.mp4','.jpg')+'" src="'+src+'" aria-label="'+esc(name)+'"></video>':
    '<img class=media src="'+src+'" alt="Foto kenangan '+(j+1)+'">';
  show('<small>'+esc(b.nama)+' · '+(j+1)+' / '+b.isi.length+'</small><h2>'+esc(name)+'</h2>'+media+
    '<p>'+esc(text)+'</p><div class=row>'+btn(j?'← Balik':'Peta',j?'page('+i+','+(j-1)+')':'mapView()','')+
    btn(last?(progress>i?'Ke peta':'Ambil ★'):'Lanjut →',last?'finish('+i+')':'page('+i+','+(j+1)+')')+'</div>');
}
function finish(i){progress=Math.max(progress,i+1);mapView()}
function wish(){
  show('<small>★ ★ ★ ★</small><h2>Satu permintaan dulu, Jah.</h2>'+
    btn('🎂','letter()','cake')+'<p>Yang ini simpan sendiri aja. Kalau udah, ketuk kuenya buat tiup lilin.</p>'+btn('Tiup lilin','letter()'));
}
function letter(){
  show('<small>DARI GEHU UNTUK GEHI</small><h2>Selamat ulang tahun ke-'+C.umur+'!</h2>'+
    '<img class=media src="media/kaca.jpg" alt="Foto di cermin">'+
    C.surat.map(p=>'<p>'+esc(p)+'</p>').join('')+'<p><b>'+esc(C.tanda)+'</b></p>'+
    '<div class=row>'+btn('Lihat arsip','mapView()')+btn('Main lagi','start()','link')+'</div>','panel letter');
  for(let i=0;i<32;i++){
    const e=document.createElement('i');
    e.className='fall';
    e.textContent=i%2?'♥':'★';
    e.style.cssText='left:'+Math.random()*93+'%;color:'+['#fc518c','#fab625','#ae72ee'][i%3]+';animation-delay:'+Math.random()+'s';
    document.body.append(e);
    setTimeout(()=>e.remove(),4200);
  }
}
start();
