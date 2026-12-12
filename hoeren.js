'use strict';

window.hearWorkshop = (() => {
  const excerpts = [
    {
      id: 'versprechen',
      title: 'Das Versprechen',
      summary: 'Transkript des Versprechens',
      file: 'audio/versprechen.mp3',
      openKey: 'promiseTranscriptOpen',
      transcript:
        'Deshalb versprechen die Genannten heute allen Bürgern, ihre ganze Kraft und Autorität dafür einzusetzen, dass dieser Dialog nicht nur im Bezirk Leipzig, sondern auch mit unserer Regierung geführt wird.'
    },
    {
      id: 'bitte',
      title: 'Die Bitte',
      summary: 'Transkript der Bitte',
      file: 'audio/aufruf.mp3',
      openKey: 'transcriptOpen',
      transcript: 'Wir bitten Sie dringend um Besonnenheit, damit der friedliche Dialog möglich wird.'
    }
  ];
  const sourceUrl =
    'https://github.com/museum4punkt0/Leipzig-89-Revolution-reloaded/blob/bb1286ac745da65580296da85448622c9365bb1f/Game%20Application/src/localization.json#L245-L249';
  const questions = [
    {
      id: 'address',
      title: 'Wer sind „wir“ und „Sie“ in der Durchsage?',
      choices: [
        [
          'Eine Sprecherin erzählt den Nachbarn von ihrem Heimweg.',
          'Ruth erzählt von ihrem Heimweg. Das „wir“ in der Durchsage steht für die sechs Unterzeichner.'
        ],
        [
          'Sechs Unterzeichner wenden sich an die Menschen, die den Stadtfunk hören.',
          'Die sechs sprechen über die Lautsprecher Menschen auf der Straße an. Dazu gehören die Demonstrierenden und die Sicherheitskräfte.'
        ],
        [
          'Die Einsatzleitung gibt ihren Einheiten einen Befehl.',
          'Im Schlusssatz heißt es „Wir bitten Sie“. Auch die Menschen auf dem Platz konnten die Durchsage hören. Sie richtete sich öffentlich an beide Seiten.'
        ]
      ]
    },
    {
      id: 'promise',
      title: 'Ruth hofft, dass alle heil heimkommen. Was haben die Sechs tatsächlich versprochen?',
      choices: [
        [
          'Sie wollen sich mit aller Kraft für ein Gespräch mit der Regierung einsetzen.',
          'Das Wort „einzusetzen“ grenzt die Zusage ein. Die Sechs versprechen ihren Einsatz für das Gespräch. Um Besonnenheit bitten sie die Menschen auf der Straße.'
        ],
        [
          'Sie geben ihr Wort, dass alle heil vom Ring zurückkommen.',
          'Die sichere Heimkehr ist Ruths Hoffnung. Die Sechs sagen zu, sich für ein Gespräch einzusetzen. Wie der Abend ausgeht, bleibt offen.'
        ],
        [
          'Die Regierung hat schon zugesagt, mit ihnen zu sprechen.',
          'Wer gibt hier ein Versprechen? „Die Genannten“ sind die Sechs. Ob die Regierung auf ihren Gesprächswunsch eingehen wird, steht zu diesem Zeitpunkt noch aus.'
        ]
      ]
    }
  ];

  function el(tag, text, className) {
    const node = document.createElement(tag);
    if (text !== undefined) node.textContent = text;
    if (className) node.className = className;
    return node;
  }

  function render(host, state, persist, finish) {
    const responses = (state.listen ||= {});
    const page = el('article', undefined, 'report-sheet hearing');
    const heading = el('h2', 'Was hat die Stimme versprochen?');
    heading.tabIndex = -1;
    page.append(
      el('p', 'Blick ins Archiv · Hör- und Leseübung', 'eyebrow'),
      heading,
      el(
        'p',
        'Was hörte Ruth auf ihrem Heimweg? Vergleiche die beiden Sätze aus dem Stadtfunk mit ihrer Notiz. Du kannst sie anhören oder lesen.',
        'report-lead'
      )
    );

    const documentSection = el('section', undefined, 'report-card');
    const documentTitle = el('h3', 'Der Aufruf der Sechs · 9. Oktober 1989');
    const context = el(
      'p',
      'Der Leipziger Stadtfunk verbreitete den Aufruf über Lautsprecher. Hier hörst du zwei Ausschnitte in einer heutigen synthetischen Lesung.'
    );
    documentSection.append(documentTitle, context);
    const players = [];
    for (const clip of excerpts) {
      const track = el('div');
      track.id = 'lesung-' + clip.id;
      const player = el('audio');
      player.controls = true;
      player.preload = 'metadata';
      player.setAttribute('aria-label', clip.title + ' · heutige Lesung');
      players.push(player);
      player.addEventListener('play', () => {
        for (const other of players) {
          if (other !== player) other.pause();
        }
      });
      const transcript = el('details', undefined, 'report-help');
      transcript.open = responses[clip.openKey] === true;
      transcript.append(el('summary', clip.summary), el('blockquote', '„' + clip.transcript + '“'));
      transcript.addEventListener('toggle', () => {
        if (responses[clip.openKey] === transcript.open) return;
        responses[clip.openKey] = transcript.open;
        persist();
      });
      const notice = el('p', '', 'form-message');
      notice.setAttribute('role', 'status');
      player.addEventListener('error', () => {
        notice.textContent = 'Der Ton ist gerade nicht verfügbar. Hier steht der vollständige Wortlaut.';
        transcript.open = true;
      });
      player.src = clip.file;
      track.append(el('strong', clip.title), player, notice, transcript);
      documentSection.append(track);
    }
    const source = el('a', 'Wortlaut im Deutschen Historischen Museum · F4005 und F4006');
    source.href = sourceUrl;
    source.target = '_blank';
    source.rel = 'noopener noreferrer';
    documentSection.append(source);

    const note = el('section', undefined, 'report-card');
    note.append(
      el('h3', 'Ruths Küchennotiz'),
      el('p', 'Für das Spiel erfundene Notiz · Leipzig, Abend des 9. Oktober'),
      el(
        'blockquote',
        '„Am Lautsprecher blieb ich stehen, die Brotdose noch unter dem Arm. Bei ‚Besonnenheit‘ sah ich Juttas Teller vor mir. Für einen Augenblick dachte ich, jetzt kämen alle heil nach Hause. Als ich bei Lotte klingelte, war ihr Treppenlicht noch an.“'
      )
    );
    page.append(documentSection, note);

    const form = el('form', undefined, 'report-form');
    for (const question of questions) {
      const field = el('fieldset', undefined, 'hear-question');
      field.append(el('legend', question.title));
      const feedback = el('p', '', 'hear-feedback');
      feedback.setAttribute('role', 'status');
      question.choices.forEach(([answer, reason], index) => {
        const input = el('input');
        input.type = 'radio';
        input.name = question.id;
        input.value = String(index);
        input.id = 'hear-' + question.id + '-' + index;
        input.checked = responses[question.id] === index;
        const label = el('label', undefined, 'report-pick');
        label.htmlFor = input.id;
        label.append(input, el('span', answer));
        if (input.checked) feedback.textContent = reason;
        input.addEventListener('change', () => {
          responses[question.id] = index;
          feedback.textContent = reason;
          message.textContent = '';
          persist();
        });
        field.append(label);
      });
      field.append(feedback);
      form.append(field);
    }
    const message = el('p', '', 'form-message');
    message.setAttribute('role', 'alert');
    const next = el('button', 'Zurück an Lottes Küchentisch', 'primary');
    next.type = 'submit';
    form.append(message, next);
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const missing = questions.find(
        (q) => !Number.isInteger(responses[q.id]) || !q.choices[responses[q.id]]
      );
      if (missing) {
        message.textContent =
          'Wähle zu jeder Frage eine Lesart. Du kannst im Wortlaut nachschauen oder die Lesung erneut hören.';
        form.querySelector('input[name="' + missing.id + '"]').focus();
        return;
      }
      for (const player of players) player.pause();
      finish();
    });
    page.append(form);
    host.replaceChildren(page);
  }

  return { render };
})();
