const story = {
  "title": "Der Montag am Ring",
  "subtitle": "Anjas Leipziger Herbst",
  "period": "Leipzig · 1989",
  "role": "Du spielst Anja, einen Lehrling im Druckbetrieb. Eine Frage aus der Küche deiner Großmutter führt dich zwischen Werkstatt, Gemeinde und Demonstration.",
  "intro": "Leipzig, Frühjahr 1989. Du bist Anja, siebzehn, und lernst im Druckbetrieb. Deiner Großmutter fehlt ein Ersatzteil fürs Radio. Im Laden vertröstet man euch. Auf dem Heimweg fragt sie, weshalb die Zeitung über dieses alltägliche Warten so wenig schreibt.",
  "images": [
    "Straßenbahn und Wohnhäuser in Leipzig.",
    "Menschen mit Kerzen in einer Kirche.",
    "Eine friedliche Demonstration am Abend.",
    "Reisende auf einem Bahnsteig."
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
      "art": 0,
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
          "target": "weg-3"
        },
        {
          "label": "Eine zweite Beobachtung suchen",
          "result": "Eine Nachbarin bestätigt die Ziffer. Du bleibst mit der Gruppe in Verbindung.",
          "target": "weg-3"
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
          "target": "weg-6"
        },
        {
          "label": "Den Unterschied von Beobachtung und Vermutung erklären",
          "result": "Die Setzerin vertraut dir später weitere Fragen für das Lehrlingsheft an.",
          "target": "weg-6"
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
      "chapter": 4,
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
      "chapter": 4,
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
      "chapter": 4,
      "place": "Leipzig",
      "title": "Stühle im Gemeinderaum",
      "art": 1,
      "text": "Im Juni treffen sich junge Leute im Raum einer Kirchengemeinde. Eine Frau will über verschmutzte Luft sprechen, eine andere über die Wahl. Der Pfarrer kann den Raum nur bis neun öffnen.",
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
      "recalls": {}
    },
    "weg-4-0": {
      "chapter": 5,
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
      "chapter": 5,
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
      "chapter": 5,
      "place": "Leipzig",
      "title": "Ein Abschied im Sommer",
      "art": 1,
      "text": "Ein Freund fehlt bei der Runde. Seine Mutter sagt, er sei über Ungarn gereist. Ob er zurückkommt, weiß sie nicht. Die anderen wollen sein leeres Zimmer für ein Treffen nutzen.",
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
      "recalls": {}
    },
    "weg-5-0": {
      "chapter": 6,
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
      "chapter": 6,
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
      "chapter": 6,
      "place": "Leipzig",
      "title": "Nach dem Friedensgebet",
      "art": 1,
      "text": "September. Nach dem Friedensgebet an der Nikolaikirche bleiben Menschen zusammen. Manche wollen Reformen, andere ausreisen. Deine Schwester wartet an der verabredeten Haltestelle.",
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
      }
    },
    "weg-6-0": {
      "chapter": 4,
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
      "chapter": 4,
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
      "chapter": 4,
      "place": "Leipzig",
      "title": "Die gestrichene Zeile",
      "art": 0,
      "text": "Im Juni legt dir der Ausbilder den Text fürs Lehrlingsheft zurück. Über die Wahl stehe nichts darin, was er freigeben wolle. Eine Seite zur Versorgung lasse sich vielleicht besprechen.",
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
      "recalls": {}
    },
    "weg-7-0": {
      "chapter": 5,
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
      "chapter": 5,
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
      "chapter": 5,
      "place": "Leipzig",
      "title": "Ein Arbeitsplatz bleibt frei",
      "art": 0,
      "text": "Im August kommt ein Kollege nach dem Urlaub nicht zurück. Drei Aufträge liegen auf seinem Tisch. Sein Bruder arbeitet in derselben Halle und bekommt dauernd Fragen gestellt.",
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
      "recalls": {}
    },
    "weg-8-0": {
      "chapter": 6,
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
      "chapter": 6,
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
      "chapter": 6,
      "place": "Leipzig",
      "title": "Ein Blatt mit vielen Händen",
      "art": 0,
      "text": "Im September möchte die Setzerin einen Diskussionsabend im Betrieb. Der Meister erlaubt einen Aushang zur Schichtplanung. Über politische Fragen will er vorher sprechen.",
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
      }
    },
    "weg-9-0": {
      "chapter": 7,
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
      "chapter": 7,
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
      "chapter": 7,
      "place": "Leipzig",
      "title": "Montag, der 9. Oktober",
      "art": 2,
      "text": "Leipzig ist voller Gerüchte. Viele fürchten Gewalt. Am Abend demonstrieren etwa 70 000 Menschen friedlich. Wie dieser Abend ausgehen wird, weißt du im Moment deiner Entscheidung noch nicht. Deine Großmutter wartet am Radio.",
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
      }
    },
    "weg-10-0": {
      "chapter": 8,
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
      "chapter": 8,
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
      "chapter": 8,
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
      "chapter": 8,
      "place": "Leipzig",
      "title": "Eine Zahl für viele Menschen",
      "art": 2,
      "text": "Ende Oktober 1989. Jemand bringt ein Foto von einem Leipziger Montag mit. Unter dem Abzug steht eine geschätzte Zahl. Das Foto zeigt nur einen Ausschnitt der Straße. Die Großmutter fragt, woher die große Zahl komme.",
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
      "recalls": {}
    },
    "weg-11-0": {
      "chapter": 9,
      "place": "Was im November offen ist",
      "title": "Eine Ausgabe mit Stimmen aus Leipzig machen",
      "art": 3,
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
      "chapter": 9,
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
      "chapter": 9,
      "place": "Leipzig",
      "title": "Was im November offen ist",
      "art": 3,
      "text": "Nach der Grenzöffnung vom 9. November fragt die Großmutter, ob jetzt schon entschieden sei, wie Deutschland künftig aussieht. Im Betrieb wird über freie Wahlen gesprochen. Die offene Grenze hat diese Fragen erst dringlicher gemacht.",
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
    }
  },
  "afterword": {},
  "color": "#42556a",
  "foil": "#f0c375",
  "chapters": 9,
  "endingRouteScene": "weg-2-1",
  "endArt": 3
};
