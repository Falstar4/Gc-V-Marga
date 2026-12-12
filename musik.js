/**
 * ============================================================================
 * FILE KONFIGURASI PLAYLIST MUSIK — BLACK ROSE 𓆩V MARGA𓆪
 * ============================================================================
 * CARA MENAMBAH / MENGHAPUS LAGU:
 * 1. Taruh file lagu (.mp3 / .ogg / .wav) ke dalam folder "musik/" 
 *    (atau satu folder dengan musik.js jika Anda menaruhnya sejajar).
 * 2. Tambahkan atau hapus baris objek di dalam array `PLAYLIST_MUSIK` di bawah ini.
 * 
 * Contoh format:
 * {
 *   title: "Judul Lagu",
 *   artist: "Nama Artis / Penyanyi",
 *   src: "musik/nama-file-lagu.mp3"
 * },
 * ============================================================================
 */

const PLAYLIST_MUSIK = [
  {
    title: "Datang Lagi",
    artist: "Unknown",
    src: "musik/Datang_lagi.mp3"
  },
  {
    title: "Midnight V Marga",
    artist: "V Marga Sound",
    src: "musik/lagu2.mp3"
  },
  {
    title: "Shadow & Velvet",
    artist: "Nocturne",
    src: "musik/lagu3.mp3"
  }
];

// ============================================================================
// LOGIKA PEMUTAR MUSIK & AUTOPLAY (Jangan diubah kecuali perlu kustomisasi)
// ============================================================================
document.addEventListener("DOMContentLoaded", () => {
  const audio = new Audio();
  let currentTrackIndex = 0;
  let isPlaying = false;

  const playPauseBtn = document.getElementById("btn-play-pause");
  const prevBtn = document.getElementById("btn-prev");
  const nextBtn = document.getElementById("btn-next");
  const trackTitleEl = document.getElementById("track-title");
  const trackArtistEl = document.getElementById("track-artist");
  const playlistSelect = document.getElementById("playlist-select");
  const discEl = document.getElementById("music-disc");
  const autoplayToast = document.getElementById("autoplay-toast");

  if (!playPauseBtn || !PLAYLIST_MUSIK || PLAYLIST_MUSIK.length === 0) return;

  // Isi dropdown playlist
  function renderPlaylistOptions() {
    playlistSelect.innerHTML = "";
    PLAYLIST_MUSIK.forEach((track, idx) => {
      const option = document.createElement("option");
      option.value = idx;
      option.textContent = `${idx + 1}. ${track.title}`;
      playlistSelect.appendChild(option);
    });
  }

  function loadTrack(index) {
    if (index < 0) index = PLAYLIST_MUSIK.length - 1;
    if (index >= PLAYLIST_MUSIK.length) index = 0;
    currentTrackIndex = index;

    const track = PLAYLIST_MUSIK[currentTrackIndex];
    audio.src = track.src;
    trackTitleEl.textContent = track.title;
    trackArtistEl.textContent = track.artist;
    playlistSelect.value = currentTrackIndex;
  }

  function playAudio() {
    audio.play().then(() => {
      isPlaying = true;
      playPauseBtn.innerHTML = "⏸";
      discEl.classList.add("playing");
      if (autoplayToast) autoplayToast.style.display = "none";
    }).catch(() => {
      // Browser modern memblokir autoplay bersuara sebelum ada interaksi klik
      isPlaying = false;
      playPauseBtn.innerHTML = "▶";
      discEl.classList.remove("playing");
      if (autoplayToast) autoplayToast.style.display = "flex";
    });
  }

  function pauseAudio() {
    audio.pause();
    isPlaying = false;
    playPauseBtn.innerHTML = "▶";
    discEl.classList.remove("playing");
  }

  // Event Listeners Kontrol
  playPauseBtn.addEventListener("click", () => {
    if (isPlaying) {
      pauseAudio();
    } else {
      playAudio();
    }
  });

  prevBtn.addEventListener("click", () => {
    loadTrack(currentTrackIndex - 1);
    playAudio();
  });

  nextBtn.addEventListener("click", () => {
    loadTrack(currentTrackIndex + 1);
    playAudio();
  });

  playlistSelect.addEventListener("change", (e) => {
    loadTrack(parseInt(e.target.value, 10));
    playAudio();
  });

  // Otomatis lanjut ke lagu berikutnya saat lagu selesai
  audio.addEventListener("ended", () => {
    loadTrack(currentTrackIndex + 1);
    playAudio();
  });

  // Jika file audio tidak ditemukan, lewati atau tampilkan keterangan
  audio.addEventListener("error", () => {
    trackArtistEl.textContent = "File audio belum tersedia di folder musik/";
    isPlaying = false;
    playPauseBtn.innerHTML = "▶";
    discEl.classList.remove("playing");
  });

  // Trigger autoplay saat pertama kali layar diklik jika diblokir browser
  const unlockAudioOnFirstClick = () => {
    if (!isPlaying) {
      playAudio();
    }
    document.removeEventListener("click", unlockAudioOnFirstClick);
  };
  document.addEventListener("click", unlockAudioOnFirstClick);

  if (autoplayToast) {
    autoplayToast.addEventListener("click", () => {
      playAudio();
    });
  }

  // Inisialisasi awal
  renderPlaylistOptions();
  loadTrack(0);
  playAudio();
});
