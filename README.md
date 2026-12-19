# Story Studio RPG v0.2.3 — öffentliche API, private Chatdaten

Eigenständige Lumiverse-Spindle-Extension für beliebige Rollenspiele. Wildlands wird nicht ersetzt, überschrieben oder deinstalliert. Die Oberfläche ist Englisch und mobil nutzbar. Neue Chats starten leer; Demodaten sind optional.

## Installation am iPhone (bereits bewährter Weg)

1. Das ZIP in Dateien entpacken. Es enthält `spindle.json` und `dist/backend.js`, `dist/frontend.js` auf der richtigen Ebene.
2. In GitHub ein **neues** Repository, z.B. `story_studio`, erstellen. Nur wenn du es via URL installieren möchtest, muss der Server Zugriff darauf haben (öffentlich ist der einfachste Weg; vor Veröffentlichung prüfen, dass du nur die Extension, keine privaten Chatdaten oder Zugangsdaten hochlädst).
3. `spindle.json` und optional `README.md` in den Repository-Stamm hochladen. Im Ordner `dist` beide JS-Dateien hochladen. Wie bei Wildlands kann ein Ordner durch Anlegen von `dist/.gitkeep` erstellt werden.
4. In Lumiverse → Erweitern → Erweiterung hinzufügen → Aus Quelle installieren, die neue Repo-URL eintragen. Danach die Extension aktivieren und die angeforderten Berechtigungen prüfen.

Falls du die Extension über **Lokal importieren** installieren möchtest: diese Funktion kann auf dem Server bereits vorhandene Spindle-Pakete erkennen; sie ist nicht notwendigerweise ein ZIP-Dateiupload aus iOS. Falls kein Dateiauswahlfenster angeboten wird, benötigst du die Paketstruktur auf dem Raspberry Pi unter `data/extensions/story_studio_rpg/repo/spindle.json` (relativ zur tatsächlichen Lumiverse-Installation). Dort muss auch `dist/` liegen. Dann im Erweiterungsmanager lokal importieren und aktivieren. Der genaue Installationspfad hängt von deiner Installation ab. Nicht in das bestehende Wildlands-Verzeichnis entpacken. Die GitHub- und Homepage-Werte im Manifest sind Platzhalter; sie müssen bei einem eigenen Repository auf dessen URL geändert werden, insbesondere für spätere Updates.

## Erster Test

- Öffne einen neuen **Testchat** in Lumiverse; Drawer → Studio.
- **Setup → Load demo** lädt Beispieldaten (leerer Chat empfohlen). Oder verwende Overview → Edit story, Characters, Gates.
- **Calendar** → +1 day; **Gates** → alle Meilensteine des ersten Gates abhaken, erst dann wird das nächste freigeschaltet.
- **Setup**: Schalte unbenötigte Module ab. Der Zustand ist chatbezogen, die Modulwahl ebenso. Manuelle Tracker funktionieren ohne KI.
- Reload: Sicherstellen, dass der Zustand bestehen bleibt. In einem zweiten Chat muss ein leerer, eigener Zustand erscheinen.

## Module

- Calendar: Story-Tag, Uhrzeit, optional Datum, Ort, Wetter, Saison; manuelle Zeitsprünge.
- Characters: FMC, MMC, NPC; Status, Persönlichkeit, Grenzen, unabhängige Ziele, Erscheinung und Notizen.
- Relations: gerichtete Einzelbeziehungen mit Attraction, Trust, Attachment, Respect, Resentment, Commitment (0–100).
- Gates: beliebig viele aufeinanderfolgende Phasen, editierbare Checklisten; auch Sonderzeichen wie &; spätere Gates sind gesperrt. Rücknahme eines früheren Meilensteins setzt spätere zurück.
- Health: Verletzungen, Zustand, Schweregrad und narrative Auswirkungen (keine medizinische Simulation).
- Journal: datierte Ereignisse mit Sichtbarkeit; Thoughts: fiktive Gedanken, nicht das interne Reasoning eines Modells.
- Branches: Vorschläge, Konsequenzen und Auswahl durch den Spieler.
- Reputation: getrennte Bewertung je Beobachter/Faktion.
- Resources: Gegenstände, Besitz, Beträge, Einheiten.
- World: geplante Ereignisse, Fälligkeit durch Storyzeit und manuelle Bestätigung; keine autonom fortgeschriebene Welt in Echtzeit.
- Canon: bestätigte, ungewisse oder widersprochene Aussagen mit Quellen und Sichtbarkeit.
- Integrity: Review konkreter Abweichungen; akzeptierte Hinweise gelangen optional in den Kontext.
- Director: Tempo, Konsequenzen, NPC-Autonomie, Romance; Regeln für Anti-Softening, Anti-Fawning, Anti-Slapstick, POV, Slow Burn, Konsequenzen und No Plot Armor.
- Custom: bis zu 12 eigene manuell gepflegte Tracker mit Text-, Freitext-, Zahlen- und Score-Feldern.
- Inspector: Prompt-Dry-Run (wenn vom Host unterstützt), begrenzte Segmente, Memory- und World-Info-Statistik, Sidecar-Verbrauch soweit gemeldet.
- Review & History: Änderungen prüfen, einzeln übernehmen, verwerfen; Undo und bis zu acht Antwort-Checkpoints. Bei Konflikten mit früherem oder manuell geändertem Zustand entscheidet der Benutzer.

