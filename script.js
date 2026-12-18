// الشعار مضمَّن داخل index.html فلا يحتاج مجلد صور
const LOGO = document.querySelector(".ring img").src;
document.querySelectorAll("img[data-l]").forEach(i => (i.src = LOGO));
const fav = document.createElement("link"); fav.rel = "icon"; fav.href = LOGO; document.head.append(fav);

const I = {
  crown: '<svg viewBox="0 0 24 24"><path d="M3 19h18v2H3zM3 6l5 4 4-7 4 7 5-4-2 11H5z"/></svg>',
  star: '<svg viewBox="0 0 24 24"><path d="M12 2l3 6.9 7.5.7-5.7 5 1.7 7.4L12 18l-6.5 4 1.7-7.4-5.7-5 7.5-.7z"/></svg>'
};
const $ = s => document.querySelector(s);
const P = x => (typeof x === "string" ? { n: x } : x);
const av = (p, s, d) => {
  const src = p.img || d;
  return `<div class="hex" style="--s:${s}px">${src ? `<img src="${src}" alt="">` : `<span>${[...p.n][0]}</span>`}</div>`;
};

const L = P(B3H.leader);
$("#leaderBox").innerHTML = `<div class="card lead">
  <img class="wm" src="${LOGO}" alt="">
  <span class="ic">${I.crown}</span>
  ${av(L, 150, LOGO)}
  <h3 class="gold">${L.n}</h3>
  <p class="role">${L.role || "قائد الكلان"}</p>
</div>`;

$("#eliteBox").innerHTML = B3H.squads.map(s => `<div class="card sq">
  <div class="sh"><h3>${s.n}</h3><span class="latin">${s.tag}</span></div>
  ${s.players.map(x => { x = P(x); return `<div class="pl">${av(x, 52)}<span>${x.n}</span><em>${I.star}</em></div>`; }).join("")}
</div>`).join("");

const M = B3H.members.map(P);
const draw = f => {
  const r = M.filter(x => (x.n + " " + x.r).toLowerCase().includes(f.toLowerCase()));
  $("#memBox").innerHTML = r.map(x => `<div class="m">${av(x, 46)}<span>${x.n}${x.r ? `<small>${x.r}</small>` : ""}</span></div>`).join("") || '<p class="none">لا يوجد لاعب بهذا الاسم</p>';
  $("#cnt").textContent = f ? `${r.length} من ${M.length} لاعب` : `${M.length} لاعب في الكلان`;
};
$("#q").addEventListener("input", e => draw(e.target.value.trim()));
draw("");

// إيقاف اللمعان والدوران عند مغادرة أول الصفحة لتخفيف التمرير
new IntersectionObserver(([e]) => document.body.classList.toggle("paused", !e.isIntersecting)).observe($(".hero"));
