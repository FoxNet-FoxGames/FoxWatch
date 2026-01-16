# 🦊 FoxWatch v1.0 – Synchronous Cinema Experience

**FoxWatch** ist ein hochperformantes, minimalistisches System für das gemeinsame Schauen von Videos in Echtzeit. Es wurde von **FoxNet** entwickelt, um ein synchronisiertes Streaming-Erlebnis mit Fokus auf Cyberpunk-Ästhetik und niedriger Latenz zu bieten.

---

## ⚖️ Lizenz & Rechte

Dieses Projekt ist Eigentum von **FoxNet**. Alle Rechte liegen bei **FoxNet**.

* **Nutzung:** Die private sowie Öffentliche Nutzung ist gestattet. **Keine** Namensnennung erforderlich.
* **Contribution:** Commits, Pull Requests und aktives Mitprogrammieren am Repository sind ausdrücklich erwünscht!

---

## ✨ Features (v1.0)

* **Real-Time Sync:** Dank Socket.io werden Play, Pause und Seeking-Aktionen innerhalb von Millisekunden an alle verbundenen Clients übertragen.  
* **Neon Cyber-UI:** Ein futuristisches Interface mit Orbitron-Fonts, Glow-Effekten und automatischem Stealth-Modus (Cursor & UI verschwinden bei Inaktivität).  
* **Smart Logging:** Der Server-Output ist farblich codiert und zeigt Aktionen (Play, Pause, Skip, Mute) inklusive Zeitstempel und Usernamen an.  
* **Adaptive Video Streaming:** Node.js Backend mit Byte-Range Support für flüssiges Vorspulen ohne langes Buffering.

---

## 🗺 Roadmap
📽 1. FoxWatch:

1.01 – **Custom Keybinds:** Ein integriertes Einstellungs-Panel erlaubt es jedem User, seine Steuerung individuell anzupassen.  

## 🛠 Konfiguration

### 1. User & IP-Erkennung
In der `server.js` kannst du im `USER_DB` Objekt IP-Adressen feste Namen zuweisen. Dies hilft dabei, in der Server-Konsole zu sehen, wer gerade zuschaut:

```javascript
const USER_DB = {
    '127.0.0.1': 'SERVER',
    '192.168.178.119': 'user1',
    '192.168.178.120': 'user2',
};
```

## 2. Video-Quelle

Standardmäßig sucht FoxWatch nach einer Datei namens video.mkv im Ordner public. Du kannst dies am Anfang der `server.js` ändern:

```javascript
const VIDEO_FILENAME = 'dein_video.mp4';
```

## 3. Standard Keybinds (Default):
```txt
| Aktion        | Taste        | Beschreibung                                   |
| ------------- | ------------ | ---------------------------------------------- |
| Play / Pause  | K oder Space | Startet oder stoppt das Video für alle.        |
| Seek Forward  | Pfeil Rechts | Springt 3 Sekunden vorwärts.                   |
| Seek Backward | Pfeil Links  | Springt 3 Sekunden rückwärts.                  |
| Fullscreen    | F            | Wechselt in den Vollbildmodus.                 |
| Mute          | M            | Schaltet den Ton stumm (wird im Log vermerkt). |
| Settings      | Zahnrad-Icon | Öffnet das Panel für UI-Stretch und Keybinds.  |
```

## 4. 🚀 Installation & Start

Dateien kopieren: Stelle sicher, dass deine Videodatei im `Public` Ordner vorhanden sind.

Abhängigkeiten installieren:

```bat
npm install express socket.io http path fs
```

Server starten:

```bat
node server.js
```

Aufrufen: Öffne deinen Browser und gib die IP deines Servers ein (Standard: `http://localhost:3000`).