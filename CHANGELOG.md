# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project follows [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2026-05-16

### Added

- Electron-based tray application for OpenVPN control.
- Tray icon with connected/disconnected state.
- Context menu actions for connect, disconnect, refresh and quit.
- VPN status detection via configurable network interface (default `tun0`).
- Periodic status refresh every 5 seconds.
- Autostart entry support via desktop file.
- `.env` based runtime configuration.
- GitHub-ready repository files: license, security policy, contribution guide, CI workflow.

### Security

- Removed hardcoded secret from project documentation.
- Added `.gitignore` rules for VPN configs, certificates, keys and secret files.
- Added repository secret scan step in CI.
