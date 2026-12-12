'use strict';

const story = {
  title: 'Der Montag am Ring',
  opening: {
    title: 'Der Mantel am Haken',
    place: 'Küche bei Großmutter Lotte',
    date: 'Sonntag, 7. Mai 1989',
    text: 'Der Kartoffeltopf klappert auf dem Herd. Du bist siebzehn und lernst in einer Leipziger Druckerei. Heute ist Kommunalwahl. Auf dem Stimmzettel steht eine einzige Liste, die der Nationalen Front. Wer mit Nein stimmen will, muss jeden Namen einzeln durchstreichen. Deine Schwester Jutta steht schon im Mantel da. Sie hat Frau Engel aus dem dritten Stock versprochen, mit ihr zur öffentlichen Auszählung in die Schule zu gehen. Frau Engel mag dort nicht allein in der Tür stehen.',
    rumor:
      'Gerade hat der Nachbarsjunge vom Hof heraufgerufen: „An der Schule ist längst Schluss!“ Du hast ihn durchs offene Fenster gehört. „Dann kann ich doch hier essen?“, fragt Jutta. Großmutter Lotte hat den Schöpflöffel schon in der Hand. „Woher weißt du, dass das stimmt?“',
    choices: [
      {
        id: 'schnell',
        label: '„Es ist vorbei. Bleib zum Essen.“',
        result:
          'Jutta hängt den Mantel auf. Beim zweiten Löffel klingelt es. Der Junge vom Hof will nur seinen Ball. „Ich meinte unser Fußballspiel an der Schule!“ Jutta läuft hinunter. Frau Engel ist längst allein losgegangen. Juttas Teller bleibt halb voll stehen.',
        echo: '„Frau Engel hat damals vor der Schule noch einmal nach mir Ausschau gehalten“, sagt Jutta. „Unser Essen war mir ganz schön schwer im Magen.“'
      },
      {
        id: 'nachfragen',
        label: '„Ich habe nur den Ruf vom Hof gehört.“',
        result:
          'Jutta ruft aus dem Fenster zurück. „Das Fußballspiel!“, ruft der Junge und holt seinen Ball. Frau Engel wartet schon am Hoftor. Jutta hakt sich bei ihr ein. Lotte stellt den Teller auf den Topf, so bleibt das Essen für später warm.',
        echo: '„Weißt du noch, wie unser Essen auf dem Topf stand?“, fragt Jutta. „Frau Engel hat auf mein Klingeln gewartet.“'
      }
    ]
  }
};

