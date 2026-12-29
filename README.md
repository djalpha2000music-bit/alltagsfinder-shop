# Alltagsfinder Shop

Öffentlich erreichbares Produktideen- und Affiliate-Portal im Aufbau mit 27 Themenwelten, 670 Produktideen und eigenständigen Kaufhilfen.

## Status
- **25 im Hauptzweig freigegebene Amazon-Partnerangebote** und 645 weitere unverbindliche Produktideen (Quellstand 11.12.2026). Keine eigene Bestellfunktion. 670 eindeutige Katalog-IDs; CSV und generierte Angebotsdatei stimmen für alle 25 Freigaben überein. Alle 25 haben Bildpfad und Alt-Text; tatsächliche Live-Auslieferung, Bilddateien und Händlerziele sind separat zu prüfen.
- **`angebote.html`** zeigt ausschließlich freigegebene Händlerangebote. Neue Produkte erscheinen dort automatisch, wenn der Sammelimport `partner-offers.js` neu erzeugt. Die Startseite enthält eine auffällige Produktvorschau. Die Angebotsdaten verwenden eigene Referenzillustrationen statt Amazon-Produktfotos; die tatsächliche Kennzeichnung und Bildauslieferung auf der Live-Seite separat prüfen.
- **11 eigenständige Kaufhilfe-Seiten plus vier Grundlagenartikel** sind unter `ratgeber.html` verlinkt.
- **DJ-Setup-Beratung** auf `musik-dj.html`: Auswahl DJ-Einstieg, Aufnehmen oder Ansagen/Streaming, ohne Anmeldung oder Datenspeicherung; zeigt nur vorhandene freigegebene Partnerangebote mit gekennzeichneten Referenzbildern.
- Auf Unterseiten verlinken Navigation und Footer zum Angebotsbereich; Favoriten lassen sich über `index.html?favorites=1#entdecken` öffnen.
- Referenzillustrationen: `assets/doqaus-kopfhoerer-referenz.webp`, `assets/dj-controller-referenz.svg`, `assets/mikrofon-referenz.svg`, `assets/audiointerface-referenz.svg`, `assets/eurolite-led-party-tcl-referenz.svg` und `assets/presonus-eris-35-gen2-referenz.svg`. Das tatsächliche Produkt ist ausschließlich auf der Händlerseite abgebildet.
- Partnerlink-Sammelimport über `data/affiliate-offers.csv` und GitHub Actions; keine API-Schlüssel im Repository.
- **Google-Vorbereitung:** Alle 20 Sitemap-Seiten enthalten passende Canonical-URLs; `robots.txt` meldet die Sitemap. Die Eigentumsbestätigung in Google Search Console wurde am 16.11.2026 nachweislich durchgeführt. Die Suchmaschinen-Sperre wurde nach ausdrücklicher Betreiberfreigabe am 16.11.2026 entfernt. Ein Google-Live-Test derselben Tagesversion bestätigt die grundsätzliche Indexierbarkeit der Startseite. Eine Aufnahme in den Index ist noch nicht bestätigt.
- Die globale `noindex`-Regel in `_headers` wurde entfernt. `robots.txt` verweist auf `sitemap.xml` mit 20 URLs; `_headers` legt für die Sitemap ausdrücklich `application/xml` fest. Die Sitemap wurde am 16.11.2026 in Google Search Console eingereicht, meldete zunächst aber „Sitemap konnte nicht gelesen werden“. Der manuelle Indexierungsantrag wurde wegen Tageskontingent nicht angenommen. Die automatisierte GitHub-Qualitätsprüfung ist erfolgreich.
- Das Kontaktformular über Form.taxi (`kontakt.html`) ist angeschlossen: Erfolgsanzeige von Form.taxi und Nachrichteneingang im verbundenen Gmail-Konto am 16.11.2026 bestätigt. Der 12-seitige Form.taxi-AV-Vertrag wurde am 16.11.2026 erstellt, heruntergeladen und auf die beteiligten Parteien/Grunddaten geprüft; keine anwaltliche Freigabe. Die Geschäftsanschrift wurde vom Betreiber bestätigt, ebenso die Shop-Adresse in Amazon PartnerNet. Cloudflare Web Analytics ist aktiviert und in den Datenschutzhinweisen beschrieben. Offen bleiben die Form.taxi-Speicher-/Löscheinstellungen, tatsächliche Cloudflare-Datenschutzverträge/Logverarbeitung und Analytics-Prüfung, die Ziel-/Trackingprüfung der fünf Amazon-Kurzlinks (20 direkte Links enthalten den bestätigten Tracking-Tag; tatsächliche Provisionszuordnung separat prüfen), mögliche weitere Impressums-Pflichtangaben und die abschließende rechtliche Prüfung.

