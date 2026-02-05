document.addEventListener('DOMContentLoaded', () => {

  /* FADE IN */
  const sections = document.querySelectorAll('.section');
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => e.isIntersecting && e.target.classList.add('visible'));
  }, { threshold: .2 });
  sections.forEach(s => io.observe(s));

  /* CTA SCROLL */
  document.querySelectorAll('.cta').forEach(btn => {
    btn.addEventListener('click', () => {
      btn.closest('.section')?.nextElementSibling
        ?.scrollIntoView({ behavior:'smooth' });
    });
  });

  /* DUAL */
  const cards = document.querySelectorAll('.flip-card');
  const wrapper = document.querySelector('.cards-wrapper');
  const reveal = document.querySelector('.reveal-btn');
  const together = document.querySelector('.together-card');
  const back = document.querySelector('.back-btn');

  let flipped = new Set();

  const updateReveal = () =>
    reveal.classList.toggle('hidden', flipped.size !== 2);

  const toggleFlip = card => {
    if (wrapper.classList.contains('hidden')) return;
    card.classList.toggle('flipped');
    card.classList.contains('flipped')
      ? flipped.add(card.dataset.id)
      : flipped.delete(card.dataset.id);
    updateReveal();
  };

  cards.forEach(card => {
    card.addEventListener('click', () => toggleFlip(card));
    card.querySelector('.discover-btn')
      ?.addEventListener('click', e => {
        e.stopPropagation();
        toggleFlip(card);
      });
  });

  reveal.addEventListener('click', () => {
    wrapper.classList.add('hidden');
    reveal.classList.add('hidden');
    together.classList.remove('hidden');
  });

  back.addEventListener('click', () => {
    together.classList.add('hidden');
    wrapper.classList.remove('hidden');
    cards.forEach(c => c.classList.remove('flipped'));
    flipped.clear();
    updateReveal();
  });

  /* TIMELINE AUTO */
  const timeline = document.querySelector('.timeline');
  const items = [...document.querySelectorAll('.timeline-item')];
  const line = document.querySelector('.timeline-line-active');
  const marker = document.querySelector('.timeline-marker');
  const emojis = ['❤️','✈️','🫂','🕰️'];

  const updateTimeline = () => {
    const center = window.innerHeight * .5;
    let active = 0, dist = Infinity;

    items.forEach((item,i) => {
      const rect = item.getBoundingClientRect();
      const d = Math.abs(rect.top + rect.height/2 - center);
      if (d < dist) { dist = d; active = i; }
    });

    items.forEach((it,i)=>it.classList.toggle('active', i===active));

    const dot = items[active].querySelector('.dot');
    const top = dot.getBoundingClientRect().top -
                timeline.getBoundingClientRect().top +
                dot.offsetHeight/2;

    line.style.height = `${top}px`;
    marker.style.top = `${top}px`;
    marker.textContent = emojis[active];
    marker.style.opacity = 1;
  };

  window.addEventListener('scroll', updateTimeline, { passive:true });
  window.addEventListener('resize', updateTimeline);
  updateTimeline();

  /* F1 */
  const f1 = document.querySelector('.f1');
  const car = document.querySelector('.f1-car');

  const updateF1 = () => {
    const r = f1.getBoundingClientRect();
    const p = Math.min(
      Math.max((window.innerHeight - r.top) / (r.height + window.innerHeight), 0),
      1
    );
    const maxX = Math.max(0, f1.offsetWidth - car.offsetWidth);
    car.style.transform = `translateX(${p * maxX}px)`;
  };

  window.addEventListener('scroll', updateF1, { passive:true });
  window.addEventListener('resize', updateF1);
  updateF1();

/* =========================
   CASA – PORTA TOGGLE
========================= */
const door = document.querySelector('.house-door');
const revealText = document.querySelector('.house-reveal');
const coords = document.querySelector('.house-coords');
const invite = document.querySelector('.house-invite-btn');

if (door && revealText && coords) {
  let isOpen = false;

  const toggleDoor = () => {
    isOpen = !isOpen;

    door.classList.toggle('open', isOpen);
    revealText.classList.toggle('hidden', !isOpen);
    coords.classList.toggle('hidden', !isOpen);

    if (isOpen && invite) {
      invite.classList.remove('show');
      setTimeout(() => invite.classList.add('show'), 500);
    }
  };

  door.addEventListener('click', toggleDoor);
}

const bridgeTogether = document.querySelector('.bridge-together');

reveal.addEventListener('click', () => {
  wrapper.classList.add('hidden');
  reveal.classList.add('hidden');

  // mostra prima il testo ponte
  bridgeTogether.classList.remove('hidden');

  // poi, dopo un attimo, l'immagine insieme
  setTimeout(() => {
    together.classList.remove('hidden');
  }, 700);
});


back.addEventListener('click', () => {
  together.classList.add('hidden');
  bridgeTogether.classList.add('hidden');
  wrapper.classList.remove('hidden');
  cards.forEach(c => c.classList.remove('flipped'));
  flipped.clear();
  updateReveal();
});

const stopSection = document.querySelector('.f1');
const stopText = document.querySelector('.bridge2');
const f1Section = document.querySelector('.f1');

const dotsGreen = document.querySelectorAll('.dot-stopg');
const dotsYellow = document.querySelectorAll('.dot-stopa');
const dotsRed = document.querySelectorAll('.dot-stopr');

let sequenceStarted = false;
let yellowTimer = null;
let redTimer = null;

const resetLights = () => {
  sequenceStarted = false;

  clearTimeout(yellowTimer);
  clearTimeout(redTimer);

  [...dotsGreen, ...dotsYellow, ...dotsRed].forEach(d =>
    d.classList.remove('dot-on')
  );
};

const updateStoplights = () => {
  if (!stopText || !f1Section) return;

  const vh = window.innerHeight;

  const textRect = stopText.getBoundingClientRect();
  const textCenter = textRect.top + textRect.height / 2;

  const f1Rect = f1Section.getBoundingClientRect();

  // siamo davvero nella sezione F1?
  const inF1 =
    f1Rect.top < vh * 0.8 &&
    f1Rect.bottom > vh * 0.2;

  // se siamo USCITI dalla F1 → reset
  if (!inF1) {
    resetLights();
    return;
  }

  // zona di attivazione del testo
  const onStopText =
    textCenter > vh * 0.35 &&
    textCenter < vh * 0.6;

  // SEQUENZA (una sola volta)
  if (onStopText && !sequenceStarted) {
    sequenceStarted = true;

    // 🟢 VERDE subito
    dotsGreen.forEach(d => d.classList.add('dot-on'));

    // 🟡 GIALLO dopo
    yellowTimer = setTimeout(() => {
      dotsYellow.forEach(d => d.classList.add('dot-on'));
    }, 1200);

    // 🔴 ROSSO ancora dopo
    redTimer = setTimeout(() => {
      dotsRed.forEach(d => d.classList.add('dot-on'));
    }, 2600);
  }
};

window.addEventListener('scroll', updateStoplights, { passive: true });
window.addEventListener('resize', updateStoplights);
updateStoplights();

let finalTriggered = false;

const checkFinalMoment = () => {
  if (finalTriggered) return;

  const house = document.querySelector('.house');
  const door = document.querySelector('.house-door');
  const redOn = document.querySelector('.dot-stopr.dot-on');

  if (house && door && door.classList.contains('open') && redOn) {
    finalTriggered = true;

    // leggerissimo ritardo, come un respiro
    setTimeout(() => {
      house.classList.add('final');
    }, 1200);
  }
};

window.addEventListener('scroll', checkFinalMoment, { passive: true });
checkFinalMoment();

});
