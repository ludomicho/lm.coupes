/* ===== TRANSLATIONS ===== */
const i18n = {
  fr: {
    'nav.services':'Services','nav.about':'À propos','nav.gallery':'Galerie','nav.book':'Réserver',
    'hero.eyebrow':'✦ Barbershop de Luxe ✦','hero.line1':'L\'ART','hero.line2':'DU STYLE','hero.line3':'PARFAIT',
    'hero.sub':'Chaque coupe est une œuvre d\'art. Chaque rasage, une expérience.',
    'hero.cta':'Prendre Rendez-Vous','hero.ghost':'Nos Services',
    'services.tag':'02 — Services','services.title':'Ce Que Nous <span class="accent">Offrons</span>',
    's1.name':'Coupe','s1.desc':'Coupe précise aux ciseaux ou à la tondeuse, adaptée à votre morphologie et votre style.',
    's1.book':'Réserver →','s2.name':'Coupe + Barbe',
    's2.desc':'Le combo parfait : coupe soignée + barbe sculptée au rasoir traditionnel. Look complet garanti.',
    's2.book':'Réserver →','s2.badge':'Populaire',
    'about.tag':'01 — À propos','about.title':'L\'Artisan <span class="accent">Derrière</span> Chaque Coupe',
    'about.lead':'Depuis plus de 14 ans, je perfectionne l\'art du barbier avec passion et précision.',
    'about.body':'Formé aux meilleures écoles de coiffure, j\'ai développé une approche unique qui mêle techniques traditionnelles et tendances modernes.',
    'about.stat1':'Ans d\'expérience','about.stat2':'Clients satisfaits','about.stat3':'Passion',
    'about.cta':'Prendre Rendez-Vous',
    'gallery.tag':'03 — Galerie','gallery.title':'Notre <span class="accent">Travail</span>',
    'g1.label':'Coupe','g2.label':'Barbe Sculptée','g3.label':'Coupe + Barbe','g4.label':'Style Complet','g5.label':'Finition Rasoir',
    'test.tag':'04 — Témoignages','test.title':'Ce Qu\'ils <span class="accent">Disent</span>',
    'test1.quote':'"La meilleure coupe que j\'ai eue de ma vie. Technique impeccable, ambiance de luxe."',
    'test2.quote':'"Le combo coupe + barbe vaut chaque dollar. LM a transformé mon style complètement."',
    'test3.quote':'"Réservation facile, accueil chaleureux, résultat parfait. Je reviens chaque mois."',
    'test4.quote':'"Le rasage traditionnel à la lame droite est une expérience unique. Incroyable."',
    'book.tag':'05 — Réservation','book.title':'Prenez Votre <span class="accent">Rendez-Vous</span>',
    'book.sub':'Simple, rapide, sans tracas. Choisissez votre service, votre créneau et c\'est réservé.',
    'step1.label':'Service','step2.label':'Date','step3.label':'Heure','step4.label':'Infos',
    'step1.title':'Choisissez votre service','step2.title':'Choisissez une date','step3.title':'Choisissez un horaire','step4.title':'Vos informations',
    'bs1.name':'Coupe','bs1.meta':'30 min · 35$','bs2.name':'Coupe + Barbe','bs2.meta':'60 min · 40$',
    'btn.next':'Continuer →','btn.back':'← Retour','btn.confirm':'Confirmer la Réservation ✓',
    'cal.sun':'Dim','cal.mon':'Lun','cal.tue':'Mar','cal.wed':'Mer','cal.thu':'Jeu','cal.fri':'Ven','cal.sat':'Sam',
    'time.am':'Matin','time.pm':'Après-midi',
    'form.firstname':'Prénom *','form.fn.ph':'Jean','form.lastname':'Nom *','form.ln.ph':'Dupont',
    'form.email':'Email *','form.email.ph':'jean@exemple.com','form.phone':'Téléphone *','form.note':'Note (optionnel)',
    'form.note.ph':'Précisions sur votre coupe, allergies, préférences...',
    'confirm.title':'Réservation Confirmée!','confirm.msg1':'Vous recevrez un rappel automatique 24h avant votre rendez-vous.',
    'confirm.msg2':'📅 Ajoutez l\'événement à votre calendrier pour ne pas oublier.','confirm.reset':'Faire une autre réservation',
    'footer.tagline':'L\'art du barbier. La précision de l\'artisan.','footer.nav':'Navigation','footer.contact':'Contact',
    'footer.hours':'Lun–Sam: 9h–19h','footer.dm':'Si je ne suis pas disponible,<br>DM-moi sur Instagram!',
    'footer.bottom':'© 2026 LM Coupes — Tous droits réservés','footer.made':'Fait avec ✂ et passion',
    'fcta':'Réserver'
  },
  en: {
    'nav.services':'Services','nav.about':'About','nav.gallery':'Gallery','nav.book':'Book',
    'hero.eyebrow':'✦ Luxury Barbershop ✦','hero.line1':'THE ART','hero.line2':'OF PERFECT','hero.line3':'STYLE',
    'hero.sub':'Every cut is a work of art. Every shave, an experience.',
    'hero.cta':'Book Appointment','hero.ghost':'Our Services',
    'services.tag':'02 — Services','services.title':'What We <span class="accent">Offer</span>',
    's1.name':'Haircut','s1.desc':'Precise scissor or clipper cut, tailored to your face shape and style.',
    's1.book':'Book →','s2.name':'Cut + Beard',
    's2.desc':'The perfect combo: clean cut + sculpted beard with a traditional razor. Complete look guaranteed.',
    's2.book':'Book →','s2.badge':'Popular',
    'about.tag':'01 — About','about.title':'The Artisan <span class="accent">Behind</span> Each Cut',
    'about.lead':'For over 14 years, I have been perfecting the art of barbering with passion and precision.',
    'about.body':'Trained at the best barbering schools, I developed a unique approach blending traditional techniques with modern trends.',
    'about.stat1':'Years of experience','about.stat2':'Satisfied clients','about.stat3':'Passion',
    'about.cta':'Book Appointment',
    'gallery.tag':'03 — Gallery','gallery.title':'Our <span class="accent">Work</span>',
    'g1.label':'Haircut','g2.label':'Sculpted Beard','g3.label':'Cut + Beard','g4.label':'Complete Style','g5.label':'Razor Finish',
    'test.tag':'04 — Testimonials','test.title':'What They <span class="accent">Say</span>',
    'test1.quote':'"Best haircut of my life. Flawless technique, luxury atmosphere."',
    'test2.quote':'"The cut + beard combo is worth every dollar. LM completely transformed my style."',
    'test3.quote':'"Easy booking, warm welcome, perfect result. I come back every month."',
    'test4.quote':'"The traditional straight razor shave is a unique experience. Incredible."',
    'book.tag':'05 — Booking','book.title':'Book Your <span class="accent">Appointment</span>',
    'book.sub':'Simple, quick, hassle-free. Choose your service, your slot and you\'re booked.',
    'step1.label':'Service','step2.label':'Date','step3.label':'Time','step4.label':'Info',
    'step1.title':'Choose your service','step2.title':'Choose a date','step3.title':'Choose a time','step4.title':'Your information',
    'bs1.name':'Haircut','bs1.meta':'30 min · $35','bs2.name':'Cut + Beard','bs2.meta':'60 min · $40',
    'btn.next':'Continue →','btn.back':'← Back','btn.confirm':'Confirm Booking ✓',
    'cal.sun':'Sun','cal.mon':'Mon','cal.tue':'Tue','cal.wed':'Wed','cal.thu':'Thu','cal.fri':'Fri','cal.sat':'Sat',
    'time.am':'Morning','time.pm':'Afternoon',
    'form.firstname':'First name *','form.fn.ph':'John','form.lastname':'Last name *','form.ln.ph':'Doe',
    'form.email':'Email *','form.email.ph':'john@example.com','form.phone':'Phone *','form.note':'Note (optional)',
    'form.note.ph':'Details about your cut, allergies, preferences...',
    'confirm.title':'Booking Confirmed!','confirm.msg1':'You will receive an automatic reminder 24h before your appointment.',
    'confirm.msg2':'📅 Add the event to your calendar so you don\'t forget.','confirm.reset':'Make another booking',
    'footer.tagline':'The art of barbering. The precision of a craftsman.','footer.nav':'Navigation','footer.contact':'Contact',
    'footer.hours':'Mon–Sat: 9am–7pm','footer.dm':'If I\'m not available,<br>DM me on Instagram!',
    'footer.bottom':'© 2026 LM Coupes — All rights reserved','footer.made':'Made with ✂ and passion',
    'fcta':'Book'
  }
};

