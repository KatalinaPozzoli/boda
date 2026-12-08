document.addEventListener('DOMContentLoaded', () => {
  /* ========================================================================
     1. DICCIONARIO DE TRADUCCIONES (ESPAÑOL RIOPLATENSE / ITALIANO)
     ======================================================================== */
  const translations = {
    es: {
      envelope_aria: 'Abrí la invitación',
      envelope_prompt: 'Abrí la invitación',
      music_aria: 'Activar o silenciar música',
      music_on: 'On',
      music_off: 'Off',
      menu_open_aria: 'Abrir menú de navegación',
      menu_close_aria: 'Cerrar menú de navegación',

      nav_inicio: 'La boda',
      nav_donde: 'Dónde y cómo',
      nav_horarios: 'El plan',
      nav_vestimenta: 'Vestimenta',
      nav_confirmar: 'Confirmar',
      nav_contacto: 'Contacto',

      hero_kicker: 'NOS CASAMOS',
      hero_date: '2 Jul, 2027 · Por el atardecer',
      hero_cta: 'Ver invitación',

      welcome_eyebrow: 'La boda',
      welcome_title: 'Queremos compartirlo con vos',
      welcome_body:
        'Mucho más que una fiesta, soñamos con tener cerca a las personas que más queremos para celebrar tranquilas, comer rico, charlar y disfrutar juntes. Acá te dejamos lo importante para que te organices con tiempo.',

      info_eyebrow: 'Dónde y cómo',
      info_title: 'Info relevante',
      info_subtitle: 'Cosas a tener en cuenta',
      hl_where_title: '¿Dónde?',
      hl_where_desc: 'Carretera de Madrid M-311, Km 11,050 · 28370',
      loc_btn: 'Ver en Maps',
      hl_when_title: '¿Cuándo?',
      hl_when_main: 'Por el atardecer',
      hl_when_desc: 'Viernes 2 de julio de 2027<br />Horario exacto a confirmar',
      cal_btn: 'Agendar fecha',
      hl_how_title: '¿Cómo?',
      hl_how_main: 'Autobús / Colectivo',
      hl_how_desc:
        'Estamos gestionando traslado ida y vuelta desde Madrid. Indicalo en el formulario si lo vas a usar.',
      bus_btn: 'Avisar en RSVP',

      sched_eyebrow: 'El plan',
      sched_title: 'Momentos de la noche',
      sched_subtitle:
        'Próximamente… todavía estamos definiendo los tiempos exactos para que todo fluya sin apuros.',

      dress_eyebrow: 'Vestimenta',
      dress_title: 'Vení con ganas de perrear',
      dress_body:
        'No tenemos un tipo de vestimenta estricto; la idea es que vengas con lo que te sientas más a gusto y cómoda para disfrutar toda la noche. Eso sí, dejamos algunas referencias visuales de lo que NO está aceptado.',
      dress_btn: 'Referencias visuales',

      rsvp_eyebrow: 'Confirmar',
      rsvp_title: 'Confirmá tu asistencia',
      rsvp_body:
        'Para poder organizar el catering y el colectivo con tranquilidad, te pedimos que completes el formulario antes del <strong>2 de febrero de 2027</strong>. ¿Nos acompañás?',
      rsvp_btn: 'Completar formulario',

      contact_eyebrow: 'Contacto',
      contact_title: 'Escribinos',
      contact_body:
        'Si tenés dudas, alergias alimentarias o nos querés comentar algo directamente, mandanos un mensaje por WhatsApp:',
      wa_albi: 'WhatsApp de Albi',
      wa_katita: 'WhatsApp de Katita',

      gift_note:
        'Dicen que en la vida hay tres cosas importantes: <strong>amor, salud y dinero</strong>. Afortunadamente estamos sanos y nos amamos mucho… pero si nos querés dar una mano con la tercera, te lo vamos a agradecer un montón.',

      footer_eyebrow: '¡Nos vemos pronto!',
      footer_meta: '2 de julio de 2027 · Por el atardecer · Finca Hacienda Campo y Olivo',

      modal_title: 'Referencias no aceptadas',
      modal_close_aria: 'Cerrar galería',
      modal_close_btn: 'Cerrar',
      modal_desc: 'Básicamente todo vale, salvo caer así:',
      cap_1: 'Blanco nupcial (reservado 💅)',
      cap_2: 'Demasiado drama',
      cap_2_desc: 'Vestido rojo si se puede, solo no como la imagen. Unica excepcion: si te llamas Matteo Guaita, todo bien.',
      cap_3: 'Look no me baño hace un año',
      cap_3_desc: 'Un mínimo de higiene se pide. Prohibido traer ideas neoliberales y fascistas.',
    },
    it: {
      envelope_aria: 'Apri l’invito',
      envelope_prompt: 'Apri l’invito',
      music_aria: 'Attiva o disattiva la musica',
      music_on: 'On',
      music_off: 'Off',
      menu_open_aria: 'Apri il menu di navigazione',
      menu_close_aria: 'Chiudi il menu di navigazione',

      nav_inicio: 'Le nozze',
      nav_donde: 'Dove e come',
      nav_horarios: 'Il programma',
      nav_vestimenta: 'Abbigliamento',
      nav_confirmar: 'Conferma',
      nav_contacto: 'Contatti',

      hero_kicker: 'CI SPOSIAMO',
      hero_date: '2 Lug, 2027 · Al tramonto',
      hero_cta: 'Scopri l’invito',

      welcome_eyebrow: 'Le nozze',
      welcome_title: 'Vogliamo condividerlo con te',
      welcome_body:
        'Molto più di una festa, sogniamo di avere accanto le persone a cui vogliamo più bene per festeggiare con calma, mangiare bene, chiacchierare e goderci la serata senza guardare l’orologio. Qui trovi tutto l’essenziale per organizzarti per tempo.',

      info_eyebrow: 'Dove e come',
      info_title: 'Info utili',
      info_subtitle: 'Cose da tenere a mente',
      hl_where_title: 'Dove?',
      hl_where_desc: 'Carretera de Madrid M-311, Km 11,050 · 28370',
      loc_btn: 'Apri su Maps',
      hl_when_title: 'Quando?',
      hl_when_main: 'Al tramonto',
      hl_when_desc: 'Venerdì 2 luglio 2027<br />Orario esatto da confermare',
      cal_btn: 'Salva la data',
      hl_how_title: 'Come?',
      hl_how_main: 'Autobus / Navetta',
      hl_how_desc:
        'Stiamo organizzando un trasferimento andata e ritorno da Madrid. Indicalo nel modulo se ne hai bisogno.',
      bus_btn: 'Segnala in RSVP',

      sched_eyebrow: 'Il programma',
      sched_title: 'I momenti della serata',
      sched_subtitle:
        'Prossimamente… stiamo ancora definendo gli orari esatti affinché tutto scorra senza fretta.',

      dress_eyebrow: 'Abbigliamento',
      dress_title: 'Vieni con voglia di ballare',
      dress_body:
        'Non abbiamo un dress code rigido: l’idea è che tu venga con ciò che ti fa sentire più a tuo agio per goderti tutta la serata. Però ti lasciamo qualche esempio di ciò che NON è ammesso (haha).',
      dress_btn: 'Riferimenti visivi',

      rsvp_eyebrow: 'Conferma',
      rsvp_title: 'Conferma la tua presenza',
      rsvp_body:
        'Per organizzare al meglio il catering e la navetta, ti chiediamo di compilare il modulo entro il <strong>2 febbraio 2027</strong>. Ci sarai?',
      rsvp_btn: 'Compila il modulo',

      contact_eyebrow: 'Contatti',
      contact_title: 'Scrivici',
      contact_body:
        'Se hai dubbi, allergie alimentari o vuoi dirci qualcosa direttamente, mandaci un messaggio su WhatsApp:',
      wa_albi: 'WhatsApp di Albi',
      wa_katita: 'WhatsApp di Katita',

      gift_note:
        'Dicono che nella vita ci siano tre cose importanti: <strong>amore, salute e denaro</strong>. Per fortuna siamo in salute e ci amiamo tantissimo… ma se vuoi darci una mano con la terza, te ne saremo grate con tutto il cuore.',

      footer_eyebrow: 'A prestissimo!',
      footer_meta: '2 luglio 2027 · Al tramonto · Finca Hacienda Campo y Olivo',

      modal_title: 'Riferimenti non ammessi',
      modal_close_aria: 'Chiudi galleria',
      modal_close_btn: 'Chiudi',
      modal_desc: 'Vale praticamente tutto, tranne presentarsi così:',
      cap_1: 'Bianco sposa (riservato 💅)',
      cap_2: 'Troppo dramma',
      cap_2_desc: 'Il vestito rosso si può mettere, basta che non sia come nella foto. Unica eccezione: se ti chiami Matteo Guaita',
      cap_3: 'Modalità pisolino totale',
      cap_3_desc: 'Troppo impegnativo: non serve venire vestiti come la tappezzeria di un salotto.',
    },
  };

  /* ========================================================================
     2. CAMBIO DE IDIOMA + MEME DE HORARIOS + IMAGEN MODAL
     ======================================================================== */
  const memeImg = document.getElementById('meme-horarios-img');
  const modalThirdImg = document.getElementById('modal-third-img');

  function updateMemeImage(lang) {
    if (!memeImg) return;
    const base = lang === 'it' ? 'imagenes/meme-horarios-it' : 'imagenes/meme-horarios-es';
    const exts = ['.jpg', '.png', '.jpeg'];
    let idx = 0;

    memeImg.onerror = () => {
      idx += 1;
      if (idx < exts.length) {
        memeImg.src = base + exts[idx];
      }
    };
    memeImg.src = base + exts[0];
  }

  function updateModalThirdImage(lang) {
    if (!modalThirdImg) return;
    if (lang === 'it') {
      modalThirdImg.onerror = () => {
        modalThirdImg.onerror = null;
        modalThirdImg.src = 'imagenes/barbiero.jpeg';
      };
      modalThirdImg.src = 'imagenes/barbiero.jpg';
    } else {
      modalThirdImg.onerror = () => {
        modalThirdImg.onerror = null;
        modalThirdImg.src = 'imagenes/lavarse.jpg';
      };
      modalThirdImg.src = 'imagenes/lavarse.png';
    }
  }

  function applyLanguage(lang) {
    const dict = translations[lang] || translations.es;
    document.documentElement.lang = lang;
    localStorage.setItem('wedding_lang', lang);

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] === undefined) return;
      if (key === 'hero_cta') {
        const span = el.querySelector('span:first-child');
        if (span) span.textContent = dict[key];
      } else {
        el.innerHTML = dict[key];
      }
    });

    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      const key = el.getAttribute('data-i18n-aria');
      if (dict[key]) el.setAttribute('aria-label', dict[key]);
    });

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      const isSelected = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('active', isSelected);
      btn.setAttribute('aria-pressed', String(isSelected));
    });

    updateMemeImage(lang);
    updateModalThirdImage(lang);
  }

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      applyLanguage(btn.getAttribute('data-lang'));
    });
  });

  const savedLang = localStorage.getItem('wedding_lang');
  const browserLang = (navigator.language || '').toLowerCase().startsWith('it') ? 'it' : 'es';
  applyLanguage(savedLang || browserLang);

  /* ========================================================================
     3. MÚSICA Y SOBRE INICIAL
     ======================================================================== */
  const bgMusic = document.getElementById('bg-music');
  const musicBtn = document.getElementById('music-toggle-btn');
  const envelopeOverlay = document.getElementById('envelope-overlay');
  const openEnvelopeBtn = document.getElementById('open-envelope-btn');

  function updateMusicUI(isPlaying) {
    if (!musicBtn) return;
    const lang = document.documentElement.lang || 'es';
    const dict = translations[lang] || translations.es;
    const statusSpan = musicBtn.querySelector('.music-status');

    musicBtn.classList.toggle('is-playing', isPlaying);
    musicBtn.setAttribute('aria-pressed', String(isPlaying));
    if (statusSpan) {
      statusSpan.textContent = isPlaying ? dict.music_on : dict.music_off;
    }
  }

  function tryPlayMusic() {
    if (!bgMusic) return;
    bgMusic.volume = 0.45;
    const playPromise = bgMusic.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => updateMusicUI(true))
        .catch(() => updateMusicUI(false));
    }
  }

  if (musicBtn && bgMusic) {
    musicBtn.addEventListener('click', () => {
      if (bgMusic.paused) {
        tryPlayMusic();
      } else {
        bgMusic.pause();
        updateMusicUI(false);
      }
    });
  }

  if (openEnvelopeBtn && envelopeOverlay) {
    openEnvelopeBtn.addEventListener('click', () => {
      openEnvelopeBtn.classList.add('is-opening');
      tryPlayMusic();
      setTimeout(() => {
        envelopeOverlay.classList.add('is-hidden');
      }, 320);
    });
  }

  /* ========================================================================
     4. MENÚ FLOTANTE MÓVIL ACCESIBLE
     ======================================================================== */
  const mobileMenuBtn = document.getElementById('mobile-menu-toggle');
  const siteNav = document.getElementById('site-nav');

  function toggleMobileMenu(forceState) {
    if (!mobileMenuBtn || !siteNav) return;
    const isOpen =
      typeof forceState === 'boolean'
        ? forceState
        : mobileMenuBtn.getAttribute('aria-expanded') !== 'true';

    const currentLang = document.documentElement.lang || 'es';
    const dict = translations[currentLang] || translations.es;

    mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
    mobileMenuBtn.setAttribute(
      'aria-label',
      isOpen ? dict.menu_close_aria : dict.menu_open_aria
    );
    siteNav.classList.toggle('is-open', isOpen);
  }

  if (mobileMenuBtn && siteNav) {
    mobileMenuBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleMobileMenu();
    });

    siteNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => toggleMobileMenu(false));
    });

    document.addEventListener('click', (e) => {
      if (
        siteNav.classList.contains('is-open') &&
        !siteNav.contains(e.target) &&
        !mobileMenuBtn.contains(e.target)
      ) {
        toggleMobileMenu(false);
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && siteNav.classList.contains('is-open')) {
        toggleMobileMenu(false);
        mobileMenuBtn.focus();
      }
    });
  }

  /* ========================================================================
     5. RESALTADO ACTIVO DEL MENÚ AL HACER SCROLL
     ======================================================================== */
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  if (sections.length && navLinks.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navLinks.forEach((link) => {
              link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
            });
          }
        });
      },
      { rootMargin: '-35% 0px -50% 0px' }
    );
    sections.forEach((sec) => observer.observe(sec));
  }

  /* ========================================================================
     6. MODAL DE DRESS CODE (BOTÓN SUPERIOR + BOTÓN INFERIOR + ESC)
     ======================================================================== */
  const openModalBtn = document.getElementById('open-dresscode-modal');
  const closeModalBtn = document.getElementById('close-dresscode-modal');
  const closeModalBottomBtn = document.getElementById('close-dresscode-modal-bottom');
  const dresscodeModal = document.getElementById('dresscode-modal');

  function openModal() {
    if (!dresscodeModal) return;
    dresscodeModal.hidden = false;
    document.body.style.overflow = 'hidden';
    if (closeModalBtn) closeModalBtn.focus();
  }

  function closeModal() {
    if (!dresscodeModal) return;
    dresscodeModal.hidden = true;
    document.body.style.overflow = '';
    if (openModalBtn) openModalBtn.focus();
  }

  if (openModalBtn) openModalBtn.addEventListener('click', openModal);
  if (closeModalBtn) closeModalBtn.addEventListener('click', closeModal);
  if (closeModalBottomBtn) closeModalBottomBtn.addEventListener('click', closeModal);

  if (dresscodeModal) {
    dresscodeModal.addEventListener('click', (e) => {
      if (e.target === dresscodeModal) closeModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && dresscodeModal && !dresscodeModal.hidden) {
      closeModal();
    }
  });
});