const root = document.documentElement;
const journey = document.querySelector('[data-journey]');
const milestones = [...document.querySelectorAll('[data-milestone]')];
const form = document.querySelector('[data-quote-form]');
const status = document.querySelector('[data-form-status]');
const menuButton = document.querySelector('[data-menu-button]');
const navLinks = document.querySelector('[data-nav-links]');
const quotePanel = document.querySelector('.quote-panel');
const languageButtons = [...document.querySelectorAll('[data-lang]')];
const description = document.querySelector('meta[name="description"]');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

const translations = {
  lt: {
    title: 'Perkuauto.eu | Automobilio pardavimo užklausa',
    description: 'Perkuauto.eu prototipas – pateikite automobilio duomenis ir paruoškite užklausą dėl pasiūlymo bei paėmimo Lietuvoje.',
    skip: 'Pereiti prie turinio', menu: 'Meniu', navLabel: 'Pagrindinė navigacija', languageLabel: 'Kalba',
    navHow: 'Kaip tai veikia', navFaq: 'Klausimai', navQuote: 'Pateikti užklausą',
    heroKicker: 'Nebereikalingas automobilis? Pradėkite čia.',
    heroTitle: 'Parduoti seną automobilį <em>gali būti paprasta.</em>',
    heroIntro: 'Pateikite pagrindinius automobilio duomenis. Susisieksime, patikslinsime jo būklę ir aptarsime galimą pasiūlymą.',
    startQuote: 'Pateikti užklausą', seeHow: 'Kaip vyksta automobilio paėmimas', highlightsLabel: 'Paslaugos gairės',
    proofOld: 'Seni ar apgadinti', proofRunning: 'Važiuojantys ir nevažiuojantys', proofEveryday: 'Įvairių markių ir modelių',
    heroImageAlt: '2000 metų Toyota Yaris XP10 hečbekas', yourReg: 'JŪSŲ NUMERIS', imageNote: 'KASDIENIS AUTOMOBILIS.<br>DAUG METŲ KELYJE.',
    quickQuote: '01 / GREITA UŽKLAUSA', quoteHeading: 'Pateikite automobilio duomenis.', registrationLabel: 'Valstybinis numeris',
    locationLabel: 'Automobilio vieta', locationPlaceholder: 'Miestas arba pašto kodas', nameLabel: 'Jūsų vardas', namePlaceholder: 'Vardas', phoneLabel: 'Telefono numeris',
    consent: 'Sutinku, kad „Perkuauto.eu“ susisiektų su manimi dėl šios užklausos. <strong>Tai prototipas – duomenys nesiunčiami.</strong>',
    prepareRequest: 'Pateikti užklausą', formSuccess: reg => `Prototipas paruoštas: automobilio ${reg || 'užklausa'} užklausa suformuota. Duomenys nebuvo išsiųsti.`,
    tickerLabel: 'Automobilių būklės', tickerMot: 'NEPRAĖJO TA', tickerNonrunner: 'NEVAŽIUOJA', tickerDamaged: 'APGADINTAS', tickerOld: 'SENAS, BET MYLĖTAS', tickerUnwanted: 'TIESIOG NEBEREIKALINGAS',
    journeyKicker: 'Viena paskutinė kelionė', journeyTitle: 'Nuo jūsų kiemo<br>iki <em>užbaigto proceso.</em>', roadQuote: 'DUOMENYS', roadArrange: 'PASIŪLYMAS', roadCollect: 'PAĖMIMAS',
    step1Title: 'Pateikite automobilio duomenis', step1Text: 'Valstybinis numeris, vieta, būklė ir kontaktiniai duomenys.',
    step2Title: 'Aptarkite pasiūlymą', step2Text: 'Patiksliname informaciją ir suderiname galimą pasiūlymą.',
    step3Title: 'Suderinkite paėmimą', step3Text: 'Paėmimą patvirtiname tik suderinę vietą, laiką ir sąlygas.',
    ordinaryKicker: 'Tikri automobiliai, tikri kiemai', ordinaryTitle: 'Mažas hečbekas, vežęs į darbą. Miesto automobilis, tarnavęs daugelį metų.',
    ordinaryText: 'Ši svetainė skirta kasdieniams automobiliams, o ne salonų superautomobiliams. Kompaktiškas, praktiškas, apibraižytas, pavargęs ar nebevažiuojantis – pradėkite nuo tikrų duomenų.',
    tellYours: 'Papasakokite apie savąjį', priusAlt: 'Antros kartos Toyota Prius XW20', micraAlt: 'Nissan Micra K12 hečbekas', cityHero: '2003–2009 PRIUS', faithfulRunner: '2002–2010 MICRA', roundel: 'VIENU RŪPESČIU<br>MAŽIAU',
    simpleKicker: 'Paprastas procesas', reasonsTitle: 'Be sudėtingų pažadų.<br>Tik aiškus kitas žingsnis.',
    reason1Title: 'Aiškus pokalbis', reason1Text: 'Apibūdinkite būklę tokią, kokia ji yra. Paaiškinsime, kokios informacijos dar reikia prieš ką nors sutariant.',
    reason2Title: 'Suderintas paėmimas', reason2Text: 'Nurodykite vietą ir tinkamą laiką. Paėmimas užsakomas tik patvirtinus privažiavimą, laiką ir sąlygas.',
    reason3Title: 'Dokumentai paaiškinti', reason3Text: 'Prieš paėmimą paaiškiname, kokių dokumentų reikia ir kokią informaciją turėtumėte išsaugoti.',
    faqKicker: 'Prieš pateikiant užklausą', faqTitle: 'Naudingi atsakymai.<br>Trumpai ir aiškiai.', faqIntro: 'Keli dalykai, kuriuos verta žinoti prieš pradedant.',
    faq1Q: 'Ar galiu pateikti užklausą dėl nevažiuojančio automobilio?', faq1A: 'Taip. Nurodykite automobilio vietą, būklę ir ar prie jo galima patogiai privažiuoti. Paėmimo galimybę patvirtinsime įvertinę pateiktą informaciją.',
    faq2Q: 'Kokios informacijos reikės?', faq2A: 'Pradžiai pateikite valstybinį numerį, automobilio vietą, būklę ir kontaktinius duomenis. Prireikus paprašysime ridos, nuotraukų ir informacijos apie dokumentus bei raktus.',
    faq3Q: 'Kokių dokumentų reikės?', faq3A: 'Prieš suderindami paėmimą informuosime, kokių dokumentų reikės konkrečiu atveju.',
    faq4Q: 'Kaip greitai automobilis gali būti paimtas?', faq4A: 'Laikas priklauso nuo automobilio vietos, privažiavimo ir transporto užimtumo. Galimą laiką suderinsime prieš patvirtindami paėmimą.',
    ready: 'KAI BŪSITE PASIRUOŠĘ', finalTitle: 'Atlaisvinkite vietą.<br><em>Užbaikite šį etapą.</em>',
    contactHeading: 'KONTAKTAI – REIKIA PATVIRTINTI', areaHeading: 'APTARNAUJAMA TERITORIJA', areaPlaceholder: '[MIESTAI / VISA LIETUVA]', hoursPlaceholder: '[DARBO LAIKAS]', imageCredits: 'NUOTRAUKŲ ŠALTINIAI',
    prototypeNotice: 'Vietinis prototipas. Prieš viešinant būtina patvirtinti įmonės rekvizitus, kontaktus, privatumo informaciją, paslaugos sąlygas ir teisinius reikalavimus.'
  },
  en: {
    title: 'Perkuauto.eu | Sell your car in Lithuania',
    description: 'Perkuauto.eu prototype – submit your car details and prepare a request for a possible offer and collection in Lithuania.',
    skip: 'Skip to content', menu: 'Menu', navLabel: 'Primary navigation', languageLabel: 'Language',
    navHow: 'How it works', navFaq: 'Questions', navQuote: 'Get an offer',
    heroKicker: 'Unwanted car? Start here.', heroTitle: 'Your old car’s <em>last trip</em> can be simple.',
    heroIntro: 'Share the car details. We will review the information and contact you about a possible offer and the next step.',
    startQuote: 'Start my request', seeHow: 'See how collection works', highlightsLabel: 'Service highlights',
    proofOld: 'Old or damaged', proofRunning: 'Running or not', proofEveryday: 'Everyday cars welcome',
    heroImageAlt: 'A 2000 Toyota Yaris XP10 hatchback', yourReg: 'YOUR REGISTRATION', imageNote: 'EVERYDAY CAR.<br>YEARS ON THE ROAD.',
    quickQuote: '01 / QUICK REQUEST', quoteHeading: 'Tell us about the car.', registrationLabel: 'Registration number',
    locationLabel: 'Collection city / postcode', locationPlaceholder: 'Vilnius / LT-01100', nameLabel: 'Your name', namePlaceholder: 'Name', phoneLabel: 'Phone number',
    consent: 'I agree to be contacted about this request. <strong>Prototype only – nothing is transmitted.</strong>',
    prepareRequest: 'Prepare my request', formSuccess: reg => `Prototype ready: the request for ${reg || 'your car'} is prepared. No details were transmitted.`,
    tickerLabel: 'Vehicle conditions', tickerMot: 'FAILED INSPECTION', tickerNonrunner: 'NON-RUNNER', tickerDamaged: 'ACCIDENT DAMAGED', tickerOld: 'OLD BUT LOVED', tickerUnwanted: 'SIMPLY UNWANTED',
    journeyKicker: 'One last journey', journeyTitle: 'From your driveway<br>to <em>done.</em>', roadQuote: 'DETAILS', roadArrange: 'ARRANGE', roadCollect: 'COLLECT',
    step1Title: 'Show us the car', step1Text: 'Registration, location, condition and a few accurate details.',
    step2Title: 'Agree the next step', step2Text: 'We discuss a possible offer, documents and a suitable time.',
    step3Title: 'The car moves on', step3Text: 'Collection is confirmed only after the location, time and conditions are agreed.',
    ordinaryKicker: 'Real cars, real driveways', ordinaryTitle: 'The small hatchback that did the commute. The city car that kept going for years.',
    ordinaryText: 'This site is for everyday cars, not showroom supercars. Compact, practical, scratched, tired or no longer moving – start with the real details.',
    tellYours: 'Tell us about yours', priusAlt: 'A second-generation Toyota Prius XW20', micraAlt: 'A Nissan Micra K12 hatchback', cityHero: '2003–2009 PRIUS', faithfulRunner: '2002–2010 MICRA', roundel: 'ONE LESS THING<br>ON YOUR LIST',
    simpleKicker: 'Keep it simple', reasonsTitle: 'No complicated promises.<br>Just a clear next step.',
    reason1Title: 'A clear conversation', reason1Text: 'Describe the condition as it is. We will explain what information is still needed before anything is agreed.',
    reason2Title: 'Collection arranged with you', reason2Text: 'Share the location and a suitable time. Collection is booked only after access, timing and conditions are confirmed.',
    reason3Title: 'Paperwork explained', reason3Text: 'Before collection, we explain which documents are needed and what information you should keep.',
    faqKicker: 'Before you send a request', faqTitle: 'Useful answers.<br>Short and clear.', faqIntro: 'A few useful things to know before you begin.',
    faq1Q: 'Can I send a request if the car does not run?', faq1A: 'Yes. Tell us where the car is and whether it can be accessed. We will confirm the available collection options before anything is agreed.',
    faq2Q: 'What information do you need?', faq2A: 'Start with the registration, location, condition, mileage, keys, ownership documents and clear photos of any damage.',
    faq3Q: 'Do I need the vehicle documents?', faq3A: 'Tell us what you have. We will explain the document and identity requirements before collection is planned.',
    faq4Q: 'When can the car be collected?', faq4A: 'Timing depends on location, access and driver availability. An available time is confirmed before collection is booked.',
    ready: 'WHEN YOU ARE READY', finalTitle: 'Clear the space.<br><em>Close this chapter.</em>',
    contactHeading: 'CONTACTS – TO BE CONFIRMED', areaHeading: 'SERVICE AREA', areaPlaceholder: '[CITIES / ALL LITHUANIA]', hoursPlaceholder: '[OPENING HOURS]', imageCredits: 'IMAGE CREDITS',
    prototypeNotice: 'Local prototype only. Company details, contacts, privacy information, service terms and legal requirements must be confirmed before publication.'
  }
};

