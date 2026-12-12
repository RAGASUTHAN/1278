"use strict";
const $ = (s) => document.querySelector(s);
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- Illustrations (inline SVG, so they always load) ---------- */
const face = (x, y, c = "#3b1a10") => `
  <circle cx="${x - 9}" cy="${y}" r="3" fill="${c}"/><circle cx="${x + 9}" cy="${y}" r="3" fill="${c}"/>
  <path d="M${x - 5} ${y + 6}q5 6 10 0" fill="none" stroke="${c}" stroke-width="2.5" stroke-linecap="round"/>
  <ellipse cx="${x - 17}" cy="${y + 6}" rx="5" ry="3" fill="#ff8fab"/><ellipse cx="${x + 17}" cy="${y + 6}" rx="5" ry="3" fill="#ff8fab"/>`;
const svg = (body, box = "0 0 120 90") => `<svg viewBox="${box}" aria-hidden="true">${body}</svg>`;
const bar = (wrap, label) => svg(`
  <g transform="rotate(-6 60 45)">
    <rect x="30" y="4" width="60" height="50" rx="6" fill="#7b432c"/>
    <path d="M50 4v40M70 4v40M30 22h60" stroke="#a4664a" stroke-width="3"/>
    <rect x="24" y="34" width="72" height="54" rx="9" fill="${wrap}"/>
    ${face(60, 54, "#fff")}
    <text x="60" y="81" text-anchor="middle" font-size="10" font-weight="700" fill="#fff">${label}</text>
  </g>`);

const CHOCOS = [
  { name: "Dairy Milk", icon: "🍫", line: "For my sweetest little human.", art: bar("#7b3fa0", "so milky") },
  { name: "KitKat", icon: "🍫", line: "For my break-time princess.", art: svg(`
    <g fill="#8a4b32" stroke="#5a2e1f" stroke-width="3">
      <rect x="28" y="6" width="20" height="78" rx="9"/><rect x="50" y="6" width="20" height="78" rx="9"/><rect x="72" y="6" width="20" height="78" rx="9"/>
    </g>
    <rect x="20" y="34" width="80" height="34" rx="12" fill="#ef4b5f"/>${face(60, 46, "#fff")}`) },
  { name: "Ferrero Rocher", icon: "✨", line: "A little luxury for my favourite girl.", art: svg(`
    <path d="M30 68h60l-8 18H38z" fill="#8a4b32"/>
    <circle cx="60" cy="44" r="36" fill="#e9b949"/>
    <g fill="#f8d97c"><circle cx="40" cy="28" r="7"/><circle cx="64" cy="16" r="6"/><circle cx="84" cy="34" r="7"/><circle cx="33" cy="52" r="5"/><circle cx="86" cy="57" r="5"/></g>
    ${face(60, 42)}<path d="M104 8l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill="#ffc83d"/>`) },
  { name: "Kinder Joy", icon: "🥰", line: "Surprise inside, just like you.", art: svg(`
    <ellipse cx="60" cy="46" rx="33" ry="42" fill="#fff" stroke="#f3a23a" stroke-width="3"/>
    <path d="M27 46c0-56 66-56 66 0l-11-7-11 8-11-8-11 8-11-8z" fill="#ff7a3d"/>${face(60, 60)}`) },
  { name: "5 Star", icon: "⭐", line: "Because you're 5-star, even when angry.", art: svg(`
    <path d="M60 4l12 25 28 4-20 19 5 28-25-13-25 13 5-28-20-19 28-4z" fill="#ffc83d" stroke="#e59a12" stroke-width="4" stroke-linejoin="round"/>${face(60, 46)}`) },
  { name: "Silk Chocolate", icon: "💗", line: "Because you're sweeter than this.", art: bar("#e8467c", "so silky") },
];

const giftSVG = () => svg(`
  <ellipse cx="100" cy="190" rx="78" ry="8" fill="#5a2e1f22"/>
  <g class="goodies">
    <rect x="52" y="62" width="34" height="56" rx="6" fill="#7b432c" transform="rotate(-14 69 90)"/>
    <circle cx="104" cy="74" r="20" fill="#e9b949"/>
    <rect x="118" y="66" width="32" height="54" rx="6" fill="#7b3fa0" transform="rotate(14 134 93)"/>
    <text x="100" y="52" font-size="30" text-anchor="middle">💖</text>
  </g>
  <rect x="35" y="96" width="130" height="92" rx="10" fill="#8a4b32"/>
  <rect x="88" y="96" width="24" height="92" fill="#ff8fab"/>
  ${face(62, 140, "#fff")}${face(138, 140, "#fff")}
  <g class="lid">
    <rect x="26" y="78" width="148" height="30" rx="8" fill="#5a2e1f"/>
    <rect x="86" y="78" width="28" height="30" fill="#ff6f9f"/>
    <path d="M100 78C60 30 42 70 100 78C158 70 140 30 100 78Z" fill="#ff8fab" stroke="#e8467c" stroke-width="4"/>
    <circle cx="100" cy="76" r="9" fill="#e8467c"/>
  </g>`, "0 0 200 200");

