import type { LocalizedRoute } from '@/lib/i18n';
import type { LocalizedPageSpec } from '@/lib/i18n-pages';

export const DE_PRIVACY_NOTE =
  'Alle Bilder werden lokal in deinem Browser verarbeitet — ohne Server-Upload, ohne Konto und ohne Wasserzeichen.';

export const DE_MC_NOTE =
  'Alles läuft direkt in deinem Browser. Pixvael ist ein unabhängiges Tool und nicht mit Mojang oder Microsoft verbunden.';

export const DE_PAGES: Record<LocalizedRoute, LocalizedPageSpec> = {
  '': {
    seoTitle: 'Bild zu Pixel Art — Kostenloser Pixel-Art-Konverter (Ohne Anmeldung)',
    seoDescription:
      'Fotos und Illustrationen kostenlos in Pixel Art umwandeln. Blockgröße, Retro-Paletten und Floyd-Steinberg-Dithering live anpassen — ohne Upload und ohne Wasserzeichen als PNG speichern.',
    breadcrumbName: 'Bild zu Pixel Art',
    heroTitle: 'Bild-zu-Pixel-Art-Konverter',
    heroDescription:
      'Wähle ein Bild, passe Pixelgröße und Farbpalette an und lade das fertige PNG ohne Wasserzeichen herunter.',
    facts: ['100 % kostenlos', 'Keine Server-Uploads', 'PNG ohne Wasserzeichen'],
    note: DE_PRIVACY_NOTE,
    howTo: {
      name: 'So wandelst du ein Bild in Pixel Art um',
      steps: [
        { name: 'Bild auswählen oder ablegen', text: 'Ziehe ein JPG, PNG oder WebP in den Konverter — alles wird sofort lokal im Browser geladen.' },
        { name: 'Pixelgröße und Palette wählen', text: 'Bestimme die Rasterfeinheit und vergleiche Vollfarbe, Retro PICO-8, Game Boy oder Floyd-Steinberg-Dithering live.' },
        { name: 'Scharfes PNG herunterladen', text: 'Speichere das Ergebnis als 1-px-Sprite, Originalgröße oder 2× ohne Wasserzeichen.' },
      ],
    },
    proseSections: [
      {
        title: 'Warum lokaler Pixelizer statt KI-Filter?',
        paragraphs: [
          'Pixvael arbeitet deterministisch Pixel für Pixel: Kanten bleiben knackig, Farben folgen echten Paletten und jedes Bild verlässt deinen Computer nie.',
          'Ideal für Game-Sprites, Bügelperlen-Vorlagen, Minecraft-Baupläne und schnelle Retro-Grafiken.',
        ],
      },
    ],
    infoCards: [
      { label: 'datenschutz', title: 'Kein Upload erforderlich', body: 'Die komplette Bildberechnung läuft lokal auf deinem Gerät — ideal für private Fotos und Entwürfe.' },
      { label: 'präzision', title: 'Echte Retro-Paletten', body: 'Wähle zwischen Vollfarbe, PICO-8 (16 Farben) und Game Boy (4 Töne) inklusive optionalem Dithering.' },
      { label: 'export', title: 'Knackiges PNG ohne Rand', body: 'Exportiere exakt skalierte Pixel ohne Weichzeichner und ohne Wasserzeichen.' },
    ],
    faqs: [
      { question: 'Werden meine Fotos auf einen Server hochgeladen?', answer: 'Nein. Die Verarbeitung erfolgt vollständig im Browser über HTML5 Canvas.' },
      { question: 'Kostet Pixvael etwas oder gibt es Wasserzeichen?', answer: 'Nein, alle Tools sind kostenlos, ohne Anmeldung und ohne Wasserzeichen.' },
      { question: 'Welche Dateiformate werden unterstützt?', answer: 'Du kannst JPG, PNG und WebP direkt laden und als scharfes PNG speichern.' },
      { question: 'Kann ich die Pixel-Art für Perler oder Minecraft weiterverwenden?', answer: 'Ja, im Menü findest du spezialisierte Konverter für Bügelperlen, Minecraft-Blöcke und Handarbeitsmuster.' },
    ],
    faqTitle: 'Häufige Fragen zum Pixel-Art-Konverter',
    webAppName: 'Pixvael Bild-zu-Pixel-Art-Konverter',
    webAppDescription: 'Kostenloser Browser-Konverter für Pixel Art mit Retro-Paletten, Dithering und PNG-Export ohne Wasserzeichen.',
    featureList: ['Lokale Browser-Verarbeitung ohne Upload', 'PICO-8 & Game-Boy-Paletten mit Dithering', 'Scharfer PNG-Export (1px / 1× / 2×)'],
  },
  '/pixel-art-editor': {
    seoTitle: 'Online-Pixel-Art-Editor — Sprites zeichnen mit Symmetrie & PNG',
    seoDescription:
      'Kostenloser Pixel-Art-Editor im Browser: Stift, Radierer, Fülleimer, Pipette, Linie, 4-Wege-Symmetrie und 18 Vorlagen. Als scharfes PNG mit transparentem oder weißem Hintergrund speichern.',
    breadcrumbName: 'Pixel-Art-Editor',
    heroTitle: 'Online-Pixel-Art-Editor',
    heroDescription:
      'Zeichne eigene Sprites und Icons von Grund auf mit Spiegelsymmetrie, Fülleimer und direktem PNG-Export.',
    facts: ['Symmetrie X / Y / 4-fach', 'PICO-8 & 24-Farb-Palette', 'Transparenter PNG-Export'],
    note: DE_PRIVACY_NOTE,
    howTo: {
      name: 'So zeichnest du Pixel Art im Editor',
      steps: [
        { name: 'Rastergröße und Vorlage wählen', text: 'Starte mit einem leeren 16×16- oder 32×32-Raster oder lade eine der 18 Startvorlagen.' },
        { name: 'Mit Stift, Fülleimer und Symmetrie zeichnen', text: 'Nutze Stift (B), Radierer (E), Fülleimer (G), Pipette (I) und optionales Spiegeln.' },
        { name: 'Scharfes PNG exportieren', text: 'Wähle 1× bis 16× Skalierung sowie transparenten oder weißen Hintergrund.' },
      ],
    },
    proseSections: [
      {
        title: 'Schnell zeichnen ohne Software-Installation',
        paragraphs: [
          'Der Pixvael-Editor speichert deinen Zwischenstand lokal im Browser und bietet klassische Shortcuts wie Rechtsklick zum Löschen und Strg/Cmd+Z für Rückgängig.',
        ],
      },
    ],
    infoCards: [
      { label: 'werkzeuge', title: 'Stift, Fülleimer & Linie', body: 'Alle wichtigen Pixel-Werkzeuge inklusive Tastenkürzel und bis zu 50 Rückgängig-Schritten.' },
      { label: 'symmetrie', title: 'Spiegeln in Echtzeit', body: 'Zeichne Herzen, Schmetterlinge oder Figuren mit X-, Y- oder 4-Achsen-Symmetrie.' },
      { label: 'export', title: 'Pixelgenauer PNG-Download', body: 'Exportiere Sprites wahlweise 1:1 oder vergrößert mit transparentem Hintergrund.' },
    ],
    faqs: [
      { question: 'Kann ich transparente PNGs exportieren?', answer: 'Ja, wähle in den Export-Einstellungen einfach „Transparent“ als Hintergrund.' },
      { question: 'Bleibt mein Entwurf beim Neuladen erhalten?', answer: 'Ja, der aktuelle Entwurf wird lokal im Browser gespeichert und lässt sich wiederherstellen.' },
      { question: 'Kann ich ein bestehendes Bild importieren und nachbearbeiten?', answer: 'Ja, über „Bild importieren“ kannst du jedes PNG, JPG oder WebP in das Raster laden.' },
      { question: 'Gibt es fertige Vorlagen zum Üben?', answer: 'Ja, im Editor stehen 6 Schnellvorlagen sowie alle 18 Vorlagen der Galerie zur Verfügung.' },
    ],
    faqTitle: 'Häufige Fragen zum Pixel-Art-Editor',
    webAppName: 'Pixvael Online-Pixel-Art-Editor',
    webAppDescription: 'Kostenloser Pixel-Art-Editor im Browser mit Symmetrie, Fülleimer, Vorlagen und transparentem PNG-Export.',
    featureList: ['Stift, Radierer, Fülleimer, Pipette und Linie', 'X / Y / 4-Achsen-Symmetrie', 'Transparenter PNG-Export ohne Wasserzeichen'],
  },
  '/pixel-art-templates': {
    seoTitle: '18 Kostenlose Pixel-Art-Vorlagen (16×16) — Bearbeiten & Herunterladen',
    seoDescription:
      'Entdecke 18 kostenlose 16×16 Pixel-Art-Vorlagen (Tiere, RPG-Items, Essen & Saison). Mit einem Klick im Editor öffnen oder als PNG laden.',
    breadcrumbName: 'Pixel-Art-Vorlagen',
    heroTitle: '18 Kostenlose Pixel-Art-Vorlagen',
    heroDescription:
      'Sortiert nach Tieren, Gaming, Essen und Saison — direkt im Pixel-Editor öffnen oder als PNG speichern.',
    facts: ['18 handgefertigte 16×16-Sprites', '1-Klick-Bearbeitung', 'Gratis PNG-Download'],
    note: DE_PRIVACY_NOTE,
    howTo: {
      name: 'So nutzt du die Pixel-Art-Vorlagen',
      steps: [
        { name: 'Kategorie filtern', text: 'Wähle zwischen Tiere & Niedlich, Gaming & RPG, Essen & Symbole oder Saison & Feste.' },
        { name: 'Im Editor anpassen', text: 'Klicke auf „Im Editor öffnen“, um Farben zu ändern oder Details hinzuzufügen.' },
        { name: 'Für Bügelperlen übernehmen', text: 'Jede 16×16-Vorlage passt auch direkt auf eine 29×29-Steckplatte.' },
      ],
    },
    proseSections: [
      {
        title: 'Perfekt für Einsteiger, Kinder und Game-Prototypen',
        paragraphs: [
          'Alle 18 Vorlagen nutzen klare, überschaubare Farbpaletten und lassen sich beliebig umfärben.',
        ],
      },
    ],
    infoCards: [
      { label: 'sammlung', title: '4 Themen-Kategorien', body: 'Von Katze und Frosch über Kristallschwert bis Halloween-Kürbis und Weihnachtsbaum.' },
      { label: 'workflow', title: 'Direkt im Editor öffnen', body: 'Kein Download nötig — per Klick direkt auf der Zeichenfläche bearbeiten.' },
      { label: 'kompatibel', title: 'Auch für Bügelperlen', body: 'Jedes Motiv kann direkt in den Hama/Perler-Generator geladen werden.' },
    ],
    faqs: [
      { question: 'Sind die Vorlagen wirklich kostenlos?', answer: 'Ja, alle 18 Vorlagen sind frei nutzbar und ohne Wasserzeichen.' },
      { question: 'Kann ich die Farben einer Vorlage ändern?', answer: 'Ja, öffne sie einfach im Editor und nutze Fülleimer oder Stift.' },
      { question: 'Welche Größe haben die Vorlagen?', answer: 'Alle Vorlagen sind im klassischen 16×16-Format angelegt.' },
      { question: 'Funktionieren die Vorlagen auch für Hama/Perler-Perlen?', answer: 'Ja, alle 18 Motive passen bequem auf eine einzelne 29×29-Steckplatte.' },
    ],
    faqTitle: 'Häufige Fragen zu den Pixel-Art-Vorlagen',
    webAppName: 'Pixvael Pixel-Art-Vorlagen',
    webAppDescription: '18 kostenlose, bearbeitbare 16×16 Pixel-Art-Vorlagen für Browser-Editor und Bügelperlen.',
    featureList: ['18 16×16-Sprites in 4 Kategorien', '1-Klick-Start im Editor', 'Direkter PNG-Download'],
  },
  '/pixel-art-converter': {
    seoTitle: 'Pixel-Art-Konverter & Pixelizer — Raster, Dithering & PNG-Export',
    seoDescription:
      'Konvertiere jedes Bild im Browser in saubere Pixel-Art mit sichtbaren Rasterlinien, Paletten-Reduktion und Floyd-Steinberg-Dithering.',
    breadcrumbName: 'Pixel-Art-Konverter',
    heroTitle: 'Pixel-Art-Konverter & Pixelizer',
    heroDescription:
      'Verwandle Fotos, Logos oder Zeichnungen mit Rasteransicht und exakter Farbanzahl in Pixel-Art.',
    facts: ['Sichtbares Pixel-Raster', 'Floyd-Steinberg-Dithering', '1px / 1× / 2× PNG'],
    note: DE_PRIVACY_NOTE,
    howTo: {
      name: 'So pixelst du ein Bild sauber',
      steps: [
        { name: 'Bild laden', text: 'Foto oder Grafik lokal in den Browser ziehen.' },
        { name: 'Blockgröße und Raster einstellen', text: 'Pixelgröße anpassen und optional das Hilfsraster zum Abzählen einblenden.' },
        { name: 'Paletten vergleichen & exportieren', text: 'Ergebnis prüfen und als scharfes PNG speichern.' },
      ],
    },
    proseSections: [
      {
        title: 'Klare Pixel ohne Unschärfe',
        paragraphs: [
          'Pixvael nutzt Nearest-Neighbor-Skalierung statt verwaschener Filter, damit jedes Quadrat exakt abgegrenzt bleibt.',
        ],
      },
    ],
    infoCards: [
      { label: 'raster', title: 'Sichtbare Hilfslinien', body: 'Blende feine Gitterlinien ein, um Pixel beim Nachbauen leicht zu zählen.' },
      { label: 'dithering', title: 'Sanfte Verläufe', body: 'Floyd-Steinberg-Dithering erzeugt weichere Schatten bei begrenzten Retro-Paletten.' },
      { label: 'tempo', title: 'Sofortige Live-Vorschau', body: 'Jede Änderung am Schieberegler wird in Echtzeit im Browser berechnet.' },
    ],
    faqs: [
      { question: 'Was bringt Floyd-Steinberg-Dithering?', answer: 'Es verteilt Farbfehler auf Nachbarpixel, sodass Fotos auch mit 4 oder 16 Farben detailliert wirken.' },
      { question: 'Wird das Raster mit ins PNG exportiert?', answer: 'Die Rasteransicht dient zur Orientierung; für druckbare Zählmuster nutze unsere Bügelperlen- oder Handarbeits-Tools.' },
      { question: 'Welche Auflösung eignet sich am besten?', answer: 'Für klare Sprites empfehlen sich 16 bis 64 Blöcke Breite.' },
      { question: 'Brauche ich ein Konto?', answer: 'Nein, alles funktioniert ohne Anmeldung.' },
    ],
    faqTitle: 'Häufige Fragen zum Konverter',
    webAppName: 'Pixvael Pixel-Art-Konverter',
    webAppDescription: 'Online Pixel-Art-Konverter mit sichtbarem Raster, Retro-Paletten und Floyd-Steinberg-Dithering.',
    featureList: ['Nearest-Neighbor Pixel-Skalierung', 'Optionale Rasterlinien & Dithering', 'Sofortiger PNG-Download'],
  },
  '/minecraft-pixel-art-generator': {
    seoTitle: 'Minecraft Pixel-Art-Generator — 52 Blöcke, .litematic & .schematic',
    seoDescription:
      'Wandle Bilder in echte Minecraft-Blöcke um (52 Wolle-, Beton-, Terrakotta- & Steinblöcke), bearbeite einzelne Blöcke und exportiere .litematic, .mcstructure, .schematic & CSV.',
    breadcrumbName: 'Minecraft Pixel-Art-Generator',
    heroTitle: 'Minecraft Pixel-Art-Generator',
    heroDescription:
      'Mappe jedes Foto auf echte Minecraft-Blöcke, prüfe die Survival-Materialliste und exportiere direkt für Java & Bedrock.',
    facts: ['52 echte Minecraft-Blöcke', 'Java .litematic & .schematic', 'Bedrock .mcstructure + CSV'],
    note: DE_MC_NOTE,
    howTo: {
      name: 'So erstellst du Minecraft Pixel-Art aus einem Bild',
      steps: [
        { name: 'Bild hochladen oder Beispiel wählen', text: 'Wähle ein Bild aus — die Berechnung bleibt vollständig auf deinem Gerät.' },
        { name: 'Breite, Edition und Blöcke wählen', text: 'Stelle die Blockbreite ein und filtere nach Java/Bedrock oder einfachen Survival-Blöcken.' },
        { name: 'Blöcke nachbessern & exportieren', text: 'Korrigiere einzelne Blöcke im Editor und lade .litematic, .mcstructure, .schematic oder die Stack-Liste als CSV herunter.' },
      ],
    },
    proseSections: [
      {
        title: 'Direkt fertig für Litematica, WorldEdit und Bedrock',
        paragraphs: [
          'Neben der Block-für-Block-Vorschau berechnet Pixvael automatisch die exakte Anzahl pro Blocktyp inklusive Stacks (×64) und Zonen-Ansicht für den Survival-Bau.',
        ],
      },
    ],
    infoCards: [
      { label: 'blöcke', title: '52 kalibrierte Bau-Blöcke', body: 'Wolle, Terrakotta, Beton und Stein mit optionalem Survival-Filter für leicht farmbare Materialien.' },
      { label: 'export', title: '.litematic, .mcstructure & .schematic', body: 'Wähle zwischen vertikaler Wand und flachem Boden-Bauplan für Java und Bedrock.' },
      { label: 'bauhilfe', title: 'Zonen-Fortschritt & Stacks', body: 'Hake erledigte Blöcke direkt im Browser ab und behalte deinen Fortschritt lokal gespeichert.' },
    ],
    faqs: [
      { question: 'Welche Minecraft-Formate werden unterstützt?', answer: 'Pixvael exportiert .litematic (Litematica), .schematic (WorldEdit) und .mcstructure (Bedrock Edition).' },
      { question: 'Kann ich nur leicht farmbare Survival-Blöcke nutzen?', answer: 'Ja, aktiviere einfach „Nur einfache Survival-Blöcke“ für Wolle, Eichenholz, Stein und Sandstein.' },
      { question: 'Kann ich einzelne Blöcke vor dem Export ändern?', answer: 'Ja, mit dem integrierten Block-Editor kannst du jeden Block umfärben oder per Pipette aufnehmen.' },
      { question: 'Gibt es eine Begrenzung bei der Bildgröße?', answer: 'Alles läuft lokal; für übersichtliche Bauwerke empfehlen sich 32 bis 128 Blöcke Breite.' },
    ],
    faqTitle: 'Häufige Fragen zum Minecraft-Generator',
    webAppName: 'Pixvael Minecraft Pixel-Art-Generator',
    webAppDescription: 'Bild-zu-Minecraft-Block-Generator mit 52 Blöcken, Block-Editor und .litematic / .mcstructure / .schematic Export.',
    featureList: ['52 Minecraft-Blöcke mit Survival-Filter', 'Export als .litematic, .mcstructure & .schematic', 'Zonen-Bauplaner & Stack-Materialliste'],
  },
  '/minecraft-circle-generator': {
    seoTitle: 'Minecraft-Kreis- & Kugel-Generator Kostenlos — Kreise, Ovale & Kuppeln',
    seoDescription:
      'Erstelle exakte Minecraft-Kreise, Ovale, Türme, Kuppeln und 3D-Kugeln bis 64×64 Blöcke. Mit 1×1 vs. 2×2 Zentrum, 64er-Stacks, Quadranten-Folge & PNG/CSV ohne Wasserzeichen.',
    breadcrumbName: 'Minecraft-Kreis-Generator',
    heroTitle: 'Minecraft-Kreis- & Kugel-Generator',
    heroDescription:
      'Generiere exakte Pixelkreise, Ovale, dicke Turmringe, Kuppeln und 3D-Kugeln bis 64×64 Blöcke direkt im Browser — inklusive 64er-Stacks, Quadranten-Blockfolge und kostenlosem PNG/CSV-Export.',
    facts: ['2D-Kreise & 3D-Kugeln', '64er-Stack- & Blockzähler', 'kostenlos · ohne Wasserzeichen'],
    note: DE_MC_NOTE,
    howTo: {
      name: 'So baust du einen Pixelkreis oder eine Kugel in Minecraft',
      steps: [
        { name: 'Kreis, Ellipse, Kugel oder Kuppel wählen', text: 'Wähle 2D-Kreise oder Ovale für Türme und Portale oder 3D-Kugeln/Kuppeln für schichtweise Baupläne.' },
        { name: 'Durchmesser (3–64) und Wandstil festlegen', text: 'Wechsle zwischen Dünner Rand, Dicker Rand (ohne diagonale Lücken), Voll oder Ring mit eigener Wandstärke.' },
        { name: 'Quadranten-Folge & 64er-Stacks ablesen', text: 'Markiere ein Viertel des Kreises, um nur eine Bogenfolge (z. B. 5 · 3 · 2 · 1) zu zählen und 4× zu spiegeln.' },
        { name: 'Bauplan als PNG oder CSV exportieren', text: 'Lade das hochauflösende Raster mit Mittelachsen oder eine schichtweise CSV-Materialliste herunter.' },
      ],
    },
    proseSections: [
      {
        title: 'Perfekt für Survival-Baumeister: Zentrum, Quadranten & 3D-Geisterebene',
        paragraphs: [
          'Bei großen Kuppeln oder Turmringen verzählt man sich schnell. Pixvael markiert optional den oberen rechten Quadranten und zeigt die exakte Blockfolge pro Schritt an.',
          'Im 3D-Modus zeigt eine blasse Geisterebene exakt, wo der nächste Ring auf der darunterliegenden Schicht aufsitzt.',
        ],
      },
    ],
    infoCards: [
      { label: '2d & 3d baupläne', title: 'Kreise, Ovale, Kuppeln & Kugeln', body: 'Nahtloser Wechsel zwischen 2D-Grundrissen und schichtweisen 3D-Kugelplänen bis 64 Blöcke.' },
      { label: 'survival-mathematik', title: '64er-Stacks & Quadranten', body: 'Sofortige Berechnung von Blocksumme, 64er-Stacks und 1×1- bzw. 2×2-Zentrierung.' },
      { label: 'exportfertig', title: 'PNG & CSV ohne Wasserzeichen', body: 'Druckbare Baupläne mit 5er-Raster und Mittelachsen plus komplette 3D-Ebenen-CSV.' },
    ],
    faqs: [
      { question: 'Was ist der Unterschied zwischen ungeradem und geradem Durchmesser?', answer: 'Ungerade Durchmesser (z. B. 15 oder 21) besitzen einen einzelnen 1×1-Mittelblock, gerade Durchmesser (z. B. 16 oder 32) ein 2×2-Zentrum für Doppeltüren.' },
      { question: 'Wann sollte ich Dicker Rand statt Dünner Rand nutzen?', answer: 'Dünner Rand spart Blöcke mit diagonalen Ecken, Dicker Rand schließt alle diagonalen Lücken für dichte Turmwände.' },
      { question: 'Wie baue ich eine 3D-Kugel Schicht für Schicht?', answer: 'Wähle Kugel (3D-Ebenen) und nutze den Ebenen-Schieberegler samt vorheriger Geisterebene.' },
      { question: 'Ist der Minecraft-Kreis-Generator komplett kostenlos?', answer: 'Ja, ohne Anmeldung, ohne Uploads und ohne Wasserzeichen.' },
    ],
    faqTitle: 'Häufige Fragen zum Minecraft-Kreis-Generator',
    webAppName: 'Pixvael Minecraft-Kreis-Generator',
    webAppDescription: 'Kostenloser Browser-Generator für Minecraft-Kreise, Ovale, Kuppeln und 3D-Kugeln mit 64er-Stacks und PNG/CSV-Export.',
    featureList: ['2D-Kreise, Ellipsen, Kuppeln & 3D-Kugeln', 'Dünner/Dicker Rand & Ring-Modus', '64er-Stack-Rechner & PNG/CSV-Export'],
  },
  '/minecraft-banner-letters': {
    seoTitle: 'Minecraft-Banner-Buchstaben — A–Z Webstuhl-Rezepte & /give-Befehle',
    seoDescription:
      'Erstelle Wörter und Schilder aus Minecraft-Bannern (A–Z & 0–9). Zeigt jeden Webstuhl-Schritt (≤ 6 Lagen), die Farbstoff-Liste und fertige Java /give-Befehle.',
    breadcrumbName: 'Minecraft Banner-Buchstaben',
    heroTitle: 'Minecraft Banner-Buchstaben-Generator',
    heroDescription:
      'Gib ein Wort ein, wähle Buchstaben- und Hintergrundfarbe und erhalte Schritt-für-Schritt-Anleitungen für den Webstuhl.',
    facts: ['A–Z & 0–9 komplett', 'Max. 6 Lagen (Survival)', 'Java /give-Befehle inklusive'],
    note: DE_MC_NOTE,
    howTo: {
      name: 'So baust du Buchstaben-Banner in Minecraft',
      steps: [
        { name: 'Wort eingeben & Farben wählen', text: 'Tippe deinen Text ein und wähle je einen Farbstoff für Schrift und Banner-Hintergrund.' },
        { name: 'Webstuhl-Schritte ablesen', text: 'Klicke auf jeden Buchstaben, um die exakte Reihenfolge der Banner-Muster im Webstuhl zu sehen.' },
        { name: 'Survival-Material oder /give nutzen', text: 'Prüfe die benötigten Farbstoffe oder kopiere den Java /give-Befehl mit einem Klick.' },
      ],
    },
    proseSections: [
      {
        title: '100 % Survival-tauglich (maximal 6 Webstuhl-Lagen)',
        paragraphs: [
          'Jeder Buchstabe und jede Ziffer kommt ohne kreative Sonderbefehle aus und lässt sich in Survival auf jedem Webstuhl (Loom) herstellen.',
        ],
      },
    ],
    infoCards: [
      { label: 'alphabet', title: 'Alle 26 Buchstaben & Ziffern', body: 'Vollständiges Alphabet A–Z plus 0–9 und Satzzeichen mit Live-Wortvorschau.' },
      { label: 'webstuhl', title: 'Schritt-für-Schritt-Anleitung', body: 'Klare Reihenfolge der Muster und Farbstoffe für jedes einzelne Banner.' },
      { label: 'befehle', title: '1-Klick /give-Export', body: 'Kopiere einzelne Buchstaben oder das komplette Wort als Java-Edition-/give-Befehl.' },
    ],
    faqs: [
      { question: 'Funktionieren die Banner im Survival-Modus?', answer: 'Ja, jedes Zeichen nutzt maximal 6 Muster-Lagen und benötigt keine Banner-Vorlagen aus Kisten.' },
      { question: 'Wie dupliziere ich einen fertigen Buchstaben im Spiel?', answer: 'Lege das fertige Banner zusammen mit einem ungefärbten Banner derselben Grundfarbe in die Werkbank.' },
      { question: 'Funktionieren die Rezepte auch in der Bedrock Edition?', answer: 'Die Webstuhl-Muster funktionieren in Java und Bedrock; nur der /give-Befehl ist für Java Edition.' },
      { question: 'Kann ich das Wort als Bild speichern?', answer: 'Ja, mit „Wort-PNG herunterladen“ speicherst du die komplette Vorschau als Bild.' },
    ],
    faqTitle: 'Häufige Fragen zu Minecraft-Banner-Buchstaben',
    webAppName: 'Pixvael Minecraft Banner-Buchstaben',
    webAppDescription: 'Generator für Minecraft-Buchstaben-Banner (A–Z, 0–9) mit Webstuhl-Schritten, Farbstoff-Rechner und /give-Befehlen.',
    featureList: ['Vollständiges A–Z & 0–9 Alphabet', 'Max. 6 Webstuhl-Lagen für Survival', 'Java /give-Befehl & PNG-Download'],
  },
  '/perler-bead-pattern-maker': {
    seoTitle: 'Bügelperlen-Muster-Generator (Hama & Perler) — 29×29 & CSV',
    seoDescription:
      'Erstelle kostenlose Bügelperlen-Vorlagen (Hama Midi & Perler) aus jedem Foto. 29×29-Steckplatten, 32 Farben, Einzelperlen-Korrektur und CSV-Einkaufsliste ohne Wasserzeichen.',
    breadcrumbName: 'Bügelperlen-Generator',
    heroTitle: 'Hama- & Perler-Bügelperlen-Generator',
    heroDescription:
      'Wandle Bilder in exakte 29×29-Steckplatten-Muster um, korrigiere einzelne Perlen und lade das Druck-PNG samt Einkaufsliste.',
    facts: ['29×29 Steckplatten-Raster', '32 Perlenfarben + Codes', 'Druck-PNG & CSV ohne Wasserzeichen'],
    note: DE_PRIVACY_NOTE,
    howTo: {
      name: 'So erstellst du ein Bügelperlen-Muster',
      steps: [
        { name: 'Foto hochladen oder Vorlage wählen', text: 'Lade ein Bild hoch oder starte mit einer unserer 18 kostenlosen 29×29-Vorlagen.' },
        { name: 'Plattengröße & Farbanzahl einstellen', text: 'Wähle 1×1 bis 3×3 Steckplatten (29×29 bis 87×87) und begrenze die Perlenfarben.' },
        { name: 'Nachbessern & drucken', text: 'Klicke einzelne Felder zum Korrigieren an und lade das druckfertige PNG + die CSV-Perlenliste herunter.' },
      ],
    },
    proseSections: [
      {
        title: 'Ideal für Hama Midi, Perler und Artkal (5 mm)',
        paragraphs: [
          'Die Steckplatten-Trennlinien alle 29 Perlen helfen beim exakten Ausrichten auf mehreren Platten.',
        ],
      },
    ],
    infoCards: [
      { label: 'steckplatten', title: '1×1 bis 3×3 Platten-Layouts', body: 'Automatische 29×29-Trennlinien plus Reihen- und Spaltennummern zum leichten Stecken.' },
      { label: 'einkauf', title: 'Exakte Perlen-Zählung', body: 'Sieh sofort, wie viele Perlen jeder Farbe benötigt werden, inklusive CSV-Export.' },
      { label: 'editor', title: 'Einzelperlen anklicken', body: 'Entferne Streuperlen oder fülle Lücken mit einem Klick direkt auf dem Raster.' },
    ],
    faqs: [
      { question: 'Passt das Raster zu Hama-Midi-Steckplatten?', answer: 'Ja, Standard-Steckplatten von Hama Midi und Perler haben jeweils 29×29 Stifte.' },
      { question: 'Kann ich das Muster ohne Wasserzeichen drucken?', answer: 'Ja, sowohl das Raster-PNG als auch die CSV-Stückliste sind komplett ohne Wasserzeichen.' },
      { question: 'Werden meine Fotos gespeichert?', answer: 'Nein, alles wird ausschließlich lokal in deinem Browser berechnet.' },
      { question: 'Wo finde ich schnelle Vorlagen für Kinder?', answer: 'Schau in unsere 18 kostenlosen Bügelperlen-Vorlagen — sie laden 1:1 in den Generator.' },
    ],
    faqTitle: 'Häufige Fragen zum Bügelperlen-Generator',
    webAppName: 'Pixvael Bügelperlen-Muster-Generator',
    webAppDescription: 'Kostenloser Hama- & Perler-Bügelperlen-Generator mit 29×29-Steckplatten, 32 Farben und CSV-Einkaufsliste.',
    featureList: ['29×29 Steckplatten-Layouts (1×1 bis 3×3)', 'Einzelperlen-Korrektur im Raster', 'Druck-PNG & CSV-Einkaufsliste'],
  },
  '/perler-bead-patterns': {
    seoTitle: '18 Kostenlose Bügelperlen-Vorlagen (29×29) — Hama & Perler',
    seoDescription:
      '18 einfache Bügelperlen-Muster für 1×1-Steckplatten (29×29): Tiere, Herzen, Gaming-Sprites und Saison-Motive. Direkt bearbeiten oder als PNG laden.',
    breadcrumbName: 'Bügelperlen-Vorlagen',
    heroTitle: 'Kostenlose Bügelperlen-Vorlagen (29×29)',
    heroDescription:
      '18 übersichtliche Motive für Standard-Steckplatten — per Klick im Generator öffnen oder als PNG herunterladen.',
    facts: ['Passend für 1×1 Platte (29×29)', 'Wenige Farben (einsteigerfreundlich)', '1-Klick-Anpassung'],
    note: DE_PRIVACY_NOTE,
    howTo: {
      name: 'So nutzt du die Bügelperlen-Vorlagen',
      steps: [
        { name: 'Motiv aussuchen', text: 'Filtere nach Tieren, Gaming, Essen oder Festtagen.' },
        { name: 'Im Generator öffnen', text: 'Klicke auf „Im Bügelperlen-Generator öffnen“, um die exakte Perlen-Stückzahl zu sehen.' },
        { name: 'Stecken & bügeln', text: 'Nutze das PNG oder die Live-Ansicht direkt neben deiner Steckplatte.' },
      ],
    },
    proseSections: [
      {
        title: 'Schnelle Wochenend-Projekte für 29×29-Steckplatten',
        paragraphs: [
          'Alle 18 Vorlagen sind bewusst kompakt gehalten, sodass Kinder und Einsteiger jedes Motiv in 15–30 Minuten stecken können.',
        ],
      },
    ],
    infoCards: [
      { label: 'format', title: '100 % 1×1-Platten-tauglich', body: 'Jedes Muster passt auf eine einzige Standard-Steckplatte ohne Zusammenstecken.' },
      { label: 'farben', title: 'Klare Farb-Auflistung', body: 'Im Generator siehst du sofort die exakte Perlenanzahl pro Farbe.' },
      { label: 'anpassbar', title: 'Frei veränderbar', body: 'Ändere Farben oder spiegle Details mit einem Klick vor dem Drucken.' },
    ],
    faqs: [
      { question: 'Welche Steckplatte brauche ich für diese Vorlagen?', answer: 'Eine Standard-Steckplatte mit 29×29 Stiften (Hama Midi oder Perler) reicht völlig aus.' },
      { question: 'Sind die Vorlagen für Anfänger geeignet?', answer: 'Ja, viele Motive kommen mit nur 4 bis 6 Farben aus.' },
      { question: 'Kann ich die Vorlage als druckbares Raster speichern?', answer: 'Ja, öffne sie im Generator und lade dort das druckbare PNG mit Zahlenraster herunter.' },
      { question: 'Kostet der Download etwas?', answer: 'Nein, alle Vorlagen sind kostenlos und ohne Registrierung.' },
    ],
    faqTitle: 'Häufige Fragen zu Bügelperlen-Vorlagen',
    webAppName: 'Pixvael Bügelperlen-Vorlagen',
    webAppDescription: '18 kostenlose 29×29 Bügelperlen-Vorlagen für Hama & Perler mit 1-Klick-Bearbeitung.',
    featureList: ['18 Vorlagen für 29×29 Steckplatten', 'Direkter Start im Perler-Generator', 'Kostenloser PNG-Export'],
  },
  '/bead-loom-pattern-maker': {
    seoTitle: 'Perlenwebrahmen-Generator (Miyuki Delica 11/0) — Kostenlos',
    seoDescription:
      'Erstelle Armband-Muster für den Perlenwebrahmen mit echten Miyuki Delica 11/0 DB-Codes, Namen-Generator, Kettfaden-Rechner und Reihen-Anleitung.',
    breadcrumbName: 'Perlenwebrahmen',
    heroTitle: 'Perlenwebrahmen-Generator (Miyuki Delica)',
    heroDescription:
      'Entwirf gewebte Perlenarmbänder aus Motiven, Namen oder Fotos mit exakten DB-Farbcodes und Reihen-Tracker.',
    facts: ['24 Miyuki Delica 11/0 DB-Codes', 'Kettfaden- & Gramm-Rechner', '1-Zoll-Kalibrierung beim Druck'],
    note: DE_PRIVACY_NOTE,
    howTo: {
      name: 'So erstellst du ein Perlenwebrahmen-Muster',
      steps: [
        { name: 'Modus wählen', text: 'Starte mit einem fertigen Motiv, einem Namen/Wort oder einem eigenen Foto.' },
        { name: 'Perlengröße & Maße festlegen', text: 'Wähle Miyuki Delica 11/0 oder Rocailles 11/0 sowie Spalten- und Reihenzahl.' },
        { name: 'Reihe für Reihe weben', text: 'Nutze den orangen Reihen-Tracker am Bildschirm oder lade PNG, CSV und Text-Anleitung.' },
      ],
    },
    proseSections: [
      {
        title: 'Echte Miyuki-Delica-Proportionen und DB-Nummern',
        paragraphs: [
          'Zylinderperlen (1,6×1,3 mm) haben ein anderes Seitenverhältnis als quadratische Pixel. Pixvael rendert das Muster im echten Perlenverhältnis und berechnet automatisch Kettfäden (N+1) und geschätztes Grammgewicht.',
        ],
      },
    ],
    infoCards: [
      { label: 'farbpalette', title: '24 echte DB-Codes', body: 'Jede Farbe enthält den offiziellen Miyuki-Delica-Code (z. B. DB0010, DB0724) für die Einkaufsliste.' },
      { label: 'namens-armband', title: 'Eingebauter Text-Generator', body: 'Schreibe Namen, Daten oder ♥ direkt auf das Armband mit optionalem Rahmen.' },
      { label: 'webhilfe', title: 'Interaktiver Reihen-Tracker', body: 'Markiere deine aktuelle Reihe auf dem Raster und folge der klaren Perlen-Reihenfolge.' },
    ],
    faqs: [
      { question: 'Wie viele Kettfäden brauche ich für mein Armband?', answer: 'Immer eine Zahl mehr als die Perlenbreite (N Spalten = N + 1 Kettfäden). Pixvael berechnet das automatisch.' },
      { question: 'Unterstützt der Generator Miyuki Delica 11/0?', answer: 'Ja, inklusive echter 1,6×1,3-mm-Proportionen und DB-Farbcodes.' },
      { question: 'Kann ich ein Foto in ein Webmuster umwandeln?', answer: 'Ja, im Foto-Tab wird dein Bild automatisch auf bis zu 24 DB-Farben reduziert.' },
      { question: 'Ist das Druck-PNG maßstabsgetreu?', answer: 'Ja, jedes PNG enthält eine 1-Zoll- (25,4-mm-) Kalibrierungsleiste.' },
    ],
    faqTitle: 'Häufige Fragen zum Perlenwebrahmen',
    webAppName: 'Pixvael Perlenwebrahmen-Generator',
    webAppDescription: 'Kostenloser Perlenwebrahmen-Muster-Generator mit Miyuki Delica 11/0 DB-Codes, Wort-Generator und Reihen-Anleitung.',
    featureList: ['Miyuki Delica 11/0 DB-Codes & Grammrechner', 'Wort-/Namen-Armband-Generator', 'Reihen-Tracker & maßstabsgetreues PNG'],
  },
  '/diamond-painting-pattern-maker': {
    seoTitle: 'Diamond-Painting-Generator — Fotos in DMC-Steine & 200er-Beutel',
    seoDescription:
      'Wandle eigene Fotos in Diamond-Painting-Vorlagen mit 48 echten DMC-Farben um. Eckige (2,5 mm) oder runde Steine (2,8 mm), +15 % Reserve und 200er-Beutel-Rechner.',
    breadcrumbName: 'Diamond Painting',
    heroTitle: 'Diamond-Painting-Vorlagen-Generator',
    heroDescription:
      'Erstelle eigene Diamond-Painting-Charts aus Fotos mit DMC-Symbolen, +15-%-Reserve-Rechner und druckbarem PNG.',
    facts: ['48 echte DMC-Farben + Symbole', '2,5 mm eckig / 2,8 mm rund', '+15 % Reserve & 200er-Beutel'],
    note: DE_PRIVACY_NOTE,
    howTo: {
      name: 'So erstellst du ein eigenes Diamond-Painting-Muster',
      steps: [
        { name: 'Foto oder Startmotiv laden', text: 'Lade ein Porträt, Haustierfoto oder wähle eine der 4 Startvorlagen.' },
        { name: 'Steinform & Leinwandgröße wählen', text: 'Entscheide dich für eckige (2,5 mm) oder runde (2,8 mm) Steine und eine Standardgröße (z. B. 20×30 cm).' },
        { name: 'DMC-Liste & PNG herunterladen', text: 'Exportiere die druckbare Symbol-Vorlage als PNG und die DMC-Bestellliste als CSV.' },
      ],
    },
    proseSections: [
      {
        title: 'Klare Symbole und realistische Beutel-Kalkulation',
        paragraphs: [
          'Pixvael ordnet jeder DMC-Farbe ein kontrastreiches Symbol zu und schlägt automatisch 15 % Reservesteine auf, umgerechnet in typische 200er-Beutel.',
        ],
      },
    ],
    infoCards: [
      { label: 'dmc-farben', title: '48 kalibrierte DMC-Töne', body: 'Jeder Farbton besitzt DMC-Code, Hex-Wert und gut lesbares Drucksymbol.' },
      { label: 'fokus-modus', title: 'Einzelne DMC-Farbe hervorheben', body: 'Blende beim Stecken gezielt nur die gerade aktive DMC-Farbe hell ein.' },
      { label: 'einkauf', title: '200er-Beutel-Rechner (+15 %)', body: 'Perfekt zum Nachbestellen fehlender Steinchen bei AliExpress, Etsy oder im Fachhandel.' },
    ],
    faqs: [
      { question: 'Was ist der Unterschied zwischen 2,5 mm eckig und 2,8 mm rund?', answer: 'Eckige 2,5-mm-Steine liegen lückenlos aneinander (mehr Steine pro cm²), runde 2,8-mm-Steine funkeln stärker und lassen sich etwas schneller setzen.' },
      { question: 'Warum rechnet Pixvael +15 % Reserve ein?', answer: 'Beim Diamond Painting gehen gelegentlich Steine verloren oder sind leicht verformt — 15 % Puffer verhindert Nachbestellungen.' },
      { question: 'Kann ich einzelne Pixel vor dem Druck korrigieren?', answer: 'Ja, klicke eine DMC-Farbe in der Liste an und male direkt auf der Leinwand.' },
      { question: 'Werden meine Fotos hochgeladen?', answer: 'Nein, die komplette Umwandlung erfolgt lokal in deinem Browser.' },
    ],
    faqTitle: 'Häufige Fragen zu Diamond Painting',
    webAppName: 'Pixvael Diamond-Painting-Generator',
    webAppDescription: 'Kostenloser Diamond-Painting-Generator mit 48 DMC-Farben, 2,5/2,8 mm Steinen und 200er-Beutel-Rechner.',
    featureList: ['48 echte DMC-Farben & Hochkontrast-Symbole', 'Eckige (2,5 mm) & runde (2,8 mm) Steine', '+15 % Reserve & 200er-Beutel CSV'],
  },
  '/knitting-graph-paper': {
    seoTitle: 'Strick-Millimeterpapier-Generator — Rechteckige Maschenprobe in SVG & PNG',
    seoDescription:
      'Erstelle maßstabsgetreues Strick-Millimeterpapier exakt nach deiner Maschenprobe (z. B. 22 M × 30 R / 10 cm). Als 100-%-Vektor-SVG oder 300-DPI-PNG zum Ausdrucken.',
    breadcrumbName: 'Strick-Millimeterpapier',
    heroTitle: 'Strick-Millimeterpapier-Generator',
    heroDescription:
      'Strickmaschen sind breiter als hoch — generiere rechteckige Zählraster nach deiner echten Maschenprobe.',
    facts: ['Exakte Maschenprobe (4" / 10 cm)', '100 % maßstabsgetreues SVG', '300-DPI-PNG & Skizzier-Modus'],
    note: DE_PRIVACY_NOTE,
    howTo: {
      name: 'So erstellst du dein eigenes Strickraster',
      steps: [
        { name: 'Maschenprobe eingeben', text: 'Wähle eine Garnstärke (Lace bis Super Bulky) oder trage deine gemessenen Maschen und Reihen pro 10 cm bzw. 4 Zoll ein.' },
        { name: 'Papierformat & Nummerierung wählen', text: 'Stelle A4, US Letter oder A3 sowie Flach- (Hin/Rück) oder Runden-Nummerierung ein.' },
        { name: 'SVG oder 300-DPI-PNG drucken', text: 'Skizziere optional ein Motiv im echten Seitenverhältnis und lade das Druck-SVG oder PNG herunter.' },
      ],
    },
    proseSections: [
      {
        title: 'Warum normales Karopapier beim Stricken verzerrt',
        paragraphs: [
          'Eine typische DK-Maschenprobe (22 Maschen × 30 Reihen auf 10 cm) ergibt ein Seitenverhältnis von etwa 4:3 statt 1:1. Auf quadratischem Karopapier wirken Herzen oder Zöpfe später gestaucht. Pixvael berechnet jedes Kästchen millimetergenau.',
        ],
      },
    ],
    infoCards: [
      { label: 'proportion', title: 'Echte Maschen-Geometrie', body: 'Zeigt automatisch das exakte Zellenmaß in mm und das Maschen-zu-Reihen-Verhältnis.' },
      { label: 'druck', title: '100-%-SVG & 300-DPI-PNG', body: 'Mit 1-Zoll- und 5-cm-Kontrollleiste sowie optionalen 5er-/10er-Hauptlinien.' },
      { label: 'skizze', title: 'Motive vorab testen', body: 'Zeichne Fair-Isle- oder Intarsien-Ideen direkt in der echten Strick-Proportion.' },
    ],
    faqs: [
      { question: 'Druckt das SVG wirklich in Originalgröße?', answer: 'Ja, wenn du beim Drucken „Tatsächliche Größe / 100 %“ wählst, stimmt jedes Millimetermaß exakt.' },
      { question: 'Kann ich zwischen 10 cm und 4 Zoll umschalten?', answer: 'Ja, beide Standards lassen sich oben mit einem Klick wechseln.' },
      { question: 'Was bedeutet Flach (Hin/Rück) bei der Nummerierung?', answer: 'Ungerade Hinreihen stehen rechts (von rechts nach links lesbar), gerade Rückreihen links.' },
      { question: 'Ist die Nutzung kostenlos?', answer: 'Ja, komplett kostenlos und ohne Wasserzeichen.' },
    ],
    faqTitle: 'Häufige Fragen zu Strick-Millimeterpapier',
    webAppName: 'Pixvael Strick-Millimeterpapier-Generator',
    webAppDescription: 'Rechteckiger Strickraster-Generator nach exakter Maschenprobe mit 100-%-SVG und 300-DPI-PNG Export.',
    featureList: ['10 cm & 4 Zoll Maschenproben-Rechner', 'A4, US Letter, A3 & Tabloid Layout', 'Maßstabsgetreuer SVG- & 300-DPI-PNG-Export'],
  },
  '/c2c-crochet-pattern-maker': {
    seoTitle: 'C2C-Häkelmuster-Generator (Corner-to-Corner) — Kostenlos',
    seoDescription:
      'Wandle Fotos oder Skizzen in diagonale C2C-Häkelcharts um. Mit Standard- (Stb) & Mini-C2C (hStb), schriftlicher US/UK-Reihenanleitung, Farbwechsel-Zähler & Garnrechner.',
    breadcrumbName: 'C2C-Häkelmuster',
    heroTitle: 'C2C-Häkelmuster-Generator (Corner-to-Corner)',
    heroDescription:
      'Erstelle diagonale Eck-zu-Eck-Häkelcharts aus Bildern oder Vorlagen inklusive Reihen-Tracker und Wollbedarf.',
    facts: ['Diagonal-Reihen R1 bis Ende', 'Standard C2C & Mini C2C', 'US/UK-Anleitung & Garnrechner'],
    note: DE_PRIVACY_NOTE,
    howTo: {
      name: 'So erstellst du ein C2C-Häkelmuster',
      steps: [
        { name: 'Bild laden oder Motiv wählen', text: 'Lade ein Foto hoch (mit optionalem Dithering) oder starte mit Herz, Berg oder Katze.' },
        { name: 'Rastergröße & C2C-Masche einstellen', text: 'Wähle Untersetzer (12×12) bis große Decke (40×40) sowie Standard- oder Mini-C2C.' },
        { name: 'Diagonal häkeln oder exportieren', text: 'Verfolge jede Diagonalreihe (↗ / ↙) live im Tracker oder lade PNG, TXT und CSV.' },
      ],
    },
    proseSections: [
      {
        title: 'Exakte diagonale RLE-Anleitung ohne Zählfehler',
        paragraphs: [
          'Pixvael liest das Raster automatisch von unten rechts (Reihe 1) diagonal nach oben links und markiert Zu- (ZUN), Wende- (WEND) und Abnahmereihen (ABN) eindeutig.',
        ],
      },
    ],
    infoCards: [
      { label: 'diagonal', title: 'Echte ↗ / ↙ Reihenlogik', body: 'Kein Rätselraten bei der Leserichtung: jede Reihe zeigt Richtungspfeil und exakte Blockzahl.' },
      { label: 'material', title: 'Knäuel & Farbwechsel', body: 'Berechnet automatisch die fertige Deckengröße in cm, Knäuel (170 yd) und Farbwechsel.' },
      { label: 'export', title: 'PNG, TXT-Anleitung & CSV', body: 'Druckbares Diagonal-Diagramm plus komplette schriftliche US- oder UK-Anleitung.' },
    ],
    faqs: [
      { question: 'Wo fange ich beim C2C-Muster an zu häkeln?', answer: 'Immer unten rechts bei Reihe 1 (R1) und arbeitest dich diagonal nach oben links vor.' },
      { question: 'Was ist der Unterschied zwischen Standard und Mini C2C?', answer: 'Standard C2C nutzt Stäbchen (ca. 1,8 cm pro Block), Mini C2C nutzt halbe Stäbchen (ca. 1,3 cm) für feinere Details.' },
      { question: 'Kann ich US- und UK-Häkelbegriffe wechseln?', answer: 'Ja, im linken Menü kannst du jederzeit zwischen US und UK umschalten.' },
      { question: 'Werden meine Bilder hochgeladen?', answer: 'Nein, alles läuft lokal im Browser.' },
    ],
    faqTitle: 'Häufige Fragen zum C2C-Häkeln',
    webAppName: 'Pixvael C2C-Häkelmuster-Generator',
    webAppDescription: 'Kostenloser Corner-to-Corner (C2C) Häkelmuster-Generator mit diagonaler Reihenanleitung, Tracker und Garnrechner.',
    featureList: ['Diagonale C2C-Reihenlogik (ZUN / WEND / ABN)', 'Standard C2C & Mini C2C', 'US/UK-Anleitung & PNG/TXT/CSV Export'],
  },
  '/mosaic-crochet-pattern-maker': {
    seoTitle: 'Mosaikhäkel-Generator (Overlay Mosaic) — X-Symbole & Reihenanleitung',
    seoDescription:
      'Erstelle zweifarbige Overlay-Mosaik-Häkelcharts mit X-Symbolen (vorderes Stäbchen/flo dc), Konfliktprüfung, US/UK-Anleitung und Garnrechner — kostenlos im Browser.',
    breadcrumbName: 'Mosaikhäkeln',
    heroTitle: 'Overlay-Mosaikhäkel-Generator',
    heroDescription:
      'Entwirf zweifarbige Mosaik-Muster mit echten X-Symbolen (ab Reihe 3), automatischer Konfliktvermeidung und Reihen-Tracker.',
    facts: ['Echte Reihe-3+ X-Logik (flo dc)', '2-Farben-Foto-Konverter', 'US/UK-Reihen & Garnrechner'],
    note: DE_PRIVACY_NOTE,
    howTo: {
      name: 'So erstellst du ein Overlay-Mosaikhäkelmuster',
      steps: [
        { name: 'Foto oder Startmotiv laden', text: 'Wähle Raute, Chevron, Herz oder lade ein eigenes Bild für die 2-Farben-Umwandlung.' },
        { name: 'Farbe A / B & Garnstärke festlegen', text: 'Passe die Farben für ungerade (A) und gerade (B) Reihen sowie DK, Worsted oder Bulky an.' },
        { name: 'X-Maschen bearbeiten & häkeln', text: 'Setze oder lösche X-Symbole ab Reihe 3 und folge dem Reihen-Tracker oder lade PNG/TXT/CSV.' },
      ],
    },
    proseSections: [
      {
        title: 'Warum Overlay-Mosaikhäkeln ohne Fadenmitführen klappt',
        paragraphs: [
          'Pro Reihe wird immer nur eine Farbe von rechts nach links gehäkelt. Jedes X steht für ein tiefergestochenes Stäbchen (flo dc) in das vordere Maschenglied zwei Reihen darunter.',
        ],
      },
    ],
    infoCards: [
      { label: 'mosaik-logik', title: 'Echte X-Darstellung ab Reihe 3', body: 'Zeigt sowohl die Reihenfarbe (A/B) als auch das fertige zweifarbige Relief-Ergebnis.' },
      { label: 'foto-import', title: 'Konfliktfreier 2-Farben-Konverter', body: 'Verhindert automatisch ungültige vertikale X-Kollisionen beim Umwandeln von Fotos.' },
      { label: 'anleitung', title: 'US/UK-Text & Garnbedarf', body: 'Inklusive Randmaschen (BS) und geschätzter Knäuelanzahl für DK, Worsted oder Bulky.' },
    ],
    faqs: [
      { question: 'Was bedeutet das X im Mosaik-Chart?', answer: 'Ein X steht für ein Stäbchen in das vordere Maschenglied (US flo dc / UK flo tr) zwei Reihen tiefer, das die Masche der Gegenfarbe verdeckt.' },
      { question: 'Warum starten die X-Maschen erst in Reihe 3?', answer: 'Reihe 1 (Farbe A) und Reihe 2 (Farbe B) bilden die Basis. Erst ab Reihe 3 gibt es zwei Reihen darunter eine Masche derselben Farbe.' },
      { question: 'Was bedeutet BS in der Garnberechnung?', answer: 'BS steht für Border Stitch (Randmasche) am Anfang und Ende jeder Reihe.' },
      { question: 'Ist der Generator kostenlos?', answer: 'Ja, ohne Konto und ohne Wasserzeichen.' },
    ],
    faqTitle: 'Häufige Fragen zum Mosaikhäkeln',
    webAppName: 'Pixvael Mosaikhäkel-Generator',
    webAppDescription: 'Kostenloser Overlay-Mosaikhäkel-Generator in 2 Farben mit X-Symbolen, US/UK-Anleitung und Garnrechner.',
    featureList: ['Zweifarbige Overlay-Mosaik-Logik ab Reihe 3', 'Konfliktfreier Foto-zu-Mosaik-Konverter', 'US/UK-Anleitung & PNG/TXT/CSV Export'],
  },
  '/pony-bead-pattern-generator': {
    seoTitle: 'Pony-Beads-Mustergenerator Kostenlos — 9×6 mm BeadTin Vorlagen',
    seoDescription:
      'Erstelle kostenlose 9×6 mm Pony-Beads-Muster für Anhänger, Kandi-Armbänder und Wandbilder. Fotos umwandeln, Namen schreiben, BeadTin-Beutel berechnen & PNG/CSV ohne Wasserzeichen laden.',
    breadcrumbName: 'Pony-Beads-Muster',
    heroTitle: 'Pony-Beads-Mustergenerator (9×6 mm)',
    heroDescription:
      'Entwirf 9×6 mm Pony-Beads-Anhänger, Armbänder und Perlenbilder direkt im Browser. Wandle Fotos in 24 BeadTin-Farben um, berechne 500er-Beutel und Elastikband und exportiere druckbare PNG-Vorlagen ohne Wasserzeichen.',
    facts: ['24 BeadTin 9×6mm Farben', 'Gerades & Brick-Raster', 'kostenlos · ohne Wasserzeichen'],
    note: DE_PRIVACY_NOTE,
    howTo: {
      name: 'So erstellst du ein 9×6 mm Pony-Beads-Muster',
      steps: [
        { name: 'Vorlagen, Wort oder Foto wählen', text: 'Starte mit 4 Motiven, gib einen Namen ein oder lade ein eigenes JPG/PNG/WebP-Foto hoch.' },
        { name: 'Gerades Raster oder Brick-Versetzung wählen', text: 'Nutze das gerade Raster für Anhänger und Wandbilder oder Brick für ineinandergreifende Armbänder.' },
        { name: 'Mit 24 BeadTin-Farben malen', text: 'Klicke einzelne Perlen an, aktiviere L/R-Symmetrie und nutze die aktive Reihen-Führung.' },
        { name: 'PNG-Vorlage & BeadTin-CSV exportieren', text: 'Lade die druckbare Grafik mit 1-Zoll-Referenzbalken und die 500er-Beutel-Einkaufsliste kostenlos herunter.' },
      ],
    },
    proseSections: [
      {
        title: 'Echte 9×6 mm Perlenproportionen statt quadratischer Pixel',
        paragraphs: [
          'Standard-Pony-Beads messen 9 mm im Durchmesser und 6 mm entlang der Fädelachse. Auf einem quadratischen Pixelraster werden Herzen und Buchstaben beim Auffädeln verzerrt.',
          'Pixvael rendert das echte 6×9-mm-Seitenverhältnis (2:3), unterstützt gerades sowie versetztes Brick-Raster und berechnet die benötigte Elastikbandlänge automatisch.',
        ],
      },
    ],
    infoCards: [
      { label: 'beadtin-palette', title: '24 Opaque-, Neon- & Pastellfarben', body: 'Fotos automatisch auf die gewünschten Maximalfarben reduzieren und exakte Perlenmengen ablesen.' },
      { label: 'fädelhilfe', title: 'Aktive Reihen-Führung', body: 'Hebt die aktuelle Reihe farbig hervor und zeigt die Perlenfolge von links nach rechts.' },
      { label: 'druckfertig', title: 'PNG mit 1-Zoll-Skala & CSV', body: 'Komplett im Browser ohne Anmeldung und ohne Wasserzeichen.' },
    ],
    faqs: [
      { question: 'Wann wähle ich Gerades Raster vs. Brick-Versetzung?', answer: 'Gerades Raster eignet sich für Anhänger und gerade Wandbilder, Brick-Versetzung für flache Armbänder mit versetzten Reihen.' },
      { question: 'Werden meine Fotos hochgeladen oder mit Wasserzeichen versehen?', answer: 'Nein. Alles läuft lokal im Browser, und alle PNG/CSV-Exporte sind zu 100 % wasserzeichenfrei.' },
      { question: 'Kann ich ein Foto oder Logo in Pony Beads umwandeln?', answer: 'Ja. Im Foto-Modus kannst du JPG/PNG/WebP hochladen und die maximale Anzahl an BeadTin-Farben im echten 9×6-mm-Format begrenzen.' },
      { question: 'Wie berechnet Pixvael die 500er-Beutel und das Elastikband?', answer: 'Jede BeadTin-Farbe wird exakt gezählt, in Standard-500er-Beutel umgerechnet und mit dem nötigen 0,8–1,0 mm Elastikband samt Knotenreserve angezeigt.' },
    ],
    faqTitle: 'Häufige Fragen zum Pony-Beads-Generator',
    webAppName: 'Pixvael Pony-Beads-Mustergenerator',
    webAppDescription: 'Kostenloser Browser-Generator für 9×6 mm Pony-Beads-Muster mit BeadTin-Farbpalette und PNG/CSV-Export.',
    featureList: ['Echtes 9×6 mm Seitenverhältnis', 'Gerades Raster & Brick-Modus', 'Foto-Konverter, Textmodus & 500er-Beutel-Rechner'],
  },
  '/kandi-pattern-maker': {
    seoTitle: 'Kandi-Perlen-Generator (Peyote & Multi-Stitch) — 9×6 mm Pony Beads',
    seoDescription:
      'Erstelle Kandi-Cuffs und Perlenarmbänder im Peyote- oder Multi-Stitch-Muster für 9×6 mm Pony Beads. Mit Handgelenk-Rechner, Schritt-für-Schritt-Anleitung & PNG/CSV.',
    breadcrumbName: 'Kandi-Muster',
    heroTitle: 'Kandi-Perlen-Muster-Generator',
    heroDescription:
      'Entwirf gerade und ungerade Peyote- sowie Multi-Stitch-Cuffs für 9×6-mm-Pony-Beads mit exakter Perlenliste.',
    facts: ['Peyote & Multi-Stitch Raster', '9×6 mm Pony-Bead-Maße', 'Handgelenk- & Perlenrechner'],
    note: DE_PRIVACY_NOTE,
    howTo: {
      name: 'So erstellst du ein Kandi-Muster',
      steps: [
        { name: 'Stichart & Breite wählen', text: 'Wähle Peyote (gerade/ungerade) oder Multi-Stitch und passe den Umfang an dein Handgelenk an.' },
        { name: 'Muster zeichnen oder Foto laden', text: 'Male direkt in die versetzten Perlen oder konvertiere ein Motiv in leuchtende Kandi-Farben.' },
        { name: 'PNG & Einkaufsliste speichern', text: 'Lade das Druckraster und die Perlenanzahl pro Farbe herunter.' },
      ],
    },
    proseSections: [
      {
        title: 'Versatzraster exakt für 9×6-mm-Pony-Beads',
        paragraphs: [
          'Anders als quadratische Bügelperlen sitzen Pony Beads bei Peyote-Cuffs seitlich versetzt. Pixvael berechnet Umfang und Perlenzahl passend zur 9×6-mm-Geometrie.',
        ],
      },
    ],
    infoCards: [
      { label: 'sticharten', title: 'Peyote & Multi-Stitch', body: 'Unterstützt versetzte Peyote-Runden und klassische Multi-Stitch-Cuffs.' },
      { label: 'passform', title: 'Handgelenk-Umfang', body: 'Sieh sofort die geschätzte Armbandlänge in Zentimetern und Zoll.' },
      { label: 'export', title: 'PNG-Chart & Perlenliste', body: 'Druckbare Vorlage plus exakte Stückzahl je Pony-Bead-Farbe.' },
    ],
    faqs: [
      { question: 'Welche Perlengröße wird berechnet?', answer: 'Standard-Pony-Beads mit 9 mm Durchmesser und 6 mm Höhe.' },
      { question: 'Kann ich Multi-Stitch-Cuffs entwerfen?', answer: 'Ja, wähle einfach zwischen Peyote und Multi-Stitch im Generator.' },
      { question: 'Funktioniert der Generator ohne Anmeldung?', answer: 'Ja, komplett kostenlos und lokal im Browser.' },
      { question: 'Kann ich die Vorlage ausdrucken?', answer: 'Ja, lade jederzeit ein klares PNG ohne Wasserzeichen herunter.' },
    ],
    faqTitle: 'Häufige Fragen zu Kandi-Mustern',
    webAppName: 'Pixvael Kandi-Perlen-Generator',
    webAppDescription: 'Kostenloser Kandi-Armband- & Cuff-Generator (Peyote & Multi-Stitch) für 9×6 mm Pony Beads.',
    featureList: ['Peyote- & Multi-Stitch-Versatzraster', '9×6 mm Handgelenk-Rechner', 'PNG-Export & Perlenzählung'],
  },
  '/filet-crochet-pattern-maker': {
    seoTitle: 'Filethäkel-Muster-Generator — Namen, Fotos & Luftmaschen-Rechner',
    seoDescription:
      'Erstelle Filethäkel-Muster aus Namen, Silhouetten oder Fotos. Mit 3-Stb & 4-Stb-Netz, automatischem Luftmaschen-Anschlag, Reihen-Tracker und PNG/TXT-Export.',
    breadcrumbName: 'Filethäkel-Muster',
    heroTitle: 'Filethäkel-Muster-Generator',
    heroDescription:
      'Verwandle Namen, Herzen oder Silhouetten in klassische Filetnetz-Charts mit 3-Stäbchen- oder 4-Stäbchen-Kästchen.',
    facts: ['Name/Text, Foto & Vorlagen', '3-Stb & 4-Stb Filetnetz', 'Reihen-Tracker & PNG/TXT'],
    note: DE_PRIVACY_NOTE,
    howTo: {
      name: 'So erstellst du ein Filethäkel-Muster',
      steps: [
        { name: 'Namen tippen, Foto laden oder Vorlage wählen', text: 'Schreibe ein Wort (A–Z, 0–9, <3) oder wandle eine Silhouette automatisch in gefüllte/offene Kästchen um.' },
        { name: '3-Stb oder 4-Stb Netz wählen', text: 'Nutze 3-Stb (2×B + 1 Lm) für klare Schriftzüge oder 4-Stb (3×B + 1 Lm) für luftige Spitze.' },
        { name: 'Reihe für Reihe häkeln', text: 'Folge dem Live-Tracker für Hin- (←) und Rückreihen (→) oder lade PNG und TXT herunter.' },
      ],
    },
    proseSections: [
      {
        title: 'Exakte Luftmaschen-Berechnung für 3-Stb- und 4-Stb-Filet',
        paragraphs: [
          'Pixvael berechnet den exakten Luftmaschenanschlag, die Gesamtzahl der Stäbchen sowie die ungefähre Garnlänge für Häkelgarn Nr. 10.',
        ],
      },
    ],
    infoCards: [
      { label: 'alphabet', title: 'Eingebautes Filet-Alphabet', body: 'Ideal für Namensdeckchen, Lesezeichen und Wandbehänge mit optionalem Rahmen.' },
      { label: 'netz-typen', title: '3-Stb & 4-Stb umschaltbar', body: 'Vergleiche sofort Anschlag-Luftmaschen und fertige Breite in Zentimetern.' },
      { label: 'tracker', title: 'Hin- & Rückreihen-Anleitung', body: 'Klicke jede Reihe an, um sie beim Häkeln direkt im Diagramm hervorzuheben.' },
    ],
    faqs: [
      { question: 'Was ist der Unterschied zwischen 3-Stb- und 4-Stb-Filethäkeln?', answer: 'Beim 3-Stb-Netz teilt sich jedes Kästchen einen Seitenpfeiler (Anschlag = 2×Breite + 1). Beim 4-Stb-Netz ist jedes Kästchen 3 Maschen breit (Anschlag = 3×Breite + 1) und wirkt luftiger.' },
      { question: 'Kann ich ein eigenes Logo oder Foto umwandeln?', answer: 'Ja, im Foto-Tab hilft ein automatischer Schwellenwert (Otsu) für klare Kontraste.' },
      { question: 'Wie exportiere ich die Anleitung?', answer: 'Du kannst ein druckbares PNG, eine TXT-Reihenanleitung herunterladen oder die Zeilen direkt kopieren.' },
      { question: 'Werden meine Daten gespeichert?', answer: 'Nein, alles läuft vollständig lokal in deinem Browser.' },
    ],
    faqTitle: 'Häufige Fragen zum Filethäkeln',
    webAppName: 'Pixvael Filethäkel-Muster-Generator',
    webAppDescription: 'Kostenloser Filethäkel-Generator für Namen, Fotos und Silhouetten mit 3-Stb/4-Stb-Netz und Reihenanleitung.',
    featureList: ['Name/Text, Foto & 4 Startvorlagen', '3-Stb & 4-Stb Anschlag-Rechner', 'Reihen-Tracker & PNG/TXT-Export'],
  },
  '/cross-stitch-font-generator': {
    seoTitle: 'Kreuzstich-Schriftgenerator — 4 Schriften, DMC-Farben & Aida-Rechner',
    seoDescription:
      'Erstelle eigene Kreuzstich-Schriftzüge mit 4 Schriften (Serif, Kursiv, Block, Mini), 24 DMC-Garnfarben, Zierrahmen, Aida-Stoffrechner (11ct–22ct) und PNG/CSV-Export.',
    breadcrumbName: 'Kreuzstich-Schrift',
    heroTitle: 'Kreuzstich-Schriftgenerator',
    heroDescription:
      'Gestalte mehrzeilige Sprüche, Namen und Monogramme mit echten DMC-Stickgarnfarben und exakter Aida-Größenberechnung.',
    facts: ['4 Kreuzstich-Schriften', '24 DMC-Farben + Symbole', 'Aida 11ct–22ct Rechner'],
    note: DE_PRIVACY_NOTE,
    howTo: {
      name: 'So erstellst du ein Kreuzstich-Textmuster',
      steps: [
        { name: 'Text eingeben & Schrift wählen', text: 'Tippe deinen Wunschtext ein und wähle zwischen Klassik-Serif, Schreibschrift, Block oder Mini.' },
        { name: 'Rahmen, DMC-Farbe & Aida einstellen', text: 'Wähle einen Zierrahmen, DMC-Garnfarben und deine Stofffeinheit (11ct bis 22ct Aida).' },
        { name: 'PNG & DMC-Garnliste herunterladen', text: 'Exportiere das druckbare 10×10-Zählmuster als PNG und die DMC-Dockenliste als CSV.' },
      ],
    },
    proseSections: [
      {
        title: 'Inklusive Stoffzuschnitt (+7,6 cm) und 8m-Docken-Rechner',
        paragraphs: [
          'Pixvael berechnet neben den exakten Stickmaßen sofort die empfohlene Zuschnittgröße mit je 3 Zoll (7,6 cm) Rand zum Einspannen und die benötigten DMC-Docken.',
        ],
      },
    ],
    infoCards: [
      { label: 'schriften', title: '4 pixelgenaue Alphabete', body: 'Serif (7 Kr.), Kursiv (9 Kr.), Block (7 Kr.) und Mini-Tag (5 Kr.) für schmale Lesezeichen.' },
      { label: 'dmc-garn', title: '24 echte DMC-Töne', body: 'Inklusive Symbolen, Stichzahl, geschätztem Meterverbrauch und 8m-Docken.' },
      { label: 'bearbeitung', title: 'Einzelne Kreuze nachbessern', body: 'Klicke direkt ins 10×10-Raster, um Punkte oder kleine Herzen zu ergänzen.' },
    ],
    faqs: [
      { question: 'Welche Aida-Stofffeinheiten werden unterstützt?', answer: '11ct, 14ct, 16ct, 18ct und 22ct Hardanger/Aida.' },
      { question: 'Wie viel Rand rechnet der Stoffzuschnitt ein?', answer: 'Standardmäßig +3 Zoll (+7,6 cm) rundherum für Stickrahmen und Einrahmung.' },
      { question: 'Kann ich mehrere Zeilen und Herzen kombinieren?', answer: 'Ja, das Textfeld unterstützt Zeilenumbrüche sowie ♥ und gängige Sonderzeichen.' },
      { question: 'Ist der PNG-Download ohne Wasserzeichen?', answer: 'Ja, komplett kostenlos und ohne Wasserzeichen.' },
    ],
    faqTitle: 'Häufige Fragen zum Kreuzstich-Schriftgenerator',
    webAppName: 'Pixvael Kreuzstich-Schriftgenerator',
    webAppDescription: 'Kostenloser Kreuzstich-Alphabet-Generator mit 4 Schriften, 24 DMC-Farben, Aida-Rechner und PNG/CSV-Export.',
    featureList: ['4 Kreuzstich-Schriften & 4 Zierrahmen', '24 DMC-Farben & 8m-Docken-Rechner', 'Aida 11ct–22ct & PNG/CSV-Export'],
  },
  '/spreadsheet-pixel-art': {
    seoTitle: 'Tabellen-Pixel-Art (.xlsx) — Excel & Google Sheets Malen nach Zahlen',
    seoDescription:
      'Erstelle Pixel-Art-Arbeitsmappen (.xlsx) für Excel und Google Sheets. Mit bedingter Formatierung (Malen nach Zahlen / Mystery Reveal), Schülerraster und Farbschlüssel.',
    breadcrumbName: 'Tabellen-Pixel-Art',
    heroTitle: 'Excel- & Google-Sheets-Pixel-Art-Generator',
    heroDescription:
      'Wandle Bilder in fertige .xlsx-Arbeitsmappen mit quadratischen Zellen und echten Malen-nach-Zahlen-Regeln um.',
    facts: ['Echte .xlsx bedingte Formatierung', '3-Tab-Unterrichtsmappe', 'PNG & Zahlen-CSV inklusive'],
    note: DE_PRIVACY_NOTE,
    howTo: {
      name: 'So erstellst du Pixel Art für Excel oder Google Sheets',
      steps: [
        { name: 'Bild hochladen oder Beispiel wählen', text: 'Nutze ein eigenes Bild oder eines der 3 Unterrichtsbeispiele (Apfel, Rakete, Smiley).' },
        { name: 'Spaltenanzahl & Farben festlegen', text: 'Wähle z. B. 20 bis 56 Spalten und 3 bis 16 Palettenfarben.' },
        { name: 'Arbeitsmappe (.xlsx) herunterladen', text: 'Wähle zwischen „Malen nach Zahlen“ (3 Tabs inkl. leerem Schülerraster) oder direkt gefärbten Zellen.' },
      ],
    },
    proseSections: [
      {
        title: 'Perfekt für Unterricht, Mystery-Reveal-Aufgaben und Pixel-Übungen',
        paragraphs: [
          'Im Malen-nach-Zahlen-Modus enthält die .xlsx-Datei echte Regeln zur bedingten Formatierung: Sobald Lernende die passende Zahl eintippen, färbt sich die Zelle automatisch.',
        ],
      },
    ],
    infoCards: [
      { label: 'unterricht', title: 'Malen-nach-Zahlen mit Mystery Reveal', body: 'Inklusive leerem Schülerraster, Lösungsansicht und Farbschlüssel in einer .xlsx-Datei.' },
      { label: 'kompatibel', title: 'Excel & Google Sheets', body: 'Standardkonforme .xlsx-Datei ohne Makros — funktioniert auf Windows, Mac, Chromebook und iPad.' },
      { label: 'editor', title: 'Kanten vor Export glätten', body: 'Korrigiere einzelne Zellen direkt in der Live-Vorschau vor dem Download.' },
    ],
    faqs: [
      { question: 'Funktionieren die Farben in Google Sheets und Excel?', answer: 'Ja, die generierte .xlsx-Datei nutzt Standard-Formatierungsregeln ohne VBA-Makros und läuft in beiden Programmen.' },
      { question: 'Was bedeutet „Zahlen nach dem Ausmalen ausblenden“?', answer: 'Bei passender Zahl wird die Textfarbe der Hintergrundfarbe angeglichen, sodass das Bild sauber sichtbar wird.' },
      { question: 'Kann ich das Zahlenraster auch als CSV kopieren?', answer: 'Ja, mit „Zahlen-CSV kopieren“ kannst du die Zahlenmatrix direkt einfügen.' },
      { question: 'Kostet der Export etwas?', answer: 'Nein, komplett kostenlos und ohne Wasserzeichen.' },
    ],
    faqTitle: 'Häufige Fragen zu Tabellen-Pixel-Art',
    webAppName: 'Pixvael Tabellen-Pixel-Art-Generator',
    webAppDescription: 'Kostenloser Excel- & Google-Sheets-Pixel-Art-Generator (.xlsx) mit Malen-nach-Zahlen und bedingter Formatierung.',
    featureList: ['Echte .xlsx-Regeln zur bedingten Formatierung', '3-Tab-Malen-nach-Zahlen-Mappe', 'Direkte Zellbearbeitung & Zahlen-CSV'],
  },
};
