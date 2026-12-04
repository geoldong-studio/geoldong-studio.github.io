const choices = [...document.querySelectorAll('[data-language]')];
const translated = [...document.querySelectorAll('[data-en]')].map(element => ({element, ko: element.textContent, en: element.dataset.en}));
const labels = [...document.querySelectorAll('[data-label-en]')].map(element => ({element, ko: element.getAttribute('aria-label'), en: element.dataset.labelEn}));
const alternatives = [...document.querySelectorAll('[data-alt-en]')].map(element => ({element, ko: element.alt, en: element.dataset.altEn}));
const description = document.querySelector('meta[name="description"]');
const descriptions = {ko: description.content, en: 'Turn your ideas into music and video with GULS, an independently developed Windows creator studio.'};
function setLanguage(language) {
  document.documentElement.lang = language;
  for (const entry of translated) entry.element.textContent = entry[language];
  for (const entry of labels) entry.element.setAttribute('aria-label', entry[language]);
  for (const button of choices) button.setAttribute('aria-pressed', String(button.dataset.language === language));
  for (const entry of alternatives) entry.element.alt = entry[language];
  description.content = descriptions[language];
  try { localStorage.setItem('guls-language', language); } catch {}
}
let initial = 'ko';
try { if (localStorage.getItem('guls-language') === 'en') initial = 'en'; } catch {}
for (const button of choices) button.addEventListener('click', () => setLanguage(button.dataset.language));
setLanguage(initial);
document.querySelector('.language').hidden = false;