story.days = [
  {
    date: 'Sonntag, 7. Mai 1989',
    title: 'Wer hat mitgezählt?',
    intro:
      'Die Stimmen werden ausgezählt. Von der Küche bis zur Schule sind es ein paar Straßen. Jutta will am Eingang auf dich warten. Lotte hat Ruth einen Stuhl am Tisch freigehalten. Ruth arbeitet mit dir in der Druckerei und wohnt eine Treppe tiefer. Sie weiß, wie aus einem dahingesagten Satz eine Schlagzeile wird.',
    source: 'mai',
    city: {
      place: 'Schulwahllokal',
      title: 'Hinter der letzten Bank',
      contact: 'Jutta',
      art: 'wahllokal',
      invite: 'Mit Jutta bei der Auszählung bleiben.',
      text: 'Es riecht noch nach nassen Schwämmen. Jutta hat einen alten Einkaufszettel dabei. „Wenn ich den Kopf drehe, verpasse ich die nächste Zahl. Guckst du auf den Tisch?“ Du kannst vom Türrahmen bis zur ersten Reihe sehen. Frau Engel ist weiter vorn.',
      points: [
        {
          id: 'mai-tisch',
          label: 'An den Zähltisch treten',
          text: 'Die Zettel werden einzeln aufgefaltet. Ein Bogen soll zu den ungültigen Stimmen. Eine Frau hebt den Finger. Sämtliche Namen sind einzeln gestrichen, das ist eine gültige Gegenstimme. Der Mann am Tisch hält inne und sieht sich das Blatt noch einmal an. Jutta schreibt „Gegenstimme“ auf ihren Zettel. Du hast diesen Tisch vor dir, die anderen Leipziger Wahllokale liegen außer Sicht.',
          claim: 'Im Wahllokal an der Schule gab es eine Auseinandersetzung um eine Gegenstimme.',
          kind: 'seen',
          basis:
            'Vom Zähltisch aus hast du gesehen, wie eine Frau der Einordnung eines Stimmzettels als ungültig widersprach.'
        },
        {
          id: 'mai-brett',
          label: 'Juttas Einkaufszettel umdrehen',
          text: 'Oben hat Jutta „Schule“ geschrieben. Darunter sind Striche. Ein Mann fragt, wie viele Leipziger gegen die Liste gestimmt haben. Jutta dreht das Blatt um. Die Rückseite ist leer. „Da müsste von jedem Lokal so ein Zettel stehen.“',
          claim: 'Wie viele Gegenstimmen waren es in ganz Leipzig?',
          kind: 'open',
          basis:
            'Juttas Zettel gehört zu einem einzigen Wahllokal. Die Notizen der anderen Wahllokale fehlen.'
        }
      ]
    },
    home: {
      place: 'Lottes Küche',
      title: 'Ein Blatt für Frau Engel',
      contact: 'Ruth',
      art: 'kueche-mai',
      invite: 'Bei Lotte die Berichte aus dem Haus sammeln.',
      text: 'Ruth schiebt den Brotkasten zur Seite. Unter ihrem Arm klemmt ein Rest kariertes Papier aus der Druckerei. „Wenn sie wiederkommen, sollen sie es mir gleich erzählen. Morgen in der Frühstückspause heißt es schon wieder überall dasselbe.“ Lotte hat den kleinen Tisch bis ans Fenster gerückt.',
      points: [
        {
          id: 'mai-erzaehlung',
          label: 'Frau Engel einen Stuhl anbieten',
          text: 'Als es klingelt, zieht Frau Engel die Handschuhe Finger für Finger aus. „Im Schulzimmer wollten sie eine Gegenstimme zu den ungültigen legen. Eine Frau hat widersprochen. Ich stand bei der ersten Bank.“ Sie gibt dir die Erlaubnis, das für Lotte aufzuschreiben. Über das Ergebnis im Nachbarbezirk weiß sie nichts.',
          claim: 'Im Wahllokal an der Schule gab es eine Auseinandersetzung um eine Gegenstimme.',
          kind: 'heard',
          basis:
            'Frau Engel saß abends bei euch in der Küche und erzählte von ihrem Platz an der ersten Bank.'
        },
        {
          id: 'mai-heft',
          label: 'Ruths erste Heftseite ansehen',
          text: 'Ruth faltet das Papier in der Mitte. Links steht „Wer war dort?“, rechts „Was fehlt?“. Lotte schiebt ihr den Gummi vom Einmachglas hin. Der hält die losen Blätter zusammen. „Ein Heft also“, sagt Ruth. „Bring es mir wieder mit auf Schicht.“',
          claim: 'Ruth legte in Lottes Küche ein Heft für Berichte und Rückfragen an.',
          kind: 'seen',
          basis: 'Du hast am Küchentisch gesehen, wie Ruth die Heftseiten faltete und beschriftete.'
        }
      ]
    }
  },
  {
    date: 'Montag, 4. September 1989',
    title: 'Was steht auf dem Tuch?',
    intro:
      'Leipziger Messe. Am Ende deiner Schicht liegt ein Zettel von Jutta am Werkstor. „Ich gehe zum Friedensgebet an die Nikolaikirche. Wenn du kommst, warte an der Seitenwand.“ Aus dem Pausenraum ruft Ruth nach dir. Für heute hat sie die Kolleginnen eingeladen, ihre Berichte vom Kirchhof zusammenzutragen.',
    source: 'september',
    city: {
      place: 'Nikolaikirchhof',
      title: 'Ein Tuch über den Köpfen',
      contact: 'Jutta',
      art: 'kirchhof',
      invite: 'Jutta am Nikolaikirchhof treffen.',
      text: 'An der Kirchenwand ist eine warme Stelle im Stein. Jutta drückt dir den kurzen Bleistift in die Hand. „Wenn wir nachher nicht mehr wissen, wer was gesehen hat, schreiben wir unsere Namen drunter.“ Die Kirchentür geht auf. Zwischen euch und der Straße schieben sich Menschen.',
      points: [
        {
          id: 'sep-tuch',
          label: 'An der Seitenwand entlangsehen',
          text: 'Über den Köpfen spannt sich eine Bahn Stoff. Als der Rand sich hebt, kannst du die Worte lesen: „Für ein offenes Land mit freien Menschen“. Gleich darauf verdeckt dir eine Schulter die Sicht. Die Wörter passen gerade noch an den Rand von Juttas Zettel.',
          claim: 'Auf dem Nikolaikirchhof wurde ein Transparent für ein offenes Land gezeigt.',
          kind: 'seen',
          basis: 'Von der Seitenwand aus konntest du das Transparent sehen und seine Aufschrift lesen.'
        },
        {
          id: 'sep-schulter',
          label: 'Durch die Lücke neben Jutta schauen',
          text: 'Jutta ist einen Kopf kleiner als du. Sie zupft dich am Ärmel, weil vorne Leute zurückweichen und der Rand eines Tuchs herunterrutscht. Als du durch die Lücke schauen kannst, ist sie schon wieder zu. „Wer hat da gezogen?“ Jutta sieht dich an. Ihr könnt keine Person erkennen.',
          claim: 'Wer zog im Gedränge vor der Kirche an dem Tuch?',
          kind: 'open',
          basis: 'Von eurem Platz neben der Kirchenwand war der entscheidende Augenblick verdeckt.'
        }
      ]
    },
    home: {
      place: 'Pausenraum der Druckerei',
      title: 'Der Satz auf dem Papierstreifen',
      contact: 'Ruth',
      art: 'druckerei',
      invite: 'In Ruths Pausenraum die Erzählungen vergleichen.',
      text: 'Die Maschine steht. Am Tisch wartet Ruth mit zwei schmalen Streifen Ausschusspapier. Bei der letzten Schichtbesprechung hatten sich zwei Kollegen wegen eines Satzes gestritten, den angeblich „alle“ gesagt hätten. Ruth will fürs Lehrlingsheft diesmal aufschreiben, wer für welchen Satz einsteht.',
      points: [
        {
          id: 'sep-botin',
          label: 'Der jungen Setzerin zuhören',
          text: 'Ines bringt ihre Jacke in den Spind. Sie kommt vom Kirchhof und hat Dienst am späten Satz. „Ein Transparent für ein offenes Land habe ich gesehen. Die ganze Zeile kriege ich nicht mehr zusammen.“ Ruth schiebt ihr den ersten Papierstreifen hin. Ines liest die Notiz und nickt.',
          claim: 'Auf dem Nikolaikirchhof wurde ein Transparent für ein offenes Land gezeigt.',
          kind: 'heard',
          basis: 'Ines erzählte dir im Pausenraum, was sie auf dem Kirchhof selbst lesen konnte.'
        },
        {
          id: 'sep-fahne',
          label: 'Die beiden Papierstreifen vergleichen',
          text: 'Auf dem oberen Streifen steht „Alle wollten weg“. Den Satz hat ein Kollege versuchsweise fürs Lehrlingsheft geschrieben. Ruth setzt den Bleistift an. Auf dem unteren Streifen steht jetzt ihre Rückfrage in großer Schrift. „Wen hast du gefragt?“ Sie legt beide nebeneinander und wartet auf eine Antwort.',
          claim: 'Ruth fragte im Pausenraum nach der Grundlage für die Formulierung „Alle wollten weg“.',
          kind: 'seen',
          basis: 'Vor dir lagen der Entwurf fürs Lehrlingsheft und der Papierstreifen mit Ruths Rückfrage.'
        }
      ]
    }
  },
  {
    date: 'Montag, 9. Oktober 1989',
    title: 'Wenn es dunkel wird',
    intro:
      'Lotte hat die Leipziger Volkszeitung vom Freitag aufgehoben. In einem als Leserbrief gedruckten Text droht ein Kampfgruppenkommandeur mit der Waffe. „Steht da, was sie heute tun?“, fragt sie. Ihr lest den letzten Absatz noch einmal. Einen Befehl für heute findet ihr darin nicht. Jutta verabredet mit dir einen Treffpunkt am Ring. „Wenn ich nicht gleich da bin, versprich Oma nichts.“ Lotte lässt unten die Flurlampe brennen. Ruth hat nach der Arbeit den Weg zu ihr vor sich. Auf dem Teller neben der Zeitung kühlt die erste Stulle aus.',
    source: 'oktober',
    city: {
      place: 'Ring am Karl-Marx-Platz',
      title: 'Bis zur nächsten Biegung',
      contact: 'Jutta',
      art: 'ring',
      invite: 'Bei Jutta am Rand des Rings bleiben.',
      text: 'Am Karl-Marx-Platz drückt dir Jutta den kurzen Bleistift in die Hand. „Meine Finger zittern“, sagt sie. Ihr bleibt am Rand des Platzes dicht am Bordstein. Jutta sieht in die eine Richtung und du in die andere. Wenn ihr euch verliert, wollt ihr hier aufeinander warten.',
      points: [
        {
          id: 'okt-zug',
          label: 'An die Bordsteinkante treten',
          text: 'Eine Reihe von Menschen kommt an euch vorbei, dahinter die nächste. Eine Frau trägt ihre Schuhe in der Hand. Jutta zählt eine Weile die Reihen. Sie hört auf, als zwei nebeneinander laufende Gruppen aneinander vorbeiziehen. „Schreib den Platz auf“, sagt sie. „Hier stehen wir.“',
          claim: 'Am Karl-Marx-Platz zogen Menschen über den Ring.',
          kind: 'seen',
          basis: 'Am Rand des Karl-Marx-Platzes hast du gesehen, wie die Menschen an dir vorbeizogen.'
        },
        {
          id: 'okt-ecke',
          label: 'Den Köpfen bis zur Biegung folgen',
          text: 'Ein Lastwagen am Straßenrand nimmt dir den Blick in die nächste Straße. Jemand neben dir will wissen, ob die Spitze schon wieder um die Innenstadt herum ist. Du kannst nicht einmal sagen, wo euer Stück des Zuges anfängt. Jutta lässt neben der Frage eine Zeile frei.',
          claim: 'Wie viele Menschen waren an diesem Abend auf dem ganzen Ring?',
          kind: 'open',
          basis:
            'Du konntest nur den Abschnitt am Karl-Marx-Platz überblicken. Eine Zählung für den ganzen Ring hattest du nicht.'
        }
      ]
    },
    home: {
      place: 'Lottes Küche',
      title: 'Der freie Stuhl',
      contact: 'Ruth',
      art: 'kueche-oktober',
      invite: 'Bei Lotte auf Stimmen vom Heimweg warten.',
      text: 'In der Küche steht Juttas Teller auf dem Topf. Diesmal bleibt er länger da. Lotte hat zwei Stühle zum Tisch gedreht. Wer von der Arbeit heimkommt, soll sich erst einmal setzen können. Ihr hört Schritte im Treppenhaus. Als Ruth eintritt, merkt sie erst, dass sie ihre Brotdose noch unter dem Arm hat.',
      points: [
        {
          id: 'okt-ankunft',
          label: 'Ruth nach ihrem Heimweg fragen',
          text: '„Ich bin über den Karl-Marx-Platz nach Hause. Menschen sind dort um den Ring gezogen. Eine ganze Weile musste ich am Rand warten. Ob Jutta dabei war, habe ich nicht gesehen.“ Lotte stellt den Teller wieder auf den Topf. Du schreibst neben Ruths Namen „am Karl-Marx-Platz“.',
          claim: 'Am Karl-Marx-Platz zogen Menschen über den Ring.',
          kind: 'heard',
          basis:
            'Ruth berichtete am Küchentisch, was sie auf ihrem Heimweg am Karl-Marx-Platz beobachtet hatte.'
        },
        {
          id: 'okt-lautsprecher',
          label: 'Nach der Stimme aus dem Stadtfunk fragen',
          text: 'Ruth hat unterwegs eine Stimme aus einem Lautsprecher gehört. „Zu Besonnenheit wurde aufgerufen. Da habe ich kurz gehofft, jemand könnte versprechen, dass alle heil heimkommen.“ Lotte fragt, ob so ein Versprechen wirklich zu hören war. Ruth schüttelt den Kopf. „Das war mein Wunsch.“',
          claim: 'Ruth hörte auf dem Heimweg einen Aufruf zur Besonnenheit.',
          kind: 'heard',
          basis:
            'In der Küche konntest du Ruth nach dem Stadtfunk fragen. Vom Lautsprecher erzählte sie dir nach ihrer Rückkehr.'
        }
      ]
    }
  }
];

