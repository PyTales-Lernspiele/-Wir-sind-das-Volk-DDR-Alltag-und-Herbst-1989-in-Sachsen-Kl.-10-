'use strict';

const game = document.querySelector('#game');
const dialog = document.querySelector('#panel');
const dialogBody = document.querySelector('#panel-body');
const saveKey = 'pytales:ring:reportage:1';
const stages = [
  'opening',
  'consequence',
  'map',
  'location',
  'conversation',
  'letters',
  'listening',
  'report'
];
const chapterDates = ['7. Mai', '4. September', '9. Oktober'];
const chapterTitles = ['Die Kommunalwahl', 'Auf dem Kirchhof', 'Der Montag am Ring'];
const chapterArt = ['wahllokal', 'kirchhof', 'ring'];
const artAlt = {
  titel:
    'Eine rot-weiße Straßenbahn in der Leipziger Innenstadt, dahinter Kirchturm und tief stehende Sonne.',
  'kueche-mai': 'Zwei Generationen mit Heft und Radio an einem Küchentisch im hellen Fensterlicht.',
  'kueche-oktober': 'Derselbe Küchentisch, über dem Heft und dem Radio brennt die Lampe.',
  wahllokal:
    'Zwei Beobachtende blicken auf die Wahlurne, die Stimmzettel und drei Wahlhelfende im Schulzimmer.',
  kirchhof: 'Vor der Nikolaikirche stehen zwei Frauen am Transparent. Rechts filmt ein Kameramann.',
  druckerei: 'Zwei Kolleginnen im Pausenraum der Druckerei. Zwischen ihnen liegt ein bedrucktes Blatt.',
  ring: 'Menschen auf dem Karl-Marx-Platz vor dem Gewandhaus im Abendlicht.'
};
const icons = {
  book: '<path d="M3 4.5c3-.9 6-.4 9 1.5 3-1.9 6-2.4 9-1.5v14c-3-.8-6-.4-9 1.5-3-1.9-6-2.3-9-1.5zM12 6v14"/>',
  archive: '<path d="M3 5h18v4H3zM5 9v11h14V9M10 13h4"/>',
  sound: '<path d="M3 9h4l5-4v14l-5-4H3zM16 8c2 2 2 6 0 8m3-11c4 4 4 10 0 14"/>',
  mute: '<path d="M3 9h4l5-4v14l-5-4H3zM17 9l5 6m0-6-5 6"/>',
  pin: '<path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0z"/><circle cx="12" cy="10" r="2"/>',
  arrow: '<path d="M4 12h15m-6-6 6 6-6 6"/>',
  letter: '<rect x="3" y="5" width="18" height="14" rx="1"/><path d="m4 7 8 6 8-6"/>',
  zoom: '<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6M7 10h6m-3-3v6"/>',
  check: '<path d="m4 12 5 5L20 6"/>'
};

