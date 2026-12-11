'use strict';

const cityMap = (() => {
  // Coordinates on the schematic illustration, measured from its top left.
  const market = { x: 46, y: 54, label: 'Markt' };
  const plans = [
    { light: 'Mailicht', city: [23, 39, 'Schulwahllokal'], home: [19, 69, 'Lottes Küche'] },
    { light: 'Spätsommer', city: [62, 43, 'Nikolaikirchhof'], home: [81, 69, 'Druckerei'] },
    { light: 'Abenddämmerung', city: [66, 74, 'Karl-Marx-Platz'], home: [19, 69, 'Lottes Küche'] }
  ];
  const byways = {
    Schulwahllokal: [
      [43, 53],
      [37, 50],
      [30, 52],
      [28, 42]
    ],
    'Lottes Küche': [
      [44, 64],
      [39, 68],
      [28, 68],
      [22, 68]
    ],
    Nikolaikirchhof: [
      [48, 52],
      [58, 51],
      [61, 50],
      [62, 46]
    ],
    Druckerei: [
      [52, 65],
      [58, 73],
      [67, 69],
      [74, 67]
    ],
    'Karl-Marx-Platz': [
      [46, 65],
      [49, 69],
      [57, 74],
      [63, 74]
    ]
  };

  function node(tag, className, content) {
    const n = document.createElement(tag);
    n.className = className;
    if (content) n.textContent = content;
    return n;
  }

  function render(host, dayIndex, onChoose) {
    const plan = plans[dayIndex];
    const day = story.days[dayIndex];
    const stops = { markt: market };
    for (const route of ['city', 'home']) {
      const [x, y, label] = plan[route];
      stops[route] = { x, y, label };
    }

    const layout = node('section', 'stadt-layout');
    layout.dataset.light = String(dayIndex);
    layout.setAttribute('aria-label', 'Stadt erkunden und Abend wählen');
    const chart = node('div', 'stadt-chart');
    const surface = node('div', 'stadt-surface');
    surface.setAttribute('role', 'group');
    surface.setAttribute(
      'aria-label',
      'Stadtplan. Mit den Pfeiltasten den Ort wechseln oder mit Tab und Enter auswählen.'
    );
    const mapImage = node('img', 'stadt-bild');
    mapImage.src = 'bilder/stadtplan.webp';
    mapImage.alt = 'Schematische Karte der Leipziger Innenstadt mit Straßenring.';
    mapImage.width = 1440;
    mapImage.height = 900;
    surface.append(mapImage);

    const pins = {};
    const trails = {};
    for (const [key, stop] of Object.entries(stops)) {
      if (key !== 'markt') {
        // Put the route under the buttons. This line retraces the walk from the market.
        const group = node('div', 'stadt-weg');
        group.setAttribute('aria-hidden', 'true');
        group.hidden = true;
        const path = [[market.x, market.y], ...byways[stop.label], [stop.x, stop.y]];
        for (let b = 1; b < path.length; b++) {
          const [sx, sy] = path[b - 1],
            [ex, ey] = path[b];
          const dots = Math.ceil(Math.hypot((ex - sx) * 1.6, ey - sy) / 2.4);
          for (let j = 0; j < dots; j++) {
            const dot = node('i', 'stadt-spur');
            dot.style.left = sx + ((ex - sx) * j) / dots + '%';
            dot.style.top = sy + ((ey - sy) * j) / dots + '%';
            group.append(dot);
          }
        }
        surface.append(group);
        trails[key] = group;
      }
      const pin = node('button', 'stadt-pin');
      pin.type = 'button';
      pin.dataset.stop = key;
      pin.style.left = stop.x + '%';
      pin.style.top = stop.y + '%';
      pin.setAttribute(
        'aria-label',
        key === 'markt' ? 'Markt, Orientierung' : day[key].place + ', Standort erkunden'
      );
      pin.setAttribute('aria-pressed', 'false');
      const marker = node('span', 'stadt-nadel');
      marker.setAttribute('aria-hidden', 'true');
      pin.append(marker, node('span', 'stadt-schild', stop.label));
      surface.append(pin);
      pins[key] = pin;
    }

    const position = node('span', 'stadt-position');
    position.setAttribute('aria-hidden', 'true');
    position.style.left = market.x + '%';
    position.style.top = market.y + '%';
    surface.append(position);
    const legend = node('div', 'stadt-legende');
    legend.append(
      node('span', '', 'Leipzig · Schematischer Stadtplan'),
      node('span', 'stadt-licht', plan.light)
    );
    chart.append(surface, legend);

    const card = node('div', 'stadt-karte');
    const tag = node('span', 'stadt-rubrik');
    const title = node('h2', 'stadt-ort');
    const teaser = node('p', 'stadt-teaser');
    const hint = node(
      'p',
      'stadt-tasten',
      'Tippe auf einen Ort oder wechsle auf der Karte mit den Pfeiltasten.'
    );
    const action = node('button', 'stadt-commit', 'Diesen Abend hier verbringen');
    action.type = 'button';
    card.append(tag, title, teaser, action, hint);
    const status = node('span', 'stadt-status');
    status.setAttribute('role', 'status');
    layout.append(chart, card, status);
    host.replaceChildren(layout);

    let selected = 'markt';
    let committed = false;
    let walk;

    function select(key, announce = true) {
      const previous = selected;
      selected = key;
      const stop = stops[key];
      for (const [id, pin] of Object.entries(pins)) pin.setAttribute('aria-pressed', String(id === key));
      for (const [id, trail] of Object.entries(trails)) trail.hidden = id !== key;
      walk?.cancel();
      if (key !== previous && position.animate && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
        const from = stops[previous];
        const fromPath = previous === 'markt' ? [] : [...byways[from.label]].reverse();
        const toPath = key === 'markt' ? [] : byways[stop.label];
        const via = [...fromPath, [market.x, market.y], ...toPath];
        const frames = [[from.x, from.y], ...via, [stop.x, stop.y]];
        walk = position.animate(
          frames.map(([x, y]) => ({ left: x + '%', top: y + '%' })),
          { duration: 430, easing: 'ease-in-out' }
        );
      }
      position.style.left = stop.x + '%';
      position.style.top = stop.y + '%';
      const central = key === 'markt';
      tag.textContent = central ? 'Orientierung' : 'Verabredung mit ' + day[key].contact;
      title.textContent = central ? 'Am Markt' : day[key].place;
      teaser.textContent = central
        ? 'Du streichst die Falten im Stadtplan glatt. Zwei Orte kommen für diesen Abend infrage. Wohin führt dein Weg?'
        : day[key].invite;
      action.hidden = central;
      if (announce)
        status.textContent = central
          ? 'Am Markt. Wähle einen der beiden Treffpunkte.'
          : day[key].place + '. ' + day[key].invite;
    }

    for (const [key, pin] of Object.entries(pins)) {
      pin.addEventListener('click', () => select(key));
      pin.addEventListener('keydown', (event) => {
        if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(event.key)) return;
        event.preventDefault();
        const axis = ['ArrowLeft', 'ArrowRight'].includes(event.key) ? 'x' : 'y';
        const ordered = Object.keys(stops).sort((a, b) => stops[a][axis] - stops[b][axis]);
        const step = ['ArrowLeft', 'ArrowUp'].includes(event.key) ? -1 : 1;
        const next = ordered[(ordered.indexOf(key) + step + ordered.length) % ordered.length];
        pins[next].focus({ preventScroll: true });
        select(next);
      });
    }
    action.addEventListener('click', () => {
      if (selected === 'markt' || committed) return;
      committed = true;
      onChoose(selected);
    });
    select('markt', false);
  }
  return { render };
})();
