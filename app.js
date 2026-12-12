/**
 * ============================================================================
 * DATA & RENDERER UTAMA — BLACK ROSE 𓆩V MARGA𓆪
 * Mengambil data yang diatur melalui back.html (via localStorage)
 * dan menampilkannya secara read-only di index.html.
 * ============================================================================
 */

const STORAGE_KEY = "black_rose_v_marga_data_v1";

const DEFAULT_GC_DATA = {
  welcomeBadge: "𝅄 ·✧ #WELCOME TO THE GROUP 𝅄 ֹ✧",
  groupName: "𝐁𝐥𝐚𝐜𝐤 𝕣𝕠𝕤𝕖",
  margaTag: "V MARGA",
  subSociety: "SOCIETY",
  description: "Selamat datang di gerbang resmi Black Rose Society 𓆩v marga𓆪. Baca seluruh peraturan dengan teliti sebelum bergabung dan wajib mengisi kartu intro.",
  waLink: "https://chat.whatsapp.com/EfAQcoauWhtKMqN8rHQfWa",
  rulesNote: "MOHON DI BACA DENGAN BENAR!",
  rules: [
    "jgn kirim yg berbau 18+",
    "jangan kirim stc jomok berlebihan kocg",
    "nyindir admin, nyari mslh? keren lu begitu😹",
    "toxic sewajarnya",
    "bahas 18+ berlebihan kick",
    "wajib nimbrung walaupun jarang",
    "tg gc tanpa nb? udah hitam haus validasi lagi🤭",
    "klr/msuk gc? caper njirlah😹",
    "kirim fto/vd 1×liat",
    "boleh cari teman/pcr/shbt",
    "member wajib intro",
    "gk boleh spam cht/stiker",
    "sebar link? izin dulu lol",
    "baperan out aja",
    "area anti baperan blog",
    "tag sw minimal 3x sehari. lebih? haus validasi lu😹",
    "dikacangin? langsung tag admin",
    "sungut lele kalau join cuman mau mesum siap² di hytamin😹",
    "jangan ada pelecehan seksual",
    "ribut sewajarnya",
    "di larang promosi g*****rub**** lain*",
    "ramein gk usah numpang nama doang",
    "gk usah caper",
    "joks sewajarnya biar ga ribut"
  ],
  owner: "uyss♔",
  admins: [
    "🔥fall",
    "🔥rani",
    "🔥all",
    "🔥zirah"
  ],
  bot: "🤖:shiroo",
  kartuIntro: `ꦽꦼ̷⸙‹•══════════════♡᭄
│ 「 Kartu Intro 」
│ NAMA :
│ UMUR :
│ ASAL :
│ GENDER :
╰═════ꪶ ཻུ۪۪ꦽꦼ̷⸙ ━ ━ ━ ━ ꪶ ཻུ۪۪ꦽꦼ̷⸙`
};

function getGCData() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      return { ...DEFAULT_GC_DATA, ...JSON.parse(saved) };
    }
  } catch (e) {
    console.error("Gagal membaca data penyimpanan:", e);
  }
  return DEFAULT_GC_DATA;
}

function saveGCData(newData) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(newData));
}

function resetGCData() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_GC_DATA));
  return DEFAULT_GC_DATA;
}

// Render ke index.html jika elemen-elemen tampilan ada
document.addEventListener("DOMContentLoaded", () => {
  const isIndexPage = document.getElementById("gc-rules-list");
  if (!isIndexPage) return;

  const data = getGCData();

  // Header & Link
  document.getElementById("gc-badge").textContent = data.welcomeBadge;
  document.getElementById("gc-name").textContent = data.groupName;
  document.getElementById("gc-society").textContent = data.subSociety;
  document.getElementById("gc-marga").textContent = data.margaTag;
  document.getElementById("gc-desc").textContent = data.description;
  document.getElementById("gc-join-btn").href = data.waLink;
  document.getElementById("gc-rules-note").textContent = data.rulesNote;

  // Render Rules
  const rulesContainer = document.getElementById("gc-rules-list");
  rulesContainer.innerHTML = "";
  data.rules.forEach((rule) => {
    if (!rule.trim()) return;
    const li = document.createElement("li");
    li.innerHTML = `<span class="rule-icon">➥</span> <span>${escapeHTML(rule)}</span>`;
    rulesContainer.appendChild(li);
  });

  // Render Owner
  document.getElementById("gc-owner").textContent = data.owner;

  // Render Admins
  const adminContainer = document.getElementById("gc-admin-list");
  adminContainer.innerHTML = "";
  data.admins.forEach((adm) => {
    if (!adm.trim()) return;
    const li = document.createElement("li");
    li.className = "role-item";
    li.textContent = adm;
    adminContainer.appendChild(li);
  });

  // Render Bot
  document.getElementById("gc-bot").textContent = data.bot;

  // Render Kartu Intro
  const introEl = document.getElementById("gc-intro-text");
  introEl.textContent = data.kartuIntro;

  // Tombol Salin Kartu Intro
  const copyBtn = document.getElementById("btn-copy-intro");
  copyBtn.addEventListener("click", () => {
    navigator.clipboard.writeText(data.kartuIntro).then(() => {
      showToast("Kartu Intro berhasil disalin!");
    }).catch(() => {
      alert("Gagal menyalin otomatis, silakan salin secara manual.");
    });
  });

  // Tombol Salin & Langsung Join WA
  const copyJoinBtn = document.getElementById("btn-copy-and-join");
  copyJoinBtn.addEventListener("click", () => {
    navigator.clipboard.writeText(data.kartuIntro).finally(() => {
      window.open(data.waLink, "_blank", "noopener,noreferrer");
    });
  });
});

function escapeHTML(str) {
  return str.replace(/[&<>'"]/g, 
    tag => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      "'": '&#39;',
      '"': '&quot;'
    }[tag])
  );
}

function showToast(msg) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add("show");
  setTimeout(() => {
    toast.classList.remove("show");
  }, 2800);
}