function el(tag, value, className) {
  const node = document.createElement(tag);
  if (value !== undefined) node.textContent = value;
  if (className) node.className = className;
  return node;
}
function icon(key) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('aria-hidden', 'true');
  svg.classList.add('icon');
  svg.innerHTML = icons[key];
  return svg;
}
function button(label, className, handler, glyph) {
  const b = el('button', label, className);
  b.type = 'button';
  if (glyph) b.append(icon(glyph));
  b.addEventListener('click', handler);
  return b;
}
function picture(key, className) {
  const img = el('img', undefined, className);
  img.src = 'bilder/' + key + '.webp?v=2';
  img.alt = artAlt[key];
  return img;
}
function pill(text, glyph) {
  const node = el('span', undefined, 'meta-item');
  node.append(icon(glyph), text);
  return node;
}
function lead(text) {
  return el('p', text, 'eyebrow');
}
function textForName(text) {
  return text.replaceAll('{name}', () => state.name);
}
function currentDay() {
  return story.days[state.day];
}
function currentSite() {
  return currentDay()[state.routes[state.day]];
}
function freshState(name) {
  return {
    name,
    stage: 'opening',
    opening: null,
    day: 0,
    routes: [],
    notes: [],
    margins: {},
    talks: [],
    letter: 0,
    replies: [],
    detail: null
  };
}
function readState() {
  try {
    const s = JSON.parse(localStorage.getItem(saveKey));
    if (
      !s ||
      !stages.includes(s.stage) ||
      typeof s.name !== 'string' ||
      !s.name.trim() ||
      !Number.isInteger(s.day) ||
      !story.days[s.day]
    )
      return null;
    if (!Array.isArray(s.routes) || !Array.isArray(s.notes) || !Array.isArray(s.replies)) return null;
    if (s.routes.length > 3 || s.routes.some((x) => !['city', 'home'].includes(x))) return null;
    if (s.routes.length < s.day || s.replies.some((x) => x !== 0 && x !== 1)) return null;
    if (!Array.isArray(s.talks)) s.talks = [];
    if (!s.margins || typeof s.margins !== 'object') s.margins = {};
    if (s.stage !== 'opening' && !story.opening.choices[s.opening]) return null;
    if (
      (['location', 'conversation'].includes(s.stage) && !s.routes[s.day]) ||
      (s.stage === 'letters' && !story.letters[s.day]?.[s.routes[s.day]]?.[s.letter]) ||
      (['listening', 'report'].includes(s.stage) && s.routes.length !== story.days.length)
    )
      return null;
    return s;
  } catch {
    return null;
  }
}
let state = readState();
let onCover = !state;
let soundOn = false;
let storageError = false;
function persist() {
  try {
    localStorage.setItem(saveKey, JSON.stringify(state));
  } catch {
    storageError = true;
  }
}
function go(stage) {
  state.stage = stage;
  onCover = false;
  persist();
  render(true);
}
function openPanel(title, ...nodes) {
  document.querySelector('#panel-title').textContent = title;
  dialogBody.replaceChildren(...nodes);
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
  document.querySelector('#dismiss').focus();
}
function archivePhoto() {
  const figure = el('figure', undefined, 'archive-photo');
  const photo = el('img');
  photo.src = 'archiv/Bundesarchiv_Bild_183-1989-1023-022.jpg';
  photo.loading = 'lazy';
  photo.alt =
    'Schwarzweißaufnahme von oben. Ein Zug von Menschen folgt der Straßenkurve, rechts unter einer Laterne ist ein helles Transparent zu sehen.';
  photo.width = 779;
  photo.height = 532;
  const caption = el(
    'figcaption',
    'Zeitgenössisches Foto · Leipzig, 23. Oktober 1989. Bundesarchiv, Bild 183-1989-1023-022 / Friedrich Gahlbeck / '
  );
  const licence = el('a', 'CC BY-SA 3.0 DE');
  licence.href = 'https://creativecommons.org/licenses/by-sa/3.0/de/';
  licence.target = '_blank';
  licence.rel = 'noopener noreferrer';
  caption.append(licence);
  figure.append(photo, caption);
  return figure;
}
function sourceDetail(item, expanded) {
  const card = el('details', undefined, 'source-card');
  card.open = expanded;
  const summary = el('summary');
  summary.append(lead(item.type), el('strong', item.title), el('small', item.date));
  const body = el('div', undefined, 'source-body');
  if (item.id === 'zeitbild') body.append(archivePhoto());
  body.append(el('p', item.provenance), el('p', item.locator), el('p', item.note));
  for (const [label, url] of [
    [item.readingLabel || 'Lesefassung öffnen', item.readingUrl],
    ['Genaue Fundstelle öffnen', item.url],
    ['Ergänzenden Beleg öffnen', item.secondaryUrl]
  ]) {
    if (!url) continue;
    const link = el('a', label + ' ↗');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    body.append(link);
  }
  card.append(summary, body);
  return card;
}
function sources(id) {
  const notes = el(
    'p',
    'Die Familie, ihre Gespräche und ihr Heft sind für das Spiel erfunden. Die eigens erstellten, KI-gestützten Illustrationen zeigen nachgestellte Szenen. Zu den historischen Ereignissen findest du hier datierte Belege. Die Einordnung blickt aus heutiger Sicht zurück.',
    'panel-intro'
  );
  const entries = id ? archiv.filter((x) => x.id === id) : archiv;
  const content = entries.map((x) => sourceDetail(x, Boolean(id)));
  if (id) content.push(button('Gesamtes Quellenarchiv', 'secondary', () => sources()));
  openPanel('Quellenarchiv', notes, ...content);
}
function conversationChoice(day) {
  const encounter = story.conversations[day][state.routes[day]];
  return encounter?.choices[state.talks[day]];
}

