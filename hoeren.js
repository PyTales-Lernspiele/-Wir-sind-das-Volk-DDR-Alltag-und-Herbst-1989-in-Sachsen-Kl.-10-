'use strict';

window.hearWorkshop = (() => {
  const transcript = 'Wir bitten Sie dringend um Besonnenheit, damit der friedliche Dialog möglich wird.';
  const sourceUrl =
    'https://github.com/museum4punkt0/Leipzig-89-Revolution-reloaded/blob/bb1286ac745da65580296da85448622c9365bb1f/Game%20Application/src/localization.json#L245-L249';
  const questions = [
    {
      id: 'address',
      title: 'Wer sind „wir“ und „Sie“ in der Durchsage?',
      choices: [
        [
          'Eine Sprecherin erzählt den Nachbarn von ihrem Heimweg.',
          'Eine Person erzählt im zweiten Text. Das „wir“ der Durchsage steht für die Unterzeichner des Aufrufs.'
        ],
        [
          'Sechs Unterzeichner wenden sich an die Menschen, die den Stadtfunk hören.',
          'Masur verlas den gemeinsamen Aufruf. Mit „Sie“ sprechen die sechs die Menschen in Hörweite der Lautsprecher an.'
        ],
        [
          'Die Einsatzleitung gibt ihren Einheiten einen Befehl.',
          'Du hörst das Wort „bitten“. Der Aufruf ging über öffentliche Lautsprecher und hatte sechs namentlich bekannte Unterzeichner.'
        ]
      ]
    },
    {
      id: 'promise',
      title: 'Welcher Satz lässt sich durch den Aufruf belegen?',
      choices: [
        [
          'Die sechs bitten um Besonnenheit und hoffen auf ein Gespräch.',
          '„Wir bitten“ und „damit … möglich wird“ bezeichnen eine Bitte und ihr Ziel. Ob alle heil nach Hause kommen, bleibt für Ruth in diesem Augenblick offen.'
        ],
        [
          'Die Verantwortlichen haben zugesagt, alle würden heil heimkehren.',
          'Die Hoffnung auf ein gutes Ende stammt aus Ruths Spielnotiz. Lies den letzten Teil der Durchsage noch einmal. Das Wort „möglich“ lässt den Ausgang offen.'
        ],
        [
          'Die sechs berichten vom friedlichen Ausgang des Abends.',
          'Als der Aufruf erklingt, liegt der restliche Abend noch vor den Zuhörenden. Der Satz formuliert ein Ziel für die nächsten Stunden.'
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
        'Heute kannst du nachlesen, was am 9. Oktober aus den Leipziger Lautsprechern kam. Deine Spielfigur hatte an ihrem Standort nur einen Ausschnitt des Abends vor sich.',
        'report-lead'
      )
    );

    const documentSection = el('section', undefined, 'report-card');
    const documentTitle = el('h3', 'Der Aufruf der Sechs');
    const context = el(
      'p',
      'Leipzig, 9. Oktober 1989. Sechs Leipziger unterzeichneten den Aufruf. Gewandhauskapellmeister Kurt Masur verlas ihn für den Stadtfunk. Du hörst eine heutige synthetische Lesung des letzten Satzes.'
    );
    const player = el('audio');
    player.controls = true;
    player.preload = 'metadata';
    player.src = 'audio/aufruf.mp3';
    player.style.maxWidth = '100%';
    player.setAttribute('aria-label', 'Heutige Lesung des Schlusssatzes');
    const transcriptBox = el('details', undefined, 'report-help');
    transcriptBox.open = responses.transcriptOpen === true;
    transcriptBox.append(
      el('summary', 'Vollständiges Transkript der Lesung'),
      el('blockquote', '„' + transcript + '“')
    );
    transcriptBox.addEventListener('toggle', () => {
      if (responses.transcriptOpen === transcriptBox.open) return;
      responses.transcriptOpen = transcriptBox.open;
      persist();
    });
    player.addEventListener('error', () => {
      transcriptBox.open = true;
    });
    const source = el('a', 'Wortlaut in der Edition des Deutschen Historischen Museums · Stelle F4006');
    source.href = sourceUrl;
    source.target = '_blank';
    source.rel = 'noopener noreferrer';
    documentSection.append(documentTitle, context, player, transcriptBox, source);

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
      player.pause();
      finish();
    });
    page.append(form);
    host.replaceChildren(page);
  }

  return { render };
})();