document.querySelectorAll("[data-gift]").forEach((el) => (el.innerHTML = giftSVG()));
$("#halwaArt").innerHTML = svg(`
  <path d="M22 50l38-22 38 22v34L60 104 22 84z" fill="#e8862e"/>
  <path d="M22 50l38-22 38 22-38 20z" fill="#ffab45"/>
  <path d="M48 46l12-6 9 6-11 6z" fill="#fbe3b0"/><circle cx="76" cy="52" r="4" fill="#8fbf5a"/>
  ${face(60, 83)}
  <text x="92" y="28" font-size="22">👑</text>`, "0 0 120 110");

/* ---------- Screens ---------- */
function show(id) {
  const now = $(".screen.active");
  now.classList.add("leaving");
  setTimeout(() => {
    now.classList.remove("active", "leaving");
    $("#" + id).classList.add("active");
    scrollTo(0, 0);
  }, 300);
}

$("#openBtn").addEventListener("click", (e) => {
  e.currentTarget.disabled = true;
  $("#gift1").classList.add("open");
  blip(523, 784);
  burst(60);
  setTimeout(() => show("halwa"), 1500);
});

function respond(text) {
  const r = $("#reply");
  r.textContent = text;
  r.hidden = false;
  r.style.animation = "none";
  void r.offsetWidth;
  r.style.animation = "";
  $("#toChoco").hidden = false;
  blip(660, 880);
  setTimeout(() => $("#toChoco").scrollIntoView({ behavior: "smooth", block: "nearest" }), 100);
}
$("#yesBtn").addEventListener("click", () => {
  respond("Aww, finally you admit it! 🥹 Certified Halwa: soft, sweet and 100% mine. Chocolate access GRANTED ✅");
  burst(50);
});
let whoCount = 0;
const WHO = [
  "YOU, obviously. Who else is this sweet and this dramatic? 😂",
  "Still arguing? Okay madam Mysore Pak... no no, you're Halwa. Final. 😤",
  "Objection overruled by the High Court of Chocolate 👨‍⚖️🍫 You are Halwa.",
];
$("#whoBtn").addEventListener("click", () => respond(WHO[whoCount++ % WHO.length]));
$("#toChoco").addEventListener("click", () => show("chocolates"));

/* ---------- Chocolates ---------- */
const selected = new Set();
CHOCOS.forEach((c, i) => {
  const card = document.createElement("button");
  card.className = "card";
  card.setAttribute("aria-pressed", "false");
  card.innerHTML = `${c.art}<b>${c.name} ${c.icon}</b><small>${c.line}</small>`;
  card.addEventListener("click", () => {
    const on = !selected.has(i);
    on ? selected.add(i) : selected.delete(i);
    card.setAttribute("aria-pressed", on);
    blip(on ? 700 : 400, on ? 1000 : 300);
    const n = selected.size;
    $("#count").textContent = n === CHOCOS.length ? "ALL of them?! That's my Halwa 😂" : `${n} selected`;
  });
  $("#grid").appendChild(card);
});

$("#collectBtn").addEventListener("click", () => {
  if (!selected.size) {
    const c = $("#count");
    c.textContent = "Aiyo Halwa, pick at least one! 🥺";
    c.classList.remove("shake");
    void c.offsetWidth;
    c.classList.add("shake");
    return;
  }
  $("#picked").innerHTML = [...selected].sort().map((i) => `<div>${CHOCOS[i].art}${CHOCOS[i].name}</div>`).join("");
  burst(60);
  show("letter");
});

/* ---------- Letter ---------- */
$("#envelope").addEventListener("click", () => {
  const env = $("#envelope");
  if (env.classList.contains("open")) return;
  env.classList.add("open");
  $("#envHint").hidden = true;
  blip(587, 880);
  setTimeout(() => {
    env.hidden = true;
    $("#paper").hidden = false;
  }, 1300);
  setTimeout(() => ($("#toFinal").hidden = false), 3800);
});
$("#toFinal").addEventListener("click", () => {
  show("final");
  setTimeout(() => { $("#gift2").classList.add("open"); burst(120); blip(523, 1046); }, 900);
});

/* ---------- Final ---------- */
$("#happyBtn").addEventListener("click", () => {
  burst(220);
  blip(784, 1175);
  const m = $("#happyMsg");
  m.textContent = "Happiness delivered! 💌 Your smile is my favourite return gift. Love you, Halwa ❤️";
  m.hidden = false;
  $("#shareBtn").hidden = false;
});