function entriesForDay(day) {
  const site = story.days[day][state.routes[day]];
  const notes = site.points.filter((point) => state.notes.includes(point.id));
  const last = conversationChoice(day);
  if (last) notes.push(last);
  return notes;
}

function noteList() {
  const list = el('ol', undefined, 'journal-list');
  for (let i = 0; i < state.routes.length; i++) {
    const site = story.days[i][state.routes[i]];
    const entry = el('li');
    entry.append(lead(chapterDates[i] + ' · ' + site.place));
    const observations = entriesForDay(i);
    for (const obs of observations) {
      const fold = el('details', undefined, 'journal-fold');
      fold.append(el('summary', obs.label), el('p', obs.text));
      entry.append(fold);
      if (state.margins[obs.id]?.trim()) entry.append(el('p', state.margins[obs.id], 'margin-quote'));
    }
    if (!observations.length) entry.append(el('p', 'Für diesen Abend ist das Blatt noch leer.'));
    const route = state.routes[i];
    const letters = story.letters[i]?.[route];
    const visible = i < state.day ? letters?.length : state.stage === 'letters' ? state.letter + 1 : 0;
    if (visible) {
      const mail = el('details', undefined, 'journal-fold');
      mail.append(el('summary', 'Nachrichten von ' + site.contact));
      const echo = conversationChoice(i)?.echo;
      if (echo) mail.append(el('p', echo));
      for (const letter of letters.slice(0, visible)) {
        mail.append(lead(letter.date), el('p', textForName(letter.text)));
      }
      const reply = exchanges[i][route][state.replies[i]];
      if (reply) mail.append(el('p', 'Deine Rückfrage · „' + reply[0] + '“', 'hand'), el('p', reply[1]));
      entry.append(mail);
    }
    list.append(entry);
  }
  return list;
}
function journal() {
  const notes = [el('p', 'Gesammelt von ' + state.name, 'hand')];
  if (state.opening !== null) notes.push(el('p', story.opening.choices[state.opening].result));
  if (state.routes.length) notes.push(noteList());
  else notes.push(el('p', 'Sobald du einen Ort untersuchst, stehen deine Notizen hier.'));
  if (storageError)
    notes.push(el('p', 'Dein Browser kann das Heft gerade nur für diesen Besuch aufbewahren.'));
  openPanel('Mein Heft', ...notes);
}
function confirmNew() {
  openPanel(
    'Ein neues Heft beginnen?',
    el('p', 'Ein neuer Durchgang ersetzt den Spielstand in diesem Browser.'),
    button('Bisheriges Heft behalten', 'secondary', () => dialog.close()),
    button('Neues Heft beginnen', 'primary', () => {
      dialog.close();
      state = null;
      persist();
      onCover = true;
      render(true);
    })
  );
}
function earlierChoices() {
  try {
    const saved = JSON.parse(localStorage.getItem('pytales:Der Montag am Ring'));
    return Array.isArray(saved?.history) ? saved.history : [];
  } catch {
    return [];
  }
}
async function earlierJournal() {
  openPanel('Dein früheres Heft', el('p', 'Die Einträge werden geladen …'));
  try {
    const response = await fetch('frueheres-heft.json');
    if (!response.ok) throw new Error('Heft');
    const labels = await response.json();
    const list = el('ol', undefined, 'old-notes');
    for (const entry of earlierChoices()) {
      if (!entry || !Object.hasOwn(labels, entry.scene) || !Number.isInteger(entry.pick)) continue;
      const label = labels[entry.scene][entry.pick];
      if (label) list.append(el('li', label));
    }
    if (dialog.open && document.querySelector('#panel-title').textContent === 'Dein früheres Heft') {
      dialogBody.replaceChildren(
        el('p', 'Diese Entscheidungen hast du in der früheren Spielausgabe festgehalten.'),
        list
      );
    }
  } catch {
    if (dialog.open && document.querySelector('#panel-title').textContent === 'Dein früheres Heft')
      dialogBody.replaceChildren(
        el('p', 'Die Einträge konnten gerade nicht geladen werden.'),
        button('Erneut versuchen', 'secondary', earlierJournal)
      );
  }
}
function soundPlace() {
  if (onCover || state?.stage === 'map') return 'stadt';
  if (['listening', 'report'].includes(state.stage)) return 'still';
  if (['location', 'conversation'].includes(state.stage)) {
    if (state.routes[state.day] === 'city') return 'stadt';
    if (state.day === 1) return 'betrieb';
  }
  return 'kueche';
}
function updateSound() {
  const node = document.querySelector('#sound');
  node.hidden = !window.stadtklaenge?.available();
  node.replaceChildren(icon(soundOn ? 'sound' : 'mute'), el('span', soundOn ? 'Ton an' : 'Ton aus'));
  node.setAttribute('aria-pressed', String(soundOn));
  node.title = soundOn ? 'Geräuschkulisse ausschalten' : 'Geräuschkulisse einschalten';
  node.setAttribute('aria-label', (soundOn ? 'Ton an' : 'Ton aus') + ' · ' + node.title);
  window.stadtklaenge?.set(soundOn, soundPlace());
}
function cover() {
  const wrap = el('div', undefined, 'cover');
  const hero = el('section', undefined, 'cover-hero');
  const intro = el('div', undefined, 'cover-copy');
  const kicker = lead('Spielbare Reportage');
  kicker.classList.add('ruled');
  const title = el('h1', 'Der Montag ');
  title.append(el('em', 'am Ring'));
  const dek = el(
    'p',
    'Leipzig, 1989. Deine Großmutter stellt eine Frage, die dich vom Küchentisch bis auf den Ring begleitet.',
    'dek'
  );
  const quote = el('blockquote', '„Woher weißt du, dass das stimmt?“', 'cover-quote');
  const start = button(
    state ? 'Spiel fortsetzen' : 'Spiel beginnen',
    'primary start',
    () => {
      if (state) {
        onCover = false;
        render(true);
        return;
      }
      const form = el('form', undefined, 'name-form');
      const input = el('input');
      input.id = 'player-name';
      input.name = 'name';
      input.value = 'Anja';
      input.maxLength = 36;
      input.autocomplete = 'off';
      input.required = true;
      const label = el('label', 'Wie heißt du in dieser Geschichte?');
      label.htmlFor = input.id;
      const submit = el('button', 'An den Küchentisch', 'primary');
      submit.type = 'submit';
      submit.append(icon('arrow'));
      form.append(
        el(
          'p',
          'Du bist siebzehn und lernst in einer Leipziger Druckerei. Unter deinem ersten eigenen Bericht wird dein Name stehen.'
        ),
        label,
        input,
        submit
      );
      form.addEventListener('submit', (event) => {
        event.preventDefault();
        const name = input.value.trim();
        if (!name) {
          input.setCustomValidity('Trage einen Namen ein.');
          input.reportValidity();
          return;
        }
        state = freshState(name);
        dialog.close();
        go('opening');
      });
      input.addEventListener('input', () => input.setCustomValidity(''));
      openPanel('Dein Name im Heft', form);
      input.select();
      input.focus();
    },
    'arrow'
  );
  const actions = el('div', undefined, 'cover-actions');
  actions.append(start);
  if (state) actions.append(button('Neu beginnen', 'text-btn', confirmNew));
  else actions.append(pill('Klasse 10', 'book'));
  intro.append(kicker, title, dek, quote, actions);
  if (earlierChoices().length)
    intro.append(button('Mein Heft aus der früheren Fassung', 'text-btn', earlierJournal));
  const scene = el('figure', undefined, 'cover-art');
  scene.append(picture('titel'));
  const cap = el('figcaption', undefined, 'location-label');
  cap.append(icon('pin'), 'Leipzig, 1989');
  scene.append(cap);
  hero.append(intro, scene);
  const chapters = el('section', undefined, 'chapters');
  const sectionHead = el('div', undefined, 'section-head');
  sectionHead.append(el('h2', 'Drei Abende in Leipzig'), el('span', 'Mai — Oktober 1989', 'date-meta'));
  const cards = el('div', undefined, 'chapter-grid');
  story.days.forEach((day, i) => {
    const card = button('', 'chapter-card', () => {
      const text = [
        'In der Schule werden Stimmen ausgezählt. Bei Lotte am Küchentisch warten die Nachbarn auf Nachrichten. Wo setzt du dich dazu?',
        'Jutta verabredet sich mit dir an der Nikolaikirche. Ruth erwartet in der Druckerei eine Setzerin aus der Spätschicht. Wessen Worte schreibst du auf?',
        'Vor dem Montag weiß in eurer Küche niemand, wie der Abend ausgeht. Jutta will am Ring auf dich warten. Lotte hält zu Hause einen Stuhl frei.'
      ];
      openPanel(chapterTitles[i], lead(day.date), picture(chapterArt[i], 'preview-image'), el('p', text[i]));
    });
    const pic = picture(chapterArt[i]);
    pic.alt = '';
    const info = el('span', undefined, 'chapter-info');
    info.append(el('span', chapterDates[i] + ' 1989', 'eyebrow'), el('strong', chapterTitles[i]));
    card.append(pic, info, icon('arrow'));
    cards.append(card);
  });
  chapters.append(sectionHead, cards);
  wrap.append(hero, chapters);
  game.append(wrap);
}

