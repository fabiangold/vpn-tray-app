# VPN Tray App (Electron)

[![Node.js](https://img.shields.io/badge/node-%3E%3D18.x-339933?logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](./LICENSE)
[![Platform](https://img.shields.io/badge/platform-Linux-blue)](#)

A lightweight system tray application to control an OpenVPN connection and show live tunnel status.

Language: **English (default)** | [Deutsch](#deutsch)

## Features

- Tray icon with connected/disconnected state
- Current tunnel IP detection from `tun0` (configurable)
- Connect/disconnect actions from tray context menu
- Auto-refresh every 5 seconds
- Desktop autostart support
- Runtime configuration via `.env` (no hardcoded credentials)

## UI Preview

Connected icon: ![Connected Icon](docs/icon-connected.svg)

Disconnected icon: ![Disconnected Icon](docs/icon-disconnected.svg)

## Requirements

- Node.js 18+ and npm
- OpenVPN installed and working
- Linux desktop environment with tray support
- `pkexec` permission to start/stop OpenVPN

## Installation

1. Clone repository

```bash
git clone https://github.com/fabiangold/vpn-tray-app
cd vpn-tray-app
```

2. Install dependencies

```bash
npm install
```

3. Provide your own OpenVPN files

- Place your real `openvpn.ovpn` and cert/key files outside the repo or in a local non-tracked path.
- Default config path used by this app: `/etc/openvpn/client`.

4. Create `.env` from template and adjust values

```bash
cp .env.example .env
```

5. Create auth file (do not commit)

```bash
mkdir -p ~/.config/vpn-tray
chmod 700 ~/.config/vpn-tray
printf "YOUR_VPN_USERNAME\nYOUR_VPN_PASSWORD\n" > ~/.config/vpn-tray/vpn-auth.txt
chmod 600 ~/.config/vpn-tray/vpn-auth.txt
```

6. Start app

```bash
npm start
```

or

```bash
./run.sh
```

## Configuration (.env)

| Variable | Default | Description |
|---|---|---|
| `VPN_CONFIG_PATH` | `/etc/openvpn/client` | Directory containing OpenVPN config |
| `OPENVPN_CONFIG_FILE` | `openvpn.ovpn` | OpenVPN config filename |
| `VPN_AUTH_FILE` | `~/.config/vpn-tray/vpn-auth.txt` | File containing VPN username/password |
| `VPN_STATUS_INTERFACE` | `tun0` | Interface used for connection status |
| `OPENVPN_BIN` | `openvpn` | OpenVPN binary name/path |
| `PKEXEC_BIN` | `pkexec` | Privilege escalation binary |

## Windows Build (.exe)

`scripts/build.bat` is provided, but current runtime logic is Linux-specific (`pkexec`, `ip`, `killall`).
Windows support requires adapting connection/permission handling first.

## Security Note

> Never commit `.ovpn`, certificates, private keys, `.env`, or auth files.
> `.gitignore` already blocks these files, but always verify with `git status` before pushing.

## License

MIT - see `LICENSE`.

---

## Deutsch

Diese App steuert OpenVPN ueber ein Tray-Icon (verbinden/trennen/status) und liest die Laufzeitkonfiguration aus `.env`.
Setup und Nutzung entsprechen den englischen Schritten oben.
