const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const path = require('path');
const fs = require('fs');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

// --- USER DATENBANK ---
const USER_DB = {
    '127.0.0.1': 'SERVER',
    '192.168.178.119': 'user1',
    '192.168.178.120': 'user2',
};

const VIDEO_FILENAME = 'video.mkv'; 

app.use(express.static('public'));
app.get('/', (req, res) => res.sendFile(path.join(__dirname, 'public', 'FoxWatch.html')));

// Video Streaming Route
app.get('/video-stream', (req, res) => {
    const videoPath = path.join(__dirname, 'public', VIDEO_FILENAME);
    if (!fs.existsSync(videoPath)) return res.status(404).send('Video nicht gefunden');
    const stat = fs.statSync(videoPath);
    const range = req.headers.range;
    if (range) {
        const parts = range.replace(/bytes=/, "").split("-");
        const start = parseInt(parts[0], 10);
        const end = parts[1] ? parseInt(parts[1], 10) : stat.size - 1;
        res.writeHead(206, {
            'Content-Range': `bytes ${start}-${end}/${stat.size}`,
            'Accept-Ranges': 'bytes',
            'Content-Length': (end - start) + 1,
            'Content-Type': 'video/mp4',
        });
        fs.createReadStream(videoPath, {start, end}).pipe(res);
    } else {
        res.writeHead(200, { 'Content-Length': stat.size, 'Content-Type': 'video/mp4' });
        fs.createReadStream(videoPath).pipe(res);
    }
});

let playerState = { currentTime: 0, paused: true, lastSystemTime: Date.now() };

function getCalculatedTime() {
    if (playerState.paused) return playerState.currentTime;
    return playerState.currentTime + (Date.now() - playerState.lastSystemTime) / 1000;
}

io.on('connection', (socket) => {
    // Hilfsfunktion für den Zeitstempel [HH:MM:SS]
    const getTs = () => `\x1b[90m[${new Date().toLocaleTimeString('de-DE', { hour12: false })}]\x1b[0m`;

    // IP-Fix: Bereinigt IPv6 Präfixe und wandelt Localhost um
    let clientIp = socket.handshake.address.replace('::ffff:', '');
    if (clientIp === '::1') clientIp = '127.0.0.1';

    const userName = USER_DB[clientIp] || `Unbekannt (${clientIp})`;

    // [ACTION] grün
    console.log(`${getTs()} \x1b[38;5;82m[ACTION]\x1b[0m ${userName}`);

    socket.emit('sync', { currentTime: getCalculatedTime(), paused: false });

    socket.on('videoEvent', (data) => {
        let logPrefix = "";
        let actionText = "";
        const calculatedTime = getCalculatedTime();

        // PLAY / PAUSE LOGIK
        if (data.paused !== playerState.paused) {
            if (data.paused) {
                logPrefix = `\x1b[38;5;165m[ACTION]\x1b[0m`; // lila
                actionText = `pause`;
            } else {
                logPrefix = `\x1b[38;5;39m[ACTION]\x1b[0m`; // blau
                actionText = `play`;
            }
        } 
        // SKIP LOGIK
        else if (Math.abs(data.currentTime - calculatedTime) > 2) {
            if (data.currentTime > calculatedTime) {
                logPrefix = `\x1b[38;5;220m[ACTION]\x1b[0m`; // gold
                actionText = `skip >`;
            } else {
                logPrefix = `\x1b[38;5;208m[ACTION]\x1b[0m`; // orange
                actionText = `skip <`;
            }
        }

        if (logPrefix) {
            const time = Math.round(data.currentTime);
            console.log(`${getTs()} ${logPrefix} ${userName} ${actionText} @ ${time}s`);
        }

        playerState = { currentTime: data.currentTime, paused: data.paused, lastSystemTime: Date.now() };
        socket.broadcast.emit('videoEvent', data);
    });

    socket.on('muteEvent', (isMuted) => {
        const audioPrefix = isMuted ? `\x1b[38;5;244m[ACTION]\x1b[0m` : `\x1b[38;5;15m[ACTION]\x1b[0m`;
        const audioText = isMuted ? 'mute' : 'unmute';
        console.log(`${getTs()} ${audioPrefix} ${userName} ${audioText}`);
    });

    socket.on('disconnect', () => {
        // [ACTION] rot
        console.log(`${getTs()} \x1b[38;5;196m[ACTION]\x1b[0m ${userName}`);
    });
});

server.listen(3000, '0.0.0.0', () => {
    console.log("-----------------------------------------");
    console.log(" FoxWatch SERVER GESTARTET ");
    console.log(" Port: 3000 | " + VIDEO_FILENAME);
    console.log("-----------------------------------------");
});