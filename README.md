# Gelbe Tage · Daniela Janjic

[Zur Leseumgebung](https://patrickfischerksa.github.io/gelbe-tage/)

17 Szenen in drei Akten mit eigenständigen Bühnenentwürfen, Sachkommentaren, Lektürefragen und Regieideen. Unter „Zum Stück“ finden sich Figuren, Lesespuren, Inhaltshinweise und Werkangaben.

## Nutzung

Direkt im Browser oder nach dem Herunterladen über index.html öffnen. Keine Installation und keine externen Skripte. Die Seitenverweise beziehen sich auf das 42-seitige Bühnenmanuskript des Rowohlt Theater Verlags. Die 42 Seiten sind als verschlüsselte Lesefassung enthalten. Zum Entsperren wird das Passwort bei jedem Neuladen benötigt. „S. 1–2“ zeigt Titelblatt und Rollenverzeichnis. „PDF öffnen“ verwendet optional eine eigene Datei im Browser. Bei blockierten Pop-ups nach der Auswahl erneut die PDF-Schaltfläche anklicken.

Notizen und Lesestand werden im lokalen Browserspeicher abgelegt. Vor Gerätewechsel oder Löschen der Browserdaten über „Notizbuch“ als Text sichern. Auf gemeinsam genutzten Geräten ein eigenes Browserprofil verwenden.

Die verschlüsselte Datei ausgabe.js ist öffentlich abrufbar. Der Browser entschlüsselt sie lokal über Web Crypto (PBKDF2-SHA-256 und AES-GCM). Wer das gemeinsame Passwort kennt, kann den Text kopieren. Es gibt keine individuelle Zugangskontrolle.

Unter „Zum Stück“ führt eine kurze Infobox zu Daniela Janjic mit Quellen und einer Lektürefrage zu Szene 9.

## Redaktion

geschichte.js enthält Zeitleiste, historische Vergleiche und Quellen, lesen.js die Textansicht. szenen.js enthält die Inhalte, buehne.js die SVG-Entwürfe, app.js die Navigation und das Notizbuch. Die Entwürfe schlagen eigene Bühnenlösungen vor. Für Werkangaben und Aufführungsrechte siehe [Rowohlt Theater Verlag](https://www.rowohlt-theaterverlag.de/theaterstueck/gelbe-tage-1874).

## Interaktive Karten

„Karten“ öffnet die zur jeweiligen Szene passende Zeitstation. Über die Jahresleiste, die Republiken oder die Städte lassen sich andere Stationen ansteuern. Ein Klick auf einen Szenentitel führt zurück zur Lektüre.

- Zerfall Jugoslawiens in fünf Schritten von 1990 bis 2006. Die vereinfachten heutigen Länderumrisse dienen als Annäherung an die damaligen Republikgrenzen. Kosovo ist bis 1992 in Serbien einbezogen und 2006 als Gebiet unter UN-Verwaltung markiert.
- Bosnienkrieg in sechs Stationen von 1992 bis 1995. Die Ortsmarken stehen für ausgewählte Ereignisse. Über „Bosnienkrieg · Fronten“ öffnet sich die gesonderte Ansicht zur militärischen Kontrolle.

Die Quellen sind bei den jeweiligen Stationen in karten.js verlinkt. umrisse.js enthält lokal gespeicherte Vektorpfade aus [Natural Earth, Admin 0, 1:50 Mio.](https://www.naturalearthdata.com/downloads/50m-cultural-vectors/). Die Karten benötigen keinen externen Kartendienst.

## Fronten und Gebietskontrolle

Der Zeitregler zeigt alle 14 Stände im selben Landesausschnitt. Bei den sechs mit ◇ markierten Ständen zeigt der gestrichelte Rahmen die regionale Quelle. Ab Ende Mai 1995 übernimmt die Karte den jeweils letzten belegten Verlauf je Gebiet. Wo sich regionale Quellen überschneiden, liegt die neuere oben. Die nächste landesweite Quelle ersetzt die früheren Teilstände. Datierte Links unter der Karte nennen die verwendeten Belege. Sie dokumentieren den letzten bekannten Stand, keine lückenlose Beobachtung. Die Vergleichsfunktion legt den letzten Stand desselben Ausschnitts gepunktet über die Karte. Am 20. Oktober 1995 lassen sich die Quelle für Westbosnien und die landesweite Quelle direkt vergleichen. Die Detailansichten bleiben über „vergrössern“ erreichbar. Bei der letzten Station lässt sich die in Dayton vereinbarte Linie unabhängig davon einblenden.

| Stand | Grundlage |
| --- | --- |
| Juni und November 1992 | [Mladen Klemenčić, IBRU Durham, 1994](https://dur.ac.uk/media/durham-university/research-/research-centres/ibru-centre-for-borders-research/maps-and-databases/publications-database/boundary--territory-briefings/btb_1-3.pdf#page=51), Abb. 19 und 20, S. 45 und 47. Nur die serbisch kontrollierten Gebiete sind separat ausgewiesen. |
| Januar 1993 | Aus den Schraffuren zu früheren Kontrollverhältnissen auf der [CIA-Karte von 1995](https://www.loc.gov/item/2009584251/) rekonstruiert. Unsicherster Stand, besonders bei gemeinsam kontrollierten Flächen. |
| November 1993 | [Klemenčić, Abb. 28, S. 64](https://dur.ac.uk/media/durham-university/research-/research-centres/ibru-centre-for-borders-research/maps-and-databases/publications-database/boundary--territory-briefings/btb_1-3.pdf#page=70), nach Globus und UNPROFOR. Zusätzliche Auswahl von Fronten zwischen HVO und Regierungstruppen. |
| 1994 | [CIA, Balkan Battlegrounds, 2002](https://commons.wikimedia.org/wiki/File:Bosnia_areas_of_control_Sep_94.jpg). Die Beschreibung nennt März, der Dateiname September. Deshalb keine Monatszuweisung. |
| Ende Mai 1995 | [Territorial Changes in Bosnia and Herzegovina Since January 1993](https://www.loc.gov/item/2009584251/), Farbflächen der US-Karte ohne die historischen Schraffuren. |
| Anfang und 8. Juli 1995 | [Balkan Battlegrounds, Karte 61](https://commons.wikimedia.org/wiki/File:Map_61_-_Bosnia_-_Srebrenica_%26_Zepa,_July_1995.jpg), Srebrenica. |
| 25. und 30. Juli 1995 | [Balkan Battlegrounds, Karte 57](https://commons.wikimedia.org/wiki/File:Map_57_-_Bosnia_-_Croatia_-_Livno_Valley_25-30_July_1995.jpg), Raum Bosansko Grahovo und Glamoč. |
| 7. September und 20. Oktober 1995 | [Balkan Battlegrounds, Karte 51](https://commons.wikimedia.org/wiki/File:Map_51_-_Western_Bosnia_-_September-October_1995.jpg), Westbosnien. Die Verbündeten sind zusammengefasst. |
| 20. Oktober 1995 | [Areas of Control](https://www.loc.gov/item/2009584259/), landesweite Übersicht mit getrennten Kontrollgebieten. |
| 24. November 1995 | [Dayton Agreement Over Areas of Control](https://www.loc.gov/item/95685686/), Flächen der militärischen Kontrolle und separate Vereinbarungslinie. |

Für die Ostregion berücksichtigt die Darstellung die Einnahme von Srebrenica am 11. Juli und von Žepa am 25. Juli anhand des [UN-Berichts S/1995/987](https://digitallibrary.un.org/record/191398/files/S_1995_987-EN.pdf#page=4). Für den Morgen des 25. Juli bleibt Žepa schraffiert. Ab dem 30. Juli erscheinen beide früheren Enklaven ohne separate Kontrolllinie. Nach der [Niederlage der Kräfte Fikret Abdićs im August](https://www.refworld.org/reference/countryrep/hrw/1996/en/39823) entfällt deren gesonderte Fläche im September. Diese Änderungen entfernen überholte Linien. Sie rekonstruieren keine Tagesfronten.

Die in fronten.js und zwischenstaende.js manuell digitalisierten Polygone bilden die historischen Karten vereinfacht ab. Für beide Zeitpunkte einer Region wird dieselbe affine Transformation benutzt. Die Bezugspunkte sind das Gradnetz um Srebrenica, Bosansko Grahovo und Glamoč sowie mehrere Ortslagen im Westen. Die Hauptkarte behält Massstab und Position bei. Affine Transformationen anhand von Ortslagen passen die Übertragungen in die Übersicht ein. Der Zuschnitt der landesweiten Blätter folgt dem vereinfachten Landesumriss. Die bosnisch-serbisch kontrollierte Fläche bildet den Hintergrund, darüber liegen die übrigen Kontrollgebiete. Die Ränder sind angenäherte Kontrolllinien, auch zwischen Verbündeten. Abweichungen von mehreren Kilometern sind möglich. Kleine Enklaven, Korridore, lokale Akteure und innerstädtische Fronten sind nur eingeschränkt erfasst. Keine Flächenberechnungen oder Schlüsse auf einzelne Gebäude aus der Übersicht ableiten. Es werden keine Zwischenstände interpoliert.

### Porträt und Interview

In „Zum Stück“ ist das [Porträt von Daniela Janjic](https://www.archiv.burg-huelshoff.de/programm/kuenstlerinnen/daniela-janjic) mit dem Bildnachweis © Daniela Janjic direkt aus dem Archiv der Burg Hülshoff eingebunden. Der [Beitrag zu «Gelbe Tage»](https://arttv.ch/buehne/gelbe-tage/) enthält Aufführungsausschnitte und Interviewpassagen. Der offizielle arttv-Player wird erst auf Klick geladen und beim Schliessen entfernt. Beide Inhalte benötigen Internetzugang. Die Mediendateien bleiben bei den Anbietern.

## Aufführungsausschnitte

Unter „Zum Stück“ stehen die Sprungmarken in Filmreihenfolge. In den Szenen 1, 2, 3, 6, 8 und 15 findet sich jeweils ein kurzer Beobachtungsauftrag. Der Vorspann dient zusätzlich als Bildvergleich zu Szene 3. Die Einteilung folgt dem gesprochenen Dialog und den Schnitten im [arttv-Beitrag](https://arttv.ch/buehne/gelbe-tage/). Die Textfassung und die Bühnenfassung unterscheiden sich teilweise.

Die Zeitangaben in auffuehrung.js beziehen sich auf den 4:40 Minuten langen Originalbeitrag. Die Ausschnitte verwenden die externe Videodatei des arttv-Players mit lokaler Zeitsteuerung. Es wird keine Videokopie veröffentlicht. Die vollständige Reportage bleibt über den offiziellen Player in der Autorinnenbox verfügbar.

### Interview und Diskussion

Drei Passagen aus dem arttv-Interview mit Daniela Janjic sind in „Zum Stück“ und direkt in den Szenen erreichbar. Die Zusammenfassungen sind sinngemäss. Die Zuordnungen und Diskussionsfragen stammen aus der Leseumgebung.

- 1:32 · Vorbehalte des Bruders (Szene 1)
- 2:20 · Titel und Unbehagen vor, während und nach dem Krieg (Szenen 6 und 14)
- 3:30 · Wertung und erfundene Gruppennamen (Szenen 2, 8 und 15)