// These are personal messages within the reconstructed story. Archive material is listed separately.
story.letters = [
  {
    title: 'Was der Sommer mit dem Zettel macht',
    city: [
      {
        date: '12. Juni · Juttas Zettel am Brotkasten',
        text: '{name}, im Markuskirchamt wurden Berichte aus Wahllokalen gesammelt. Unser Zettel ist dafür zu klein, dachte ich. Dann ist mir klar geworden, dass andere dort auch nur mit einem Zettel ankamen. Was würdest du von unserem Abend weitergeben? Jutta'
      },
      {
        date: '9. Juli · Jutta, Rückseite einer Postkarte',
        text: '{name}, in der Lukaskirche gab es einen eigenen Statt-Kirchentag für die Gruppen, die beim Kirchentag keinen Platz bekommen haben. Frau Engel will wissen, wer für wen sprechen darf. Sie hat sich ihren eigenen Bleistift gekauft. Jutta'
      }
    ],
    home: [
      {
        date: '12. Juni · Ruths Notiz in der Brotdose',
        text: '{name}, in der Stadt ist am Sonnabend trotz Verbot Musik gemacht worden. Zwei auf Schicht haben davon gehört. Ich wollte erst alles auf dieselbe Seite schreiben. Jetzt lasse ich bei jedem Satz eine Zeile für den Namen frei. Weißt du noch, wie wir bei Lotte am Tisch auf die Rückkehrer gewartet haben? Ruth'
      },
      {
        date: '9. Juli · Ruths Karte für die nächste Schicht',
        text: '{name}, beim Statt-Kirchentag in der Lukaskirche konnten Gruppen zu Wort kommen, für die beim Kirchentag kein Platz war. Wem geben wir im Betrieb einen Stuhl? Ich frage die Setzerin aus der Spätschicht. Kommst du nach der Sommerpause einmal dazu? Ruth'
      }
    ]
  },
  {
    title: 'Zwischen zwei Montagen',
    city: [
      {
        date: '12. September · Ein gefalteter Zettel von Jutta',
        text: '{name}, eine Woche nach unserem Abend gab es in Leipzig Festnahmen. Ich hatte die Kameras auf dem Kirchhof gesehen und mich sicherer gefühlt. Für nächsten Montag verspricht mir das gar nichts. Lass uns einen Ort ausmachen, an dem wir aufeinander warten können. Jutta'
      },
      {
        date: '8. Oktober · Jutta an der Wohnungstür',
        text: '„Morgen kann ich dir keine Uhrzeit nennen, {name}. Wenn du abends an meiner Tür klingelst und keiner aufmacht, heißt das nur, dass keiner aufmacht. Sag Oma genau das.“'
      }
    ],
    home: [
      {
        date: '12. September · Ruths Nachricht am Spind',
        text: '{name}, vorgestern beim Essen wollte jemand meinen Satz vom Pausenstreifen hören. Gestern gab es in Leipzig Festnahmen. Heute hat die Setzerin gefragt, wer ihre Notiz bekommt. Ich habe versprochen, dass sie vor dem Weitergeben mitliest. Ruth'
      },
      {
        date: '8. Oktober · Ruth in Lottes Hausflur',
        text: '„{name}, falls morgen jemand vor unserer Tür steht und sich nicht nach oben traut, hole ich ihn ab. Aber wenn mir nachher einer erzählt, dass angeblich alle verhaftet worden sind, muss ich erst wissen, woher er das hat.“ Sie zählt die Stufen bis zum Lichtschalter im Dunkeln.'
      }
    ]
  }
];

