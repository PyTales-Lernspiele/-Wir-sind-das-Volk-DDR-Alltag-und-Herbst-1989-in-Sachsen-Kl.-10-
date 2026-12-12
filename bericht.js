'use strict';

const reportWorkshop = (() => {
  const labels = {
    seen: 'selbst gesehen',
    heard: 'von jemandem erfahren',
    open: 'noch ungeklärt'
  };

  function el(tag, text, className) {
    const node = document.createElement(tag);
    if (text !== undefined) node.textContent = text;
    if (className) node.className = className;
    return node;
  }

  function action(label, className, handler) {
    const control = el('button', label, className);
    control.type = 'button';
    control.addEventListener('click', handler);
    return control;
  }

  function selectKind(id, value, onChange) {
    const selector = el('select');
    selector.id = id;
    for (const [key, title] of Object.entries(labels)) {
      const option = el('option', title);
      option.value = key;
      selector.append(option);
    }
    const empty = el('option', 'Einordnung wählen …');
    empty.value = '';
    selector.prepend(empty);
    selector.value = value || '';
    selector.required = true;
    selector.addEventListener('change', () => onChange(selector.value));
    return selector;
  }

  function field(text, control) {
    const label = el('label', text, 'report-field');
    label.htmlFor = control.id;
    label.append(control);
    return label;
  }

  function textBox(id, value, onInput, limit = 360) {
    const control = el('textarea');
    control.id = id;
    control.rows = 2;
    control.maxLength = limit;
    control.value = value || '';
    control.addEventListener('input', () => onInput(control.value));
    return control;
  }

  function sentence(item, draft) {
    return draft.text?.trim() || item.claim;
  }

  function personalNote(note, wording) {
    const personal = note.personal.trim();
    const box = el('div', undefined, 'report-personal');
    const message = el('p', '', 'form-message');
    message.setAttribute('role', 'status');
    const useNote = action('', 'secondary', () => {
      const current = wording.value.trim();
      const next = current && current !== note.claim ? current + ' ' + personal : personal;
      if (next.length > wording.maxLength) {
        const excess = next.length - wording.maxLength;
        message.textContent =
          'Für beides zusammen fehlen ' +
          excess +
          ' Zeichen. Kürze deinen Satz oder übernimm einen Teil der Randnotiz von Hand.';
        return;
      }
      wording.value = next;
      wording.dispatchEvent(new Event('input'));
      wording.focus();
    });
    function update() {
      const current = wording.value.trim();
      message.textContent = '';
      useNote.disabled = current.includes(personal);
      if (useNote.disabled) useNote.textContent = 'Randnotiz übernommen';
      else
        useNote.textContent =
          current && current !== note.claim ? 'Randnotiz anhängen' : 'Randnotiz übernehmen';
    }
    wording.addEventListener('input', update);
    update();
    box.append(el('strong', 'Deine Randnotiz'), el('p', personal), useNote, message);
    return box;
  }

  function saveReport(paper) {
    const text = Array.from(paper.children, (line) => line.textContent).join('\n\n');
    const file = new Blob(['\uFEFF', text, '\n'], { type: 'text/plain;charset=utf-8' });
    const download = el('a');
    download.href = URL.createObjectURL(file);
    download.download = 'Mein-Bericht-Leipzig-1989.txt';
    document.body.append(download);
    download.click();
    download.remove();
    setTimeout(() => URL.revokeObjectURL(download.href), 1000);
  }

  function concern(kind, actual) {
    if (kind === actual) {
      return {
        seen: 'Deine Notiz verortet diese Beobachtung.',
        heard: 'Deine Notiz hält fest, wer davon erzählt hat.',
        open: 'Deine Notizen lassen diese Frage offen.'
      }[actual];
    }
    if (kind === 'open') return 'Zu dieser Aussage hast du schon einen Anhaltspunkt.';
    if (actual === 'open') return 'In deinem Heft fehlt ein Beleg für diese Aussage.';
    return actual === 'heard'
      ? 'Du hast das Gespräch selbst erlebt. Das darin geschilderte Ereignis kennst du aus einer Erzählung.'
      : 'Für diese Aussage gibt es in deinem Heft eine eigene Beobachtung.';
  }

  function sweepingTerm(note, row) {
    const wording = sentence(note, row);
    if (wording === note.claim || row.kind === 'open' || wording.endsWith('?')) return '';
    const pattern =
      /(?:^|[^\p{L}\p{N}])(alle Leipziger(?:innen)?|die ganze Stadt|in ganz Leipzig|an jedem Ort|überall|jeder wusste|niemand wusste)(?![\p{L}\p{N}])/iu;
    return pattern.exec(wording)?.[1] || '';
  }

  function basisComparison(note, row) {
    const feedback = el('div', undefined, 'report-feedback');
    if (sentence(note, row) !== note.claim) {
      feedback.append(
        el('p', 'Ausgangsnotiz · „' + note.claim + '“'),
        el('p', note.basis),
        el(
          'p',
          'Die Ausgangsnotiz gehört zu „' +
            labels[note.kind] +
            '“. Welche Worte in deiner neuen Fassung lassen sich damit belegen?'
        )
      );
    } else {
      feedback.append(el('p', note.basis), el('p', concern(row.kind, note.kind)));
    }
    return feedback;
  }

  function replyQuestion(kind, actual) {
    if (kind === 'seen' && actual === 'heard')
      return 'Standest du dort, als das passierte? Oder warst du bei dem Gespräch, in dem du davon gehört hast?';
    if (kind !== 'open' && actual === 'open')
      return 'Wer hätte dafür an einem zweiten Ort sein müssen? Welche Seite in deinem Heft kann ich dazu aufschlagen?';
    if (kind === 'open' && actual !== 'open')
      return 'Ist wirklich der ganze Satz offen? Welchen Teil davon kannst du schon jemandem anvertrauen?';
    if (actual === 'seen' && kind === 'heard')
      return 'Von wem hast du das? Ich dachte, an dieser Stelle hättest du selbst gestanden.';
    return {
      seen: 'Wenn ich deinen Satz morgen Jutta vorlese, wo soll ich sagen, dass du gestanden hast?',
      heard:
        'Wessen Stimme soll ich mir bei deinem Satz vorstellen? Und was hast du selbst von diesem Abend mitbekommen?',
      open: 'Wenn du morgen noch einmal loskönntest, wen würdest du nach genau diesem Satz fragen?'
    }[actual];
  }

  function historicalAfterword(evidence) {
    const card = el('details', undefined, 'report-submitted report-afterword');
    card.append(el('summary', 'Was später belegt werden konnte'));
    const findings = [
      [
        '7. Mai',
        'mai',
        'secondaryUrl',
        'Oppositionelle beobachteten die Auszählung in mehreren Leipziger Wahllokalen. Im Markuskirchamt trugen sie Ergebnisse zusammen. Der Vergleich mit den amtlichen Angaben machte den Wahlbetrug der SED nachweisbar.',
        'Thomas Mayer · Abschnitt „7. Mai 1989“'
      ],
      [
        '4. September',
        'september',
        'url',
        'Katrin Hattenhauer und Gesine Oltmanns zeigten das Transparent „Für ein offenes Land mit freien Menschen“. Thomas Mayer schreibt, dass Mitarbeiter des Ministeriums für Staatssicherheit das Transparent herunterrissen. Die Festnahmen folgten eine Woche später.',
        'Thomas Mayer · Abschnitt „4. September 1989“'
      ],
      [
        '9. Oktober',
        'ring',
        'secondaryUrl',
        'Rund 70.000 Menschen demonstrierten am 9. Oktober in Leipzig friedlich. Das ist eine rückblickende Schätzung. Wer am Karl-Marx-Platz stand, konnte nur sehen, wer dort vorbeikam.',
        'Thomas Mayer · Rückblick auf den 9. Oktober'
      ],
      [
        'Zwei Wochen später',
        'zeitbild',
        'readingUrl',
        'Das Foto von Friedrich Gahlbeck zeigt die Leipziger Montagsdemonstration am 23. Oktober 1989. Als er die Menge von oben aufnahm, lag der Abend am Ring bereits zwei Wochen zurück.',
        'Bundesarchiv · Bild 183-1989-1023-022'
      ]
    ];
    for (const [day, [date, id, linkField, finding, label]] of findings.entries()) {
      const note = evidence.find((item) => item.eventDay === day);
      card.append(el('h3', note ? date + ' · ' + note.place : date));
      if (note) {
        const memory = el('p', undefined, 'report-memory');
        memory.append(
          el('strong', 'Im Spiel · ' + labels[note.kind]),
          el('br'),
          el('em', note.claim),
          el('br'),
          note.basis
        );
        card.append(memory);
      }
      if (id === 'zeitbild' && window.archivePhoto) card.append(archivePhoto());
      const paragraph = el('p', finding);
      const source = window.archiv?.find((item) => item.id === id);
      if (source?.[linkField]) {
        const link = el('a', label);
        link.href = source[linkField];
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        paragraph.append(document.createTextNode(' '), link);
      }
      card.append(paragraph);
    }
    return card;
  }

  function render(host, state, evidence, persist, restart) {
    const report = (state.report ||= { step: 'draft', rows: {} });
    const items = evidence;
    const rows = (report.rows ||= {});
    function redraw() {
      persist();
      render(host, state, evidence, persist, restart);
      host.querySelector('h2')?.focus();
    }
    const selected = items.filter((item) => rows[item.id]?.included);
    if (Array.isArray(report.order)) {
      const position = new Map(report.order.map((id, index) => [id, index]));
      selected.sort((a, b) => (position.get(a.id) ?? position.size) - (position.get(b.id) ?? position.size));
    }
    const sheet = el('article', undefined, 'report-sheet');
    sheet.id = 'report-workshop';
    host.replaceChildren(sheet);

    function heading(kicker, title, lead) {
      const h = el('h2', title);
      h.tabIndex = -1;
      sheet.append(el('p', kicker, 'eyebrow'), h, el('p', lead, 'report-lead'));
    }
    function manuscript() {
      const paper = el('article', undefined, 'manuscript');
      paper.append(
        el('p', 'Leipzig, 10. Oktober 1989', 'eyebrow'),
        el('h3', report.title?.trim() || 'Meine Notizen aus Leipzig')
      );
      for (const note of selected) {
        const row = rows[note.id];
        const paragraph = el('p');
        paragraph.append(
          el('strong', labels[row.kind] + ' · ', 'report-category'),
          document.createTextNode(sentence(note, row))
        );
        paper.append(paragraph);
      }
      paper.append(el('p', 'Für Lotte, von ' + state.name, 'signature'));
      return paper;
    }
    if (report.step === 'draft' || !selected.length) {
      heading(
        'Dienstag, 10. Oktober · Morgens',
        'Dein Bericht für Lotte',
        'Lotte hat das gute Papier aus der Schublade geholt. „Schreib mir auf, was ich weitererzählen kann.“'
      );
      const form = el('form', undefined, 'report-form');
      const title = el('input');
      title.type = 'text';
      title.id = 'report-title';
      title.maxLength = 100;
      title.placeholder = 'Meine Notizen aus Leipzig';
      title.value = report.title || '';
      title.addEventListener('input', () => {
        report.title = title.value;
        persist();
      });
      form.append(
        field('Überschrift', title),
        el(
          'p',
          'Nimm mindestens einen Satz ins Blatt. Wähle zu jedem Satz, woher du das weißt. Du kannst jeden Satz umformulieren.'
        )
      );
      const noteList = el('div', undefined, 'report-notes');
      const preview = el('section', undefined, 'report-order');
      const orderList = el('ol');
      const status = el('p', '', 'report-moved');
      status.setAttribute('role', 'status');
      preview.append(el('h3', 'Reihenfolge im Bericht'), orderList, status);

      function move(index, step) {
        const target = index + step;
        const [item] = selected.splice(index, 1);
        selected.splice(target, 0, item);
        saveSelection();
        const moved = orderList.children[target];
        const direction = step < 0 ? '.move-up' : '.move-down';
        const focus = moved.querySelector(direction + ':enabled') || moved.querySelector('button:enabled');
        focus.focus();
        status.textContent = 'Satz ' + (index + 1) + ' steht jetzt an Stelle ' + (target + 1) + '.';
      }

      function updatePreview() {
        status.textContent = '';
        preview.hidden = selected.length < 2;
        if (preview.hidden) return;
        orderList.replaceChildren();
        selected.forEach((note, index) => {
          const entry = rows[note.id];
          const line = el('li');
          const words = el('div');
          words.append(
            el('strong', labels[entry.kind] || 'Einordnung fehlt', 'report-category'),
            el('span', (entry.text ?? note.claim).trim() || 'Wortlaut fehlt')
          );
          const up = action('↑', 'move-up', () => move(index, -1));
          const down = action('↓', 'move-down', () => move(index, 1));
          up.setAttribute('aria-label', 'Satz ' + (index + 1) + ' nach oben');
          down.setAttribute('aria-label', 'Satz ' + (index + 1) + ' nach unten');
          up.disabled = index === 0;
          down.disabled = index === selected.length - 1;
          line.append(words, up, down);
          orderList.append(line);
        });
      }
      function saveSelection() {
        report.order = selected.map((note) => note.id);
        updatePreview();
        persist();
      }

      items.forEach((note, index) => {
        const entry = (rows[note.id] ||= {});
        const card = el('div', undefined, 'report-card');
        card.setAttribute('role', 'group');
        card.setAttribute('aria-label', note.claim);
        const pick = el('input');
        pick.type = 'checkbox';
        pick.id = 'claim-' + index;
        pick.value = note.id;
        pick.checked = !!entry.included;
        const line = el('label', undefined, 'report-pick');
        line.htmlFor = pick.id;
        line.append(pick, el('span', note.claim));
        const edit = el('div', undefined, 'report-card-fields');
        const kind = selectKind('kind-' + index, entry.kind, (value) => {
          entry.kind = value;
          updatePreview();
          persist();
        });
        const wording = textBox('wording-' + index, entry.text ?? note.claim, (value) => {
          entry.text = value;
          updatePreview();
          persist();
        });
        wording.required = true;
        function toggle() {
          edit.hidden = !pick.checked;
          kind.disabled = !pick.checked;
          wording.disabled = !pick.checked;
          card.classList.toggle('is-selected', pick.checked);
        }
        pick.addEventListener('change', () => {
          entry.included = pick.checked;
          if (pick.checked) selected.push(note);
          else selected.splice(selected.indexOf(note), 1);
          toggle();
          saveSelection();
        });
        const sourceNote = el('details', undefined, 'report-help');
        sourceNote.append(el('summary', 'Heftnotiz nachlesen'), el('p', note.basis));
        edit.append(sourceNote, field('Woher weißt du das?', kind), field('Dein Wortlaut', wording));
        if (note.personal?.trim()) edit.append(personalNote(note, wording));
        toggle();
        card.append(line, edit);
        noteList.append(card);
      });
      const alert = el('p', '', 'form-message');
      alert.setAttribute('role', 'alert');
      const send = el('button', 'An Lotte übergeben', 'primary');
      send.type = 'submit';
      updatePreview();
      form.append(noteList, preview, el('p', 'Unterschrift · ' + state.name, 'signature'), alert, send);
      form.addEventListener('submit', (event) => {
        event.preventDefault();
        if (!selected.length) {
          alert.textContent = 'Wähle mindestens einen Satz für Lotte aus.';
          form.querySelector('input[type="checkbox"]').focus();
          return;
        }
        const blank = selected.find((item) => !(rows[item.id].text ?? item.claim).trim());
        if (blank) {
          alert.textContent =
            'Auf deinem Blatt ist eine ausgewählte Zeile leer. Formuliere den Satz oder nimm ihn aus dem Bericht.';
          form.querySelector('#wording-' + items.indexOf(blank)).focus();
          return;
        }
        const discussed =
          selected.find((item) => sweepingTerm(item, rows[item.id])) ||
          selected.find((item) => rows[item.id].kind !== item.kind) ||
          selected.find((item) => sentence(item, rows[item.id]) !== item.claim) ||
          selected[0];
        report.focus = discussed.id;
        report.step = 'talk';
        redraw();
      });
      sheet.append(form);
      return;
    }
    const discussed = selected.find((item) => item.id === report.focus) || selected[0];
    const row = rows[discussed.id];
    const actual = discussed.kind;

    if (report.step === 'talk') {
      heading(
        'Dienstag, 10. Oktober · Am Küchentisch',
        'Lotte liest laut',
        state.opening === 0
          ? 'Lotte legt den Finger auf dein Blatt. „Weißt du noch, wie Jutta im Mai den Mantel wieder ausgezogen hat? Ein einziger Ruf vom Hof, und Frau Engel musste allein los.“ Lotte liest vor.'
          : 'Lotte schiebt die Gardine beiseite. „Durch das Fenster hat Jutta damals zurückgefragt. Sonst hätten wir das mit dem Fußballspiel nie erfahren.“ Sie dreht dein Blatt zum Licht und liest vor.'
      );
      const broad = sweepingTerm(discussed, row);
      const reachQuestion = {
        seen: 'Wie weit konntest du von deinem Platz aus sehen?',
        heard: 'Wie weit konnte die Person sehen, die dir davon erzählt hat?',
        open: 'Welche Stelle in deinem Heft trägt diese Worte?'
      };
      const question = broad
        ? 'Du schreibst ‚' + broad + '‘. ' + reachQuestion[actual] + ' Wen müssten wir noch fragen?'
        : (sentence(discussed, row) !== discussed.claim
            ? 'Lass uns die erste Notiz neben deinen neuen Satz halten. '
            : '') + replyQuestion(row.kind, actual);
      sheet.append(
        el('p', labels[row.kind], 'report-category'),
        el('blockquote', '„' + sentence(discussed, row) + '“', 'report-quote'),
        el('p', '„' + state.name + ', hör mal. ' + question + '“')
      );
      const slip = el('aside', undefined, 'report-receipt');
      slip.append(el('h3', 'Die Stelle in deinem Heft'), basisComparison(discussed, row));
      sheet.append(slip);
      const form = el('form', undefined, 'report-form');
      const versions = el('fieldset');
      versions.append(el('legend', 'Was soll auf Lottes Blatt stehen?'));
      const revision = el('div', undefined, 'report-card-fields');
      const revisedKind = selectKind('revision-kind', report.revisedKind || row.kind, (value) => {
        report.revisedKind = value;
        persist();
      });
      const revisedText = textBox(
        'revision-text',
        report.revisedText ?? sentence(discussed, row),
        (value) => {
          report.revisedText = value;
          persist();
        }
      );
      revision.append(field('Einordnung im Nachtrag', revisedKind), field('Satz im Nachtrag', revisedText));
      function showRevision() {
        revision.hidden = report.decision !== 'revise';
        revisedKind.disabled = revision.hidden;
        revisedText.disabled = revision.hidden;
      }
      for (const [value, label] of [
        ['revise', 'Einen Nachtrag schreiben'],
        ['keep', 'Die erste Fassung stehen lassen']
      ]) {
        const radio = el('input');
        radio.type = 'radio';
        radio.name = 'decision';
        radio.value = value;
        radio.required = true;
        radio.checked = value === report.decision;
        radio.addEventListener('change', () => {
          report.decision = value;
          showRevision();
          persist();
        });
        const choice = el('label', undefined, 'report-choice');
        choice.append(radio, el('span', label));
        versions.append(choice);
      }
      showRevision();
      const answerPrompt = el('label', '„Woher weißt du, dass das stimmt?“', 'report-field');
      const answer = textBox('kitchen-answer', report.answer, (value) => {
        report.answer = value;
        persist();
      });
      answer.required = true;
      answer.placeholder = 'Meine Antwort an Lotte …';
      answerPrompt.htmlFor = answer.id;
      answerPrompt.append(answer);
      const help = el('details', undefined, 'report-help');
      help.append(el('summary', 'Mit einem Satz aus dem Heft anfangen'));
      const starter = {
        seen: 'Ich kann dir sagen, wo ich stand. Was außerhalb meines Blickfelds lag, kann ich dir nicht erzählen.',
        heard:
          'Ich habe die Person selbst gehört. Wo es um ihre Erlebnisse geht, gebe ich ihren Bericht weiter und nenne sie als Quelle.',
        open: 'Bei diesem Satz bleibt eine Lücke. Ich lasse sie auf dem Papier stehen, bis ich jemanden fragen kann, der dort war.'
      }[actual];
      help.append(
        action(starter, 'secondary', () => {
          answer.value = starter;
          report.answer = starter;
          persist();
          answer.focus();
        })
      );
      const alert = el('p', '', 'form-message');
      alert.setAttribute('role', 'alert');
      const finish = el('button', 'Lotte antworten', 'primary');
      finish.type = 'submit';
      form.append(versions, revision, answerPrompt, help, alert, finish);
      form.addEventListener('submit', (event) => {
        event.preventDefault();
        if (!answer.value.trim()) {
          answer.focus();
          alert.textContent = 'Gib Lotte eine Antwort oder wähle den Satz aus dem Heft.';
          return;
        }
        if (report.decision === 'revise') {
          if (!revisedText.value.trim()) {
            revisedText.focus();
            alert.textContent = 'Schreibe den Satz, der in deinem Nachtrag stehen soll.';
            return;
          }
          if (revisedKind.value === row.kind && revisedText.value.trim() === sentence(discussed, row)) {
            revisedText.focus();
            alert.textContent =
              'Dein Nachtrag hat noch den ersten Wortlaut und dieselbe Einordnung. Ändere einen davon oder lass die erste Fassung stehen.';
            return;
          }
          report.original = { kind: row.kind, text: sentence(discussed, row) };
          row.kind = revisedKind.value;
          row.text = revisedText.value.trim();
        }
        report.step = 'end';
        redraw();
      });
      const submitted = el('details', undefined, 'report-submitted');
      submitted.append(el('summary', 'Übergebenen Bericht lesen'), manuscript());
      sheet.append(form, submitted);
      return;
    }
    const amended = report.decision === 'revise';
    const needsCheck = selected.some(
      (item) => rows[item.id].kind !== item.kind || sweepingTerm(item, rows[item.id])
    );
    let ending;
    if (amended) {
      ending = needsCheck
        ? 'Lotte setzt ein Kreuz neben den Nachtrag. „Hier muss ich noch einmal ins Heft schauen, bevor ich das weitererzähle.“ Sie legt die erste Fassung unter die neue. Beide bleiben auf dem Tisch.'
        : 'Lotte schiebt die Zuckerdose beiseite. Neben die erste Zeile setzt sie ein kleines Kreuz. „So lese ich es Jutta vor. Und wenn sie sich an etwas anderes erinnert, schreiben wir das dazu.“';
    } else {
      ending = needsCheck
        ? 'Lotte faltet das Blatt und steckt es zu ihren Briefen. „So hast du es heute aufgeschrieben. Bevor ich es weitergebe, möchte ich hören, wer für die Stelle einstehen kann.“'
        : 'Lotte faltet das Blatt und steckt es zu ihren Briefen. „Ich hebe deinen Wortlaut auf. Wenn wir in einem Jahr darüber reden, wissen wir noch, was wir heute sagen konnten.“';
    }
    heading(
      'Dienstag, 10. Oktober · Vor dem Frühstück',
      amended ? 'Der Rand auf Lottes Blatt' : 'Ein Blatt für die Küchenschublade',
      ending
    );
    sheet.append(
      el('h3', 'Deine Antwort an Lotte'),
      el('blockquote', '„' + report.answer.trim() + '“', 'report-quote')
    );
    if (amended && report.original) {
      const first = el('details');
      first.append(
        el('summary', 'Die erste Fassung'),
        el('p', labels[report.original.kind] + ' · „' + report.original.text + '“')
      );
      sheet.append(first);
    }
    const finished = manuscript();
    sheet.append(
      finished,
      action('Bericht als Text speichern', 'secondary', () => saveReport(finished))
    );
    const margin = el('details', undefined, 'report-submitted');
    margin.append(el('summary', 'Bericht und Heft nebeneinanderlegen'));
    for (const item of selected) {
      const note = el('div', undefined, 'report-receipt');
      note.append(el('h3', sentence(item, rows[item.id])), basisComparison(item, rows[item.id]));
      margin.append(note);
    }
    sheet.append(margin, historicalAfterword(evidence));
    if (restart) sheet.append(action('Einen anderen Weg erkunden', 'secondary', restart));
  }

  return { render };
})();
