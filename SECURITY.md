# Security Policy

## Umgang mit Secrets

- Keine Secrets im Repository speichern.
- Besonders sensibel: `.ovpn`, `*.crt`, `*.key`, `*.pem`, `*.p12`, `*.pfx`, `.env`, Auth-Dateien.
- Zugangsdaten immer ausserhalb des Repos speichern (z. B. `~/.config/vpn-tray/cyberghost-auth.txt`).
- Vor jedem Push mit `git status` und Review pruefen.

## Falls versehentlich ein Secret committed wurde

1. Secret sofort als kompromittiert betrachten und rotieren (Passwort/Key/Cert neu ausstellen).
2. Betroffene Datei aus dem aktuellen Stand entfernen.
3. Historie bereinigen (z. B. mit BFG Repo-Cleaner):

```bash
# Beispiel: alle .key Dateien aus Historie entfernen
bfg --delete-files "*.key"

# Beispiel: konkrete Datei entfernen
bfg --delete-files "cyberghost-auth.txt"

git reflog expire --expire=now --all
git gc --prune=now --aggressive
```

4. Erst nach Bereinigung und Rotation erneut pushen.

## Security-Kontakt

Bitte Sicherheitsprobleme vertraulich melden an:

- Maintainer: `fabiandev`
- Kontakt: `security@localhost` (bitte durch echte Kontaktadresse ersetzen)
