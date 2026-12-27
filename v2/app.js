// Sans JavaScript, la liste des piliers avec leurs descriptions reste lisible.
const hero = document.querySelector('.hero');
const svg = hero.querySelector('svg');
const answer = hero.querySelector('.answer');
const rows = [...hero.querySelectorAll('.pillars li')];
const step = 360 / rows.length;

const pillars = rows.map((li, i) => {
  const name = li.querySelector('b').textContent;
  const text = li.querySelector('span').textContent;
  const angle = i * step - 90 + step / 2;

  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = name;
  li.replaceChildren(button);
  li.style.setProperty('--a', `${angle}deg`);

  const arc = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
  for (const [k, v] of Object.entries({
    cx: 200, cy: 200, r: 182, pathLength: 360, 'data-level': li.dataset.level,
    'stroke-dasharray': `${step - 2.4} 360`,
    transform: `rotate(${angle - step / 2 + 1.2} 200 200)`,
  })) arc.setAttribute(k, v);
  svg.append(arc);

  const pillar = { li, arc, button, name, text, goals: li.dataset.goals.split(' ') };
  button.addEventListener('click', () => showPillar(pillar));
  arc.addEventListener('click', () => showPillar(pillar));
  return pillar;
});

function light(test, current) {
  for (const p of pillars) {
    p.li.classList.toggle('off', !test(p));
    p.arc.classList.toggle('off', !test(p));
    p.button.setAttribute('aria-pressed', p === current);
  }
}

function say(title, text) {
  const b = document.createElement('b');
  b.textContent = title;
  answer.replaceChildren(b, text);
}

function showPillar(pillar) {
  const checked = hero.querySelector('input:checked');
  if (checked) checked.checked = false;
  light(p => p === pillar, pillar);
  say(pillar.name, pillar.text);
}

function showGoal(input) {
  const match = pillars.filter(p => p.goals.includes(input.value));
  light(p => match.includes(p));
  const names = new Intl.ListFormat('fr').format(match.map(p => p.name.toLowerCase()));
  say('Le bilan regardera surtout', `${names}. C’est un point de départ, pas un diagnostic : le médecin adapte tout à votre situation.`);
}

hero.querySelectorAll('input').forEach(i => i.addEventListener('change', () => showGoal(i)));
hero.classList.add('ready');
say('Quinze piliers, plus le biohacking', 'Choisissez un objectif, ou touchez un élément de l’anneau pour savoir ce qu’il recouvre.');