## Sidecar (freiwillig, zunächst aus)

1. In Lumiverse eine Connection für den gewünschten Sidecar konfigurieren; keine Key-Eingabe in Story Studio.
2. Setup → Load connection profiles → Profil auswählen.
3. Enable automation for this chat aktivieren; Automatic analysis zunächst **Off** lassen; Save configuration.
4. Eine reguläre Rollenspielantwort erzeugen. Overview → Analyze latest reply. Die ausgewählte Antwort und bis zu drei vorherige Nachrichten sowie ein begrenzter Tracker-Kontext werden an die gewählte Modellverbindung gesendet.
5. Vorschläge ansehen und einzeln auswählen; Apply selected oder Discard. Die Haupt-Chatnachricht bleibt unangetastet.
6. Erst wenn das klappt, Automatic analysis → Review every reply wählen. Eine offene Review muss zuerst abgeschlossen sein. Geänderte oder verworfene Swipes werden nur dann automatisch zurückgesetzt, wenn der letzte gespeicherte Checkpoint unverändert ist. Frühere Änderungen erzeugen einen Konflikt-Hinweis. Automatische Analyse von alten Nachrichten erfolgt nicht nachträglich.
7. Auto-apply routine changes ist optional; neue/aktualisierte Charaktere, fiktive Gedanken, Branches, World, Canon, Integrity und Gate-Milestones müssen weiterhin bestätigt werden.

Sidecar-Aufrufe werden separat berechnet (je nach gewähltem Anbieter) und können falsche Vorschläge erzeugen. Keine API-Schlüssel werden im ZIP oder in der Extension gespeichert. Kleine oder ungeeignete Modelle können ungültiges JSON liefern; in diesem Fall wird keine Analyse übernommen. Das Tokenlimit gilt für die Ausgabe des Sidecars, die Chat-Macro-Grenze dagegen für Zeichen, nicht Tokens.

## Story-Kontext an Hauptmodell senden

Setup → Enable automation for this chat und Sync story state to chat macro aktivieren. Save configuration. In den Lumiverse-Preset/Systemprompt einen neuen Promptblock einfügen:

```
{{getchatvar::story_studio_state}}
```

Der Block ist klein gehalten (standardmäßig maximal 6500 Zeichen) und enthält nur relevante aktivierte Module, aktuelle Gate-Anforderungen und Director-Regeln. Private/ungewisse explizit beschriftete Fakten, freie Branch-Ideen und unbestätigte World-Ereignisse sind ausgeschlossen. Das Modell kennt durch den Prompt möglicherweise Informationen, welche eine einzelne Figur nicht kennt; die Director-Regel weist auf diese Grenze hin. Gedanken bleiben aus dem Macro ausgeschlossen. Die Macro-Vorschau zeigt den Text; Inspector kann die tatsächliche Prompt-Assembly prüfen, falls der Host die Dry-Run-API unterstützt. Beim Abschalten der Macro-Synchronisation wird der Chatwert geleert. Bei einem Fehler in der Macro-API erscheint eine Meldung; keine Garantie für alte Lumiverse-Versionen.

## Berechtigungen und Prüfbarkeit

- `generation`: Zugriff auf gespeicherte Connection-Profile ohne API-Schlüssel, Sidecar-Generierung, Dry Run.
- `chat_mutation`: Lesen der Nachrichten für die Analyse; der Code löscht oder bearbeitet **keine** Haupt-Chat-Nachrichten.
- Benutzerbezogener Spindle-Speicher hält die Daten getrennt nach User-ID und Chat-ID. Verarbeitung läuft serialisiert je Chat. Die Extension hat keine eigene externe Telemetrie.
- Bei Abschalten/Deinstallieren bleiben der genaue Zustand und die Chatvariable abhängig vom Host; vor Deinstallieren empfiehlt es sich, Macro-Sync zu deaktivieren und zu speichern.

## Stand dieser Testversion

10 lokale automatisierte Tests: Datenlogik, Gate-Sperren/Punctuation, Mitternacht, World-Fälligkeit, Custom-Tracker, Validierung, private Fakten, Undo, Konflikte, UI-Drawer und simulierte Backend-Aufrufe. Build ist ohne Abhängigkeiten möglich mit `python3 build.py`. Tests: `node --test tests/*.mjs`.

Die Live-Integration mit deinem konkreten Lumiverse-Server, echter Sidecar-API, Berechtigungsdialog, iPhone-UI und Host-Events ist noch nicht getestet. Dieser Stand ist eine Beta: keine garantierte Vollautomatik, kein echter per-NPC Wissensgraph, kein automatisches Umformatieren alter Chatantworten, keine Echtzeit-Weltsimulation. Inspector nutzt den Host-Dry-Run, nicht eine unabhängige externe Memory-Datenbank. Der Director lenkt das Modell per Prompt und reviewbaren Diagnosen, kann Verhalten aber nicht technisch erzwingen. Die echten Installationstests sollten schrittweise durchgeführt werden.
