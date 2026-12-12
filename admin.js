/**
 * ============================================================================
 * KONFIGURASI AKUN ADMIN — HANYA BISA DIEDIT DI KODE INI / back.html
 * ============================================================================
 * Anda dapat menambah, mengubah, atau menghapus daftar username & password
 * admin di bawah ini sesuai keinginan.
 * ============================================================================
 */
const ADMIN_ACCOUNTS = [
  { username: "uyss", password: "blackrose123" },
  { username: "admin", password: "vmarga2026" }, 
  { username: "Fal", password: "fal123" }
];

document.addEventListener("DOMContentLoaded", () => {
  const loginSection = document.getElementById("login-section");
  const dashboardSection = document.getElementById("dashboard-section");
  const loginForm = document.getElementById("admin-login-form");
  const loginError = document.getElementById("login-error");
  const logoutBtn = document.getElementById("btn-logout");

  // Cek sesi login sementara di tab browser
  if (sessionStorage.getItem("br_admin_authenticated") === "true") {
    showDashboard();
  }

  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const userVal = document.getElementById("admin-username").value.trim();
    const passVal = document.getElementById("admin-password").value;

    const validAccount = ADMIN_ACCOUNTS.find(
      (acc) => acc.username === userVal && acc.password === passVal
    );

    if (validAccount) {
      sessionStorage.setItem("br_admin_authenticated", "true");
      sessionStorage.setItem("br_admin_user", validAccount.username);
      loginError.style.display = "none";
      showDashboard();
    } else {
      loginError.style.display = "block";
    }
  });

  logoutBtn.addEventListener("click", () => {
    sessionStorage.removeItem("br_admin_authenticated");
    sessionStorage.removeItem("br_admin_user");
    location.reload();
  });

  function showDashboard() {
    loginSection.style.display = "none";
    dashboardSection.style.display = "block";
    const activeUser = sessionStorage.getItem("br_admin_user") || "Admin";
    document.getElementById("logged-admin-name").textContent = activeUser;
    populateForm();
  }

  // ==========================================================================
  // FORM EDITOR DATA GC
  // ==========================================================================
  const rulesEditorList = document.getElementById("rules-editor-list");
  const adminsEditorList = document.getElementById("admins-editor-list");

  function createDynamicRow(container, value = "", placeholder = "") {
    const row = document.createElement("div");
    row.className = "admin-item-row";

    const input = document.createElement("input");
    input.type = "text";
    input.className = "form-input";
    input.value = value;
    input.placeholder = placeholder;

    const delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.className = "btn-danger";
    delBtn.textContent = "Hapus";
    delBtn.addEventListener("click", () => row.remove());

    row.appendChild(input);
    row.appendChild(delBtn);
    container.appendChild(row);
  }

  function populateForm() {
    const data = getGCData();
    document.getElementById("edit-badge").value = data.welcomeBadge;
    document.getElementById("edit-name").value = data.groupName;
    document.getElementById("edit-society").value = data.subSociety;
    document.getElementById("edit-marga").value = data.margaTag;
    document.getElementById("edit-desc").value = data.description;
    document.getElementById("edit-link").value = data.waLink;
    document.getElementById("edit-rules-note").value = data.rulesNote;
    document.getElementById("edit-owner").value = data.owner;
    document.getElementById("edit-bot").value = data.bot;
    document.getElementById("edit-intro").value = data.kartuIntro;

    rulesEditorList.innerHTML = "";
    data.rules.forEach((r) => createDynamicRow(rulesEditorList, r, "Tulis aturan grup..."));

    adminsEditorList.innerHTML = "";
    data.admins.forEach((a) => createDynamicRow(adminsEditorList, a, "Nama admin (contoh: 🔥fall)"));
  }

  document.getElementById("btn-add-rule").addEventListener("click", () => {
    createDynamicRow(rulesEditorList, "", "Tulis aturan baru...");
  });

  document.getElementById("btn-add-admin").addEventListener("click", () => {
    createDynamicRow(adminsEditorList, "🔥", "Nama admin baru...");
  });

  // Simpan Semua Perubahan
  document.getElementById("gc-editor-form").addEventListener("submit", (e) => {
    e.preventDefault();

    const ruleInputs = rulesEditorList.querySelectorAll("input");
    const updatedRules = Array.from(ruleInputs)
      .map((inp) => inp.value.trim())
      .filter((val) => val !== "");

    const adminInputs = adminsEditorList.querySelectorAll("input");
    const updatedAdmins = Array.from(adminInputs)
      .map((inp) => inp.value.trim())
      .filter((val) => val !== "");

    const updatedData = {
      welcomeBadge: document.getElementById("edit-badge").value.trim(),
      groupName: document.getElementById("edit-name").value.trim(),
      subSociety: document.getElementById("edit-society").value.trim(),
      margaTag: document.getElementById("edit-marga").value.trim(),
      description: document.getElementById("edit-desc").value.trim(),
      waLink: document.getElementById("edit-link").value.trim(),
      rulesNote: document.getElementById("edit-rules-note").value.trim(),
      rules: updatedRules,
      owner: document.getElementById("edit-owner").value.trim(),
      admins: updatedAdmins,
      bot: document.getElementById("edit-bot").value.trim(),
      kartuIntro: document.getElementById("edit-intro").value
    };

    saveGCData(updatedData);
    showToast("Perubahan berhasil disimpan ke index.html!");
  });

  // Reset ke Default
  document.getElementById("btn-reset-default").addEventListener("click", () => {
    if (confirm("Yakin ingin mengembalikan semua data ke pengaturan awal?")) {
      resetGCData();
      populateForm();
      showToast("Data dikembalikan ke default!");
    }
  });
});
