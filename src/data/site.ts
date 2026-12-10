// Zentrale Platzhalter – hier Name, Texte und Kontaktdaten ersetzen.
// Werte in eckigen Klammern werden auf der Seite als „Platzhalter" markiert.
export const site = {
  name: 'Lavinia Schminnes',
  role: 'Umschülerin im Bereich Mediengestaltung',
  intro:
    'Ich gestalte Magazine, Plakate, Logos und Illustrationen. Hier zeige ich Arbeiten aus meinen bisherigen Projekten – von der ersten Skizze bis zum fertigen Entwurf.',
  about: [
    'Ich absolviere eine Umschulung in der Mediengestaltung und arbeite am liebsten dort, wo Layout, Illustration und Bildbearbeitung zusammenkommen.',
    'Mich interessiert, wie aus einer Skizze ein klares Konzept wird: ein ruhiges Raster, wenige gut gewählte Farben und Typografie, die den Inhalt trägt.',
    'Ich bin neugierig auf neue Aufgaben und freue mich, wenn ich meine Ideen in einem Team einbringen kann.',
  ],
  contact: {
    email: 'lavinia.schminnes@hotmail.de',
    phone: '015755981974',
    location: 'IBB - Bochum',
  },
  legal: {
    name: 'Lavinia Schminnes',
    address: ['Augustastraße 36', '45888 Gelsenkirchen'],
    email: 'Lavinia.Schminnes@hotmail.de',
    phone: '015755981974',
    responsible: 'Lavinia Schminnes',
  },
} as const

export const isPlaceholder = (v: string) => v.startsWith('[')
