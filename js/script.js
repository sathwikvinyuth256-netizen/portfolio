document.documentElement.classList.add('js');
const $ = (s) => document.querySelector(s);
const menu = $('#menu'), links = $('#links');

// Mobile menu
const setMenu = (open) => {
  links.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', open);
};
menu.addEventListener('click', () => setMenu(!links.classList.contains('open')));
links.addEventListener('click', () => setMenu(false));

// Highlight the section currently on screen
const observer = new IntersectionObserver((entries) => {
  entries.filter((e) => e.isIntersecting).forEach((e) => {
    links.querySelectorAll('a').forEach((a) =>
      a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id));
  });
}, { rootMargin: '-40% 0px -55% 0px' });
document.querySelectorAll('main section').forEach((s) => observer.observe(s));

// View More: appears only when there are more than three projects
const extra = [...document.querySelectorAll('.card')].slice(3);
const more = $('#more');
extra.forEach((c) => (c.hidden = true));
more.hidden = extra.length === 0;
more.addEventListener('click', () => {
  extra.forEach((c) => (c.hidden = false));
  more.hidden = true;
});

// Fallback if a GitHub statistics service fails
document.querySelectorAll('.stat img').forEach((img) => {
  const fail = () => { img.hidden = true; img.nextElementSibling.hidden = false; };
  img.addEventListener('error', fail);
  if (img.complete && img.naturalWidth === 0 && img.loading !== 'lazy') fail();
});

// Contact form (Formspree)
const form = $('#form'), status = $('#status');
form.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (form.action.includes('YOUR_FORM_ID')) {
    status.textContent = 'The form is not set up yet. Please email sathwikburri27@gmail.com.';
    return;
  }
  status.textContent = 'Sending…';
  try {
    const res = await fetch(form.action, {
      method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' }
    });
    if (!res.ok) throw new Error();
    form.reset();
    status.textContent = 'Thank you. Your message was sent.';
  } catch {
    status.textContent = 'Message not sent. Please email sathwikburri27@gmail.com.';
  }
});

$('#year').textContent = new Date().getFullYear();
