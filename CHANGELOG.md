# Changelog

## Unreleased
- Entity picker like Home Assistant's: icon, name, area · device, entity ID and current state; search across all of them, keyboard navigation, shows the blueprint's domain filter
- Sets itself up automatically once an NSPanel Easy device is found via zeroconf – no "Add integration" step needed after installing
- Manual "Add integration" no longer shows a confirmation dialog
- Removing the integration is remembered, so it is not re-added automatically
- README is now English only

## 0.1.0
- Erste Version: Seitenleisten-Panel mit grafischem Editor für NSPanel-Easy-Automationen
- Vorschau für Startseite, Buttonseiten, Entitätenseiten, Klima, Warmwasser, Luftbefeuchter, Hilfsprogramme, QR-Code, Benachrichtigung und Bildschirmschoner
- Alle Blueprint-Felder, live aus dem installierten Blueprint gelesen
- Laden und Speichern direkt in Home Assistant, Sicherungen vor jedem Speichern
- Vorschau für alle Panel-Modelle (EU, US hochkant, US quer, US quer mit Tasten links), automatisch erkannt
- Oberfläche auf Deutsch und Englisch, weitere Sprachen über JSON-Dateien in `frontend/src/i18n/`
