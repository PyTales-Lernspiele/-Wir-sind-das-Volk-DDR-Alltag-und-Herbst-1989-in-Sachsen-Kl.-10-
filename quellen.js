'use strict';

{
  const dhm =
    'https://github.com/museum4punkt0/Leipzig-89-Revolution-reloaded/blob/bb1286ac745da65580296da85448622c9365bb1f/Game%20Application/src/localization.json';
  const ifl =
    'https://github.com/skoslitz/lid-site/blob/2c632322a0136446c32adc1e65212ee4b8b236d3/content/themen/78_B_133-spuren-der-friedlichen-revolution-1989.md';
  const iflArticle =
    'https://landschaften-in-deutschland.de/themen/78_B_133-spuren-der-friedlichen-revolution-1989/';

  window.archiv = [
    {
      id: 'mai',
      type: 'Spätere Erinnerung',
      title: 'Monika Lazar am Zähltisch',
      date: 'Erlebnis am 7. Mai 1989 · Rede am 7. Mai 2014',
      provenance:
        'Monika Lazar berichtet im Deutschen Bundestag von ihrer ersten Wahl in Leipzig. Plenarprotokoll 18/32, digitale Textedition GermaParl.',
      locator:
        'Rede ab S. 2676 B. In den Absätzen „Um 18 Uhr“ und „In dem Wahlbüro“ erzählt sie von der Rückkehr zur Auszählung und dem Streit um die Neinstimmen.',
      note: 'Lazar spricht über ihr eigenes Wahllokal. Für ein Ergebnis der ganzen Stadt brauchte es Aufzeichnungen aus vielen Lokalen. Im Spiel erleben erfundene Figuren eine vergleichbare Szene.',
      url: 'https://github.com/PolMine/GermaParlTEI/blob/d81fdf431efec3dbc0fb007993b9c936a84d1600/18/BT_18_032.xml#L1459-L1465',
      readingUrl: 'https://dbtg.tv/fvid/3387594',
      readingLabel: 'Lazars Bundestagsrede von 2014 ansehen · 02:03–02:32',
      secondaryUrl: ifl + '#L29'
    },
    {
      id: 'sommer',
      type: 'Fachbeitrag',
      title: 'Musik auf der Straße, Gespräche in der Kirche',
      date: '10. Juni und 6.–9. Juli 1989 · Beitrag vom 29. Juni 2015',
      provenance:
        'Thomas Mayer, „Die Heldenstadt – Leipzig und die Friedliche Revolution“, Landschaften in Deutschland online, Leibniz-Institut für Länderkunde.',
      locator:
        'Abschnitte „10. Juni 1989“ und „6.–9. Juli 1989“. Abb. 1 zeigt den Statt-Kirchentag in der Lukaskirche. Foto von Christoph Motzer, Archiv Bürgerbewegung Leipzig.',
      note: 'Im Juni griff die Polizei beim Straßenmusikfestival ein. Im Juli bot die Lukaskirche oppositionellen Gruppen Raum für eigene Gespräche. Davon erzählen die Briefe im Spiel.',
      readingUrl: iflArticle + '#:~:text=10.%20Juni%201989',
      readingLabel: 'Leipziger Chronik mit Foto vom Statt-Kirchentag lesen',
      url: ifl + '#L31-L35'
    },
    {
      id: 'september',
      type: 'Fachbeitrag',
      title: 'Das Transparent auf dem Nikolaikirchhof',
      date: '4. und 11. September 1989 · Beitrag vom 29. Juni 2015',
      provenance:
        'Thomas Mayer, Leibniz-Institut für Länderkunde, „Die Heldenstadt – Leipzig und die Friedliche Revolution“.',
      locator:
        'Abschnitt „4. September 1989“. Katrin Hattenhauer und Gesine Oltmanns zeigten das Transparent „Für ein offenes Land mit freien Menschen“. Westliche Journalisten waren zur Herbstmesse in Leipzig.',
      note: 'Mayer ordnet die Männer, die das Transparent herunterrissen, dem Ministerium für Staatssicherheit zu. Der Text datiert die Festnahmen auf den folgenden Montag. Vom Standort an der Kirchenwand bleibt offen, wer am Stoff zog.',
      readingUrl: iflArticle + '#:~:text=4.%20September%201989',
      readingLabel: 'Den Abschnitt zum 4. September lesen',
      url: ifl + '#L39'
    },
    {
      id: 'protokoll',
      type: 'Zeitgenössisches Protokoll',
      title: 'Was am Tag darauf in Bonn gesagt wurde',
      date: '5. September 1989',
      provenance:
        'Deutscher Bundestag, Bonn. Stenografischer Bericht der 156. Sitzung, 11. Wahlperiode. Volltext im wissenschaftlichen Korpus DeuParl.',
      locator:
        'S. 11727, Rede Volker Rühes, Absatz „Die Deutschen aus der DDR“. Rühe spricht von den Menschen, die „gestern vor der Nikolaikirche in Leipzig demonstriert haben“.',
      note: 'Das Protokoll zeigt, dass am Folgetag in Westdeutschland über die Demonstration gesprochen wurde. Für die Aufschrift des Transparents gibt der Beitrag keinen Wortlaut an.',
      readingUrl: 'https://dserver.bundestag.de/btp/11/11156.pdf#P.11727',
      readingLabel: 'Im gedruckten Plenarprotokoll lesen · S. 11727 (PDF)',
      url: 'https://github.com/DominikBeese/DeuParl-v2/blob/845e10c718dce5d782de7a133293bc4d43166785/Bundestag%20Data/1980s/19890905-bt-11-156.txt#L398-L404'
    },
    {
      id: 'oktober',
      type: 'Zeitgenössischer Zeitungstext',
      title: '„Staatsfeindlichkeit nicht länger dulden“',
      date: '6. Oktober 1989',
      provenance:
        'Leipziger Volkszeitung. Als Leserbrief eines Kampfgruppenkommandeurs veröffentlicht. Zitat im wissenschaftlich recherchierten Projekt „Leipzig ’89“ des Deutschen Historischen Museums (DHM).',
      locator:
        'Schluss der Drohung „mit der Waffe in der Hand!“ Das DHM gibt Überschrift und Wortlaut im Kommentar A1036 wieder und bezeichnet den Leserbrief als vermutlich fingiert.',
      note: 'Am Wochenende vor dem 9. Oktober konnten Menschen die Drohung in der Zeitung lesen. Wie sich die Einsatzkräfte am Montag verhalten würden, blieb für sie offen.',
      url: dhm + '#L37'
    },
    {
      id: 'aufruf',
      type: 'Zeitgenössischer Aufruf',
      title: 'Die Leipziger Sechs bitten um Besonnenheit',
      date: '9. Oktober 1989',
      provenance:
        'Gemeinsamer Aufruf von Kurt Masur, Bernd-Lutz Lange, Peter Zimmermann, Kurt Meyer, Jochen Pommert und Roland Wötzel. In Leipzig über den Stadtfunk verbreitet. Textwiedergabe durch das DHM.',
      locator:
        'DHM F4005 beginnt mit „Deshalb versprechen die Genannten“. Der Schlusssatz F4006 beginnt mit „Wir bitten Sie dringend um Besonnenheit“. Der Kommentar M3004 beschreibt die Übertragung durch Stadtlautsprecher.',
      note: 'In der Hörübung stehen beide Auszüge im Wortlaut mit einer heutigen synthetischen Lesung. Die Sechs versprechen, sich für ein Gespräch einzusetzen. Wie die Angesprochenen reagieren, bleibt offen.',
      url: dhm + '#L245-L249',
      secondaryUrl: dhm + '#L554-L558'
    },
    {
      id: 'flugblatt',
      type: 'Zeitgenössisches Flugblatt',
      title: '„Wir sind ein Volk“',
      date: '8./9. Oktober 1989',
      provenance:
        'Leipziger kirchliche Basisgruppen aus der Menschenrechts-, Gerechtigkeits- und Umweltarbeit. Exemplar im Archiv Bürgerbewegung Leipzig. Objektbeschreibung im DHM-Projekt „Leipzig ’89“.',
      locator:
        'DHM-Objekt X0062 bis X0065. Gedruckt in der Lukasgemeinde, am 9. Oktober ab etwa 13 Uhr in der Innenstadt verteilt.',
      note: 'Die Überschrift schloss hier Demonstrierende und Sicherheitskräfte ein. Das Flugblatt wandte sich an beide Seiten und rief zur Gewaltlosigkeit auf.',
      url: dhm + '#L1016-L1019'
    },
    {
      id: 'ring',
      type: 'Historische Rekonstruktion',
      title: 'Vom Karl-Marx-Platz zum Hauptbahnhof',
      date: '9. Oktober 1989',
      provenance:
        'Chronik im Projekt „Leipzig ’89“ des Deutschen Historischen Museums. Thomas Mayer nennt in der späteren Einordnung für das Leibniz-Institut für Länderkunde rund 70.000 Menschen.',
      locator:
        'DHM X0190 und X0196. Der Zug ging vom Karl-Marx-Platz in Richtung Hauptbahnhof. Ein großer Teil der Demonstrierenden kam später wieder auf dem Platz an.',
      note: 'Die Gesamtzahl ist eine rückblickende Schätzung. Wer wie Jutta an der Bordsteinkante stand, konnte dort nur einen Teil des Zuges sehen.',
      url: dhm + '#L1124-L1130',
      secondaryUrl: ifl + '#L25'
    },
    {
      id: 'zeitbild',
      type: 'Zeitgenössische Fotografie',
      title: 'Ein anderer Montag im Bild',
      date: '23. Oktober 1989',
      provenance:
        'Friedrich Gahlbeck, ADN-Zentralbild. Bundesarchiv, Bild 183-1989-1023-022, CC BY-SA 3.0 DE. Das Leibniz-Institut für Länderkunde weist die Aufnahme als Titelbild nach.',
      locator:
        'Blick von oben. Vorne rechts trägt die Menge ein helles Transparent an einer Laterne vorbei. Der Zug folgt der Straßenkurve nach hinten links.',
      note: 'Das Foto entstand genau zwei Wochen nach dem Abend in Lottes Küche. Wenn du es für einen Bericht verwendest, gehört der 23. Oktober in die Bildunterschrift.',
      url: 'https://raw.githubusercontent.com/life-itself/collective-action/2922457179c29fbd137772cebefc4c6c59f83c13/course/6-how-change-happens/assets/leipzig-monday-demonstration-23-oct-1989.jpg',
      readingUrl:
        'https://commons.wikimedia.org/wiki/File:Bundesarchiv_Bild_183-1989-1023-022,_Leipzig,_Montagsdemonstration.jpg',
      readingLabel: 'Archivsignatur und Bildbeschreibung nachschlagen',
      secondaryUrl: ifl + '#L15-L19'
    }
  ];
}
