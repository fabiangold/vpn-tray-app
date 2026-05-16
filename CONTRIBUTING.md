# Contributing

Danke fuer deinen Beitrag.

## Code-Style

- JavaScript (CommonJS), klare Funktionsnamen, kleine Funktionen.
- Bestehenden Stil in `main.js` beibehalten (Einrueckung, Benennung, Logging).
- Keine Hardcoded-Secrets, keine echten Infrastrukturdaten im Code.

## Branch-Konvention

- `feature/<kurze-beschreibung>` fuer neue Features
- `fix/<kurze-beschreibung>` fuer Bugfixes
- `chore/<kurze-beschreibung>` fuer Wartung/Doku/CI

## Pull-Request-Prozess

1. Branch von `main` erstellen
2. Aenderungen mit klaren Commits umsetzen
3. README/Docs bei Bedarf aktualisieren
4. CI muss gruen sein
5. PR mit kurzer Beschreibung und Testhinweisen erstellen

## Security-Regeln

- Niemals `.ovpn`, Zertifikate, Keys, `.env` oder Zugangsdaten committen.
- `.gitignore` respektieren, keine Ausnahmen ohne Begruendung.
- Bei Secret-Leak sofort rotieren und Historie bereinigen (siehe `SECURITY.md`).
