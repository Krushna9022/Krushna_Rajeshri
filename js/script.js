
(() => {
  const config = window.WEDDING_CONFIG || {};
  const hero = document.querySelector('.hero');
  const reducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  // Royal doors opening
  window.addEventListener('load', () => {
    setTimeout(() => {
      hero?.classList.add('opened');
    }, reducedMotion ? 0 : 500);
  });

  // Wedding details
  const setText = (id, value) => {
    const el = document.getElementById(id);
    if (el && value) el.textContent = value;
  };

  setText('weddingDate', config.dateText);
  setText('weddingTime', config.timeText);
  setText('venueName', config.venueName);
  setText('venueName2', config.venueName);
  setText('venueAddress', config.venueAddress);
  setText('venueAddress2', config.venueAddress);

  const map = document.getElementById('mapLink');

  if (map && config.googleMapsUrl) {
    map.href = config.googleMapsUrl;
    map.removeAttribute('aria-disabled');
  }

  // Elegant reveal animation on scroll
  const revealElements = document.querySelectorAll(
    '.scroll-wrap, .photo-card, .venue-card'
  );

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    revealElements.forEach(el => observer.observe(el));
  } else {
    revealElements.forEach(el => el.classList.add('visible'));
  }

  // Falling golden petals
  const petalLayer = document.getElementById('petals');

  function makePetal() {
    if (!petalLayer || document.hidden || reducedMotion) return;

    const p = document.createElement('i');
    p.className = 'petal';
    p.style.left = Math.random() * 100 + 'vw';
    p.style.setProperty(
      '--drift',
      (Math.random() * 180 - 90) + 'px'
    );
    p.style.animationDuration =
      (7 + Math.random() * 7) + 's';

    p.style.transform =
      `rotate(${Math.random() * 180}deg)`;

    petalLayer.appendChild(p);
    setTimeout(() => p.remove(), 15000);
  }

  if (!reducedMotion) {
    for (let i = 0; i < 12; i++) {
      setTimeout(makePetal, i * 450);
    }
    setInterval(makePetal, 850);
  }

  // Live wedding countdown
  const target = new Date(
    config.weddingDate || ''
  ).getTime();

  const note = document.getElementById('countdownNote');

  if (Number.isFinite(target) && target > 0) {
    if (note) {
      note.textContent =
        'त्या खास दिवसाची आतुरतेने वाट पाहत आहोत!';
    }

    const updateCountdown = () => {
      let diff = Math.max(0, target - Date.now());

      const values = {
        days: Math.floor(diff / 86400000),
        hours: Math.floor(diff % 86400000 / 3600000),
        minutes: Math.floor(diff % 3600000 / 60000),
        seconds: Math.floor(diff % 60000 / 1000)
      };

      Object.entries(values).forEach(([id, val]) => {
        const el = document.getElementById(id);
        if (el) {
          el.textContent = String(val).padStart(2, '0');
        }
      });

      if (diff === 0 && note) {
        note.textContent =
          'आज आपल्या आनंदाचा दिवस आहे!';
      }
    };

    updateCountdown();
    setInterval(updateCountdown, 1000);
  }

  // Original synthesized background music
 
// =====================================
// WEDDING BACKGROUND MUSIC
// =====================================

const music = document.getElementById('weddingMusic');
const toggle = document.getElementById('musicToggle');
const label = document.getElementById('musicLabel');

if (music && toggle && label) {

  music.volume = 0.5;

  toggle.addEventListener('click', async () => {

    try {

      if (music.paused) {

        await music.play();

        toggle.setAttribute('aria-pressed', 'true');
        toggle.setAttribute('aria-label', 'संगीत बंद करा');
        label.textContent = 'संगीत बंद करा';

      } else {

        music.pause();

        toggle.setAttribute('aria-pressed', 'false');
        toggle.setAttribute('aria-label', 'संगीत सुरू करा');
        label.textContent = 'संगीत सुरू करा';

      }

    } catch (error) {

      label.textContent = 'संगीत सुरू झाले नाही';
      toggle.setAttribute('aria-label', 'संगीत सुरू करा');
      console.error('Music playback error:', error);

    }

  });

  music.addEventListener('ended', () => {
    toggle.setAttribute('aria-pressed', 'false');
    toggle.setAttribute('aria-label', 'संगीत सुरू करा');
    label.textContent = 'संगीत सुरू करा';
  });

}



  
// =====================================
// INTERACTIVE OPEN / CLOSE SCROLL
// =====================================

const scrollWrap = document.getElementById('scrollWrap');
const scrollControl = document.getElementById('scrollControl');
const closeScroll = document.getElementById('closeScroll');

let scrollManuallyClosed = false;
let lastScrollPosition = window.scrollY;

function openScroll() {
  if (!scrollWrap) return;

  scrollWrap.classList.add('is-open');

  scrollControl?.setAttribute('aria-expanded', 'true');

  scrollControl?.setAttribute(
    'aria-label',
    'विवाहाचे निमंत्रण उघडले आहे'
  );
}

function closeInvitationScroll() {
  if (!scrollWrap) return;

  scrollWrap.classList.remove('is-open');

  scrollControl?.setAttribute('aria-expanded', 'false');

  scrollControl?.setAttribute(
    'aria-label',
    'विवाहाचे निमंत्रण उघडा'
  );
}

// Click to open
scrollControl?.addEventListener('click', () => {
  scrollManuallyClosed = false;
  openScroll();
});

// Keyboard accessibility
scrollControl?.addEventListener('keydown', e => {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    scrollManuallyClosed = false;
    openScroll();
  }
});

// Click to close
closeScroll?.addEventListener('click', () => {
  scrollManuallyClosed = true;
  closeInvitationScroll();
});

// Automatic opening and closing while scrolling
let scrollDirectionTimer;

window.addEventListener('scroll', () => {
  const currentPosition = window.scrollY;
  const scrollingDown = currentPosition > lastScrollPosition;

  lastScrollPosition = currentPosition;

  clearTimeout(scrollDirectionTimer);

  scrollDirectionTimer = setTimeout(() => {

    if (!scrollWrap) return;

    const rect = scrollWrap.getBoundingClientRect();

    // Open when reaching the invitation while scrolling down
    if (
      scrollingDown &&
      rect.top < window.innerHeight * 0.75 &&
      rect.bottom > 100
    ) {
      scrollManuallyClosed = false;
      openScroll();
    }

    // Close when scrolling upwards away from invitation
    if (
      !scrollingDown &&
      rect.top > window.innerHeight * 0.85
    ) {
      closeInvitationScroll();
      scrollManuallyClosed = false;
    }

  }, 100);

}, { passive: true });

// Traditional invitation reveal
const weddingCard = document.querySelector('.traditional-card');

if (weddingCard) {
  if ('IntersectionObserver' in window) {
    const cardObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          weddingCard.classList.add('visible');
          cardObserver.unobserve(weddingCard);
        }
      });
    }, { threshold: 0.15 });

    cardObserver.observe(weddingCard);
  } else {
    weddingCard.classList.add('visible');
  }
}


})();
