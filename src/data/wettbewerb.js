// Beitrag über den Wettbewerb, wird auf der Startseite angezeigt
import fotoUrkunde from '../assets/wettbewerb/steady-touch-urkunde-redacted.jpg'
import fotoTeam from '../assets/wettbewerb/team-mit-urkunde.jpg'
import fotoLeinwand from '../assets/wettbewerb/leinwand.jpg'
import fotoSaal from '../assets/wettbewerb/saal.jpg'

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
  alt: 'Urkunde vom Idea Award 2026 für den 1. Platz, daneben eine goldene Glühbirne an einem blauen Band der TU Wien und eine Visitenkarte von SteadyTouch',

  // Fotos unter dem Text, das erste wird groß angezeigt
  galerie: [
    {
      bild: fotoTeam,
      alt: 'Alessandro Tervit, Michaela Giffinger und Fabian Lielacher (von links) mit der Urkunde und der goldenen Glühbirne bei der Preisverleihung, rechts daneben eine weitere Person'
    },
    {
      bild: fotoLeinwand,
      alt: 'Gäste an Tischen vor einer Leinwand mit der Aufschrift „Herzlich Willkommen beim TU Wien Idea Award“'
    },
    {
      bild: fotoSaal,
      alt: 'Blick in den vollen Saal mit vielen Gästen an weißen Tischen'
    }
  ],
  // muss bei den Fotos dabeistehen
  fotoNachweis: 'Fotos der Preisverleihung: © Matthias Heisler | TU Wien'
}