let currentLanguage = localStorage.getItem('perkuauto-language') === 'en' ? 'en' : 'lt';

function applyLanguage(language, persist = true) {
  const copy = translations[language] || translations.lt;
  currentLanguage = language;
  root.lang = language;
  document.title = copy.title;
  if (description) description.content = copy.description;

  document.querySelectorAll('[data-i18n]').forEach((element) => {
    const value = copy[element.dataset.i18n];
    if (typeof value === 'string') element.textContent = value;
  });
  document.querySelectorAll('[data-i18n-html]').forEach((element) => {
    const value = copy[element.dataset.i18nHtml];
    if (typeof value === 'string') element.innerHTML = value;
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach((element) => {
    const value = copy[element.dataset.i18nPlaceholder];
    if (typeof value === 'string') element.placeholder = value;
  });
  document.querySelectorAll('[data-i18n-aria]').forEach((element) => {
    const value = copy[element.dataset.i18nAria];
    if (typeof value === 'string') element.setAttribute('aria-label', value);
  });
  document.querySelectorAll('[data-i18n-alt]').forEach((element) => {
    const value = copy[element.dataset.i18nAlt];
    if (typeof value === 'string') element.alt = value;
  });

  languageButtons.forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.lang === language)));
  status.textContent = '';
  if (persist) localStorage.setItem('perkuauto-language', language);
}

