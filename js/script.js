const music = document.getElementById('backgroundMusic');
const musicToggle = document.getElementById('musicToggle');
const musicLabel = document.getElementById('musicLabel');
const volumeSlider = document.getElementById('volumeSlider');
const volumeValue = document.getElementById('volumeValue');

// Volumen inicial al 30 %
music.volume = 0.30;

volumeSlider.addEventListener('input', () => {
  const volume = Number(volumeSlider.value);

  music.volume = volume / 100;
  volumeValue.textContent = `${volume}%`;
});


musicToggle.addEventListener('click', async () => {
  if (music.paused) {
    try {
      await music.play();
      musicToggle.classList.add('playing');
      musicLabel.textContent = 'Pausar música';
      musicToggle.setAttribute('aria-label', 'Pausar música');
    } catch (error) {
      musicLabel.textContent = 'Revisa el archivo MP3';
      console.error('No se pudo reproducir el audio:', error);
    }
  } else {
    music.pause();
    musicToggle.classList.remove('playing');
    musicLabel.textContent = 'Activar música';
    musicToggle.setAttribute('aria-label', 'Reproducir música');
  }
});

const letterButton = document.getElementById('letterButton');
const letterContent = document.getElementById('letterContent');
letterButton.addEventListener('click', () => {
  const isOpen = letterButton.getAttribute('aria-expanded') === 'true';
  letterButton.setAttribute('aria-expanded', String(!isOpen));
  letterButton.classList.toggle('open', !isOpen);
  letterContent.hidden = isOpen;
  letterButton.querySelector('.envelope-hint').textContent = isOpen ? 'Pulsa para abrir' : 'Carta abierta';
});

const proverbs = [
  'Las mejores historias no siempre se escriben ganando; algunas nacen de quedarse, reírse de una derrota y volver a entrar juntos a la siguiente partida.',
  'Quizá mañana olvidemos quién consiguió el MVP o quién terminó carreando al equipo, pero difícilmente olvidaremos las risas que compartimos mientras sucedía.',
  'Cada Navidad nos recuerda que siempre existe una nueva oportunidad para empezar. Que el próximo año nos encuentre con más sueños, más fuerza y muchas ganas de seguir adelante.',
  'A veces, las personas que llegan por casualidad terminan convirtiéndose en parte importante de nuestra historia. No hace falta compartir la misma sangre para encontrar una pequeña familia.',
  'No todos los regalos vienen envueltos ni todos los logros aparecen en una clasificación. A veces, el mejor regalo es saber que hicimos más llevadero el camino de alguien.'
];
const proverbText = document.getElementById('proverbText');
const proverbCards = [...document.querySelectorAll('.proverb-card')];
proverbCards.forEach(card => {
  card.addEventListener('click', () => {
    proverbCards.forEach(item => item.classList.remove('active'));
    card.classList.add('active');
    proverbText.textContent = proverbs[Number(card.dataset.proverb)];
  });
});

const gifts = [
  { title: 'Un deseo para ti', message: 'Que esta Navidad te encuentre rodeado de cariño, tranquilidad y personas que te hagan bien. Y que el próximo año te acerque un poquito más a todo eso que sueñas. 🌟' },
  { title: 'Comunicado oficial de ranked', message: 'Se informa que durante estas fiestas queda estrictamente prohibido decir «una última partida» y terminar jugando hasta que salga el sol. La administración no se hace responsable por estrellas perdidas, junglas robadas ni amistades puestas a prueba. 🎮' },
  { title: 'Una estrella para tus logros', message: 'Tal vez no siempre te des cuenta de lo lejos que has llegado. No minimices tus avances: incluso los pasos pequeños merecen ser celebrados. Alguien por aquí está orgulloso de ti. ⭐' },
  { title: 'Un recuerdo compartido', message: 'Entre victorias inesperadas, derrotas cuestionables, bromas y conversaciones sin sentido, fuimos construyendo recuerdos. Gracias por aportar una parte de tu historia a este pequeño universo. ❄️' },
  { title: 'Un mensaje de la administración', message: 'Gracias por pertenecer al team. Se les aprecia muchísimo. Aunque si vuelven a pickear sin avisar, robar mi buff o decir «lag» después de fallar todo… tendremos que conversar. Atentamente: El administrador más paciente (según él). 🦌' },
  { title: 'La misma luna nos reúne', message: 'Que nunca nos falten razones para coincidir, reír y acompañarnos, dentro o fuera del juego. Somos personas distintas, con historias diferentes, pero hoy compartimos un mismo lugar. ¡Feliz Navidad, Dreaming Moon! 🌙' }
];

const giftButtons = [...document.querySelectorAll('.gift-card')];
const giftModal = document.getElementById('giftModal');
const modalTitle = document.getElementById('modalTitle');
const modalMessage = document.getElementById('modalMessage');
const giftProgress = document.getElementById('giftProgress');
const openedGifts = new Set();

giftButtons.forEach(button => {
  button.addEventListener('click', () => {
    const index = Number(button.dataset.gift);
    const gift = gifts[index];
    modalTitle.textContent = gift.title;
    modalMessage.textContent = gift.message;
    giftModal.hidden = false;
    document.body.style.overflow = 'hidden';
    button.classList.add('opened');
    button.querySelector('small').textContent = '¡Descubierto!';
    openedGifts.add(index);
    giftProgress.textContent = `Has descubierto ${openedGifts.size} de 6 regalos.`;
  });
});

function closeGiftModal() {
  giftModal.hidden = true;
  document.body.style.overflow = '';
}
document.querySelectorAll('[data-close-modal]').forEach(element => element.addEventListener('click', closeGiftModal));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !giftModal.hidden) closeGiftModal();
});

// Crea copos decorativos ligeros sin depender de imágenes externas.
const snowLayer = document.querySelector('.snow-layer');
for (let i = 0; i < 18; i++) {
  const flake = document.createElement('span');
  flake.textContent = i % 3 === 0 ? '✦' : '·';
  flake.style.cssText = `position:absolute;left:${(i * 37) % 100}%;top:${(i * 53) % 100}%;color:#f5e9ce;font-size:${8 + (i % 4) * 3}px;opacity:${0.2 + (i % 5) * 0.1};`;
  snowLayer.appendChild(flake);
}