const exchanges = [
  {
    city: [
      [
        'Hast du den Zettel noch?',
        'Jutta öffnet ihre Geldbörse. Zwischen zwei Fahrscheinen steckt das gefaltete Blatt vom Wahlabend.'
      ],
      [
        'Was ist aus Frau Engel geworden?',
        'Jutta erzählt, dass Frau Engel inzwischen ihren eigenen Bleistift bei sich trägt. „Meine Hand kann immer noch schreiben“, hat sie gesagt.'
      ]
    ],
    home: [
      [
        'Was ist aus der Zeile für Frau Engel geworden?',
        'Ruth hat Frau Engel im Hausflur getroffen. „Erste Bank“, hat sie noch einmal gesagt. „Aber schreib mir bloß nicht hin, ich hätte da gesessen. Mir war zu mulmig zum Sitzen.“'
      ],
      [
        'Warum hebst du die leere Spalte auf?',
        'Ruth hat die zweite Spalte mit Absicht frei gelassen. Dort will sie eintragen, welche Stimmen aus anderen Wahllokalen noch fehlen.'
      ]
    ]
  },
  {
    city: [
      [
        'Wo wollen wir aufeinander warten?',
        'Jutta hat auf den Zettel geschrieben: „Am Rand des Karl-Marx-Platzes. Da finden wir uns auch wieder, wenn eine von uns stehen bleibt.“'
      ],
      [
        'Was soll ich Oma sagen, wenn du spät kommst?',
        'Jutta lässt bei Lotte einen Zettel. „Ich melde mich selbst. Bitte erzähl niemandem, du wüsstest, wo ich gerade bin.“'
      ]
    ],
    home: [
      [
        'Was hat Ines auf dem Probeabzug geändert?',
        '„Sie hat drei Pünktchen hinter ›offenes Land‹ gesetzt“, sagt Ruth. „An die Wörter dahinter erinnert sie sich nicht mehr.“'
      ],
      [
        'Was soll ich tun, wenn sich zwei Berichte widersprechen?',
        'Ruth hat für dich die Rückseite eines Abzugs aufgehoben. „Dann haben wir für jede Stimme eine Seite.“'
      ]
    ]
  }
];
function frame() {
  const strip = el('div', undefined, 'progress-strip');
  const gameTitle = el('span', story.title, 'running-title');
  const dates = el('ol', undefined, 'timeline');
  dates.setAttribute('aria-label', 'Fortschritt');
  const now = ['listening', 'report'].includes(state.stage) ? 3 : state.day;
  for (const [i, date] of [...chapterDates, 'Bericht'].entries()) {
    const li = el('li', date, i === now ? 'now' : i < now ? 'past' : '');
    if (i === now) li.setAttribute('aria-current', 'step');
    dates.append(li);
  }
  strip.append(gameTitle, dates);
  game.append(strip);
}
function sceneLayout(art, place, shownDate, title) {
  const layout = el('article', undefined, 'scene-layout');
  const visual = el('figure', undefined, 'scene-picture');
  const illustration = el('div', undefined, 'scene-illustration');
  illustration.append(picture(art));
  visual.append(illustration);
  const cap = el('figcaption', undefined, 'location-label');
  const enlarge = button(
    'Vergrößern',
    'enlarge',
    () => {
      const viewer = el('div', undefined, 'picture-scroll');
      viewer.setAttribute('role', 'region');
      viewer.setAttribute('aria-label', 'Vergrößerte Ansicht von ' + place);
      viewer.append(picture(art, 'full-illustration'));
      const caption = el('p', 'Illustration einer nachgestellten Spielszene.');
      caption.append(el('span', ' Zum Verschieben wischen oder die Pfeiltasten nutzen.', 'pan-hint'));
      openPanel(place, viewer, caption);
      viewer.tabIndex = 0;
      viewer.scrollLeft = (viewer.scrollWidth - viewer.clientWidth) / 2;
      viewer.focus({ preventScroll: true });
    },
    'zoom'
  );
  cap.append(icon('pin'), el('span', place), enlarge);
  visual.append(cap);
  const copy = el('section', undefined, 'scene-copy');
  copy.append(lead(shownDate), el('h1', title));
  layout.append(visual, copy);
  game.append(layout);
  return { copy, illustration };
}
function opening() {
  const o = story.opening;
  const { copy } = sceneLayout('kueche-mai', o.place, o.date, o.title);
  if (state.stage === 'opening') {
    copy.append(el('p', o.text), el('p', o.rumor));
    const choices = el('fieldset', undefined, 'action-group');
    choices.append(el('legend', state.name + ', was sagst du zu Jutta?'));
    o.choices.forEach((choice, i) =>
      choices.append(
        button(
          choice.label,
          'choice-row',
          () => {
            state.opening = i;
            go('consequence');
          },
          'arrow'
        )
      )
    );
    copy.append(choices);
  } else {
    const choice = o.choices[state.opening];
    copy.append(
      el('blockquote', choice.label, 'inline-quote'),
      el('p', choice.result),
      button('Deinen Abend wählen', 'primary', () => go('map'), 'arrow')
    );
  }
}
function mapScreen() {
  const day = currentDay();
  const part = el('section', undefined, 'map-section');
  part.append(lead(day.date), el('h1', day.title), el('p', day.intro, 'map-intro'));
  if (state.day > 0) {
    const prev = state.day - 1;
    const answer = state.replies[prev];
    if (answer !== undefined) {
      const reply = el('aside', undefined, 'reply-slip');
      reply.append(icon('letter'), el('p', exchanges[prev][state.routes[prev]][answer][1]));
      part.append(reply);
    }
  }
  const slot = el('div');
  part.append(slot);
  game.append(part);
  cityMap.render(slot, state.day, (route) => {
    state.routes[state.day] = route;
    state.detail = null;
    go('location');
  });
}
function marginEditor(point) {
  const fold = el('details', undefined, 'margin-editor');
  const summary = el('summary');
  const input = el('textarea');
  input.rows = 3;
  input.maxLength = 240;
  input.value = state.margins[point.id] || '';
  input.setAttribute('aria-label', 'Meine Randnotiz zu „' + point.label + '“');
  input.placeholder = 'Was willst du Lotte später erzählen oder noch nachprüfen?';
  const count = el('small');
  function refresh() {
    summary.textContent = input.value.trim() ? 'Meine Randnotiz' : 'Eigene Randnotiz schreiben';
    count.textContent = input.value.length + ' / ' + input.maxLength + ' Zeichen';
  }
  input.addEventListener('input', () => {
    state.margins[point.id] = input.value;
    refresh();
    persist();
  });
  refresh();
  fold.append(summary, input, count);
  return fold;
}