let currentLang = 'fr';

function switchLang() {
  currentLang = currentLang === 'fr' ? 'en' : 'fr';
  document.getElementById('langBtn').textContent = currentLang === 'fr' ? 'EN' : 'FR';
  applyTranslations();
}

function applyTranslations() {
  const t = i18n[currentLang];
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (t[key]) el.textContent = t[key];
  });
  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    const key = el.dataset.i18nHtml;
    if (t[key]) el.innerHTML = t[key];
  });
  document.querySelectorAll('[data-i18n-ph]').forEach(el => {
    const key = el.dataset.i18nPh;
    if (t[key]) el.placeholder = t[key];
  });
}

/* ===== NAVBAR SCROLL ===== */
window.addEventListener('scroll', () => {
  const navbar = document.getElementById('navbar');
  if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 50);
});

/* ===== MOBILE MENU ===== */
function closeMobileMenu() {
  document.getElementById('mobileMenu')?.classList.remove('open');
  document.getElementById('hamburger')?.classList.remove('open');
}

document.addEventListener('DOMContentLoaded', () => {
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      mobileMenu.classList.toggle('open');
    });
  }

  // Testimonials auto-scroll
  const track = document.getElementById('testimonialsTrack');
  if (track) {
    let idx = 0;
    const cards = track.querySelectorAll('.testimonial-card');
    setInterval(() => {
      idx = (idx + 1) % cards.length;
      track.style.transform = `translateX(-${idx * 100 / cards.length}%)`;
    }, 4000);
  }

  renderCalendar();
  applyTranslations();
});

