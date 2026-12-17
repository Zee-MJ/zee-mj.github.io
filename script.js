const $ = id => document.getElementById(id);
const sections = [...document.querySelectorAll('section')];
const links = [...document.querySelectorAll('nav a')];
let current = 0;

// open and close the menu on phones
function setMenu(open) {
  $('nav').classList.toggle('open', open);
  $('menu').setAttribute('aria-expanded', open);
}
$('menu').onclick = () => setMenu(!$('nav').classList.contains('open'));
links.forEach(link => link.addEventListener('click', () => setMenu(false)));

// shows where you are and moves the bar
function update() {
  const max = document.documentElement.scrollHeight - innerHeight;
  $('bar').value = max ? (scrollY / max) * 100 : 0;
  current = 0;
  sections.forEach((s, i) => {
    if (s.getBoundingClientRect().top <= innerHeight / 3) current = i;
  });
  if (scrollY >= max - 2) current = sections.length - 1;
  links.forEach((a, i) => a.classList.toggle('active', i === current));
  $('track').textContent = links[current].textContent;
}
addEventListener('scroll', update);
addEventListener('resize', update);
update();

// prev and next buttons
const go = i => sections[Math.max(0, Math.min(i, sections.length - 1))].scrollIntoView();
$('prev').onclick = () => go(current - 1);
$('next').onclick = () => go(current + 1);

// show only the projects you picked
const filters = document.querySelectorAll('[data-filter]');
filters.forEach(button => button.onclick = () => {
  filters.forEach(b => b.setAttribute('aria-pressed', b === button));
  document.querySelectorAll('#projects article').forEach(card => {
    card.hidden = button.dataset.filter !== 'all' && card.dataset.type !== button.dataset.filter;
  });
});

// opens the email app with the message
$('form').onsubmit = event => {
  event.preventDefault();
  const subject = encodeURIComponent('Portfolio message from ' + $('name').value);
  const body = encodeURIComponent($('message').value + '\n\nReply to: ' + $('email').value);
  location.href = `mailto:you@example.com?subject=${subject}&body=${body}`;
  $('status').textContent = 'Your email app should open. Press send there to finish.';
};
