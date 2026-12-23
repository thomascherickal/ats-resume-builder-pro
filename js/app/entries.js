/* ════ REPEATABLE ENTRY CARDS: render, add, move, remove ════ */
function cardActions(id) {
  var btn = function (cls, aria, call, text) {
    return '<button type="button" class="' + cls + '"' + aria + ' onclick="' + call + '">' + text + '</button>';
  };
  var move = function (dir, word, arrow) {
    return btn('move-btn', ' aria-label="Move card ' + word + '" title="Move ' + word + '"',
      "moveEntry('" + id + "'," + dir + ')', arrow);
  };
  return '<div class="entry-card-actions">' + move(-1, 'up', '↑') + move(1, 'down', '↓') +
    btn('remove-btn', '', "removeEntry('" + id + "')", '✕ Remove') + '</div>';
}

function renderField(type, field) {
  var kind = field[3] || 'text',
    area = kind.indexOf('area:') === 0;
  var handler = ' oninput="onFormChange(\'' + type + '\')"';
  var attrs = ' data-field="' + field[0] + '"' + (area ? ' rows="' + kind.slice(5) + '"' : '') +
    ' placeholder="' + field[2] + '"' + handler;
  var control = area ? '<textarea' + attrs + '></textarea>'
    : '<input type="' + kind + '"' + attrs + '>';
  return '<div class="form-group' + (area ? ' full' : '') + '"><label>' + field[1] + '</label>' + control +
    '</div>';
}

function renderEntry(type, entryType, id) {
  var spec = ENTRY_SPECS[entryType];
  var fields = spec.fields.filter(function (f) {
    return !f[4] || f[4] === type;
  }).map(function (f) {
    return renderField(type, f);
  }).join('');
  return '<div class="entry-card" id="entry-' + id + '"><div class="entry-card-header">' +
    '<span class="entry-card-label">' + spec.label + '</span>' + cardActions(id) +
    '</div><div class="form-grid">' + fields + '</div></div>';
}

function moveEntry(id, dir) {
  var el = document.getElementById('entry-' + id);
  if (!el) return;
  var p = el.parentNode;
  if (dir < 0 && el.previousElementSibling) p.insertBefore(el, el.previousElementSibling);
  else if (dir > 0 && el.nextElementSibling) p.insertBefore(el.nextElementSibling, el);
  else return;
  onFormChange(AppState.activeType);
}

function addEntry(type, entryType, initialValues, silent) {
  var c = getEntryContainer(type, entryType);
  if (!c || !ENTRY_SPECS[entryType]) return;
  var div = document.createElement('div');
  div.innerHTML = renderEntry(type, entryType, Date.now() + Math.random());
  var card = div.firstChild;
  if (initialValues && typeof initialValues === 'object')
    card.querySelectorAll('[data-field]').forEach(function (el) {
      if (initialValues[el.dataset.field] !== undefined) el.value = initialValues[el.dataset.field];
    });
  c.appendChild(card);
  if (!silent) onFormChange(type);
}

function removeEntry(id) {
  var el = document.getElementById('entry-' + id);
  if (!el) return;
  el.style.opacity = '0';
  el.style.transition = '.2s';
  setTimeout(function () {
    if (el.parentNode) el.parentNode.removeChild(el);
    onFormChange(AppState.activeType);
  }, 200);
}