story.recalls = [
  {},
  {
    city: {
      city: 'Jutta hat den Einkaufszettel vom Mai noch im Portemonnaie. „In der Schule hatten wir einen Türrahmen, von dem aus wir schauen konnten. Hier müssen wir unseren Platz genauer aufschreiben.“',
      home: '„Du warst an der Schule“, sagt Ruth. „Dann weißt du, wie wenig Platz ein Mensch überblickt. Hilf mir nachher, den einen Satz zu finden, den wir wirklich drucken können.“'
    },
    home: {
      city: '„Im Mai warst du bei Oma, während ich an der Schule stand“, sagt Jutta. „Lass uns heute nebeneinander stehen. Ich will hinterher wissen, ob wir beide dasselbe gesehen haben.“',
      home: 'Ruth hat wie im Mai das karierte Papier mitgebracht. „Bei deiner Großmutter haben wir gefragt, wer dabei war. Heute müssen wir noch fragen, welche Worte von wem sind.“'
    }
  },
  {
    city: {
      city: 'Jutta erkennt den kurzen Bleistift vom Kirchhof an der Kerbe neben der Spitze. „Diesmal fällt er uns nicht zwischen die Füße.“',
      home: 'Ruth hat von Jutta von eurem Platz an der Kirchenwand gehört. „Heute bin ich diejenige, die mit einer Geschichte zu euch kommt. Du darfst mich ausfragen wie damals deine Schwester.“'
    },
    home: {
      city: 'Jutta braucht ein Blatt. Du ziehst eins von Ruths schmalen Druckereipapieren aus der Tasche. „Heb die Rückseite für mich auf“, sagt Jutta. „Da kann ich meinen Teil hinschreiben.“',
      home: 'Ruth dreht die Brotdose um. Zwei schmale Streifen Ausschussbogen stecken unter dem Gummiband. „Wie in der Druckerei. Einen für das, was ich dir sagen kann. Den anderen lassen wir erst mal frei.“'
    }
  }
];