// A website can't message him by itself, so she shares her picks from her own phone.
$("#shareBtn").addEventListener("click", async () => {
  const names = [...selected].sort().map((i) => CHOCOS[i].name).join(", ");
  const text = `Your Halwa picked: ${names} 🍫❤️ Now buy them!`;
  if (navigator.share) {
    try { await navigator.share({ text }); return; }
    catch (err) { if (err.name === "AbortError") return; }
  }
  location.href = "https://wa.me/?text=" + encodeURIComponent(text);
});
$("#replayBtn").addEventListener("click", () => location.reload());

/* ---------- Secret ---------- */
$("#secretBtn").addEventListener("click", () => {
  $("#modal").hidden = false;
  $("#closeModal").focus();
  burst(80);
  blip(880, 1320);
});
const closeModal = () => { $("#modal").hidden = true; $("#secretBtn").focus(); };
$("#closeModal").addEventListener("click", closeModal);
$("#modal").addEventListener("click", (e) => e.target.id === "modal" && closeModal());
addEventListener("keydown", (e) => e.key === "Escape" && !$("#modal").hidden && closeModal());

/* ---------- Music: a tiny music box made in the browser, no audio files ---------- */
let audio, timer, step = 0, playing = false;
const TUNE = [523, 659, 784, 659, 880, 784, 659, 0, 587, 698, 880, 698, 784, 659, 523, 0];
function note(freq, when, length, volume) {
  if (!freq) return;
  const osc = audio.createOscillator(), gain = audio.createGain();
  osc.type = "triangle";
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(volume, when);
  gain.gain.exponentialRampToValueAtTime(0.001, when + length);
  osc.connect(gain).connect(audio.destination);
  osc.start(when);
  osc.stop(when + length);
}
function blip(a, b) {
  if (!playing) return;
  note(a, audio.currentTime, 0.2, 0.12);
  note(b, audio.currentTime + 0.09, 0.3, 0.12);
}
const tick = () => note(TUNE[step++ % TUNE.length], audio.currentTime, 0.7, 0.07);
function setMusic(on) {
  playing = on;
  clearInterval(timer);
  if (on) {
    audio = audio || new (window.AudioContext || window.webkitAudioContext)();
    audio.resume();
    tick();
    timer = setInterval(tick, 340);
  }
  $("#soundBtn").textContent = on ? "🎵" : "🔇";
  $("#soundBtn").setAttribute("aria-pressed", on);
}
$("#soundBtn").addEventListener("click", () => setMusic(!playing));
document.addEventListener("visibilitychange", () => {
  if (!playing) return;
  clearInterval(timer);
  if (!document.hidden) { audio.resume(); timer = setInterval(tick, 340); }
});

/* ---------- Floating hearts and falling chocolates ---------- */
if (!calm) {
  const bits = ["💗", "💕", "🍫", "❤️", "🍬", "🍫"];
  for (let i = 0; i < 18; i++) {
    const s = document.createElement("span");
    const item = bits[i % bits.length];
    s.className = "float" + (item === "🍫" || item === "🍬" ? " fall" : "");
    s.textContent = item;
    s.style.left = Math.random() * 94 + "%";
    s.style.fontSize = 14 + Math.random() * 18 + "px";
    s.style.animationDuration = 9 + Math.random() * 10 + "s";
    s.style.animationDelay = -Math.random() * 18 + "s";
    $("#sky").appendChild(s);
  }
}

/* ---------- Confetti ---------- */
const canvas = $("#confetti"), ctx = canvas.getContext("2d");
let parts = [], running = false;
function burst(n) {
  if (calm) n = Math.min(n, 15);
  canvas.width = innerWidth;
  canvas.height = innerHeight;
  const colors = ["#ff6f9f", "#e8467c", "#ffc83d", "#8a4b32", "#ffffff"];
  for (let i = 0; i < n; i++) {
    parts.push({
      x: innerWidth / 2, y: innerHeight * 0.6,
      vx: (Math.random() - 0.5) * 13, vy: -Math.random() * 16 - 3,
      size: 6 + Math.random() * 10, spin: Math.random() * 6,
      color: colors[i % colors.length], heart: i % 3 === 0,
    });
  }
  if (!running) { running = true; requestAnimationFrame(draw); }
}
function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  parts = parts.filter((p) => p.y < canvas.height + 40);
  for (const p of parts) {
    p.x += p.vx; p.y += p.vy; p.vy += 0.32; p.vx *= 0.99; p.vy *= 0.98; p.spin += 0.15;
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.fillStyle = p.color;
    if (p.heart) {
      const s = p.size;
      ctx.beginPath();
      ctx.moveTo(0, s);
      ctx.bezierCurveTo(-s * 1.6, -s * 0.2, -s * 0.6, -s * 1.2, 0, -s * 0.3);
      ctx.bezierCurveTo(s * 0.6, -s * 1.2, s * 1.6, -s * 0.2, 0, s);
      ctx.fill();
    } else {
      ctx.rotate(p.spin);
      ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
    }
    ctx.restore();
  }
  if (parts.length) requestAnimationFrame(draw);
  else running = false;
}
