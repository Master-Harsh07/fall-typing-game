// Typing Speed Game - everything is created from JavaScript

document.title = "Typing Speed Game";

// ----- styles -----
const style = document.createElement("style");
style.textContent = `
  :root{--bg:#eef0f3;--ink:#14213d;--accent:#fca311;--card:#fff;--muted:#5b6475}
  @media (prefers-color-scheme:dark){:root{--bg:#10162a;--ink:#eef0f3;--card:#1a2340;--muted:#a3adc4}}
  *{box-sizing:border-box}
  body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.5 system-ui,-apple-system,"Segoe UI",sans-serif}
  main{max-width:720px;margin:0 auto;padding:32px 20px 64px}
  h1{font-size:clamp(2rem,7vw,3.2rem);line-height:1.05;margin:0 0 12px;letter-spacing:-.02em}
  p.lead{color:var(--muted);margin:0 0 24px;max-width:56ch}
  button{background:var(--ink);color:var(--bg);border:0;border-radius:8px;padding:12px 18px;font:inherit;font-weight:600;cursor:pointer}
  button:focus-visible{outline:3px solid var(--accent);outline-offset:2px}
  #hud{display:flex;gap:18px;flex-wrap:wrap;margin-bottom:12px;color:var(--muted)}
  #hud b{color:var(--ink);font-size:1.15rem}
  #typed{width:100%;font:inherit;font-size:1.2rem;padding:12px 14px;border-radius:8px;border:2px solid var(--ink);background:var(--card);color:var(--ink)}
  #typed:focus{outline:3px solid var(--accent);outline-offset:2px}
  #typed:disabled{opacity:.5}
  footer{margin-top:40px;color:var(--muted);font-size:.9rem}
  #field{position:relative;height:360px;background:var(--card);border-radius:10px;overflow:hidden;margin-bottom:12px;border-bottom:4px solid var(--accent)}
  .word{position:absolute;top:0;left:0;padding:2px 8px;background:var(--ink);color:var(--bg);border-radius:6px;font-weight:600;white-space:nowrap}
  #overlay{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;background:rgba(20,33,61,.85);color:#fff;text-align:center;padding:20px;z-index:2}
  #overlay h2{margin:0;font-size:1.8rem}
  #overlay p{margin:0 0 6px}
  #overlay button{background:var(--accent);color:#14213d}
  .word.match{background:var(--accent);color:#14213d}
`;
document.head.appendChild(style);

// ----- page layout -----
document.body.innerHTML = `
<main>
  <h1>Typing Speed Game</h1>
  <p class="lead">Type each falling word before it hits the ground. Words disappear as soon as you finish typing them. No Enter needed.</p>
  <div id="hud">
    <span>Score <b id="score">0</b></span>
    <span>Level <b id="level">1</b></span>
    <span>WPM <b id="wpm">0</b></span>
    <span>Lives <b id="lives">♥♥♥♥♥</b></span>
    <span>Best <b id="best">0</b></span>
  </div>
  <div id="field">
    <div id="overlay">
      <h2 id="ovTitle">Ready?</h2>
      <p id="ovText">You have 5 lives. Each word that hits the ground costs one.</p>
      <button id="startBtn">Start game</button>
    </div>
  </div>
  <input id="typed" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Type here…" disabled>
  <footer>A small project built with HTML, CSS and JavaScript.</footer>
</main>
`;

// ----- game logic -----
const WORDS = ["code","type","fast","game","keyboard","python","github","commit","branch","merge","push","pull","logic","array","loop","string","number","debug","script","server","browser","pixel","design","engine","random","coffee","rocket","planet","energy","signal","circuit","binary","kernel","module","network","socket","cursor","window","button","screen","mouse","laptop","laser","robot","matrix","vector","sensor","orbit","galaxy","quantum","gadget","puzzle","jungle","sunset","castle","dragon","wizard","anchor"];
const $ = id => document.getElementById(id);
const field = $("field"), input = $("typed");
let falling = [], score = 0, lives = 5, running = false, lastFrame = 0, lastSpawn = 0;
let destroyed = 0, chars = 0, startTime = 0, best = 0;
try{ best = Number(localStorage.getItem("typing-best")) || 0; }catch(e){}
$("best").textContent = best;

function level(){ return 1 + Math.floor(destroyed / 8); }
function getWpm(){
  const mins = (performance.now() - startTime) / 60000;
  return mins > 0.05 ? Math.round((chars / 5) / mins) : 0;
}

function updateHud(){
  $("score").textContent = score;
  $("lives").textContent = "♥".repeat(Math.max(lives, 0));
  $("level").textContent = level();
  $("wpm").textContent = getWpm();
}

function spawn(){
  const text = WORDS[Math.floor(Math.random() * WORDS.length)];
  const el = document.createElement("span");
  el.className = "word";
  el.textContent = text;
  field.appendChild(el);
  el.style.left = Math.random() * Math.max(0, field.clientWidth - el.offsetWidth - 8) + "px";
  falling.push({text, el, y: -30});
}

function remove(w){
  w.el.remove();
  falling = falling.filter(x => x !== w);
}

function loop(now){
  if(!running) return;
  const dt = Math.min((now - lastFrame) / 1000, 0.1);
  lastFrame = now;
  const speed = 40 + level() * 12;                      // pixels per second
  const gap = Math.max(700, 2200 - level() * 150);      // time between new words (ms)
  if(now - lastSpawn > gap){ spawn(); lastSpawn = now; }
  const floor = field.clientHeight - 32;
  for(const w of falling.slice()){
    w.y += speed * dt;
    w.el.style.transform = "translateY(" + w.y + "px)";
    if(w.y >= floor){
      remove(w);
      lives--;
      if(lives <= 0){ updateHud(); endGame(); return; }
    }
  }
  updateHud();
  requestAnimationFrame(loop);
}

function startGame(){
  falling.forEach(w => w.el.remove());
  falling = [];
  score = 0; lives = 5;
  destroyed = 0; chars = 0;
  startTime = performance.now();
  running = true;
  $("overlay").style.display = "none";
  input.disabled = false;
  input.value = "";
  input.focus();
  lastFrame = performance.now();
  lastSpawn = 0;
  updateHud();
  requestAnimationFrame(loop);
}

function endGame(){
  running = false;
  input.disabled = true;
  let msg = "Score " + score + " · " + getWpm() + " WPM";
  if(score > best){
    best = score;
    try{ localStorage.setItem("typing-best", best); }catch(e){}
    $("best").textContent = best;
    msg += " · New high score!";
  }
  $("ovText").textContent = msg;
  $("ovTitle").textContent = "Game over";
  $("startBtn").textContent = "Play again";
  $("overlay").style.display = "flex";
}

input.addEventListener("input", () => {
  if(!running) return;
  const v = input.value.trim().toLowerCase();
  falling.forEach(w => w.el.classList.toggle("match", v.length > 0 && w.text.startsWith(v)));
  let hit = null;
  for(const w of falling){
    if(w.text === v && (!hit || w.y > hit.y)) hit = w;   // lowest matching word first
  }
  if(hit){
    score += hit.text.length;
    chars += hit.text.length;
    destroyed++;
    remove(hit);
    input.value = "";
  }
});

$("startBtn").addEventListener("click", startGame);
