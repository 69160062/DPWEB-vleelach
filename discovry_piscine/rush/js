// 1) ข้อมูลเครื่องดนตรี (synth = พารามิเตอร์สร้างเสียงด้วย Web Audio API)
const instruments = [
  {name:"กีตาร์", family:"string", origin:"สเปน", img:"guitar", desc:"เครื่องสายดีดที่นิยมไปทั่วโลก ตั้งแต่โฟล์กถึงร็อก",
   synth:{type:"triangle", notes:[196,247,294,392], step:.22, len:1.2}},
  {name:"ซอด้วง", family:"string", origin:"ไทย", img:"sor", desc:"เครื่องสายสีของวงเครื่องสายไทย เสียงแหลมใส",
   synth:{type:"sawtooth", notes:[587,659,784,659,587], step:.3, len:.5, vol:.18}},
  {name:"พิณ", family:"string", origin:"ไทย (อีสาน)", img:"phin", desc:"เครื่องสายดีดสามสายของภาคอีสาน ใช้ประกอบหมอลำ",
   synth:{type:"triangle", notes:[330,392,330,440,392], step:.18, len:.6}},
  {name:"ขลุ่ย", family:"wind", origin:"ไทย", img:"flute", desc:"เครื่องเป่าที่ทำจากไม้ไผ่ เสียงนุ่มนวล",
   synth:{type:"sine", notes:[523,587,659,784,659], step:.35, len:.5}},
  {name:"แคน", family:"wind", origin:"ไทย (อีสาน)", img:"khaen", desc:"เครื่องเป่าที่ทำจากไม้ไผ่หลายลำ มีเสียงประสานในตัว",
   synth:{type:"square", notes:[262,330,392], step:.5, len:1, vol:.12, chord:true}},
  {name:"แซกโซโฟน", family:"wind", origin:"เบลเยียม", img:"sax", desc:"เครื่องเป่าลิ้นเดี่ยวที่ขาดไม่ได้ในดนตรีแจ๊ส",
   synth:{type:"sawtooth", notes:[220,262,294,330,294], step:.28, len:.45, vol:.15}},
  {name:"ระนาดเอก", family:"percussion", origin:"ไทย", img:"ranad", desc:"เครื่องตีรางไม้ที่เป็นผู้นำวงปี่พาทย์",
   synth:{type:"triangle", notes:[523,587,659,784,880,784,659], step:.14, len:.35}},
  {name:"กลองยาว", family:"percussion", origin:"ไทย", img:"klong", desc:"กลองที่ใช้ในขบวนรื่นเริงและงานบุญ",
   synth:{type:"sine", notes:[140,140,100,140,100,100], step:.2, len:.3, drop:true}},
  {name:"ฉิ่ง", family:"percussion", origin:"ไทย", img:"ching", desc:"โลหะคู่ที่ตีเป็นจังหวะหลักของวงดนตรีไทย",
   synth:{type:"square", notes:[2200,2800,2200,2800], step:.4, len:.25, vol:.07}},
  {name:"เปียโน", family:"keyboard", origin:"อิตาลี", img:"piano", desc:"เครื่องคีย์บอร์ดที่ใช้ค้อนตีสาย คิดค้นราว ค.ศ. 1700",
   synth:{type:"triangle", notes:[262,330,392,523], step:.25, len:1.1}}
];

// 2) สร้างการ์ด
const container = document.getElementById("card-container");
function renderCards(list) {
  container.innerHTML = "";
  list.forEach(function (item, i) {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML =
      '<img src="images/' + item.img + '.svg" alt="ภาพประกอบ' + item.name + '">' +
      '<div class="card-body"><h3>' + item.name + '</h3>' +
      '<p class="origin">ที่มา: ' + item.origin + '</p>' +
      '<p>' + item.desc + '</p>' +
      '<button class="play-btn" data-name="' + item.name + '">▶ ฟังเสียง</button></div>';
    container.appendChild(card);
  });
}

// 3) ตัวกรอง
const filterButtons = document.querySelectorAll(".filter-btn");
filterButtons.forEach(function (btn) {
  btn.addEventListener("click", function () {
    stopCurrent();
    filterButtons.forEach(function (b) { b.classList.remove("active"); });
    btn.classList.add("active");
    const f = btn.dataset.family;
    renderCards(instruments.filter(function (i) {
      if (f === "all") return true;
      if (f === "thai") return i.origin.indexOf("ไทย") === 0;
      return i.family === f;
    }));
  });
});

// 4) เล่นเสียงด้วย Web Audio API
let ctx = null, current = null, timer = null;

function stopCurrent() {
  clearTimeout(timer);
  if (current) {
    current.master.disconnect();
    current.btn.textContent = "▶ ฟังเสียง";
    current.btn.classList.remove("playing");
  }
  current = null;
  document.body.classList.remove("playing");
}

function playSound(item, btn) {
  stopCurrent();
  ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
  if (ctx.state === "suspended") ctx.resume();
  const s = item.synth, vol = s.vol || .35;
  const master = ctx.createGain();
  master.connect(ctx.destination);
  const t0 = ctx.currentTime + .05;
  s.notes.forEach(function (f, i) {
    const t = s.chord ? t0 : t0 + i * s.step;
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = s.type;
    o.frequency.setValueAtTime(f, t);
    if (s.drop) o.frequency.exponentialRampToValueAtTime(f * .5, t + s.len);
    g.gain.setValueAtTime(.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + .02);
    g.gain.exponentialRampToValueAtTime(.0001, t + s.len);
    o.connect(g); g.connect(master);
    o.start(t); o.stop(t + s.len + .05);
  });
  const total = (s.chord ? 0 : (s.notes.length - 1) * s.step) + s.len + .15;
  current = {master: master, btn: btn};
  btn.textContent = "■ หยุด";
  btn.classList.add("playing");
  document.body.classList.add("playing");
  timer = setTimeout(stopCurrent, total * 1000);
}

// event delegation: การ์ดถูกสร้างใหม่ทุกครั้งที่กรอง จึงฟังที่ container
container.addEventListener("click", function (e) {
  const btn = e.target.closest(".play-btn");
  if (!btn) return;
  if (current && current.btn === btn) { stopCurrent(); return; }
  const item = instruments.find(function (i) { return i.name === btn.dataset.name; });
  playSound(item, btn);
});

// 5) เมนูมือถือ
const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");
menuBtn.addEventListener("click", function () {
  const open = navLinks.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", open);
});
navLinks.querySelectorAll("a").forEach(function (a) {
  a.addEventListener("click", function () { navLinks.classList.remove("open"); });
});

// 6) โหมดมืด/สว่าง
const themeBtn = document.getElementById("theme-btn");
themeBtn.addEventListener("click", function () {
  const dark = document.body.classList.toggle("dark");
  themeBtn.textContent = dark ? "☀️" : "🌙";
});

// 7) แท่งคลื่นเสียงใน hero
const bars = document.querySelector(".bars");
for (let i = 0; i < 28; i++) {
  const b = document.createElement("span");
  b.style.animationDelay = (i * 0.06) + "s";
  b.style.animationDuration = (0.5 + (i % 5) * 0.12) + "s";
  bars.appendChild(b);
}

renderCards(instruments);