/* ===== PRICING ===== */
const PRICE_CHANGE_DATE = '2026-12-10';
function getServicePrice(service, dateStr) {
  const useNew = !dateStr || dateStr >= PRICE_CHANGE_DATE;
  if (service === 'Coupe + Barbe') return useNew ? 40 : 35;
  return useNew ? 35 : 30;
}

/* ===== BOOKING WIDGET ===== */
let booking = { service: null, price: null, duration: null, date: null, time: null };
let calYear, calMonth;

function openBooking(service, price, duration) {
  selectService(service, price, duration);
  document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' });
}

function selectService(service, price, duration) {
  booking.service = service;
  booking.price = price;
  booking.duration = duration;
  document.querySelectorAll('.booking-service-item').forEach(el => {
    el.classList.toggle('selected', el.dataset.id === service);
  });
  const btn = document.getElementById('nextStep1');
  if (btn) btn.disabled = false;
}

function goToStep(n) {
  document.querySelectorAll('.booking-step').forEach((el, i) => {
    el.classList.toggle('active', i + 1 === n);
  });
  document.querySelectorAll('.step').forEach((el, i) => {
    el.classList.toggle('active', i + 1 <= n);
  });
  if (n === 2) renderCalendar();
  if (n === 3) renderTimeSlots();
  if (n === 4) renderSummary();
}

/* Calendar */
function renderCalendar() {
  const now = new Date();
  if (calYear === undefined) { calYear = now.getFullYear(); calMonth = now.getMonth(); }
  const monthNames = currentLang === 'fr'
    ? ['Janvier','Février','Mars','Avril','Mai','Juin','Juillet','Août','Septembre','Octobre','Novembre','Décembre']
    : ['January','February','March','April','May','June','July','August','September','October','November','December'];
  const monthLabel = document.getElementById('calMonthYear');
  if (monthLabel) monthLabel.textContent = `${monthNames[calMonth]} ${calYear}`;
  const grid = document.getElementById('calendarGrid');
  if (!grid) return;
  grid.innerHTML = '';
  const firstDay = new Date(calYear, calMonth, 1).getDay();
  const daysInMonth = new Date(calYear, calMonth + 1, 0).getDate();
  for (let i = 0; i < firstDay; i++) grid.innerHTML += '<div></div>';
  for (let d = 1; d <= daysInMonth; d++) {
    const date = new Date(calYear, calMonth, d);
    const isPast = date < new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const isSun = date.getDay() === 0;
    const dateStr = `${calYear}-${String(calMonth+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`;
    const btn = document.createElement('button');
    btn.className = 'cal-day' + (isPast || isSun ? ' disabled' : '') + (booking.date === dateStr ? ' selected' : '');
    btn.textContent = d;
    btn.disabled = isPast || isSun;
    if (!isPast && !isSun) btn.onclick = () => selectDate(dateStr);
    grid.appendChild(btn);
  }
}

function changeMonth(dir) {
  calMonth += dir;
  if (calMonth < 0) { calMonth = 11; calYear--; }
  if (calMonth > 11) { calMonth = 0; calYear++; }
  renderCalendar();
}

