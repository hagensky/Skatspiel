# Skatspiel

Skat im Browser für eine Person gegen zwei Computergegner (Gerda und Otto).

- Reizen nach Turnierregeln (18, 20, 22, 23, …), auf Wunsch mit Reizhilfe
- Skat aufnehmen und drücken oder Hand spielen
- Farbspiele, Grand, Null, Null Hand, Null ouvert, Null ouvert Hand
- Ramsch, wenn alle passen (oder neu geben)
- Im Handspiel Schneider oder Schwarz ansagen
- Abrechnung mit Spitzen, Hand, Schneider, Schwarz und Überreizt
- Skatblock als Minusliste: Gewinnt der Alleinspieler, bekommen beide Gegner den Spielwert als Minus; verliert er, bekommt er den doppelten Wert. Die Partie endet bei 500 Minuspunkten (einstellbar)
- Optionen: französisches oder deutsches Blatt, Reizhilfe, Autospiel, Ton, Partiegrenze, Ramsch

## Spielen

`index.html` im Browser öffnen, der Ordner `blatt` muss daneben liegen. Es gibt keine Abhängigkeiten und keinen Build-Schritt; nur die Schriftarten kommen von Google Fonts.

## Kartenbilder

Das deutsche Blatt in `blatt/` stammt aus den KDE-Spielen und steht unter der GPL 2 oder neuer, siehe [blatt/LIES-MICH.md](blatt/LIES-MICH.md).