## Lokale Vorschau
`index.html` in einem Browser öffnen. Die Startseite ist eigenständig (CSS und Produktdaten inline). Die Unterseiten verwenden `style.css` und `info.js`.

## Cloudflare Pages (Git-Integration)
1. Im Cloudflare-Dashboard **Workers & Pages → Create application → Pages → Connect to Git** wählen.
2. GitHub-Konto `djalpha2000music-bit` und Repository `alltagsfinder-shop` auswählen.
3. **Production branch:** `main`. **Framework preset:** `None`. **Build command:** leer. **Build output directory:** `/` (Repository-Wurzel).
4. Deployment prüfen und erst dann die neue Shopadresse verwenden.

**Wichtig:** Das bereits per ZIP hochgeladene Cloudflare-Pages-Projekt kann nicht nachträglich auf Git-Integration umgestellt werden. Dafür ist ein neues Cloudflare-Pages-Projekt nötig.

## Pflege
Shopinhalte und Designs künftig über GitHub-Commits aktualisieren; Git-verbundenes Cloudflare Pages veröffentlicht den gewählten Branch automatisch. Keine echten Partnerlinks ohne Partnerfreigabe, Kennzeichnung und Prüfung hinzufügen.

## Automatische Veröffentlichung
Cloudflare Pages ist seit 15.11.2026 als Git-verbundenes Projekt `alltagsfinder-auto` eingerichtet. Cloudflare zeigt für `alltagsfinder-auto` automatische Produktionsbereitstellungen vom Branch `main`. Ein Screenshot vom 16.11.2026 bestätigt die Produktion mit Commit `e0fb1da`; spätere GitHub-Änderungen werden automatisch bereitgestellt und müssen im Livebetrieb geprüft werden.

## Bildregel für neue Partnerprodukte
Neue Partnerangebote möglichst direkt mit einer **eigens erstellten, zum Produkttyp passenden Referenzillustration** ausstatten. Modell, Marke und genaue Optik niemals aus dem Kurzlink erraten. Bilder als „REFERENZ-/SYMBOLBILD“ und mit sprechendem Alt-Text kennzeichnen. Amazon-Originalbilder nur bei nachgewiesener Lizenz bzw. erlaubter offizieller Einbindung verwenden. Ohne Bildrechte kein ungefragtes Kopieren externer Händlerfotos.

## Browser-Cache nach Partnerlink-Updates
Für `index.html`, `angebote.html`, `musik-dj.html` und `partner-offers.js` erzwingt `_headers` eine Revalidierung. Die Seiten enthalten zusätzlich eine Versionskennung am Partnerangebots-Skript, damit Browser nicht die alte Demo-Karte aus dem Cache verwenden. Bei einer Freigabe bitte Skriptversion und Partnerliste synchron aktualisieren; weiter keine ungeprüften Modellbehauptungen veröffentlichen.

## Integrationsschutz – 11.12.2026
Die ältere Vorbereitung `prep/produktpflege-dezember-2026` enthält nur sechs Freigaben. Nicht ungeprüft übernehmen: 25 aktuelle Freigaben, 670 Katalog-IDs, Referenzbilder und Partnerlink-Zuordnung müssen erhalten bleiben. Diese Dokumentationskorrektur basiert auf dem aktuellen Hauptzweig; keine Änderung an Produktdaten, Partnerlinks oder Live-Deployment.

## Vor jeder Angebotsfreigabe
Im separaten Arbeitsverzeichnis des aktuellen Zweigs `node tools/build-offers.mjs --check` ausführen. Dieser Modus prüft Katalog-IDs, CSV-Zuordnung, lokale Bilddateien und Alt-Texte sowie die Übereinstimmung mit der generierten Angebotsdatei, ohne sie zu überschreiben. Bei Fehlern zuerst Ursache klären; erst danach gezielt neu generieren. Vor Merge die 25 bestehenden Freigaben mit dem aktuellen main abgleichen und beabsichtigte Änderungen einzeln dokumentieren. Externe Händlerziele, Tracking und Live-Auslieferung werden dadurch nicht geprüft. Am 29.12.2026 wurden `node --check tools/build-offers.mjs` und `node tools/build-offers.mjs --check` isoliert mit Node 24.24.0 am Stand `3b597f81e598397ccd8c326089309d7ec229edeb` ausgeführt (Exitcode 0). Die 29 Prüfeingaben – Prüftool, HTML-Katalog, CSV, generierte JS-Datei und 25 Bilddateien – wurden bytegenau mit den Git-Blob-IDs verglichen. Ergebnis: 670 eindeutige Katalogideen und 25 freigegebene Angebote; die Angebotsdatei wurde nicht neu geschrieben. Die fünf Kurzlink-Ziele und ihre Zuordnung zum Partnerprogramm bleiben separat zu prüfen.
