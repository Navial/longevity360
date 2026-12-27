// Construit l'anneau à partir de la liste HTML. Sans JavaScript, la liste complète reste lisible.
const dial = document.querySelector('.dial');
const svg = dial.querySelector('svg');
const label = dial.querySelector('.ring-label');
const terms = [...dial.querySelectorAll('dt')];
const step = 360 / terms.length;

const items = terms.map((dt, i) => {
  const text = dt.nextElementSibling.textContent;
  const level = dt.closest('.level').dataset.level;

  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = dt.textContent;
  dt.replaceChildren(button);

  const arc = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
  for (const [k, v] of Object.entries({
    cx: 200, cy: 200, r: 172, pathLength: 360, 'data-level': level,
    'stroke-dasharray': `${step - 2} ${360 - step + 2}`,
    transform: `rotate(${i * step - 89} 200 200)`,
  })) arc.setAttribute(k, v);
  svg.append(arc);

  const item = { button, arc, name: dt.textContent, text };
  button.addEventListener('click', () => select(item));
  arc.addEventListener('click', () => select(item));
  return item;
});

function select(item) {
  for (const it of items) {
    it.button.setAttribute('aria-pressed', it === item);
    it.arc.classList.toggle('on', it === item);
  }
  const name = document.createElement('strong');
  name.textContent = item.name;
  label.replaceChildren(name, item.text);
}

dial.classList.add('ready');
select(items[0]);
