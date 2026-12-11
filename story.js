const story = {
  "title": "Der Montag am Ring",
  "subtitle": "Anjas Leipziger Herbst",
  "period": "Leipzig · 1989",
  "role": "Leipzig · 1989 · Eine spielbare historische Erzählung",
  "intro": "Anjas Großmutter dreht am Radio. Das Ersatzteil fehlt, die Meldungen laufen weiter. „Woran merkst du eigentlich, dass eine Nachricht stimmt?“ Was als Küchenfrage beginnt, muss Anja nach der Kommunalwahl, am Leipziger Ring und schließlich in einem frei formulierbaren Bericht selbst beantworten.",
  "images": [
    "Straßenbahn und Wohnhäuser in Leipzig.",
    "Menschen mit Kerzen in einer Kirche.",
    "Eine friedliche Demonstration am Abend.",
    "Reisende auf einem Bahnsteig.",
    "Eine junge Frau auf dem Weg zur Gesprächsrunde.",
    "Kohlerauch über Leipziger Häusern.",
    "Eine Gesprächsrunde in einer Gemeinde.",
    "Eine junge Mitarbeiterin liest eine Druckfahne.",
    "Eine Setzerin bei der Arbeit.",
    "Eine Leipziger Straße vor dem Druckbetrieb.",
    "Anja und ihre Großmutter untersuchen das Radio.",
    "Zwei Frauen vergleichen Beobachtungen zur Auszählung.",
    "Anja und ihre Schwester am Ring.",
    "Anja liest im Betrieb einen neuen Abzug."
  ],
  "sources": [
    [
      "Archiv Bürgerbewegung Leipzig",
      "Zeugnisse der Opposition und Revolution",
      "https://www.archiv-buergerbewegung.de/",
      ""
    ],
    [
      "Zeitgeschichtliches Forum Leipzig",
      "Diktatur, Alltag und Friedliche Revolution",
      "https://www.hdg.de/zeitgeschichtliches-forum/",
      ""
    ]
  ],
  "scenes": {
    "start-0": {
      "chapter": 1,
      "place": "Die Lücke im Regal",
      "title": "Im Betrieb nachfragen",
      "art": 0,
      "text": "Ein Kollege hat ein ähnliches Gerät auf dem Dachboden. Er muss erst prüfen, ob das Teil passt.",
      "note": "Die DDR war eine SED-Diktatur. Alltag umfasste Arbeit, Familie, Freundschaften und eigene Handlungsspielräume innerhalb politischer und wirtschaftlicher Grenzen.",
      "choices": [
        {
          "label": "Die Nummer aufschreiben",
          "result": "Mit einer genauen Angabe wird aus der vagen Hoffnung eine konkrete Suche.",
          "target": "weg-1"
        },
        {
          "label": "Die Großmutter mit ihm sprechen lassen",
          "result": "Sie kann selbst beschreiben, welcher Sender am Gerät überhaupt noch zu hören ist.",
          "target": "weg-1"
        }
      ],
      "recalls": {}
    },
    "start-1": {
      "chapter": 1,
      "place": "Die Lücke im Regal",
      "title": "Eine Notiz fürs Lehrlingsheft machen",
      "art": 0,
      "text": "Der Ausbilder liest die Beiträge, bevor sie vervielfältigt werden. Deine erste Zeile handelt vom Warten und von einer hilfsbereiten Verkäuferin.",
      "note": "Die DDR war eine SED-Diktatur. Alltag umfasste Arbeit, Familie, Freundschaften und eigene Handlungsspielräume innerhalb politischer und wirtschaftlicher Grenzen.",
      "choices": [
        {
          "label": "Den Text zur Diskussion stellen",
          "result": "Im Pausenraum erzählen zwei andere von ähnlichen Erfahrungen.",
          "target": "weg-1"
        },
        {
          "label": "Die Großmutter selbst zitieren",
          "result": "Sie bestimmt, welche ihrer Worte du im Betrieb vorliest.",
          "target": "weg-1"
        }
      ],
      "recalls": {}
    },
    "start": {
      "chapter": 1,
      "place": "Leipzig",
      "title": "Die Lücke im Regal",
      "art": 10,
      "text": "Leipzig, Frühjahr 1989. Du bist Anja, siebzehn, und lernst im Druckbetrieb. Deiner Großmutter fehlt ein Ersatzteil fürs Radio. Im Laden vertröstet man euch. Auf dem Heimweg fragt sie, weshalb die Zeitung über dieses alltägliche Warten so wenig schreibt.",
      "note": "Die DDR war eine SED-Diktatur. Alltag umfasste Arbeit, Familie, Freundschaften und eigene Handlungsspielräume innerhalb politischer und wirtschaftlicher Grenzen.",
      "choices": [
        {
          "label": "Im Betrieb nachfragen",
          "result": "",
          "target": "start-0",
          "immediate": true
        },
        {
          "label": "Eine Notiz fürs Lehrlingsheft machen",
          "result": "",
          "target": "start-1",
          "immediate": true
        }
      ],
      "recalls": {}
    },
    "weg-1-0": {
      "chapter": 2,
      "place": "Die Zeile und ihr Absender",
      "title": "Den Druckvermerk lesen",
      "art": 0,
      "text": "Eine Organisation steht unter dem Text. Die einzelnen Bewohner eures Hauses haben ihn nicht verfasst.",
      "note": "Wahlwerbung, amtliche Ergebnisse und eigene Beobachtungen sind unterschiedliche Quellentypen. Die DDR-Wahlen boten keinen freien Wettbewerb politischer Parteien.",
      "choices": [
        {
          "label": "Den Absender notieren",
          "result": "Deine Schwester kann die Aussage später der richtigen Stelle zuordnen.",
          "target": "weg-2"
        },
        {
          "label": "Die Formulierungen vergleichen",
          "result": "Du erkennst, welche Wörter Erwartungen bereits wie feststehende Ergebnisse klingen lassen.",
          "target": "weg-2"
        }
      ],
      "recalls": {}
    },
    "weg-1-1": {
      "chapter": 2,
      "place": "Die Zeile und ihr Absender",
      "title": "Die Großmutter fragen",
      "art": 0,
      "text": "Sie erzählt von früheren Wahlen. Ihre Erinnerung ist wertvoll, ersetzt aber keine Beobachtung im Mai 1989.",
      "note": "Wahlwerbung, amtliche Ergebnisse und eigene Beobachtungen sind unterschiedliche Quellentypen. Die DDR-Wahlen boten keinen freien Wettbewerb politischer Parteien.",
      "choices": [
        {
          "label": "Die Erinnerung datieren",
          "result": "Du hältst das Jahr neben ihrem Bericht fest.",
          "target": "weg-2"
        },
        {
          "label": "Eine Frage für später aufschreiben",
          "result": "Am Wahltag weiß deine Schwester, worauf sie selbst achten möchte.",
          "target": "weg-2"
        }
      ],
      "recalls": {}
    },
    "weg-1": {
      "chapter": 2,
      "place": "Leipzig",
      "title": "Die Zeile und ihr Absender",
      "art": 0,
      "text": "Vor der Kommunalwahl kommt eine Bekanntmachung ins Haus. Sie verspricht breite Zustimmung. Deine Schwester fragt, ob eine Ankündigung überhaupt beweisen kann, was Menschen wählen werden.",
      "note": "Wahlwerbung, amtliche Ergebnisse und eigene Beobachtungen sind unterschiedliche Quellentypen. Die DDR-Wahlen boten keinen freien Wettbewerb politischer Parteien.",
      "choices": [
        {
          "label": "Den Druckvermerk lesen",
          "result": "",
          "target": "weg-1-0",
          "immediate": true
        },
        {
          "label": "Die Großmutter fragen",
          "result": "",
          "target": "weg-1-1",
          "immediate": true
        }
      ],
      "recalls": {}
    },
    "weg-2-0": {
      "chapter": 3,
      "place": "Eine Wahlkabine",
      "title": "Die Zahlen mit der Schwester ordnen",
      "art": 0,
      "text": "Sie hat Ort und Uhrzeit, aber bei einer Ziffer ist sie unsicher. Ein Bekannter aus dem kirchlichen Umfeld sammelt Beobachtungen.",
      "note": "Bürger verglichen lokale Auszählungen mit verkündeten Ergebnissen und wiesen Widersprüche nach. Die Wahlfälschung stärkte die Protestbewegung.",
      "choices": [
        {
          "label": "Nur die sicheren Angaben weitergeben",
          "result": "Der Bekannte lädt euch zu einer Gesprächsrunde ein.",
          "target": "bogen-0-0",
          "previousTarget": "weg-3"
        },
        {
          "label": "Eine zweite Beobachtung suchen",
          "result": "Eine Nachbarin bestätigt die Ziffer. Du bleibst mit der Gruppe in Verbindung.",
          "target": "bogen-0-0",
          "previousTarget": "weg-3"
        }
      ],
      "recalls": {}
    },
    "weg-2-1": {
      "chapter": 3,
      "place": "Eine Wahlkabine",
      "title": "Im Betrieb über die Wahl sprechen",
      "art": 0,
      "text": "Ein Kollege will das Ergebnis nicht am Arbeitsplatz besprechen. Eine ältere Setzerin fragt beim Aufräumen leise nach euren Beobachtungen.",
      "note": "Bürger verglichen lokale Auszählungen mit verkündeten Ergebnissen und wiesen Widersprüche nach. Die Wahlfälschung stärkte die Protestbewegung.",
      "choices": [
        {
          "label": "Nach der Schicht mit ihr reden",
          "result": "Die Werkstatt wird dein Ort, Veränderungen zu verfolgen.",
          "target": "bogen-1-0",
          "previousTarget": "weg-6"
        },
        {
          "label": "Den Unterschied von Beobachtung und Vermutung erklären",
          "result": "Die Setzerin vertraut dir später weitere Fragen für das Lehrlingsheft an.",
          "target": "bogen-1-0",
          "previousTarget": "weg-6"
        }
      ],
      "recalls": {}
    },
    "weg-2": {
      "chapter": 3,
      "place": "Leipzig",
      "title": "Eine Wahlkabine",
      "art": 0,
      "text": "Am 7. Mai 1989 kommt deine ältere Schwester vom Wahllokal. Bei der Kommunalwahl gab es eine Einheitsliste. Einige Bürger beobachten die öffentliche Auszählung. Deine Schwester fragt dich, ob du ihr beim Festhalten ihrer Beobachtung hilfst.",
      "note": "Bürger verglichen lokale Auszählungen mit verkündeten Ergebnissen und wiesen Widersprüche nach. Die Wahlfälschung stärkte die Protestbewegung.",
      "choices": [
        {
          "label": "Die Zahlen mit der Schwester ordnen",
          "result": "",
          "target": "weg-2-0",
          "immediate": true
        },
        {
          "label": "Im Betrieb über die Wahl sprechen",
          "result": "",
          "target": "weg-2-1",
          "immediate": true
        }
      ],
      "recalls": {}
    },
    "weg-3-0": {
      "chapter": 12,
      "place": "Stühle im Gemeinderaum",
      "title": "Eine Gesprächsrunde vorbereiten",
      "art": 1,
      "text": "Ein Lehrer bringt Messwerte aus dem Wohnviertel. Die Herkunft einer Zahl ist unklar.",
      "note": "Kirchliche Räume boten manchen oppositionellen Gruppen Möglichkeiten, sich zu treffen. Sie waren unterschiedlich offen und standen unter staatlichem Druck.",
      "choices": [
        {
          "label": "Nach der Messstelle fragen",
          "result": "Die Gruppe trennt gesicherte Beobachtungen von bloßen Angaben.",
          "target": "weg-4"
        },
        {
          "label": "Anwohner erzählen lassen",
          "result": "Zur Zahl kommt eine Geschichte über Ruß auf frisch gewaschener Wäsche.",
          "target": "weg-4"
        }
      ],
      "recalls": {}
    },
    "weg-3-1": {
      "chapter": 12,
      "place": "Stühle im Gemeinderaum",
      "title": "Bei der Wahlgruppe zuhören",
      "art": 1,
      "text": "Die Frauen wollen für jede Beobachtung wissen, wer sie selbst gesehen hat. Niemand muss vor allen seinen Namen nennen.",
      "note": "Kirchliche Räume boten manchen oppositionellen Gruppen Möglichkeiten, sich zu treffen. Sie waren unterschiedlich offen und standen unter staatlichem Druck.",
      "choices": [
        {
          "label": "Die sicheren Zahlen vorlesen",
          "result": "Deine Schwester behält die Entscheidung über ihre persönlichen Angaben.",
          "target": "weg-4"
        },
        {
          "label": "Eine offene Frage festhalten",
          "result": "Eine spätere Aussprache beginnt mit einer präzisen Frage an die Verantwortlichen.",
          "target": "weg-4"
        }
      ],
      "recalls": {}
    },
    "weg-3": {
      "chapter": 12,
      "place": "Leipzig",
      "title": "Stühle im Gemeinderaum",
      "art": 5,
      "text": "Im Juni kennst du im Gemeinderaum bereits Menschen, die eine Zahl nach ihrer Herkunft beurteilen. Nun wollen sie auch über Luft und Alltag sprechen, die in den üblichen Meldungen fehlen. Im Raum ist bis neun Licht. Eine Frau bringt Zahlen zur Luftverschmutzung mit; deine Schwester bringt Notizen von der Wahl.",
      "note": "Kirchliche Räume boten manchen oppositionellen Gruppen Möglichkeiten, sich zu treffen. Sie waren unterschiedlich offen und standen unter staatlichem Druck.",
      "choices": [
        {
          "label": "Eine Gesprächsrunde vorbereiten",
          "result": "",
          "target": "weg-3-0",
          "immediate": true
        },
        {
          "label": "Bei der Wahlgruppe zuhören",
          "result": "",
          "target": "weg-3-1",
          "immediate": true
        }
      ],
      "recalls": {
        "bogen-0-10:0": "Am Ring wirst du genauer unterscheiden, wo eine Aussage entstanden ist.",
        "bogen-0-10:1": "Du kannst später zeigen, wie aus einzelnen Beobachtungen eine überprüfbare Frage wurde."
      },
      "previousText": "Im Juni treffen sich junge Leute im Raum einer Kirchengemeinde. Eine Frau will über verschmutzte Luft sprechen, eine andere über die Wahl. Der Pfarrer kann den Raum nur bis neun öffnen."
    },
    "weg-4-0": {
      "chapter": 13,
      "place": "Ein Abschied im Sommer",
      "title": "Die Mutter beim Packen begleiten",
      "art": 1,
      "text": "Auf dem Schreibtisch liegen Zeichnungen. Sie möchte sie aufbewahren, ohne den Abschied vorwegzunehmen.",
      "note": "Im Sommer 1989 verließen viele DDR-Bürger das Land, unter anderem über Ungarn oder über Botschaften. Ausreise und Bleiben waren unterschiedliche persönliche Entscheidungen.",
      "choices": [
        {
          "label": "Eine Mappe anlegen",
          "result": "Die Zeichnungen bleiben zusammen, ob der Freund zurückkehrt oder nicht.",
          "target": "weg-5"
        },
        {
          "label": "Den Raum frei lassen",
          "result": "Die Mutter kann später selbst entscheiden, wann sie das Zimmer verändert.",
          "target": "weg-5"
        }
      ],
      "recalls": {}
    },
    "weg-4-1": {
      "chapter": 13,
      "place": "Ein Abschied im Sommer",
      "title": "In der Runde über das Fehlen sprechen",
      "art": 1,
      "text": "Ein Teilnehmer nennt jeden Weggang Verrat. Andere schweigen. Du kennst die Gründe deines Freundes nicht vollständig.",
      "note": "Im Sommer 1989 verließen viele DDR-Bürger das Land, unter anderem über Ungarn oder über Botschaften. Ausreise und Bleiben waren unterschiedliche persönliche Entscheidungen.",
      "choices": [
        {
          "label": "Für seine eigene Stimme Platz lassen",
          "result": "Das Urteil wird zurückgestellt. Ihr beschließt, ihm selbst zu schreiben.",
          "target": "weg-5"
        },
        {
          "label": "Über die Gründe fürs Bleiben reden",
          "result": "Die Runde findet ein gemeinsames Anliegen, ohne alle Ausgereisten gleich zu beurteilen.",
          "target": "weg-5"
        }
      ],
      "recalls": {}
    },
    "weg-4": {
      "chapter": 13,
      "place": "Leipzig",
      "title": "Ein Abschied im Sommer",
      "art": 1,
      "text": "Im Sommer fehlt plötzlich ein Freund aus dieser Runde. An seiner leeren Stelle merkst du, wie schnell aus einer offenen Frage ein fertiges Urteil über einen Menschen wird. Auf dem Schreibtisch des Freundes liegen Zeichnungen. Seine Mutter weiß noch nicht, wann sie wieder von ihm hören wird.",
      "note": "Im Sommer 1989 verließen viele DDR-Bürger das Land, unter anderem über Ungarn oder über Botschaften. Ausreise und Bleiben waren unterschiedliche persönliche Entscheidungen.",
      "choices": [
        {
          "label": "Die Mutter beim Packen begleiten",
          "result": "",
          "target": "weg-4-0",
          "immediate": true
        },
        {
          "label": "In der Runde über das Fehlen sprechen",
          "result": "",
          "target": "weg-4-1",
          "immediate": true
        }
      ],
      "recalls": {},
      "previousText": "Ein Freund fehlt bei der Runde. Seine Mutter sagt, er sei über Ungarn gereist. Ob er zurückkommt, weiß sie nicht. Die anderen wollen sein leeres Zimmer für ein Treffen nutzen."
    },
    "weg-5-0": {
      "chapter": 14,
      "place": "Nach dem Friedensgebet",
      "title": "Bei der Schwester bleiben",
      "art": 1,
      "text": "Sie hört zum ersten Mal so viele Stimmen auf der Straße und möchte nicht allein nach Hause.",
      "note": "In Leipzig entwickelten sich im September die Montagsdemonstrationen. Beteiligte hatten unterschiedliche Ziele und mussten mit staatlichen Eingriffen rechnen.",
      "choices": [
        {
          "label": "Zusammen bis zur Haltestelle gehen",
          "result": "Sie kann später ihre eigene Beobachtung erzählen.",
          "target": "weg-9"
        },
        {
          "label": "Am Rand zuhören",
          "result": "Ihr merkt, dass nicht jede Person denselben Satz ruft.",
          "target": "weg-9"
        }
      ],
      "recalls": {}
    },
    "weg-5-1": {
      "chapter": 14,
      "place": "Nach dem Friedensgebet",
      "title": "Zum Gemeinderaum zurückgehen",
      "art": 1,
      "text": "Dort wartet eine ältere Frau auf ihren Sohn. Du kannst ihr keine Auskunft versprechen.",
      "note": "In Leipzig entwickelten sich im September die Montagsdemonstrationen. Beteiligte hatten unterschiedliche Ziele und mussten mit staatlichen Eingriffen rechnen.",
      "choices": [
        {
          "label": "Bei ihr warten",
          "result": "Als er eintrifft, erzählt er selbst von seinem Weg.",
          "target": "weg-9"
        },
        {
          "label": "Nachrichten mit Uhrzeit sammeln",
          "result": "Niemand verwechselt eine frühe Beobachtung mit der Lage am Abend.",
          "target": "weg-9"
        }
      ],
      "recalls": {}
    },
    "weg-5": {
      "chapter": 14,
      "place": "Leipzig",
      "title": "Nach dem Friedensgebet",
      "art": 1,
      "text": "Im September gehen nach dem Gebet Menschen gemeinsam nach draußen. Die Frage nach dem eigenen Standpunkt bekommt am Rand der Straße eine wörtliche Bedeutung. Deine Schwester wartet an der Haltestelle der Nikolaikirche. Menschen auf der Straße rufen Verschiedenes.",
      "note": "In Leipzig entwickelten sich im September die Montagsdemonstrationen. Beteiligte hatten unterschiedliche Ziele und mussten mit staatlichen Eingriffen rechnen.",
      "choices": [
        {
          "label": "Bei der Schwester bleiben",
          "result": "",
          "target": "weg-5-0",
          "immediate": true
        },
        {
          "label": "Zum Gemeinderaum zurückgehen",
          "result": "",
          "target": "weg-5-1",
          "immediate": true
        }
      ],
      "recalls": {
        "weg-3-0:0": "Die Gruppe trennt gesicherte Beobachtungen von bloßen Angaben.",
        "weg-3-0:1": "Zur Zahl kommt eine Geschichte über Ruß auf frisch gewaschener Wäsche.",
        "weg-3-1:0": "Deine Schwester behält die Entscheidung über ihre persönlichen Angaben.",
        "weg-3-1:1": "Eine spätere Aussprache beginnt mit einer präzisen Frage an die Verantwortlichen."
      },
      "previousText": "September. Nach dem Friedensgebet an der Nikolaikirche bleiben Menschen zusammen. Manche wollen Reformen, andere ausreisen. Deine Schwester wartet an der verabredeten Haltestelle."
    },
    "weg-6-0": {
      "chapter": 12,
      "place": "Die gestrichene Zeile",
      "title": "Eine neue Fassung vorlegen",
      "art": 0,
      "text": "Die Setzerin rät dir, bei den konkreten Erfahrungen zu bleiben. Die Großmutter soll den Text vor dem Druck lesen dürfen.",
      "note": "Öffentliche Medien unterlagen politischer Kontrolle. Kritik war im Alltag möglich, konnte aber an enge Grenzen stoßen.",
      "choices": [
        {
          "label": "Ihr Zitat autorisieren lassen",
          "result": "Sie streicht einen Satz und behält ihre eigene Stimme.",
          "target": "weg-7"
        },
        {
          "label": "Zwei Beispiele gegenüberstellen",
          "result": "Der Ausbilder sieht, dass der Bericht verschiedene Erfahrungen enthält.",
          "target": "weg-7"
        }
      ],
      "recalls": {}
    },
    "weg-6-1": {
      "chapter": 12,
      "place": "Die gestrichene Zeile",
      "title": "Die Ablehnung dokumentieren",
      "art": 0,
      "text": "Der gestrichene Bogen liegt im Papierkorb. Du willst später wissen, was damals nicht öffentlich erscheinen durfte.",
      "note": "Öffentliche Medien unterlagen politischer Kontrolle. Kritik war im Alltag möglich, konnte aber an enge Grenzen stoßen.",
      "choices": [
        {
          "label": "Deinen Entwurf datieren",
          "result": "In deinem persönlichen Heft bleibt die ursprüngliche Frage lesbar.",
          "target": "weg-7"
        },
        {
          "label": "Die Begründung erfragen",
          "result": "Du notierst die Antwort des Ausbilders, ohne sie als deine auszugeben.",
          "target": "weg-7"
        }
      ],
      "recalls": {}
    },
    "weg-6": {
      "chapter": 12,
      "place": "Leipzig",
      "title": "Die gestrichene Zeile",
      "art": 0,
      "text": "Juni 1989. Diesmal liegt ein neuer Text auf dem Tisch des Ausbilders, eine Meldung über die Kommunalwahl. Wieder wird eine Zeile gestrichen. Die Setzerin legt dir die Radiogeschichte vom Frühjahr daneben. Ihr kennt das Verfahren inzwischen. Könnt ihr es diesmal sichtbar machen?",
      "note": "Öffentliche Medien unterlagen politischer Kontrolle. Kritik war im Alltag möglich, konnte aber an enge Grenzen stoßen.",
      "choices": [
        {
          "label": "Eine neue Fassung vorlegen",
          "result": "",
          "target": "weg-6-0",
          "immediate": true
        },
        {
          "label": "Die Ablehnung dokumentieren",
          "result": "",
          "target": "weg-6-1",
          "immediate": true
        }
      ],
      "recalls": {
        "bogen-1-10:0": "Im Herbst kannst du eine frühere Grenze des Sagbaren an einem konkreten Blatt zeigen.",
        "bogen-1-10:1": "Der Rand trägt künftig die Stimme, die beim Kürzen verloren ging."
      },
      "previousText": "Im Juni legt dir der Ausbilder den Text fürs Lehrlingsheft zurück. Über die Wahl stehe nichts darin, was er freigeben wolle. Eine Seite zur Versorgung lasse sich vielleicht besprechen."
    },
    "weg-7-0": {
      "chapter": 13,
      "place": "Ein Arbeitsplatz bleibt frei",
      "title": "Die Aufgaben im Team verteilen",
      "art": 0,
      "text": "Die kleinste Arbeit ist dringend. Der größte Auftrag kann warten, obwohl sein Umschlag ganz oben liegt.",
      "note": "Die Ausreisewelle 1989 wirkte sich auch auf Betriebe und persönliche Beziehungen aus. Angehörige blieben oft mit Ungewissheit zurück.",
      "choices": [
        {
          "label": "Nach Frist sortieren",
          "result": "Die Schicht endet mit den dringlichsten Bögen fertig in der Ablage.",
          "target": "weg-8"
        },
        {
          "label": "Den Bruder selbst wählen lassen",
          "result": "Er übernimmt eine vertraute Aufgabe und muss seine Familie nicht erklären.",
          "target": "weg-8"
        }
      ],
      "recalls": {}
    },
    "weg-7-1": {
      "chapter": 13,
      "place": "Ein Arbeitsplatz bleibt frei",
      "title": "Die Gerüchte ansprechen",
      "art": 0,
      "text": "Ein Bekannter behauptet, den Kollegen im Westfernsehen erkannt zu haben. Das Bild war nur Sekunden lang zu sehen.",
      "note": "Die Ausreisewelle 1989 wirkte sich auch auf Betriebe und persönliche Beziehungen aus. Angehörige blieben oft mit Ungewissheit zurück.",
      "choices": [
        {
          "label": "Die Unsicherheit benennen",
          "result": "Im Pausenraum wird aus dem Gerücht vorerst keine Behauptung über die Familie.",
          "target": "weg-8"
        },
        {
          "label": "Den Bruder privat fragen, was er braucht",
          "result": "Er bittet darum, dass die Kollegen ihm einfach eine Schicht abnehmen.",
          "target": "weg-8"
        }
      ],
      "recalls": {}
    },
    "weg-7": {
      "chapter": 13,
      "place": "Leipzig",
      "title": "Ein Arbeitsplatz bleibt frei",
      "art": 0,
      "text": "Als im August ein Kollege fehlt, wird dieselbe Frage schwieriger: Wann ist eine Meldung eine überprüfbare Auskunft und wann ist sie eine private Sache der Familie? Der Bruder des fehlenden Kollegen arbeitet weiter neben euch und wird täglich nach seiner Familie gefragt.",
      "note": "Die Ausreisewelle 1989 wirkte sich auch auf Betriebe und persönliche Beziehungen aus. Angehörige blieben oft mit Ungewissheit zurück.",
      "choices": [
        {
          "label": "Die Aufgaben im Team verteilen",
          "result": "",
          "target": "weg-7-0",
          "immediate": true
        },
        {
          "label": "Die Gerüchte ansprechen",
          "result": "",
          "target": "weg-7-1",
          "immediate": true
        }
      ],
      "recalls": {},
      "previousText": "Im August kommt ein Kollege nach dem Urlaub nicht zurück. Drei Aufträge liegen auf seinem Tisch. Sein Bruder arbeitet in derselben Halle und bekommt dauernd Fragen gestellt."
    },
    "weg-8-0": {
      "chapter": 14,
      "place": "Ein Blatt mit vielen Händen",
      "title": "Eine offene Frage formulieren",
      "art": 0,
      "text": "Ein Teil der Schicht möchte nur über Arbeitszeiten sprechen, ein anderer über Mitbestimmung.",
      "note": "1989 wuchs die Bereitschaft, Probleme öffentlich anzusprechen. Handlungsspielräume unterschieden sich von Betrieb zu Betrieb.",
      "choices": [
        {
          "label": "Beide Punkte aufnehmen",
          "result": "Das erste Treffen bekommt eine Tagesordnung mit zwei unterschiedlichen Anliegen.",
          "target": "weg-9"
        },
        {
          "label": "Vorschläge im Pausenraum sammeln",
          "result": "Auch schweigsame Kolleginnen können eine Frage hinzufügen.",
          "target": "weg-9"
        }
      ],
      "recalls": {}
    },
    "weg-8-1": {
      "chapter": 14,
      "place": "Ein Blatt mit vielen Händen",
      "title": "Mit dem Meister sprechen",
      "art": 0,
      "text": "Er sorgt sich um den Betrieb und um seine Stellung. Für den Abend bietet er einen Raum an, wenn jemand die Verantwortung übernimmt.",
      "note": "1989 wuchs die Bereitschaft, Probleme öffentlich anzusprechen. Handlungsspielräume unterschieden sich von Betrieb zu Betrieb.",
      "choices": [
        {
          "label": "Die Moderation teilen",
          "result": "Eine erfahrene Kollegin übernimmt mit dir die erste Runde.",
          "target": "weg-9"
        },
        {
          "label": "Ein Ergebnisprotokoll zusagen",
          "result": "Alle können später nachlesen, welche Vorschläge wirklich gemacht wurden.",
          "target": "weg-9"
        }
      ],
      "recalls": {}
    },
    "weg-8": {
      "chapter": 14,
      "place": "Leipzig",
      "title": "Ein Blatt mit vielen Händen",
      "art": 9,
      "text": "Im September möchte die Setzerin aus euren einzelnen Korrekturen ein Gespräch im Betrieb machen. Zum ersten Mal soll die Belegschaft selbst die Fragen setzen. Der Meister will vor dem Aushang die Tagesordnung sehen. Die Spätschicht hat bisher niemand gefragt.",
      "note": "1989 wuchs die Bereitschaft, Probleme öffentlich anzusprechen. Handlungsspielräume unterschieden sich von Betrieb zu Betrieb.",
      "choices": [
        {
          "label": "Eine offene Frage formulieren",
          "result": "",
          "target": "weg-8-0",
          "immediate": true
        },
        {
          "label": "Mit dem Meister sprechen",
          "result": "",
          "target": "weg-8-1",
          "immediate": true
        }
      ],
      "recalls": {
        "weg-6-0:0": "Sie streicht einen Satz und behält ihre eigene Stimme.",
        "weg-6-0:1": "Der Ausbilder sieht, dass der Bericht verschiedene Erfahrungen enthält.",
        "weg-6-1:0": "In deinem persönlichen Heft bleibt die ursprüngliche Frage lesbar.",
        "weg-6-1:1": "Du notierst die Antwort des Ausbilders, ohne sie als deine auszugeben."
      },
      "previousText": "Im September möchte die Setzerin einen Diskussionsabend im Betrieb. Der Meister erlaubt einen Aushang zur Schichtplanung. Über politische Fragen will er vorher sprechen."
    },
    "weg-9-0": {
      "chapter": 15,
      "place": "Montag, der 9. Oktober",
      "title": "Mit deiner Schwester an den Ring gehen",
      "art": 2,
      "text": "Eine Frau neben euch ruft nach Gewaltlosigkeit. Von deinem Platz aus siehst du nur einen kleinen Teil der Menge.",
      "note": "Am 9. Oktober blieb der befürchtete gewaltsame Einsatz in Leipzig aus. Der friedliche Verlauf wurde zu einem Wendepunkt. Er war vorher keineswegs sicher.",
      "choices": [
        {
          "label": "Deine unmittelbare Beobachtung merken",
          "result": "Später kannst du genau sagen, was du selbst gesehen hast.",
          "target": "weg-10"
        },
        {
          "label": "Bei deiner Schwester bleiben",
          "result": "Sie erzählt dir auf dem Heimweg, wann ihre Angst nachließ.",
          "target": "weg-10"
        }
      ],
      "recalls": {}
    },
    "weg-9-1": {
      "chapter": 15,
      "place": "Montag, der 9. Oktober",
      "title": "Bei der Großmutter bleiben",
      "art": 2,
      "text": "Sie hat Freunde auf der Straße. Ein Anruf meldet nur, dass zwei davon wieder zu Hause sind.",
      "note": "Am 9. Oktober blieb der befürchtete gewaltsame Einsatz in Leipzig aus. Der friedliche Verlauf wurde zu einem Wendepunkt. Er war vorher keineswegs sicher.",
      "choices": [
        {
          "label": "Die Anrufe mit Uhrzeit notieren",
          "result": "Ihr könnt die Rückkehr einzelner Menschen bestätigen.",
          "target": "weg-10"
        },
        {
          "label": "Den Abend gemeinsam verfolgen",
          "result": "Die Großmutter bleibt mit ihrer Sorge nicht allein und hört die späteren Berichte selbst.",
          "target": "weg-10"
        }
      ],
      "recalls": {}
    },
    "weg-9": {
      "chapter": 15,
      "place": "Leipzig",
      "title": "Montag, der 9. Oktober",
      "art": 12,
      "text": "Am 9. Oktober trifft Großmutters Frage auf einen Abend voller Angst. Was alle später über diesen Tag wissen werden, weißt du in dem Moment, in dem deine Schwester losgeht, noch nicht. Deine Schwester will losgehen. Die Großmutter möchte nicht allein beim Radio bleiben. Ihr müsst euch entscheiden, wer wen begleitet.",
      "note": "Am 9. Oktober blieb der befürchtete gewaltsame Einsatz in Leipzig aus. Der friedliche Verlauf wurde zu einem Wendepunkt. Er war vorher keineswegs sicher.",
      "choices": [
        {
          "label": "Mit deiner Schwester an den Ring gehen",
          "result": "",
          "target": "weg-9-0",
          "immediate": true
        },
        {
          "label": "Bei der Großmutter bleiben",
          "result": "",
          "target": "weg-9-1",
          "immediate": true
        }
      ],
      "recalls": {
        "weg-2-0:0": "Aus der Gesprächsrunde kennst du die Regel, nur sichere Angaben weiterzugeben. Am Ring kannst du nie zugleich vorn und hinten sehen.",
        "weg-2-0:1": "Die zweite Beobachtung deiner Nachbarin hat eine Zahl beim Auszählen geklärt. Auch heute Abend wird eine einzelne Stimme nur einen Teil der Geschichte erzählen.",
        "weg-2-1:0": "Mit der Setzerin hast du nach der Schicht freier sprechen können als während der Arbeit. Auf dem Ring treten solche Gespräche nun erstmals für viele sichtbar auf die Straße.",
        "weg-2-1:1": "Du hast der Setzerin den Unterschied von Beobachtung und Vermutung erklärt. Die Gerüchte vor diesem Montag machen genau diese Unterscheidung wieder wichtig."
      },
      "previousText": "Leipzig ist voller Gerüchte. Viele fürchten Gewalt. Am Abend demonstrieren etwa 70 000 Menschen friedlich. Wie dieser Abend ausgehen wird, weißt du im Moment deiner Entscheidung noch nicht. Deine Großmutter wartet am Radio."
    },
    "weg-10-0": {
      "chapter": 16,
      "place": "Eine Zahl für viele Menschen",
      "title": "Den Bildrand untersuchen",
      "art": 2,
      "text": "Am Rand beginnt eine Seitenstraße. Was dahinter geschah, bleibt außerhalb des Bildes.",
      "note": "Teilnehmerzahlen bei Demonstrationen sind Schätzungen. Fotos, zeitgenössische Berichte und spätere Rekonstruktionen haben unterschiedliche Aussagekraft.",
      "choices": [
        {
          "label": "Den Aufnahmeort benennen",
          "result": "Der Abzug bekommt eine genaue Ortsangabe ohne unhaltbaren Anspruch auf Vollständigkeit.",
          "target": "weg-11"
        },
        {
          "label": "Ein zweites Bild suchen",
          "result": "Unterschiedliche Blickrichtungen zeigen mehr vom Verlauf des Abends.",
          "target": "weg-11"
        }
      ],
      "recalls": {}
    },
    "weg-10-1": {
      "chapter": 16,
      "place": "Eine Zahl für viele Menschen",
      "title": "Die Berichte vergleichen",
      "art": 2,
      "text": "Ein Teilnehmer nennt die Zahl aus seiner Erinnerung, ein anderer aus einer späteren Zeitung.",
      "note": "Teilnehmerzahlen bei Demonstrationen sind Schätzungen. Fotos, zeitgenössische Berichte und spätere Rekonstruktionen haben unterschiedliche Aussagekraft.",
      "choices": [
        {
          "label": "Die Quellen getrennt aufschreiben",
          "result": "Die Herkunft der Schätzung bleibt nachvollziehbar.",
          "target": "weg-11"
        },
        {
          "label": "Die eigene Beobachtung ergänzen",
          "result": "Du schilderst die Stimmung an einem Ort und beanspruchst keinen Überblick über den ganzen Ring.",
          "target": "weg-11"
        }
      ],
      "recalls": {}
    },
    "weg-10-spur": {
      "chapter": 16,
      "place": "Eine Zahl für viele Menschen",
      "title": "Den Wahlaufruf neben das Foto legen",
      "art": 2,
      "text": "Auf der Bekanntmachung vom Frühjahr war Zustimmung erwartet worden. Das Foto vom Ring zeigt Menschen, die selbst kamen. Deine Schwester warnt auch hier davor, aus einem Bild auf die Meinung aller zu schließen.",
      "note": "Teilnehmerzahlen bei Demonstrationen sind Schätzungen. Fotos, zeitgenössische Berichte und spätere Rekonstruktionen haben unterschiedliche Aussagekraft.",
      "choices": [
        {
          "label": "Beide Bildunterschriften selbst verfassen",
          "result": "Absender, Ort und Zeitpunkt stehen jetzt unter jedem Stück.",
          "target": "weg-11"
        },
        {
          "label": "Die Großmutter beide Stücke beschreiben lassen",
          "result": "Ihre Fragen machen sichtbar, was weder Plakat noch Foto beantworten.",
          "target": "weg-11"
        }
      ],
      "recalls": {}
    },
    "weg-10": {
      "chapter": 16,
      "place": "Leipzig",
      "title": "Eine Zahl für viele Menschen",
      "art": 2,
      "text": "Das Foto vom Ring kann deinen Bericht ergänzen. Es kann für die Menschen außerhalb seines Bildrands nicht sprechen. Genau solche Grenzen soll die Großmutter verstehen. Die Aufnahme reicht nur bis an die nächste Seitenstraße. Neben dem Abzug steht eine Schätzung für den gesamten Abend.",
      "note": "Teilnehmerzahlen bei Demonstrationen sind Schätzungen. Fotos, zeitgenössische Berichte und spätere Rekonstruktionen haben unterschiedliche Aussagekraft.",
      "choices": [
        {
          "label": "Den Bildrand untersuchen",
          "result": "",
          "target": "weg-10-0",
          "immediate": true
        },
        {
          "label": "Die Berichte vergleichen",
          "result": "",
          "target": "weg-10-1",
          "immediate": true
        },
        {
          "label": "Den Wahlaufruf neben das Foto legen",
          "result": "",
          "target": "weg-10-spur",
          "immediate": true,
          "requires": "weg-1-0"
        }
      ],
      "recalls": {},
      "previousText": "Ende Oktober 1989. Jemand bringt ein Foto von einem Leipziger Montag mit. Unter dem Abzug steht eine geschätzte Zahl. Das Foto zeigt nur einen Ausschnitt der Straße. Die Großmutter fragt, woher die große Zahl komme."
    },
    "weg-11-0": {
      "chapter": 17,
      "place": "Was im November offen ist",
      "title": "Eine Ausgabe mit Stimmen aus Leipzig machen",
      "art": 13,
      "text": "Eine Kollegin möchte Reformen der DDR, eine andere möglichst bald die Einheit. Beide haben im Oktober demonstriert.",
      "note": "1989 stand der weitere Weg noch nicht fest. Die erste freie Volkskammerwahl fand im März 1990 statt, die deutsche Einheit am 3. Oktober.",
      "choices": [
        {
          "label": "Beide Standpunkte nebeneinander drucken",
          "result": "Dein Blatt hält einen Augenblick fest, in dem die Zukunft offen war.",
          "target": "schluss-0"
        },
        {
          "label": "Eine Frage an die Leser ergänzen",
          "result": "Die nächste Ausgabe beginnt mit Antworten aus der Nachbarschaft.",
          "target": "schluss-0"
        }
      ],
      "recalls": {}
    },
    "weg-11-1": {
      "chapter": 17,
      "place": "Was im November offen ist",
      "title": "Den ersten Besuch mit der Großmutter planen",
      "art": 3,
      "text": "Sie möchte eine Verwandte wiedersehen. Für sie ist die offene Grenze zuerst eine ganz persönliche Nachricht.",
      "note": "1989 stand der weitere Weg noch nicht fest. Die erste freie Volkskammerwahl fand im März 1990 statt, die deutsche Einheit am 3. Oktober.",
      "choices": [
        {
          "label": "Einen Brief voraus schicken",
          "result": "Die Verwandte kann euch am Bahnhof abholen.",
          "target": "schluss-1"
        },
        {
          "label": "Das Radio mitnehmen",
          "result": "Beim Treffen erzählt die Großmutter, was ein fehlendes Ersatzteil mit diesem Jahr zu tun hatte.",
          "target": "schluss-1"
        }
      ],
      "recalls": {}
    },
    "weg-11": {
      "chapter": 17,
      "place": "Leipzig",
      "title": "Was im November offen ist",
      "art": 13,
      "text": "Die Grenze ist im November offen. Was die Großmutter an diesem Abend aus dem Radio hört, ist noch kein feststehender Ausgang der Revolution. Deine eigenen Worte können ihr jetzt mehr erzählen als die Gerätegeschichte vom Frühjahr. Deine Großmutter stellt das Radio leiser und fragt, was du jetzt selbst erzählen willst.",
      "note": "1989 stand der weitere Weg noch nicht fest. Die erste freie Volkskammerwahl fand im März 1990 statt, die deutsche Einheit am 3. Oktober.",
      "choices": [
        {
          "label": "Eine Ausgabe mit Stimmen aus Leipzig machen",
          "result": "",
          "target": "weg-11-0",
          "immediate": true
        },
        {
          "label": "Den ersten Besuch mit der Großmutter planen",
          "result": "",
          "target": "weg-11-1",
          "immediate": true
        }
      ],
      "recalls": {
        "weg-2-0:0": "Der Bekannte lädt euch zu einer Gesprächsrunde ein.",
        "weg-2-0:1": "Eine Nachbarin bestätigt die Ziffer. Du bleibst mit der Gruppe in Verbindung.",
        "weg-2-1:0": "Die Werkstatt wird dein Ort, Veränderungen zu verfolgen.",
        "weg-2-1:1": "Die Setzerin vertraut dir später weitere Fragen für das Lehrlingsheft an."
      },
      "previousText": "Nach der Grenzöffnung vom 9. November fragt die Großmutter, ob jetzt schon entschieden sei, wie Deutschland künftig aussieht. Im Betrieb wird über freie Wahlen gesprochen. Die offene Grenze hat diese Fragen erst dringlicher gemacht."
    },
    "bogen-0-0": {
      "chapter": 4,
      "art": 11,
      "note": "Bürger dokumentierten bei der DDR-Kommunalwahl am 7. Mai 1989 lokale Auszählungen. Der Vergleich mit veröffentlichten Ergebnissen machte Fälschungen nachweisbar.",
      "place": "Leipzig",
      "title": "Eine Ziffer aus der Schule",
      "text": "Leipzig, Mai 1989. Anjas Schwester hat das Ergebnis ihres Wahllokals auf einen Einkaufszettel geschrieben. Beim Frühstück fällt ein Tropfen Kaffee genau über die letzte Ziffer. Die Zahl passt nicht eindeutig zu dem, was am Abend verkündet wurde. Die Großmutter dreht am Radio. „Was weißt du denn selbst?“",
      "choices": [
        {
          "label": "Die Schwester den Ablauf noch einmal erzählen lassen",
          "result": "Du hältst getrennt fest, was sie hörte und was sie wirklich sah.",
          "target": "bogen-0-1"
        },
        {
          "label": "Den Zettel mit einer zweiten Beobachtung vergleichen",
          "result": "Eine Freundin hat die Zahl vorgelesen gehört, ihre eigene Abschrift aber schon weitergegeben.",
          "target": "bogen-0-1"
        }
      ],
      "recalls": {}
    },
    "bogen-0-1": {
      "chapter": 5,
      "art": 4,
      "note": "Bürger dokumentierten bei der DDR-Kommunalwahl am 7. Mai 1989 lokale Auszählungen. Der Vergleich mit veröffentlichten Ergebnissen machte Fälschungen nachweisbar.",
      "place": "Leipzig",
      "title": "Der zweite Beobachter",
      "text": "Ein Gemeindemitglied kennt jemanden, der bis zum Ende im Raum war. Eine Frau aus dem Nachbarhaus hat dagegen vor allem die verschiedenen Wahlbezirke genau notiert. Vielleicht liegt der Widerspruch in der Zahl, vielleicht vergleicht ihr die falschen Orte. Vor der nächsten Gesprächsrunde kannst du nur einer Spur nachgehen.",
      "choices": [
        {
          "label": "Den Beobachter im Gemeindehaus besuchen",
          "result": "Deine Schwester gibt dir ihre Notiz für den Vergleich mit.",
          "target": "bogen-0-2"
        },
        {
          "label": "Mit der Nachbarin die Bezirke auseinanderhalten",
          "result": "Sie breitet die offiziellen Bekanntmachungen auf dem Küchentisch aus.",
          "target": "bogen-0-5"
        }
      ],
      "recalls": {}
    },
    "bogen-0-2": {
      "chapter": 6,
      "art": 6,
      "note": "Bürger dokumentierten bei der DDR-Kommunalwahl am 7. Mai 1989 lokale Auszählungen. Der Vergleich mit veröffentlichten Ergebnissen machte Fälschungen nachweisbar.",
      "place": "Leipzig",
      "title": "Der Mann am Fenster",
      "text": "Im Gemeinderaum sitzt ein Schlosser in Arbeitskleidung. Er sah die Tische vom Fenster aus, hörte jedoch die Ansage kaum. Seine Notiz trägt eine klare Zahl. Er erinnert sich, dass sie ihm eine Frau nebenan genannt hat. Dieser Unterschied geht beim Abschreiben leicht verloren.",
      "choices": [
        {
          "label": "Seine Sichtlinie skizzieren",
          "result": "Die Gruppe erkennt, was er selbst sehen konnte.",
          "target": "bogen-0-3"
        },
        {
          "label": "Nach der Frau neben ihm fragen",
          "result": "Er nennt dir eine ehemalige Kollegin, die bereit ist, selbst über den Abend zu sprechen.",
          "target": "bogen-0-3"
        }
      ],
      "recalls": {}
    },
    "bogen-0-3": {
      "chapter": 7,
      "art": 4,
      "note": "Bürger dokumentierten bei der DDR-Kommunalwahl am 7. Mai 1989 lokale Auszählungen. Der Vergleich mit veröffentlichten Ergebnissen machte Fälschungen nachweisbar.",
      "place": "Leipzig",
      "title": "Die Kollegin nach der Schicht",
      "text": "Die Frau kommt erst spät nach Hause. Sie bestätigt eine kleine Zahl, aber nur für einen einzelnen Stapel. Deine Schwester meinte, es gehe um die Summe. Die beiden Menschen widersprechen sich vielleicht überhaupt nicht. Ein Freund erwartet schon deine „Bestätigung“.",
      "choices": [
        {
          "label": "Die Bedeutung des Stapels ausdrücklich erfragen",
          "result": "Die Frau unterscheidet in ihren Worten Teilzählung und Gesamtergebnis.",
          "target": "bogen-0-4"
        },
        {
          "label": "Dem Freund die offene Frage melden",
          "result": "Er wartet mit dem Weitererzählen, bis die Angaben vergleichbar sind.",
          "target": "bogen-0-4"
        }
      ],
      "recalls": {}
    },
    "bogen-0-4": {
      "chapter": 8,
      "art": 6,
      "note": "Bürger dokumentierten bei der DDR-Kommunalwahl am 7. Mai 1989 lokale Auszählungen. Der Vergleich mit veröffentlichten Ergebnissen machte Fälschungen nachweisbar.",
      "place": "Leipzig",
      "title": "Die Abschrift im Kreis",
      "text": "In der Runde liegt dein Zettel neben einer viel vollständigeren Beobachtung aus einem anderen Lokal. Der Leiter möchte beide in eine Liste schreiben. Das schafft Überblick, kann aber die Unterschiede zwischen sicheren und offenen Angaben verdecken.",
      "choices": [
        {
          "label": "Unsichere Stellen sichtbar lassen",
          "result": "Die Liste trägt eine eigene Spalte für Beobachtung und Auskunft.",
          "target": "bogen-0-8"
        },
        {
          "label": "Die beiden Berichte getrennt vorlesen",
          "result": "Die Gruppe hört die Unterschiede, bevor sie eine gemeinsame Aussage formuliert.",
          "target": "bogen-0-8"
        }
      ],
      "recalls": {}
    },
    "bogen-0-5": {
      "chapter": 6,
      "art": 11,
      "note": "Eine einzelne Beobachtung ist an Ort und Zeitpunkt gebunden. Die erfundene Familie erlebt einen Teil der breiteren Kontrollbewegung.",
      "place": "Leipzig",
      "title": "Die Grenze auf dem Plan",
      "text": "Die Nachbarin schiebt zwei Karten nebeneinander. Dieselbe Straße liegt mit geraden und ungeraden Hausnummern in zwei verschiedenen Wahlbezirken. Ein Nachbar hat nur die Straße genannt. Ihr wisst noch gar nicht, ob er dieselben Tische gesehen hat wie deine Schwester.",
      "choices": [
        {
          "label": "Die Hausnummer nachfragen",
          "result": "Eine zweite Beobachtung gehört tatsächlich zu einem anderen Lokal.",
          "target": "bogen-0-6"
        },
        {
          "label": "Die beiden Schulgebäude vergleichen",
          "result": "Eine Turnhalle ist als eigener Auszählungsraum verzeichnet.",
          "target": "bogen-0-6"
        }
      ],
      "recalls": {}
    },
    "bogen-0-6": {
      "chapter": 7,
      "art": 4,
      "note": "Eine einzelne Beobachtung ist an Ort und Zeitpunkt gebunden. Die erfundene Familie erlebt einen Teil der breiteren Kontrollbewegung.",
      "place": "Leipzig",
      "title": "Der Junge auf dem Fahrrad",
      "text": "Ein Schüler hat für seine Mutter einen Zettel abgeholt. Er kann den Raum an der grünen Wandfarbe erkennen. Er war bei der Auszählung längst weg. Die Erinnerung reicht für den Ort, aber weder für die Uhrzeit noch für eine Stimmenzahl.",
      "choices": [
        {
          "label": "Nur die Ortsangabe übernehmen",
          "result": "Der Bericht enthält jetzt eine belastbare Zuordnung und eine offen gelassene Zahl.",
          "target": "bogen-0-7"
        },
        {
          "label": "Die Mutter um ihre eigene Beobachtung bitten",
          "result": "Sie kann sagen, wann sie ging und was danach außerhalb ihrer Sicht lag.",
          "target": "bogen-0-7"
        }
      ],
      "recalls": {}
    },
    "bogen-0-7": {
      "chapter": 8,
      "art": 6,
      "note": "Eine einzelne Beobachtung ist an Ort und Zeitpunkt gebunden. Die erfundene Familie erlebt einen Teil der breiteren Kontrollbewegung.",
      "place": "Leipzig",
      "title": "Die Liste hinter der Wohnungstür",
      "text": "Vor dem Wohnzimmer spielen Kinder. Die Nachbarin möchte keine Namen der Beobachter am schwarzen Brett sehen. Trotzdem soll später nachvollziehbar sein, welche Angaben zusammengehören. Sie bietet an, bei der Aussprache selbst zu erklären, was sie geprüft hat.",
      "choices": [
        {
          "label": "Eine ortsbezogene Übersicht vorbereiten",
          "result": "Die Gruppe kann Zahlen vergleichen, ohne private Adressen auszuhängen.",
          "target": "bogen-0-8"
        },
        {
          "label": "Die Nachbarin einladen",
          "result": "Sie kann die Grenzen ihrer eigenen Schlussfolgerung persönlich vertreten.",
          "target": "bogen-0-8"
        }
      ],
      "recalls": {}
    },
    "bogen-0-8": {
      "chapter": 9,
      "art": 10,
      "note": "Bürger dokumentierten bei der DDR-Kommunalwahl am 7. Mai 1989 lokale Auszählungen. Der Vergleich mit veröffentlichten Ergebnissen machte Fälschungen nachweisbar.",
      "place": "Leipzig",
      "title": "Die Frage der Großmutter",
      "text": "Zurück in der Küche legt die Großmutter den Finger auf den braunen Kaffeefleck. „Könnt ihr jetzt beweisen, was in der ganzen Stadt war?“ Du kannst ihr erklären, warum eine verlässliche Beobachtung wichtig ist und für eine ganze Stadt weitere Beobachtungen nötig sind.",
      "choices": [
        {
          "label": "Ihr den sichersten Einzelfall zeigen",
          "result": "Sie erkennt den Unterschied zwischen einer überprüften Zahl und einer großen Behauptung.",
          "target": "bogen-0-9"
        },
        {
          "label": "Eine Karte mit offenen Feldern machen",
          "result": "Die leeren Felder werden zu Fragen für weitere Gespräche.",
          "target": "bogen-0-9"
        }
      ],
      "recalls": {
        "bogen-0-4:0": "Die Liste trägt eine eigene Spalte für Beobachtung und Auskunft.",
        "bogen-0-4:1": "Die Gruppe hört die Unterschiede, bevor sie eine gemeinsame Aussage formuliert.",
        "bogen-0-7:0": "Die Gruppe kann Zahlen vergleichen, ohne private Adressen auszuhängen.",
        "bogen-0-7:1": "Sie kann die Grenzen ihrer eigenen Schlussfolgerung persönlich vertreten."
      }
    },
    "bogen-0-9": {
      "chapter": 10,
      "art": 6,
      "note": "Bürger dokumentierten bei der DDR-Kommunalwahl am 7. Mai 1989 lokale Auszählungen. Der Vergleich mit veröffentlichten Ergebnissen machte Fälschungen nachweisbar.",
      "place": "Leipzig",
      "title": "Der Brief, den jemand unterschreibt",
      "text": "Eine Eingabe an die zuständige Stelle liegt auf dem Tisch. Deine Schwester möchte ihre Beobachtung mit Namen vertreten. Andere Personen haben nur im kleinen Kreis gesprochen. Aus einer gemeinsamen Untersuchung folgt keine automatische Erlaubnis, sie alle zu nennen.",
      "choices": [
        {
          "label": "Nur freiwillige Namen übernehmen",
          "result": "Die Eingabe enthält weniger Namen, aber jede Person kennt ihren Wortlaut.",
          "target": "bogen-0-10"
        },
        {
          "label": "Beobachtung und persönliche Aussage trennen",
          "result": "Die Schwester unterschreibt ihren Teil. Andere können später selbst ergänzen.",
          "target": "bogen-0-10"
        }
      ],
      "recalls": {}
    },
    "bogen-0-10": {
      "chapter": 11,
      "art": 10,
      "note": "Bürger dokumentierten bei der DDR-Kommunalwahl am 7. Mai 1989 lokale Auszählungen. Der Vergleich mit veröffentlichten Ergebnissen machte Fälschungen nachweisbar.",
      "place": "Leipzig",
      "title": "Der Ton am Ende der Skala",
      "text": "Das Radio bleibt auf einer Frequenz unzuverlässig. Die Großmutter tippt ans Gehäuse, als könne sie so die Lücke in jeder Meldung schließen. Du hast in diesen Tagen etwas anderes gelernt. Welchen Gegenstand behältst du für die kommenden Monate griffbereit?",
      "choices": [
        {
          "label": "Die Karte der Beobachtungsorte aufheben",
          "result": "Am Ring wirst du genauer unterscheiden, wo eine Aussage entstanden ist.",
          "target": "weg-3"
        },
        {
          "label": "Das Blatt mit den bestätigten Stimmen verwahren",
          "result": "Du kannst später zeigen, wie aus einzelnen Beobachtungen eine überprüfbare Frage wurde.",
          "target": "weg-3"
        }
      ],
      "recalls": {}
    },
    "ausklang-0": {
      "chapter": 18,
      "art": 13,
      "note": "Bürger dokumentierten bei der DDR-Kommunalwahl am 7. Mai 1989 lokale Auszählungen. Der Vergleich mit veröffentlichten Ergebnissen machte Fälschungen nachweisbar.",
      "place": "Wer kann das bezeugen?",
      "title": "Der Mann am Fenster hört mit",
      "text": "Im November liegt deine erste Beobachtung wieder auf dem Küchentisch. Der Schlosser vom Gemeindehaus hat inzwischen den Ring mit eigenen Augen gesehen. Die Großmutter möchte aus dem Radio erfahren, was alle Demonstranten wollten. Du weißt, wie wenig ein einzelnes Fenster dafür genügt.",
      "choices": [
        {
          "label": "Zwei selbst erlebte Berichte nebeneinanderstellen",
          "result": "",
          "target": "epilog-0-0",
          "immediateEnd": true
        },
        {
          "label": "Die eigene Beobachtung begrenzen",
          "result": "",
          "target": "epilog-0-1",
          "immediateEnd": true
        }
      ],
      "recalls": {
        "bogen-0-10:0": "Am Ring wirst du genauer unterscheiden, wo eine Aussage entstanden ist.",
        "bogen-0-10:1": "Du kannst später zeigen, wie aus einzelnen Beobachtungen eine überprüfbare Frage wurde."
      }
    },
    "ausklang-1": {
      "chapter": 18,
      "art": 13,
      "note": "Eine einzelne Beobachtung ist an Ort und Zeitpunkt gebunden. Die erfundene Familie erlebt einen Teil der breiteren Kontrollbewegung.",
      "place": "Wer kann das bezeugen?",
      "title": "Die Karte der offenen Stellen",
      "text": "Neben der alten Wahlbezirkskarte liegt ein neuer Fahrplan. Die Grenze ist offen; die politische Zukunft ist im November noch offen. Deine Schwester fragt, ob ihr die Lücken auf der Karte jetzt einfach ausfüllen könnt. Ein späteres Ereignis beweist keine frühere Einzelbeobachtung.",
      "choices": [
        {
          "label": "Die offenen Stellen sichtbar lassen",
          "result": "",
          "target": "epilog-1-0",
          "immediateEnd": true
        },
        {
          "label": "Neue Erinnerungen als spätere Stimmen ergänzen",
          "result": "",
          "target": "epilog-1-1",
          "immediateEnd": true
        }
      ],
      "recalls": {
        "bogen-0-10:0": "Am Ring wirst du genauer unterscheiden, wo eine Aussage entstanden ist.",
        "bogen-0-10:1": "Du kannst später zeigen, wie aus einzelnen Beobachtungen eine überprüfbare Frage wurde."
      }
    },
    "bogen-1-0": {
      "chapter": 4,
      "art": 7,
      "note": "Druckerzeugnisse wurden in der SED-Diktatur politisch kontrolliert. Handlungsspielräume unterschieden sich nach Betrieb, Inhalt und Situation.",
      "place": "Leipzig",
      "title": "Die Bleizeile im Abfallkasten",
      "text": "Im Betrieb findest du deinen Text über die Großmutter gekürzt wieder. Geblieben ist der hilfsbereite Kollege, verschwunden ist ihre Frage, warum man für einen Radioersatz so lange suchen muss. Erst jetzt merkst du, dass ein zutreffender Satz durch seine Nachbarsätze eine andere Geschichte erzählen kann.",
      "choices": [
        {
          "label": "Die beiden Fassungen nebeneinander lesen",
          "result": "Die Kürzung lässt sich an einer bestimmten Stelle zeigen.",
          "target": "bogen-1-1"
        },
        {
          "label": "Die Setzerin nach dem Auftrag fragen",
          "result": "Sie kennt die verlangte Länge, aber noch nicht den Grund für genau diesen Schnitt.",
          "target": "bogen-1-1"
        }
      ],
      "recalls": {}
    },
    "bogen-1-1": {
      "chapter": 5,
      "art": 7,
      "note": "Druckerzeugnisse wurden in der SED-Diktatur politisch kontrolliert. Handlungsspielräume unterschieden sich nach Betrieb, Inhalt und Situation.",
      "place": "Leipzig",
      "title": "Die Stimme und die Form",
      "text": "Der Ausbilder nennt Platzmangel. Die Setzerin möchte mit dir versuchen, den vollständigen Gedanken in die vorhandene Spalte zu bringen. Deine Großmutter fragt stattdessen, ob sie den überarbeiteten Text überhaupt noch als ihren gelten lassen soll. Beide Wege kosten einen ganzen Nachmittag.",
      "choices": [
        {
          "label": "Mit der Setzerin den Satz umbauen",
          "result": "Sie legt die Druckfahne neben deine erste Handschrift.",
          "target": "bogen-1-2"
        },
        {
          "label": "Die Großmutter über ihre Stimme entscheiden lassen",
          "result": "Du bringst ihr beide Fassungen zum Küchentisch.",
          "target": "bogen-1-5"
        }
      ],
      "recalls": {}
    },
    "bogen-1-2": {
      "chapter": 6,
      "art": 8,
      "note": "Druckerzeugnisse wurden in der SED-Diktatur politisch kontrolliert. Handlungsspielräume unterschieden sich nach Betrieb, Inhalt und Situation.",
      "place": "Leipzig",
      "title": "Ein Zentimeter Papier",
      "text": "Die Fahne ragt um eine Zeile über den vorhandenen Raum. In einer Anzeige nebenan steht eine Leerzeile, die man verlegen könnte. Du darfst den technischen Spielraum prüfen. Ob die Frage anschließend genehmigt wird, ist eine andere Sache.",
      "choices": [
        {
          "label": "Eine kürzere eigene Einleitung setzen",
          "result": "Die Frage bleibt vollständig und passt in die Spalte.",
          "target": "bogen-1-3"
        },
        {
          "label": "Eine zweite Satzprobe machen",
          "result": "Du kannst dem Ausbilder zeigen, dass der Platz allein den Schnitt nicht erzwingt.",
          "target": "bogen-1-3"
        }
      ],
      "recalls": {}
    },
    "bogen-1-3": {
      "chapter": 7,
      "art": 7,
      "note": "Druckerzeugnisse wurden in der SED-Diktatur politisch kontrolliert. Handlungsspielräume unterschieden sich nach Betrieb, Inhalt und Situation.",
      "place": "Leipzig",
      "title": "Der Kollege mit dem Ersatzteil",
      "text": "Der Helfer aus der Radiogeschichte erkennt seine Werkbank auf dem Blatt. Er möchte genannt werden, aber nicht wie ein Beweis dafür aussehen, dass jedes Versorgungsproblem von Nachbarn gelöst werden kann. Seine eigene Mutter wartet noch auf ein Teil.",
      "choices": [
        {
          "label": "Die Reichweite seiner Hilfe genau beschreiben",
          "result": "Im Text wird aus einer einzelnen gelungenen Reparatur kein allgemeines Versprechen.",
          "target": "bogen-1-4"
        },
        {
          "label": "Ihm seine Passage vorlesen",
          "result": "Er korrigiert, welches Teil er tatsächlich auftreiben konnte.",
          "target": "bogen-1-4"
        }
      ],
      "recalls": {}
    },
    "bogen-1-4": {
      "chapter": 8,
      "art": 7,
      "note": "Druckerzeugnisse wurden in der SED-Diktatur politisch kontrolliert. Handlungsspielräume unterschieden sich nach Betrieb, Inhalt und Situation.",
      "place": "Leipzig",
      "title": "Der zweite Korrekturabzug",
      "text": "Der Ausbilder sieht, dass die Frage in die Spalte passt. „Und wer verantwortet das?“ Zum ersten Mal sagt er deutlich, dass die Kürzung eine inhaltliche Entscheidung war. Die Setzerin wartet. Du kannst einen begrenzten Bericht retten oder die Differenz offen festhalten.",
      "choices": [
        {
          "label": "Eine freigabefähige Sachangabe aushandeln",
          "result": "Die tatsächliche Wartezeit bleibt im Heft, auch wenn die politische Frage fehlt.",
          "target": "bogen-1-8"
        },
        {
          "label": "Um eine klare Kennzeichnung als gekürzte Fassung bitten",
          "result": "Der Ausbilder lehnt das ab. Die vollständige Fahne bleibt als dein privater Beleg erhalten.",
          "target": "bogen-1-8"
        }
      ],
      "recalls": {}
    },
    "bogen-1-5": {
      "chapter": 6,
      "art": 10,
      "note": "Persönlicher Alltag und öffentliche Darstellung konnten auseinanderliegen. Anjas Radiobericht ist eine erfundene Geschichte über diesen Unterschied.",
      "place": "Leipzig",
      "title": "Der vertraute Sender",
      "text": "An der Küchenuhr ist es nach sechs. Die Großmutter dreht den Knopf und hört ein Gemisch aus Stimmen und Rauschen. „So habe ich das nie gemeint“, sagt sie über den kurzen Text. Du glaubtest, ihr mit einem freundlichen Porträt einen Gefallen getan zu haben.",
      "choices": [
        {
          "label": "Sie die entscheidende Stelle diktieren lassen",
          "result": "Ihre neue Formulierung besteht aus einer konkreten Woche des Wartens.",
          "target": "bogen-1-6"
        },
        {
          "label": "Sie fragen, ob sie überhaupt genannt werden will",
          "result": "Sie erlaubt ihren Namen nur bei der Fassung, die sie selbst gelesen hat.",
          "target": "bogen-1-6"
        }
      ],
      "recalls": {}
    },
    "bogen-1-6": {
      "chapter": 7,
      "art": 10,
      "note": "Persönlicher Alltag und öffentliche Darstellung konnten auseinanderliegen. Anjas Radiobericht ist eine erfundene Geschichte über diesen Unterschied.",
      "place": "Leipzig",
      "title": "Der Besuch der Verkäuferin",
      "text": "Die Verkäuferin vom Ersatzteilladen wohnt zwei Straßen weiter. Sie hat manchen Ärger der Kunden persönlich abgefangen. Die Großmutter möchte sie nicht verantwortlich machen. Umgekehrt soll auch nicht so klingen, als wäre das fehlende Teil ihre eigene Schuld gewesen.",
      "choices": [
        {
          "label": "Die beiden über den Bestellweg sprechen lassen",
          "result": "Du erfährst, an welcher Station die Auskunft tatsächlich endete.",
          "target": "bogen-1-7"
        },
        {
          "label": "Getrennte Aussagen notieren",
          "result": "Beide Perspektiven bleiben erkennbar, auch wenn sie an verschiedenen Tagen begannen.",
          "target": "bogen-1-7"
        }
      ],
      "recalls": {}
    },
    "bogen-1-7": {
      "chapter": 8,
      "art": 10,
      "note": "Persönlicher Alltag und öffentliche Darstellung konnten auseinanderliegen. Anjas Radiobericht ist eine erfundene Geschichte über diesen Unterschied.",
      "place": "Leipzig",
      "title": "Das eigene Wort",
      "text": "Die Großmutter hat lange überlegt. Sie will ihren Namen nur unter den Satz setzen, dessen Bedeutung sie kennt. Das kann bedeuten, dass der ganze Text aus dem Lehrlingsheft fällt. Sie trägt die Entscheidung, du trägst die Enttäuschung zur Redaktion.",
      "choices": [
        {
          "label": "Ihre Bedingung schriftlich mitnehmen",
          "result": "Der Ausbilder sieht den genauen Wortlaut ihrer Erlaubnis.",
          "target": "bogen-1-8"
        },
        {
          "label": "Eine namenlose Zusammenfassung anbieten",
          "result": "Die Beobachtung kann erscheinen, die persönliche Stimme gehört weiter allein der Großmutter.",
          "target": "bogen-1-8"
        }
      ],
      "recalls": {}
    },
    "bogen-1-8": {
      "chapter": 9,
      "art": 8,
      "note": "Druckerzeugnisse wurden in der SED-Diktatur politisch kontrolliert. Handlungsspielräume unterschieden sich nach Betrieb, Inhalt und Situation.",
      "place": "Leipzig",
      "title": "Ein Nachmittag am Setzkasten",
      "text": "Im Betrieb wird inzwischen über die Wahl gesprochen. Die Setzerin denkt an eure Radiogeschichte. „Wenn schon bei einem Ersatzteil ein Halbsatz verschwindet, was wird dann aus einer Zahl?“ Ihr könnt die Wahl nicht aus einer Radioanekdote erklären. Wohl aber habt ihr einen Weg gelernt, Aussagen zu prüfen.",
      "choices": [
        {
          "label": "Original und Druckfassung datieren",
          "result": "Die beiden Blätter bleiben als Vergleich beieinander.",
          "target": "bogen-1-9"
        },
        {
          "label": "Die Herkunft einer Meldung notieren",
          "result": "Die Redaktion weiß künftig, ob ihr selbst etwas gesehen oder von jemandem gehört habt.",
          "target": "bogen-1-9"
        }
      ],
      "recalls": {
        "bogen-1-4:0": "Die tatsächliche Wartezeit bleibt im Heft, auch wenn die politische Frage fehlt.",
        "bogen-1-4:1": "Der Ausbilder lehnt das ab. Die vollständige Fahne bleibt als dein privater Beleg erhalten.",
        "bogen-1-7:0": "Der Ausbilder sieht den genauen Wortlaut ihrer Erlaubnis.",
        "bogen-1-7:1": "Die Beobachtung kann erscheinen, die persönliche Stimme gehört weiter allein der Großmutter."
      }
    },
    "bogen-1-9": {
      "chapter": 10,
      "art": 7,
      "note": "Druckerzeugnisse wurden in der SED-Diktatur politisch kontrolliert. Handlungsspielräume unterschieden sich nach Betrieb, Inhalt und Situation.",
      "place": "Leipzig",
      "title": "Die Frage des Lehrlingssprechers",
      "text": "Er möchte eure Erfahrung im Pausenraum erzählen und fragt nach einem Beispiel. Ein Kollege ruft schon den Namen der Verkäuferin. Du weißt, wie leicht eine genaue Kritik in einen persönlichen Vorwurf kippt. Ein Satz kann das Gespräch noch verändern.",
      "choices": [
        {
          "label": "Die zwei Fassungen ohne Namen vergleichen",
          "result": "Im Mittelpunkt steht die Veränderung des Texts, nicht eine einzelne Mitarbeiterin.",
          "target": "bogen-1-10"
        },
        {
          "label": "Auf die Wartezeit zurückkommen",
          "result": "Die Gruppe bespricht eine überprüfbare Erfahrung aus ihrem eigenen Alltag.",
          "target": "bogen-1-10"
        }
      ],
      "recalls": {}
    },
    "bogen-1-10": {
      "chapter": 11,
      "art": 10,
      "note": "Druckerzeugnisse wurden in der SED-Diktatur politisch kontrolliert. Handlungsspielräume unterschieden sich nach Betrieb, Inhalt und Situation.",
      "place": "Leipzig",
      "title": "Das Heft für später",
      "text": "Als du die Druckfahne zusammenlegst, kommt die Großmutter mit dem Radio im Arm. Der Empfang ist besser geworden, sobald das kleine Ersatzstück sitzt. Sie will wissen, was aus ihrem Satz geworden ist. Du kannst ihr nun eine ehrliche Antwort geben.",
      "choices": [
        {
          "label": "Die ungekürzte Seite mit ihr aufheben",
          "result": "Im Herbst kannst du eine frühere Grenze des Sagbaren an einem konkreten Blatt zeigen.",
          "target": "weg-6"
        },
        {
          "label": "Die gedruckte Fassung gemeinsam kommentieren",
          "result": "Der Rand trägt künftig die Stimme, die beim Kürzen verloren ging.",
          "target": "weg-6"
        }
      ],
      "recalls": {}
    },
    "ausklang-2": {
      "chapter": 18,
      "art": 13,
      "note": "Druckerzeugnisse wurden in der SED-Diktatur politisch kontrolliert. Handlungsspielräume unterschieden sich nach Betrieb, Inhalt und Situation.",
      "place": "Wer kann das bezeugen?",
      "title": "Die zurückgelegte Fahne",
      "text": "Als die Setzerin im November deine vollständige Fahne zurückgibt, passt sie noch auf denselben Tisch. Was sich verändert hat, ist die Möglichkeit, die Frage öffentlich zu stellen. Die Großmutter möchte den Text vor der Veröffentlichung noch einmal lesen.",
      "choices": [
        {
          "label": "Mit ihrer Zustimmung die vollständige Fassung setzen",
          "result": "",
          "target": "epilog-2-0",
          "immediateEnd": true
        },
        {
          "label": "Beide Fassungen mit Datum zeigen",
          "result": "",
          "target": "epilog-2-1",
          "immediateEnd": true
        }
      ],
      "recalls": {
        "bogen-1-10:0": "Im Herbst kannst du eine frühere Grenze des Sagbaren an einem konkreten Blatt zeigen.",
        "bogen-1-10:1": "Der Rand trägt künftig die Stimme, die beim Kürzen verloren ging."
      }
    },
    "ausklang-3": {
      "chapter": 18,
      "art": 13,
      "note": "Persönlicher Alltag und öffentliche Darstellung konnten auseinanderliegen. Anjas Radiobericht ist eine erfundene Geschichte über diesen Unterschied.",
      "place": "Wer kann das bezeugen?",
      "title": "Großmutters Stimme",
      "text": "Das Radio funktioniert wieder. Die Großmutter stellt es leiser, damit sie ihren neuen Satz selbst lesen kann. „Als ihr damals gefragt habt, wollte ich nur wissen, wo das Teil bleibt.“ Erst viele kleine Erfahrungen haben daraus eine politische Geschichte gemacht.",
      "choices": [
        {
          "label": "Ihr die letzte Zeile überlassen",
          "result": "",
          "target": "epilog-3-0",
          "immediateEnd": true
        },
        {
          "label": "Den Brief für den Besuch mit ihr schreiben",
          "result": "",
          "target": "epilog-3-1",
          "immediateEnd": true
        }
      ],
      "recalls": {
        "bogen-1-10:0": "Im Herbst kannst du eine frühere Grenze des Sagbaren an einem konkreten Blatt zeigen.",
        "bogen-1-10:1": "Der Rand trägt künftig die Stimme, die beim Kürzen verloren ging."
      }
    }
  },
  "endings": {
    "ende-0": {
      "title": "Das offene Blatt",
      "text": "Die Stimmen aus dem Gemeinderaum stehen jetzt neben denen der Straße. Deine Ausgabe bewahrt, wie unterschiedlich Menschen im Herbst 1989 über ihre Zukunft dachten."
    },
    "ende-1": {
      "title": "Besuch nach dem Montag",
      "text": "Der Weg zum Bahnhof beginnt diesmal ohne Gewissheit über die Zukunft, aber mit einem möglichen Wiedersehen. Die Großmutter gibt dem historischen Umbruch einen vertrauten Namen."
    },
    "ende-2": {
      "title": "Die freigegebene Zeile",
      "text": "In der Setzerei erscheint eine Frage, die im Frühjahr noch gestrichen wurde. Die Antwort geben die Menschen selbst, und längst nicht alle geben dieselbe."
    },
    "ende-3": {
      "title": "Die Fahrt der Großmutter",
      "text": "Dein erster Text handelte von ihrem Radio. Am Bahnsteig berichtet die Großmutter nun von ihrem eigenen Herbst. Ihre Stimme gehört zu deiner Geschichte der Revolution."
    },
    "epilog-0-0": {
      "title": "Die Stimmen vom Ring",
      "text": "Die neue Ausgabe trägt zwei verschiedene Hoffnungen vom selben Abend. Deine Großmutter erkennt die Leute hinter den Stimmen, ohne sie zu einer einzigen Meinung zu machen."
    },
    "epilog-0-1": {
      "title": "Vom Fenster aus",
      "text": "Dein Bericht nennt Ort, Zeit und die Grenzen deiner Sicht. Eine Zeitung kann nun Fragen offen drucken, für die im Frühjahr noch kein Platz gewesen wäre."
    },
    "epilog-1-0": {
      "title": "Eine ehrliche Karte",
      "text": "Die Karte zeigt eine nachgewiesene Unstimmigkeit und offene Felder. Sie erzählt davon, wie Bürger Kontrolle einforderten, ohne dass eure Familie alles allein wissen musste."
    },
    "epilog-1-1": {
      "title": "Der zweite Eintrag",
      "text": "Zusätzliche Berichte erhalten ihr eigenes Datum. Neben der Karte steht jetzt auch der Wunsch deiner Großmutter nach einem Besuch, der im Frühjahr kaum vorstellbar war."
    },
    "epilog-2-0": {
      "title": "Die fehlende Zeile",
      "text": "Dein erster Satz aus der Küche steht nun in einer Zeitung, die ihn ausdrücklich der Sprecherin zuschreibt. Der offene Ausgang des Herbstes bleibt Teil der Geschichte."
    },
    "epilog-2-1": {
      "title": "Die Seite vom Frühjahr",
      "text": "Die Leser sehen an einem einzigen Blatt, wie Kontrolle in den Alltag eingriff. Die Großmutter bestimmt weiterhin, welche ihrer persönlichen Worte öffentlich werden."
    },
    "epilog-3-0": {
      "title": "Die Küche bekommt das Wort",
      "text": "In ihrem Satz steht zuerst ein kaputtes Radio, dann die Frage nach Verantwortung. Anja hat keine fertige Parole aus der Erfahrung gemacht. Darum erkennt die Großmutter sich darin wieder."
    },
    "epilog-3-1": {
      "title": "Die Nachricht vor der Fahrt",
      "text": "Vor der ersten gemeinsamen Fahrt geht ein Brief an die Verwandte. Am Ende des politischen Herbstes steht eine selbst gewählte Einladung, kein bereits feststehender Ausgang der deutschen Geschichte."
    }
  },
  "afterword": {},
  "color": "#42556a",
  "foil": "#f0c375",
  "chapters": 18,
  "endingRouteScene": "weg-2-1",
  "endArt": 13,
  "theme": "Wer kann das bezeugen?",
  "goal": "Der Großmutter einen eigenen, überprüfbaren Bericht über Leipzigs Herbst bringen.",
  "coverArt": 10,
  "acts": [
    "Großmutters Frage",
    "Die Ziffer auf dem Wahlzettel",
    "Die gestrichene Radiozeile",
    "Wer spricht für wen?",
    "Der Montag am Ring",
    "Anjas eigener Bericht"
  ],
  "routeEndings": {
    "bogen-0-2": "ausklang-0",
    "bogen-0-5": "ausklang-1",
    "bogen-1-2": "ausklang-2",
    "bogen-1-5": "ausklang-3"
  }
};