// Percentages refer to the full illustration above the location caption.
const markers = {
  wahllokal: [
    [50, 72],
    [80, 82]
  ],
  'kueche-mai': [
    [47, 67],
    [36, 87]
  ],
  kirchhof: [
    [40, 81],
    [72, 43]
  ],
  druckerei: [
    [45, 43],
    [47, 86]
  ],
  ring: [
    [53, 80],
    [68, 40]
  ],
  'kueche-oktober': [
    [46, 67],
    [89, 55]
  ]
};

function locationScreen() {
  const day = currentDay(),
    site = currentSite();
  const { copy, illustration } = sceneLayout(site.art, site.place, day.date, site.title);
  copy.append(el('p', site.text));
  if (state.day)
    copy.append(
      el('p', story.recalls[state.day][state.routes[state.day - 1]][state.routes[state.day]], 'relationship')
    );
  const moves = el('fieldset', undefined, 'action-group');
  moves.append(el('legend', 'Wähle im Bild oder in der Liste, was du untersuchst.'));
  const detail = el('section', undefined, 'observation');
  detail.id = 'observation';
  detail.tabIndex = -1;
  const next = button('Zum letzten Gespräch', 'primary', () => go('conversation'), 'arrow');
  const controls = site.points.map((point, index) => {
    const show = () => {
      if (!state.notes.includes(point.id)) state.notes.push(point.id);
      state.detail = point.id;
      persist();
      update();
      detail.focus({ preventScroll: true });
      detail.scrollIntoView({ block: 'nearest' });
    };
    const row = button('', 'choice-row', show);
    const number = String(index + 1);
    const dot = button(number, 'look-point', show);
    const [x, y] = markers[site.art][index];
    dot.style.left = x + '%';
    dot.style.top = y + '%';
    dot.title = point.label;
    dot.setAttribute('aria-controls', detail.id);
    row.setAttribute('aria-controls', detail.id);
    illustration.append(dot);
    moves.append(row);
    return { point, row, dot, number };
  });
  function update() {
    const active = site.points.find((x) => x.id === state.detail);
    detail.hidden = !active;
    if (active)
      detail.replaceChildren(
        lead('In deinem Heft'),
        el('h2', active.label),
        el('p', active.text),
        marginEditor(active)
      );
    for (const { point, row, dot, number } of controls) {
      const collected = state.notes.includes(point.id);
      const label = number + ' · ' + point.label + (collected ? ' · im Heft' : '');
      row.replaceChildren(
        el('span', number, 'point-index'),
        el('span', point.label),
        icon(collected ? 'check' : 'arrow')
      );
      row.setAttribute('aria-label', label);
      row.setAttribute('aria-pressed', String(active === point));
      dot.setAttribute('aria-label', 'Bildpunkt ' + label);
      dot.setAttribute('aria-pressed', String(active === point));
      dot.classList.toggle('collected', collected);
    }
    next.disabled = !site.points.some((p) => state.notes.includes(p.id));
  }
  const actions = el('div', undefined, 'scene-actions');
  actions.append(
    next,
    button('Beleg zum Abend', 'text-btn', () => sources(day.source))
  );
  copy.append(moves, detail, actions);
  update();
}

