const socket = io();
const v = document.getElementById('mainVideo');
let isRemoteUpdate = false;

// Initialer Sync beim Connect
socket.on('sync', (data) => {
    isRemoteUpdate = true;
    v.currentTime = data.currentTime;
    if (!data.paused) v.play().catch(() => console.log("User muss erst interagieren"));
    setTimeout(() => { isRemoteUpdate = false; }, 200);
});

socket.on('videoEvent', (data) => {
    isRemoteUpdate = true;
    if (Math.abs(v.currentTime - data.currentTime) > 1.5) {
        v.currentTime = data.currentTime;
    }
    data.paused ? v.pause() : v.play().catch(() => {});
    setTimeout(() => { isRemoteUpdate = false; }, 200);
});

function broadcastStatus() {
    if (isRemoteUpdate) return;
    socket.emit('videoEvent', {
        currentTime: v.currentTime,
        paused: v.paused
    });
}

window.addEventListener('keydown', (e) => {
    const key = e.key.toLowerCase();
    
    // PLAY/PAUSE
    if (key === 'k' || e.key === ' ') {
        e.preventDefault();
        v.paused ? v.play() : v.pause();
        setTimeout(broadcastStatus, 50);
    }

    // SEEK
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        v.currentTime += (e.key === 'ArrowRight' ? 3 : -3);
        broadcastStatus();
    }

    // MUTE
    if (key === 'm') {
        v.muted = !v.muted;
        socket.emit('muteEvent', v.muted); // Extra Log für den Server
    }
    
    // FULLSCREEN
    if (key === 'f') {
        if (!document.fullscreenElement) document.getElementById('playerWrapper').requestFullscreen();
        else document.exitFullscreen();
    }
});