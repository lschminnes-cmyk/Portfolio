export type ProjectImage = { src: string; alt: string; width: number; height: number }
export type ProjectFile = { label: string; href: string; type: 'pdf' | 'other' }
export type Project = {
  id: string
  title: string
  description: string
  details: string[]
  category: string
  thumbnail: string
  thumbFit?: 'cover' | 'contain'
  images: ProjectImage[]
  files: ProjectFile[]
  tools: string[]
  date: string
}

const img = (id: string, name: string, alt: string, width: number, height: number): ProjectImage => ({
  src: `/projects/${id}/${name}.webp`, alt, width, height,
})
const thumb = (id: string) => `/projects/${id}/thumb.webp`
const pdf = (id: string, label: string): ProjectFile => ({ label, href: `/files/${id}.pdf`, type: 'pdf' })

// Neues Projekt = ein weiterer Eintrag in diesem Array (Bilder in /public/projects/<id>/).
// Werkzeuge und Zeiträume sind Platzhalter und bitte zu prüfen.
export const projects: Project[] = [
  {
    id: 'aroma-magazin',
    title: 'NOVA Studio – Magazin',
    description: 'Achtseitiges Magazin über Lavendel und Gestaltungssysteme.',
    details: [
      'Im Rahmen eines InDesign-Abschlussprojekts gestaltete ich das komplette Layout eines 8-seitigen Magazins.',
      'Der Inhalt war vorgegeben, Konzept, Raster, Typografie, Farbwelt und Bildbehandlung lag in meiner Verantwortung.',

      'Ziel war ein ruhiges, klar strukturiertes System, das die Inhalte (Pflanzenbeobachtung, Material und Gestaltung am Beispiel Lavendel) sichtbar macht, ohne dekorativ zu wirken.',
      'Aus Beobachtungen von Rhythmus, Maß und Material entwickelte ich ein flexibles, aber diszipliniertes Gestaltungssystem mit konsequenter Typografie-Hierarchie, zurückhaltender Farbpalette und gezieltem Weißraum.',

      'Umgesetzt in Adobe InDesign mit Formatvorlagen, Musterseiten und Farbfeldern. Das Ergebnis ist ein orientierendes, erweiterbares Magazinlayout, das System und Variation in Balance hält.',
    ],
    category: 'Layout-Design',
    thumbnail: thumb('aroma-magazin'),
    images: [
      img('aroma-magazin', 'seite-1', 'Titelseite des Magazins mit Lavendelzweigen, brauner Glasflasche und Keramikschale auf beigem Stein', 1069, 1500),
      img('aroma-magazin', 'seite-2', 'Seite 2: Editorial „Genau hinsehen“ mit Inhaltsverzeichnis in drei Spalten', 1069, 1500),
      img('aroma-magazin', 'seite-3', 'Seite 3: Pflanzenporträt Lavendel mit Landschaftsfoto und dreispaltigem Text', 1069, 1500),
      img('aroma-magazin', 'seite-4', 'Seite 4: Fortsetzung mit Duftöl-Flaschen, Zitat und Infokasten', 1069, 1500),
      img('aroma-magazin', 'seite-5', 'Seite 5: „Pflanzen im Blick“ mit drei Bildmotiven von Weite, Nähe und Kontrast', 1069, 1500),
      img('aroma-magazin', 'seite-6', 'Seite 6: „Design und Praxis“ mit Farbmustern und Lavendel', 1069, 1500),
      img('aroma-magazin', 'seite-7', 'Seite 7: Rituale, Gestaltungssysteme und fünf nummerierte Fragen', 1069, 1500),
      img('aroma-magazin', 'seite-8', 'Rückseite mit dem Leitsatz „Natürlich denken. Klar gestalten.“', 1069, 1500),
    ],
    files: [pdf('aroma-magazin', 'Magazin als PDF')],
    tools: ['InDesign'],
    date: '2026',
  },
  {
    id: 'neon-drift',
    title: 'Launch-Plakat „Neon Drift“',
    description: 'A2-Plakat für ein fiktives Rennspiel im Synthwave-Stil.',
    details: [
      'Für die fiktive Spielefirma moonbyte gestaltete ich ein Plakat im Neon- und Synthwave-Stil. Die zentrale Herausforderung lag in der Druckvorbereitung: Die Farben sollten möglichst die Strahlkraft des RGB-Modus behalten, gleichzeitig durfte der Gesamtfarbauftrag 300 % nicht überschreiten.',
      'Das Motiv wurde für den CMYK-Druck optimiert und auf den Standard PSO Coated v3 ausgelegt. Als Bedruckstoff wählte ich gestrichenes, glänzendes Papier, um die Leuchtkraft der Neonfarben weitestgehend zu erhalten. Das Ergebnis ist ein druckfähiges Plakat, das visuelle Wirkung und technische Anforderungen in Einklang bringt.',
    ],
    category: 'Plakat & Print',
    thumbnail: thumb('neon-drift'),
    images: [img('neon-drift', 'seite-1', 'Plakat „Neon Drift“: pinker Sportwagen auf leuchtender Neon-Straße vor Sonnenuntergang, Starttermin 12. März 2027', 1210, 1700)],
    files: [pdf('neon-drift', 'Plakat als PDF (A2, CMYK)')],
    tools: ['InDesign', 'Photoshop'],
    date: '2026',
  },
  {
  id: 'monochrom-illustrationen',
  title: 'Monochromatische Illustrationen',
  description: 'Digitale Porträts und Charakterstudien in limitierter Farbigkeit.',
  details: [
    'Serie digitaler Charakterillustrationen mit klarer Linienführung und reduzierter Farbpalette. Jedes Motiv arbeitet mit einer dominanten Farbe und fließenden Hintergrundformen, die dem Portrait Tiefe und Bewegung geben.',
    'Umgesetzt in Procreate / digitaler Zeichensoftware mit Fokus auf saubere Konturen, Flächen und stimmungsvolle Farbgebung.'
  ],
  category: 'Illustration',
  thumbnail: thumb('monochrom-illustrationen'),
      thumbFit: 'cover',
  images: [
    img('monochrom-illustrationen', 'Caleb', 'Charakterporträt in Violetttönen', 1600, 1600),
    img('monochrom-illustrationen', 'Christian', 'Charakterporträt mit Brille in Blautönen', 1600, 1600),
    img('monochrom-illustrationen', 'Nina', 'Charakterporträt in Rottönen', 1600, 1600),
    img('monochrom-illustrationen', 'Lisa', 'Charakterporträt mit pinkem Haar', 1600, 1600),
    img('monochrom-illustrationen', 'Wade', 'Charakterporträt in Grüntönen', 1600, 1600),
    img('monochrom-illustrationen', 'Sportwagen', 'Fahrzeugillustration Jackal Racing', 1600, 1600),
  ],
  files: [],
  tools: ['Procreate'],
  date: '2026',
},
  {
    id: 'stillraum',
    title: 'STILLRAUM – Gutscheine',
    description: 'Gutschein-Serie für ein Wellnessstudio.',
    details: [
      'Für das fiktive Wellnessstudio STILLRAUM gestaltete ich drei Gutscheine (Wertgutschein, Aromaölmassage und Private Yogastunde). Texte und Bildmaterial waren vorgegeben. Layout, Typografie, Farbkonzept und die visuelle Haltung entwickelte ich eigenständig.',
      'Ziel war ein ruhiges, hochwertiges Erscheinungsbild, das die Markenwerte „Zeit für Ruhe. Raum für neue Kraft.“ spürbar macht. Mit einer zurückhaltenden Farbpalette, klarer Hierarchie und viel Weißraum entstand eine einheitliche Serie, die seriös und einladend zugleich wirkt und sich leicht auf weitere Angebote erweitern lässt.',
    ],
    category: 'Layout-Design',
    thumbnail: thumb('stillraum'),
    thumbFit: 'contain',
    images: [
      img('stillraum', 'seite-1', 'Gutschein: 50 € Wertgutschein mit Handtüchern, Ölflasche und Eukalyptus', 1500, 1065),
      img('stillraum', 'seite-2', 'Gutschein: 45 Minuten Aromaölmassage mit Foto einer Handmassage', 1500, 1065),
      img('stillraum', 'seite-3', 'Gutschein: 60 Minuten private Yogastunde mit Foto einer Yoga-Übung', 1500, 1065),
    ],
    files: [pdf('stillraum', 'Gutscheine als PDF')],
    tools: ['InDesign'],
    date: '2026',
  },
  {
  id: 'illustrationen',
  title: 'Illustrationen',
  description: 'Digitale Character-Illustrationen und Portraits.',
  details: [
    'Eine Auswahl aktueller digitaler Illustrationen – von realistischen Portraits über stylisierte Character Designs bis hin zu expressiven Anime-/Manga-inspirierten Arbeiten.',
    'Fokus lag jeweils auf Ausdruck, Lichtführung und klarer Formensprache. Die Arbeiten entstanden als persönliche Studien und Character-Explorationen.',
  ],
  category: 'Illustration',
  thumbnail: thumb('illustrationen'),
  thumbFit: 'cover',
  images: [
    img('illustrationen', 'Oma Edith', 'Realistisches Portrait einer älteren Frau mit grauem Dutt', 846, 1200),
    img('illustrationen', 'kKitsune', 'Kitsune-Character Design mit Brille und Perlenkette', 2048, 2048),
    img('illustrationen', 'Nanami', 'Character Study in drei Varianten – blonder Mann mit und ohne Brille', 900, 1200),
    img('illustrationen', 'Sukuna', 'Expressives Character Portrait mit Gesichtsmarkierungen', 2048, 2048),
    img('illustrationen', 'Geto', 'Dunkles Character Portrait mit langen schwarzen Haaren und Piercings', 2186, 2680),
  ],
  files: [],
  tools: ['Procreate'],
  date: '2025–2026',
},
  {
    id: 'kaffeewerk',
    title: 'KaffeeWerk – Visitenkarte',
    description: 'Zweiseitige Visitenkarte für ein Café.',
    details: [
      'Für das fiktive Café Kaffeewerk gestaltete ich eine Visitenkarte. Ziel war ein ruhiges, markenstarkes Erscheinungsbild, das die Liebe zum Kaffee spürbar macht, ohne laut zu wirken.',
      'Das Design setzt auf eine warme, erdige Farbpalette und klare Typografie. Vorder- und Rückseite bilden eine klare Hierarchie: Das Logo mit Claim steht im Fokus, die Kontaktdaten sind zurückhaltend und gut lesbar angeordnet. Das Ergebnis ist eine reduzierte, hochwertige Visitenkarte mit klarer Haltung.',
    ],
    category: 'Logo & Branding',
    thumbnail: thumb('kaffeewerk'),
    images: [
      img('kaffeewerk', 'seite-1', 'Visitenkarte Vorderseite: gebogener Schriftzug KaffeeWerk über einer Kaffeetasse auf rosé-braunem Grund', 871, 1300),
      img('kaffeewerk', 'seite-2', 'Visitenkarte Rückseite mit Kontaktangaben und dem Satz „wir lieben Kaffee“', 871, 1300),
    ],
    files: [pdf('kaffeewerk', 'Visitenkarte als PDF')],
    tools: ['Illustrator'],
    date: '2026',
  },
  {
    id: 'titanik-tour',
    title: 'Logo „Titanik Tour“',
    description: 'Logo für einen Anbieter von Schiffstouren.',
    details: [
      'Für die fiktive Marke Titanik Tour entwickelte ich ein Logo in Adobe Illustrator nach klarer gestalterischer Vorgabe. Ziel war ein reduziertes, gut skalierbares Zeichen, das Boot, Wasser und Berglandschaft klar und unverwechselbar darstellt.',
      'Das Logo setzt auf klare Linien, flächige Formen und eine zurückhaltende Farbigkeit. Die Wortmarke wurde so integriert, dass sie mit dem Bildzeichen eine Einheit bildet und in verschiedenen Größen sowie Anwendungen lesbar und wiedererkennbar bleibt.',
    ],
    category: 'Logo & Branding',
    thumbnail: thumb('titanik-tour'),
    thumbFit: 'contain',
    images: [img('titanik-tour', 'seite-1', 'Logo Titanik Tour: weißes Schiff mit schwarzer Kontur auf Wellen vor grauen Bergen', 1521, 1143)],
    files: [pdf('titanik-tour', 'Logo als PDF')],
    tools: ['Illustrator'],
    date: '2026',
  },
    {
    id: 'football-cards',
    title: 'Football-Sammelkarten',
    description: 'Sieben Spielerkarten mit einheitlichem Layout.',
    details: [
      'Bei diesem Projekt stand die Integration einer Datenbank in ein professionelles Kartendesign im Mittelpunkt.',
      'Die Grafiken und Spielerinformationen waren vorgegeben. Meine Aufgabe war es, die Daten als CSV-Datei strukturiert anzulegen und über die Datenzusammenführung in InDesign in ein einheitliches Layout zu überführen.',
      'Ich entwickelte ein klares Kartensystem, in dem Name, Position, Alter, Größe, Gewicht und Spielernummer automatisch und konsistent platziert werden. Das Ergebnis ist ein skalierbares Layout, das bei Datenänderungen oder Erweiterung der Spieleranzahl schnell aktualisiert werden kann – und die Verbindung von strukturierter Information und visueller Gestaltung zeigt.',
    ],
    category: 'Datenverarbeitung',
    thumbnail: thumb('football-cards'),
    images: [
      ['1', 'Peter Christ, Cornerback'], ['2', 'Hunter Miller, Cornerback'], ['3', 'Thomas Reilly, Linebacker'],
      ['4', 'Michael Konstantin, Linebacker'], ['5', 'Andreas Floriani, Running Back'], ['6', 'Karl Levin, Wide Receiver'],
      ['7', 'Greg Louis, Wide Receiver'],
    ].map(([n, who]) => img('football-cards', `seite-${n}`, `Sammelkarte Nr. ${n}: ${who}, auf grünem Hintergrund mit Rasen-Textur`, 916, 1300)),
    files: [pdf('football-cards', 'Alle Karten als PDF')],
    tools: ['InDesign'],
    date: '2026',
  },
  {
    id: 'scream-sticker',
    title: 'Scream-Sticker',
    description: 'Von der Bleistiftskizze zur fertigen Vektorgrafik.',
    details: [
      'Für dieses Projekt entwickelte ich ein freies Badge-Motiv von der ersten Skizze bis zur finalen Vektorgrafik. Ausgangspunkt waren handgezeichnete Entwürfe, in denen ich verschiedene Richtungen (Gaming und Horror) erkundete. Daraus entstand das Konzept „Scream auf Süß“ – eine spielerische Verbindung aus klassischem Horror und softem, poppigem Stil.',
      'In Adobe Illustrator setzte ich das Motiv mit gezieltem Einsatz von Pfaden, Verläufen, doppelten Konturen und Objektformaten um. Das Ergebnis ist ein klar aufgebautes, gut skalierbares Badge mit starker Wiedererkennbarkeit und technisch sauberer Umsetzung.',
    ],
    category: 'Illustration',
    thumbnail: thumb('scream-sticker'),
    thumbFit: 'cover',
    images: [
      img('scream-sticker', '1-skizzen', 'Fünf Bleistiftskizzen von Sticker-Ideen zu den Themen Gaming und Horror', 1600, 900),
      img('scream-sticker', '2-konzept', 'Ausgearbeitete Bleistiftzeichnung: Messer mit Schriftzug SCREAM vor einem Kreis mit Maske und Telefon', 900, 1600),
      img('scream-sticker', '3-final', 'Finale Vektorgrafik: rosa Messer mit Schriftzug SCREAM, weiße Geistermaske und Telefon in einem Kreis', 1600, 1600),
    ],
    files: [],
    tools: ['Illustrator'],
    date: '2026',
  },
  {
    id: 'urban-cup',
    title: 'Moodboard „Umweltfreundlicher Becher“',
    description: 'Moodboard für eine Agentur mit Fokus auf Mehrwegbecher.',
    details: [
      'Für das fiktive Produkt „Urban Cup“ (Mehrzweckbecher) erstellte ich ein Moodboard zur visuellen Positionierung. Farben, Schriftart (Agency FB) und Bildauswahl entwickelte ich eigenständig.',
      'Das Board definiert die Markenwerte nachhaltig, urban und unkompliziert. Eine erdige Farbpalette aus Salbeigrün, Beige und Terrakotta in Kombination mit klarer Typografie und alltagsnahen Bildmotiven schafft eine ruhige, moderne und glaubwürdige Haltung für ein nachhaltiges Produkt im urbanen Kontext.',
    ],
    category: 'Konzept',
    thumbnail: thumb('urban-cup'),
    images: [img('urban-cup', 'bild', 'Moodboard mit Farbpalette in Salbei, Sand und Kupfer sowie Fotos von Mehrwegbechern, begrünten Gebäuden und einer Zeitung auf Asphalt', 1131, 1600)],
    files: [],
    tools: ['Photoshop'],
    date: '2026',
  },
  {
    id: 'freisteller-portraet',
    title: 'Freisteller und Farbwechsel',
    description: 'Bildbearbeitung mit Photoshop.',
    details: [
      'In diesem Projekt lag der Fokus auf präzisem Freistellen und der anschließenden Bildbearbeitung. Bei einem Porträt mit lockigem Haar schnitt ich die Person sauber aus, setzte sie in einen neuen Hintergrund und färbte das Top um. Bei einer Katze mit detailliertem Fell erfolgte die Freistellung besonders sorgfältig; die Schnurrhaare wurden manuell nachgezeichnet und das Motiv auf einen neutralen blauen Hintergrund gesetzt.',
      'Die Aufgabe trainierte den genauen Umgang mit Auswahlwerkzeugen, Kantenverfeinerung und gezielter Nachbearbeitung für realistische und saubere Ergebnisse.',
    ],
    category: 'Bildbearbeitung',
    thumbnail: thumb('freisteller-portraet'),
    images: [
      img('freisteller-portraet', 'bild', 'Lächelnde Frau mit Locken und orangefarbener Sonnenbrille vor orange leuchtendem Bokeh-Hintergrund, türkisfarbenes Top', 1131, 1600),
      img('freisteller-katze', 'bild', 'Freigestellte getigerte Katze mit weißer Brust vor hellblauem Hintergrund', 437, 566)
    ],
    files: [],
    tools: ['Photoshop'],
    date: '2026',
  },
]

export const getProject = (id: string) => projects.find((p) => p.id === id)
export const allTools = [...new Set(projects.flatMap((p) => p.tools))]
export const allCategories = [...new Set(projects.map((p) => p.category))]
