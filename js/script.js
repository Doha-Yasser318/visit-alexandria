 // 1. Mobile menu
const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');
if (menuToggle) {
  menuToggle.addEventListener('click', () => mainNav.classList.toggle('open'));
}

// 2. Dark mode, saved in localStorage
const themeToggle = document.getElementById('themeToggle');
if (localStorage.getItem('theme') === 'dark') {
  document.body.classList.add('dark');
}
if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark');
    const mode = document.body.classList.contains('dark') ? 'dark' : 'light';
    localStorage.setItem('theme', mode);
  });
}

// 3. Places: live search and category filter
const searchInput = document.getElementById('placeSearch');
const filterButtons = document.querySelectorAll('.filter-btn');
const places = document.querySelectorAll('.place');
const noResults = document.getElementById('noResults');
let currentFilter = 'all';

function updatePlaces() {
  const term = searchInput ? searchInput.value.toLowerCase() : '';
  let visible = 0;
  places.forEach(place => {
    const text = place.textContent.toLowerCase();
    const matchesText = text.includes(term);
    const matchesFilter = currentFilter === 'all' || place.dataset.category === currentFilter;
    if (matchesText && matchesFilter) {
      place.classList.remove('hidden');
      visible++;
    } else {
      place.classList.add('hidden');
    }
  });
  if (noResults) noResults.classList.toggle('hidden', visible > 0);
}

if (searchInput) searchInput.addEventListener('input', updatePlaces);
filterButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    filterButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentFilter = btn.dataset.filter;
    updatePlaces();
  });
});

// 4. Accordion (FAQ)
document.querySelectorAll('.accordion-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    btn.nextElementSibling.classList.toggle('open');
  });
});

// 5. Gallery lightbox
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
document.querySelectorAll('.gallery img').forEach(img => {
  img.addEventListener('click', () => {
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightbox.classList.remove('hidden');
  });
});
if (lightbox) lightbox.addEventListener('click', () => lightbox.classList.add('hidden'));

// 6. Animated counters on the home page
document.querySelectorAll('.count').forEach(el => {
  const target = Number(el.dataset.target);
  let current = 0;
  const step = Math.max(1, Math.round(target / 60));
  const timer = setInterval(() => {
    current += step;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    el.textContent = current;
  }, 30);
});

// 7. Contact form validation
const form = document.getElementById('contactForm');
if (form) {
  form.addEventListener('submit', event => {
    event.preventDefault();
    const name = document.getElementById('name');
    const email = document.getElementById('email');
    const message = document.getElementById('message');
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    let valid = true;

    function setError(id, text) {
      document.getElementById(id).textContent = text;
    }
    setError('nameError', '');
    setError('emailError', '');
    setError('messageError', '');
    document.getElementById('successMsg').classList.add('hidden');

    if (name.value.trim().length < 2) {
      setError('nameError', 'Please enter your name (at least 2 letters).');
      valid = false;
    }
    if (!emailPattern.test(email.value.trim())) {
      setError('emailError', 'Please enter a valid email address.');
      valid = false;
    }
    if (message.value.trim().length < 10) {
      setError('messageError', 'Message must be at least 10 characters.');
      valid = false;
    }

    if (valid) {
      document.getElementById('successMsg').classList.remove('hidden');
      form.reset();
    }
  });
}