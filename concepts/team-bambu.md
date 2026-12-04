# BamBu X2D als Teammitglied

Konzept für die Teamseite (`/ueber-uns`): Der 3D-Drucker steht als letzte Karte unter «Mitarbeitende», im gleichen Aufbau wie alle anderen (Porträt, Name, Funktion, Symbole). Der Witz liegt darin, dass die Karte ernst gemeint aussieht. Dazu kommt ein verstecktes Extra.

Ansehen: `concepts/team-bambu/index.html` im Browser öffnen (läuft per `file://`). Jede Variante hat oben eine Leiste mit Erklärung und einem Knopf «Auslösen».

## Die zehn Vorschläge

| Nr. | Name | Auslöser | Sichtbar ohne Zutun |
|-----|------|----------|---------------------|
| 01 | Schicht für Schicht | Karte überfahren | nein |
| 02 | Kontakt-Icons | Symbole überfahren, Thermometer klicken | Symbole ja |
| 03 | Schiffchen-Regen | dreimal aufs Porträt klicken | nein |
| 04 | Filament-Spur | Porträt klicken, Maus bewegen | nein |
| 05 | Tippe «print» | Wort auf der Tastatur tippen | nein |
| 06 | Live-Status | läuft von selbst | ja |
| 07 | Steckbrief | Karte klicken | nein |
| 08 | Team drucken | Knopf auf der Karte | Knopf ja |
| 09 | Konsole | Entwicklerkonsole öffnen | nein |
| 10 | Filamentwechsel | Farbpunkt wählen | Farbpunkte ja |

Die Varianten lassen sich kombinieren, zum Beispiel 06 als Grundzustand mit 07 beim Klick und 09 für alle, die in die Konsole schauen.

## Offen

- Porträt: Im Konzept eine Zeichnung. Für die Seite wäre ein echtes Foto des Druckers im Büro stärker, im gleichen Stil wie die Teamfotos.
- Die Platzhalter-Personen stehen für die echten Karten. Variante 08 färbt die echten Porträts ein, das braucht das Einverständnis des Teams.
- Strukturierte Daten: Der Drucker darf nicht als `Person` im JSON-LD der Teamseite landen.
- Umsetzung später in Blade und Alpine (CSP-Build), die Konzeptdateien sind dafür nicht 1:1 verwendbar.
- Texte gibt es erst auf Deutsch.
