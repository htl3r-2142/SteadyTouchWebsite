// Beitrag über den Wettbewerb, wird auf der Startseite angezeigt
import fotoUrkunde from '../assets/wettbewerb/steady-touch-urkunde-redacted.jpg'

export const wettbewerb = {
  platz: '1. Platz',
  name: 'beim Idea Award 2026',
  datum: '4. Dezember 2026',
  ort: 'TUtheSky, TU Wien',
  // jeder Eintrag ist ein eigener Absatz
  text: [
    'Wir haben mit unserem Projekt SteadyTouch beim TU Idea Award 2026 den 1. Platz in der Kategorie „Emerging Talents“ gewonnen. Unsere Idee konnte sich dabei gegen die anderen Einreichungen durchsetzen und eine Fachjury überzeugen.',
    'Wir freuen uns sehr über diese Auszeichnung und bedanken uns herzlich bei der Jury und der TU Wien!'
  ],
  foto: fotoUrkunde,
  // alt = beschreibt das Foto für Screenreader
  alt: 'Urkunde vom Idea Award 2026 für den 1. Platz, daneben eine goldene Glühbirne an einem blauen Band der TU Wien und eine Visitenkarte von SteadyTouch'
}