// A final conversation at the chosen location. The answer becomes a separate source in the notebook.
story.conversations = [
  {
    city: {
      title: 'Noch eine Minute im Schulflur',
      prompt:
        'Der Hausmeister drückt die schwere Tür auf. Jutta hat ihren Zettel zweimal gefaltet. Am anderen Ende des Flurs zieht Frau Engel ihre Jacke an. Nur eine von beiden kannst du noch abfangen.',
      choices: [
        {
          id: 'mai-strich',
          label: 'Jutta fragen, was der doppelte Strich bedeutet',
          text: '„Da hat jemand gehustet. Ich konnte die Zahl nicht verstehen.“ Jutta streicht mit dem Fingernagel über zwei Bleistiftstriche. „Ich wollte es noch mal hören. Dann kam schon die nächste Zahl.“ Ihr zeichnet einen kleinen Kreis um die Stelle.',
          claim: 'Jutta war sich bei einer Zahl auf ihrem Zettel unsicher.',
          kind: 'heard',
          basis:
            'Im Flur erzählte dir Jutta, welche Zahl sie beim Mitschreiben nicht richtig verstanden hatte.',
          echo: 'Jutta hat den Kreis auf dem Einkaufszettel im Juni noch einmal nachgezogen. „Falls sich nachher jemand wundert, warum ich keine Summe druntergesetzt habe.“'
        },
        {
          id: 'mai-bank',
          label: 'Frau Engel fragen, wie weit sie sehen konnte',
          text: 'Frau Engel dreht sich an der Tür noch einmal um. „Von der ersten Bank aus konnte ich auf den Tisch schauen. Dann hat sich der Herr mit der Aktentasche genau vor mich gestellt. Ich habe mich nicht getraut, ihn wegzubitten.“',
          claim: 'Frau Engel konnte den Zähltisch zeitweise nicht sehen.',
          kind: 'heard',
          basis: 'Du hast Frau Engel im Schulflur nach ihrer Sicht von der ersten Bank gefragt.',
          echo: 'Im Juni drückt dir Frau Engel im Hof einen Zettel in die Hand. „Das mit der Aktentasche kannst du ruhig erzählen. Beim nächsten Mal bitte ich den Mann, sich hinzusetzen.“'
        }
      ]
    },
    home: {
      title: 'Eine Seite bleibt bei euch',
      prompt:
        'Ruth hat ein Stück Kohlepapier zwischen zwei Blätter gelegt. Während sie schreibt, entsteht darunter eine blassblaue Kopie. „Der erste Bogen bleibt bei Lotte. Was machen wir mit dem zweiten?“',
      choices: [
        {
          id: 'mai-kopie',
          label: 'Den Durchschlag zu Frau Engel hinaufbringen lassen',
          text: 'Lotte klingelt oben. Kurz darauf kommt Frau Engel zu euch herunter, den Bogen in der Hand. „Gut, dass ich das hier noch mal lesen kann.“ Sie setzt ihre Initialen neben die Zeile über ihren Platz in der ersten Reihe.',
          claim: 'Frau Engel zeichnete auf der Kopie eine Zeile über ihren Platz im Schulzimmer ab.',
          kind: 'seen',
          basis:
            'Am Küchentisch hast du gesehen, wie Frau Engel ihre Initialen neben eine einzelne Zeile setzte.',
          echo: 'Frau Engel holt im Juni zwei weitere Bögen Kohlepapier aus dem Schrank. „Wenn wieder jemand etwas von mir aufschreibt, möchte ich das abends noch einmal lesen.“'
        },
        {
          id: 'mai-umschlag',
          label: 'Ruth um einen Umschlag für den Durchschlag bitten',
          text: 'Ruth holt einen braunen Umschlag aus ihrer Tasche. „Und was schreiben wir außen drauf?“ Du schreibst das Datum und „Nur für Lotte“. Lotte legt den Umschlag zwischen die Kochbücher. Ruth nimmt bloß ihr Kohlepapier mit.',
          claim: 'Der Durchschlag blieb am Wahlabend in Lottes Küche.',
          kind: 'seen',
          basis: 'Du hast den Umschlag selbst beschriftet und gesehen, wohin Lotte ihn legte.',
          echo: 'Beim Backen zieht Lotte im Juni den Umschlag zwischen den Kochbüchern hervor. „Gut, dass der Tag draufsteht. Ich hätte steif und fest behauptet, das war am Montag.“'
        }
      ]
    }
  },
  {
    city: {
      title: 'Im Blick der Kamera',
      prompt:
        'Ein Kameramann schwenkt in eure Richtung. Jutta tritt einen Schritt hinter dich. „Bin ich da jetzt drauf?“ Die Kirchentür fällt zu. Ihr habt nur ein paar Sekunden, bevor die Menge euch weiterschiebt.',
      choices: [
        {
          id: 'sep-kamera',
          label: 'Der Kamera mit dem Blick folgen',
          text: 'Du siehst die dunkle Linse kurz von vorn, dann dreht sich der Mann zur Straße. Jutta fragt noch einmal. Du versuchst dir das Bild auf einem Fernseher vorzustellen. Wie viel von euch beiden hineinpasste, kannst du von hier aus nicht erkennen.',
          claim: 'War Jutta auf einer Fernsehaufnahme zu erkennen?',
          kind: 'open',
          basis:
            'Du hast gesehen, wohin der Kameramann schwenkte. Du konntest weder durch seinen Sucher schauen noch die Aufnahme sehen.',
          echo: 'Jutta hat sich bei ihrer Nachbarin eine Nachrichtensendung angesehen. „Da war ich nicht zu sehen. Aber vielleicht hat der Mann mehr gefilmt, als sie gezeigt haben.“'
        },
        {
          id: 'sep-abrede',
          label: 'Jutta fragen, was du über sie erzählen darfst',
          text: '„Oma darf es wissen. In der Druckerei erzählst du bitte bloß, wo du selber warst.“ Jutta wartet, bis du nickst. Dann nimmt sie dich beim Arm und ihr lasst die anderen erst einmal vorbei.',
          claim: 'Jutta bat mich, ihren Namen in der Druckerei für mich zu behalten.',
          kind: 'heard',
          basis: 'Jutta hat dir auf dem Kirchhof selbst gesagt, wem sie von ihrem Abend erzählen möchte.',
          echo: 'Jutta hat für Lotte eine Ecke ihrer Postkarte freigelassen. „Was ich ihr erzählen will, schreibe ich selbst dazu.“'
        }
      ]
    },
    home: {
      title: 'Die letzte Zeile vor Schichtbeginn',
      prompt:
        'Die Tür zum Maschinensaal geht auf. Ines muss zurück an ihren Platz. „Eine Minute noch“, sagt Ruth. „Dann müssen wir wissen, was mit den beiden Papierstreifen passiert.“',
      choices: [
        {
          id: 'sep-name',
          label: 'Ines entscheiden lassen, was unter der Zeile steht',
          text: 'Ines nimmt den Bleistift. Langsam schreibt sie ihren Vornamen. „Das ist fürs Heft hier am Tisch. Wenn ihr etwas davon druckt, will ich vorher die ganze Seite sehen.“ Dann läuft sie zur Maschine.',
          claim: 'Ines schrieb ihren Vornamen unter die Notiz für den Pausenraum.',
          kind: 'seen',
          basis:
            'Du saßt am Tisch, als Ines ihren Namen unter die Notiz schrieb. Für den Druck wollte sie den ganzen Text lesen.',
          echo: 'Im September reicht Ines dir einen Probeabzug zurück. Sie hat einen Kreis um die leere Zeile für den Namen gezogen. „Danke, dass ihr gewartet habt.“'
        },
        {
          id: 'sep-herkunft',
          label: 'Beim Kollegen nachhaken, wen er mit „alle“ meint',
          text: 'Der Kollege bleibt in der Tür stehen. „Na, mein Bruder und die zwei aus seiner Schicht. Mit denen hab ich gestern geredet.“ Er liest seinen Satz noch einmal, nimmt den Streifen und streicht das erste Wort durch.',
          claim: 'Der Kollege berief sich auf drei Gesprächspartner.',
          kind: 'heard',
          basis:
            'Im Pausenraum nannte der Kollege seinen Bruder und zwei weitere Personen. Du hast mit diesen dreien selbst nicht gesprochen.',
          echo: 'Der Kollege hängt dir am Morgen einen schmalen Streifen an den Spind. „Drei“, steht darauf. Aus dem Wort „alle“ ist eine Zahl geworden.'
        }
      ]
    }
  },
  {
    city: {
      title: 'Der leere Platz am Bordstein',
      prompt:
        'Ein paar Schritte lang musst du ausweichen. Als du dich umdrehst, siehst du Jutta nicht mehr. Eine Stimme hinter dir sagt, deine Schwester sei schon auf dem Heimweg. Du erkennst die Stimme nicht.',
      choices: [
        {
          id: 'okt-treffen',
          label: 'Am vereinbarten Bordstein auf Jutta warten',
          text: 'Du stellst dich wieder an die Bordsteinkante. Es dauert. Dann entdeckst du Jutta im Licht einer Laterne. „Ich hab deinen Kragen gesehen“, ruft sie. „An der Jacke hätte ich dich fast mit einer anderen verwechselt.“ Ihr geht zusammen nach Hause.',
          claim: 'Am vereinbarten Platz traf ich Jutta wieder.',
          kind: 'seen',
          basis: 'Du hast am Bordstein auf Jutta gewartet und sie dort selbst wiedergetroffen.'
        },
        {
          id: 'okt-stimme',
          label: 'Die Stimme fragen, woran sie Jutta erkannt hat',
          text: 'Eine Frau wendet sich um. „An dem kurzen Haar. Und der Tasche.“ Sie zeigt auf eine junge Frau, die dir fremd ist. Hinter dir hörst du auf einmal ein vertrautes Räuspern. Jutta steht wieder am Bordstein. „Komm, Oma wartet.“',
          claim: 'Die Frau am Ring hatte eine andere Person für Jutta gehalten.',
          kind: 'seen',
          basis: 'Die Frau zeigte dir die Person. Du konntest selbst erkennen, dass es jemand anderes war.'
        }
      ]
    },
    home: {
      title: 'Schritte auf der Treppe',
      prompt:
        'Zwei kurze Schritte, eine Pause, noch ein Schritt. „Das ist sie“, sagt Lotte und greift nach dem warmen Teller. Die Schritte halten vor eurer Tür. Dann ist es still.',
      choices: [
        {
          id: 'okt-tuer',
          label: 'Aufmachen und nachsehen, wer vor der Tür steht',
          text: 'Vor dir steht Frau Engel. Sie will nur wissen, ob ihr noch wach seid. Ihr rückt einen Stuhl an den Tisch. Erst als der Tee in der Kanne kalt ist, kommt Jutta herein. Lotte stellt den Teller vor sie und setzt sich ganz dicht neben sie.',
          claim: 'Es war Frau Engel, die zuerst vor unserer Tür stand.',
          kind: 'seen',
          basis: 'Du hast die Tür selbst geöffnet. Jutta kam erst später in die Küche.'
        },
        {
          id: 'okt-rufen',
          label: 'Durch die Tür fragen, wer da ist',
          text: '„Frau Engel. Schlafen Sie schon?“ Lotte stellt den Teller wieder auf den Topf und ruft sie herein. Viel später dreht sich ein Schlüssel im Schloss. Jutta setzt sich an den Tisch. „Warum ist denn hier noch überall Licht?“',
          claim: 'Die Person vor der Tür meldete sich als Frau Engel.',
          kind: 'heard',
          basis:
            'Durch die geschlossene Tür hast du zuerst nur die Antwort gehört. Jutta kam später mit ihrem eigenen Schlüssel.'
        }
      ]
    }
  }
];