function selectDate(dateStr) {
  booking.date = dateStr;
  if (booking.service) booking.price = getServicePrice(booking.service, dateStr);
  renderCalendar();
  const btn = document.getElementById('nextStep2');
  if (btn) btn.disabled = false;
}

/* Time slots */
function renderTimeSlots() {
  const amSlots = ['09:00','09:30','10:00','10:30','11:00','11:30'];
  const pmSlots = ['12:00','12:30','13:00','13:30','14:00','14:30','15:00','15:30','16:00','16:30','17:00','17:30','18:00','18:30'];
  const renderSlots = (containerId, slots) => {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.innerHTML = '';
    slots.forEach(t => {
      const btn = document.createElement('button');
      btn.className = 'time-slot' + (booking.time === t ? ' selected' : '');
      btn.textContent = t;
      btn.onclick = () => selectTime(t);
      container.appendChild(btn);
    });
  };
  renderSlots('timeSlotsAM', amSlots);
  renderSlots('timeSlotsPM', pmSlots);
}

function selectTime(time) {
  booking.time = time;
  document.querySelectorAll('.time-slot').forEach(btn => {
    btn.classList.toggle('selected', btn.textContent === time);
  });
  const btn = document.getElementById('nextStep3');
  if (btn) btn.disabled = false;
}

function renderSummary() {
  const el = document.getElementById('bookingSummary');
  if (!el) return;
  const dateObj = booking.date ? new Date(booking.date + 'T12:00:00') : null;
  const dateStr = dateObj ? dateObj.toLocaleDateString(currentLang === 'fr' ? 'fr-CA' : 'en-CA', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }) : '';
  el.innerHTML = `<div class="summary-row"><span>${booking.service}</span><span>${booking.price}$</span></div>
    <div class="summary-row"><span>${dateStr}</span><span>${booking.time}</span></div>`;
}

function submitBooking(e) {
  e.preventDefault();
  const firstName = document.getElementById('firstName').value.trim();
  const lastName = document.getElementById('lastName').value.trim();
  const email = document.getElementById('email').value.trim().toLowerCase();
  const phone = document.getElementById('phone').value.trim();
  const note = document.getElementById('note').value.trim();

  // Save to localStorage (CRM)
  const clients = JSON.parse(localStorage.getItem('lmcoupes_clients') || '[]');
  let client = clients.find(c => c.email === email);
  const price = getServicePrice(booking.service, booking.date);
  const appt = { service: booking.service, price, date: booking.date, time: booking.time, note };
  if (client) {
    client.appointments.push(appt);
  } else {
    client = {
      id: 'web_' + Date.now(),
      firstName, lastName, email, phone,
      appointments: [appt],
      createdAt: new Date().toISOString()
    };
    clients.push(client);
  }
  localStorage.setItem('lmcoupes_clients', JSON.stringify(clients));

  // Show confirmation
  showConfirmation(firstName, lastName, email, phone);
}

function showConfirmation(firstName, lastName, email, phone) {
  document.querySelectorAll('.booking-step').forEach(el => el.classList.remove('active'));
  const conf = document.getElementById('booking-confirmation');
  if (conf) conf.classList.add('active');
  const details = document.getElementById('confirmationDetails');
  if (details) {
    const dateObj = new Date(booking.date + 'T12:00:00');
    const dateStr = dateObj.toLocaleDateString(currentLang === 'fr' ? 'fr-CA' : 'en-CA', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
    details.innerHTML = `<p><strong>${booking.service}</strong> — ${booking.price}$</p>
      <p>📅 ${dateStr} à ${booking.time}</p>
      <p>👤 ${firstName} ${lastName}</p>
      <p>✉️ ${email}</p>`;
  }
}

function resetBooking() {
  booking = { service: null, price: null, duration: null, date: null, time: null };
  calYear = undefined; calMonth = undefined;
  document.querySelectorAll('.booking-step').forEach(el => el.classList.remove('active'));
  document.getElementById('booking-step-1')?.classList.add('active');
  document.querySelectorAll('.step').forEach((el, i) => el.classList.toggle('active', i === 0));
  const btn = document.getElementById('nextStep1');
  if (btn) btn.disabled = true;
  const form = document.querySelector('.booking-form');
  if (form) form.reset();
  document.querySelectorAll('.booking-service-item').forEach(el => el.classList.remove('selected'));
}
