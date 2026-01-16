const video = document.getElementById('mainVideo');
const progBar = document.getElementById('progBar');
const videoTime = document.getElementById('videoTime');
const videoTitle = document.getElementById('videoTitle');

videoTitle.innerText = "FOXNAS_STREAM_ACTIVE";

// Update der UI (Zeit und Balken)
video.addEventListener('timeupdate', () => {
    if (!isNaN(video.duration)) {
        const pc = (video.currentTime / video.duration) * 100;
        progBar.style.width = pc + "%";
        videoTime.innerText = `${formatTime(video.currentTime)} / ${formatTime(video.duration)}`;
    }
});

function formatTime(seconds) {
    if (isNaN(seconds)) return "00:00";
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = Math.floor(seconds % 60);
    return (h > 0 ? h + ":" : "") + (m < 10 ? "0" + m : m) + ":" + (s < 10 ? "0" + s : s);
}

function toggleStretch() {
    video.style.objectFit = document.getElementById('stretchCheck').checked ? "fill" : "contain";
}

function toggleSettingsPanel() {
    const panel = document.getElementById('settingsPanel');
    panel.style.display = (panel.style.display === 'flex') ? 'none' : 'flex';
}

// Maus verstecken
let idleTimer;
window.addEventListener('mousemove', () => {
    document.getElementById('playerWrapper').classList.remove('hide-cursor');
    clearTimeout(idleTimer);
    idleTimer = setTimeout(() => document.getElementById('playerWrapper').add('hide-cursor'), 2000);
});