function conversationScreen() {
  const site = currentSite();
  const encounter = story.conversations[state.day][state.routes[state.day]];
  const { copy } = sceneLayout(site.art, site.place, currentDay().date, encounter.title);
  copy.append(el('p', encounter.prompt));
  const chosen = conversationChoice(state.day);
  if (!chosen) {
    const options = el('fieldset', undefined, 'action-group parting');
    options.append(el('legend', 'Für eine Sache bleibt noch Zeit.'));
    encounter.choices.forEach((choice, i) => {
      options.append(
        button(
          choice.label,
          'choice-row',
          () => {
            state.talks[state.day] = i;
            persist();
            render(false);
            const reply = game.querySelector('.conversation-reply');
            reply.focus({ preventScroll: true });
            reply.scrollIntoView({ block: 'nearest' });
          },
          'arrow'
        )
      );
    });
    copy.append(
      options,
      button('Noch einmal umsehen', 'text-btn', () => go('location'))
    );
    return;
  }
  const reply = el('section', undefined, 'conversation-reply');
  reply.tabIndex = -1;
  reply.append(el('h2', chosen.label), el('p', chosen.text), marginEditor(chosen));
  const next = button(
    state.day === 2 ? 'Den Abend abschließen' : 'Zu den Nachrichten',
    'primary',
    () => {
      state.detail = null;
      state.letter = 0;
      go(state.day === 2 ? 'listening' : 'letters');
    },
    'arrow'
  );
  copy.append(reply, next);
}
function lettersScreen() {
  const bundle = story.letters[state.day];
  const route = state.routes[state.day];
  const letters = bundle[route];
  const letter = letters[state.letter];
  const wrap = el('article', undefined, 'letter-layout');
  const side = el('div', undefined, 'letters-side');
  side.append(icon('letter'), lead('Zwischen den Abenden'), el('h1', bundle.title));
  const sheet = el('div', undefined, 'letter-sheet');
  sheet.append(lead(letter.date), el('p', textForName(letter.text), 'letter-text'));
  const echo = conversationChoice(state.day)?.echo;
  if (state.letter === 0 && echo) sheet.append(el('p', echo, 'relationship'));
  if (state.day === 0 && state.letter === 1)
    sheet.append(el('p', story.opening.choices[state.opening].echo, 'relationship'));
  if (state.letter + 1 < letters.length)
    sheet.append(
      button(
        'Nächste Nachricht öffnen',
        'primary',
        () => {
          state.letter++;
          persist();
          render(true);
        },
        'arrow'
      )
    );
  else {
    const group = el('fieldset', undefined, 'action-group');
    group.append(el('legend', 'Welche Rückfrage schickst du mit?'));
    exchanges[state.day][route].forEach(([q], i) =>
      group.append(
        button(
          q,
          'choice-row',
          () => {
            state.replies[state.day] = i;
            state.day++;
            state.letter = 0;
            go('map');
          },
          'arrow'
        )
      )
    );
    sheet.append(group);
  }
  wrap.append(side, sheet);
  game.append(wrap);
}
function evidence() {
  const picked = state.routes.flatMap((route, i) => {
    const site = story.days[i][route];
    return entriesForDay(i).map((point) => ({
      ...point,
      personal: state.margins[point.id],
      eventDay: point === site.points[0] ? i : undefined,
      place: site.place
    }));
  });
  // The same event can be witnessed or relayed. Only the player's visited details supply its basis.
  for (const [i, day] of story.days.entries()) {
    const event = day.city.points[0];
    if (!picked.some((p) => p.claim === event.claim))
      picked.push({
        id: 'missing-' + i,
        eventDay: i,
        place: day[state.routes[i]].place,
        kind: 'open',
        claim: event.claim,
        basis:
          'Dein Heft enthält für diese Aussage vom ' +
          chapterDates[i] +
          ' weder eine eigene Beobachtung noch den Bericht einer anwesenden Person.'
      });
  }
  picked.push({
    id: 'hof',
    kind: 'heard',
    claim: 'Der Junge vom Hof meinte mit seinem Ruf das Ende des Fußballspiels.',
    basis: 'Am Wahlsonntag hast du vom Jungen selbst gehört, welches Ereignis er gemeint hatte.'
  });
  if (!picked.some((p) => p.kind === 'open'))
    picked.push({
      id: 'ganze-stadt',
      kind: 'open',
      claim: 'Wie viele Menschen waren am Abend des 9. Oktober auf dem ganzen Ring?',
      basis:
        'Deine Aufzeichnungen reichen nur bis zu einzelnen Orten. Sie enthalten keine Zählung des ganzen Zuges.'
    });
  return picked;
}
function render(moveFocus) {
  game.replaceChildren();
  document.body.classList.toggle('is-cover', onCover);
  document.querySelector('#journal').hidden = !state;
  updateSound();
  if (onCover) cover();
  else {
    frame();
    if (state.stage === 'opening' || state.stage === 'consequence') opening();
    else if (state.stage === 'map') mapScreen();
    else if (state.stage === 'location') locationScreen();
    else if (state.stage === 'conversation') conversationScreen();
    else if (state.stage === 'letters') lettersScreen();
    else {
      const slot = el('div', undefined, 'workshop-host');
      game.append(slot);
      if (state.stage === 'listening') hearWorkshop.render(slot, state, persist, () => go('report'));
      else reportWorkshop.render(slot, state, evidence(), persist, confirmNew);
    }
  }
  if (moveFocus) {
    const h = game.querySelector('h1,h2') || game;
    h.tabIndex = -1;
    h.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }
}
const archiveButton = document.querySelector('#sources');
archiveButton.prepend(icon('archive'));
archiveButton.addEventListener('click', () => sources());
const journalButton = document.querySelector('#journal');
journalButton.prepend(icon('book'));
journalButton.addEventListener('click', journal);
document.querySelector('#sound').addEventListener('click', () => {
  soundOn = !soundOn;
  updateSound();
});
document.querySelector('#home').addEventListener('click', () => {
  onCover = true;
  render(true);
});
document.querySelector('#dismiss').addEventListener('click', () => dialog.close());
render(false);
