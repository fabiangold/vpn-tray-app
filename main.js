const { app, Tray, Menu, nativeImage } = require('electron');
const { exec } = require('child_process');
const path = require('path');
const fs = require('fs');
const os = require('os');

let tray = null;
let vpnConnected = false;
let vpnIP = null;

function loadEnvFile(filePath) {
    if (!fs.existsSync(filePath)) {
        return;
    }

    const lines = fs.readFileSync(filePath, 'utf8').split(/\r?\n/);
    for (const rawLine of lines) {
        const line = rawLine.trim();
        if (!line || line.startsWith('#')) {
            continue;
        }

        const idx = line.indexOf('=');
        if (idx === -1) {
            continue;
        }

        const key = line.slice(0, idx).trim();
        const value = line.slice(idx + 1).trim();
        if (key && !(key in process.env)) {
            process.env[key] = value;
        }
    }
}

loadEnvFile(path.join(__dirname, '.env'));

const AUTH_DIR = path.join(os.homedir(), '.config', 'vpn-tray');
const CONFIG_PATH = process.env.VPN_CONFIG_PATH || '/etc/openvpn/client';
const OPENVPN_CONFIG_FILE = process.env.OPENVPN_CONFIG_FILE || 'openvpn.ovpn';
const AUTH_FILE = process.env.VPN_AUTH_FILE || path.join(AUTH_DIR, 'cyberghost-auth.txt');
const VPN_INTERFACE = process.env.VPN_STATUS_INTERFACE || 'tun0';
const OPENVPN_BIN = process.env.OPENVPN_BIN || 'openvpn';
const PKEXEC_BIN = process.env.PKEXEC_BIN || 'pkexec';

function authFileExists() {
    try {
        return fs.existsSync(AUTH_FILE);
    } catch {
        return false;
    }
}

function getVPNStatus() {
    return new Promise((resolve) => {
        exec(`ip addr show ${VPN_INTERFACE}`, (err, stdout) => {
            if (err || !stdout.includes('inet ')) {
                resolve({ connected: false, ip: null });
                return;
            }
            
            const match = stdout.match(/inet (\d+\.\d+\.\d+\.\d+)/);
            if (match) {
                resolve({ connected: true, ip: match[1] });
            } else {
                resolve({ connected: false, ip: null });
            }
        });
    });
}

function createIcon(connected) {
    const size = 16;
    const canvas = `
        <svg width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg">
            <circle cx="${size/2}" cy="${size/2}" r="${size/2 - 1}" fill="${connected ? '#50C800' : '#646464'}"/>
        </svg>
    `;
    return nativeImage.createFromBuffer(Buffer.from(canvas));
}

async function updateTray() {
    const status = await getVPNStatus();
    vpnConnected = status.connected;
    vpnIP = status.ip;
    
    const icon = createIcon(vpnConnected);
    tray.setImage(icon);
    
    const statusText = vpnConnected 
        ? `VERBUNDEN (${vpnIP})` 
        : 'GETRENNT';
    
    const contextMenu = Menu.buildFromTemplate([
        { label: '[ CyberGhost VPN ]', enabled: false },
        { label: `Status: ${statusText}`, enabled: false },
        { type: 'separator' },
        vpnConnected 
            ? { label: '[■] TRENNEN', click: disconnectVPN }
            : { label: '[▶] VERBINDEN', click: connectVPN },
        { type: 'separator' },
        { label: '[↹] AKTUALISIEREN', click: updateTray },
        { label: '[✕] BEENDEN', click: () => app.quit() }
    ]);
    
    tray.setContextMenu(contextMenu);
    tray.setToolTip(`CyberGhost VPN - ${statusText}`);
}

function connectVPN() {
    console.log('[VPN-TRAY] Connecting...');

    if (!authFileExists()) {
        console.error(`[VPN-TRAY] Missing auth file: ${AUTH_FILE}`);
        updateTray();
        return;
    }
    
    const command = `${PKEXEC_BIN} bash -c 'cd ${CONFIG_PATH} && ${OPENVPN_BIN} --config ${OPENVPN_CONFIG_FILE} --auth-user-pass ${AUTH_FILE} --auth-nocache --daemon'`;
    exec(command, (err) => {
        if (err) {
            console.error('[VPN-TRAY] Connect error:', err.message);
        }
        setTimeout(updateTray, 2000);
    });
}

function disconnectVPN() {
    console.log('[VPN-TRAY] Disconnecting...');
    
    exec(`${PKEXEC_BIN} killall ${OPENVPN_BIN}`, (err) => {
        if (err) {
            console.error('[VPN-TRAY] Disconnect error:', err.message);
        }
        setTimeout(updateTray, 1000);
    });
}

app.whenReady().then(() => {
    console.log('[VPN-TRAY] Starting...');
    
    const { BrowserWindow } = require('electron');
    const win = new BrowserWindow({ show: false });
    win.hide();
    
    tray = new Tray(createIcon(false));
    
    updateTray();
    
    setInterval(updateTray, 5000);
    
    app.on('window-all-closed', () => {});
});

app.on('before-quit', () => {
    console.log('[VPN-TRAY] Quit...');
    process.exit(0);
});

process.on('SIGINT', () => {
    app.quit();
});

process.on('SIGTERM', () => {
    app.quit();
});