languageButtons.forEach((button) => button.addEventListener('click', () => applyLanguage(button.dataset.lang)));
applyLanguage(currentLanguage, false);

function updateJourney() {
  if (!journey || reduceMotion.matches) return;
  const bounds = journey.getBoundingClientRect();
  const scrollable = Math.max(journey.offsetHeight - window.innerHeight, 1);
  const progress = Math.min(1, Math.max(0, -bounds.top / scrollable));
  root.style.setProperty('--journey-progress', progress.toFixed(3));
  const active = Math.min(milestones.length - 1, Math.floor(progress * milestones.length));
  milestones.forEach((item, index) => item.classList.toggle('is-active', index === active));
}

let ticking = false;
window.addEventListener('scroll', () => {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    updateJourney();
    ticking = false;
  });
}, { passive: true });
window.addEventListener('resize', updateJourney);
reduceMotion.addEventListener?.('change', updateJourney);
updateJourney();

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) entry.target.classList.add('is-visible');
  });
}, { threshold: 0.12 });
document.querySelectorAll('[data-reveal]').forEach((element) => observer.observe(element));

if (quotePanel) {
  const quoteVisibility = new IntersectionObserver(([entry]) => {
    document.body.classList.toggle('form-in-view', entry.isIntersecting);
  }, { threshold: 0.16 });
  quoteVisibility.observe(quotePanel);
}

form?.addEventListener('submit', (event) => {
  event.preventDefault();
  status.textContent = '';
  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }
  const registration = new FormData(form).get('registration');
  status.textContent = translations[currentLanguage].formSuccess(registration);
  status.focus();
});

menuButton?.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!open));
  navLinks.classList.toggle('is-open', !open);
});
navLinks?.addEventListener('click', (event) => {
  if (!event.target.closest('a')) return;
  menuButton?.setAttribute('aria-expanded', 'false');
  navLinks.classList.remove('is-open');
});
