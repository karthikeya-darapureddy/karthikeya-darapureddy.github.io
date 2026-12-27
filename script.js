/* Small, dependency-free interactions for the birthday chapters. */
(() => {
  'use strict';

  const invitation = document.querySelector('#invitation');
  const experience = document.querySelector('#experience');
  const loader = document.querySelector('#loader');
  const pinGate = document.querySelector('#pinGate');
  // Change this four-digit value to personalize the surprise. This client-side PIN is not secure authentication.
  const SECRET_PIN = '2812';
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Local gallery photos; update a path here if you rename or replace an image.
  const PHOTO_ASSETS = {
    'memory-01': 'assets/photos/little_moments.jpg',
    'memory-02': 'assets/photos/my_fav_kind_of_day.jpeg',
    'memory-03': 'assets/photos/then_now_always.jpeg',
    'memory-04': 'assets/photos/the_little_things.jpeg',
    'memory-05': 'assets/photos/A_day_made.jpeg',
    'memory-06': 'assets/photos/A_thousand.jpeg',
    'memory-07': 'assets/photos/Ordinary_magic.jpeg',
    'memory-08': 'assets/photos/more_lovely.jpeg',
    'memory-09': 'assets/photos/9.jpeg',
    'memory-10': 'assets/photos/10.jpeg'
  };
  // Set this to a locally supplied audio path (for example, assets/music/our-song.mp3) to enable music.
  const MUSIC_SOURCE = '';
  let toastTimer;

  window.setTimeout(() => {
    loader.classList.add('is-hidden');
    document.body.classList.remove('is-loading');
  }, 450);

  function showToast(message) {
    const toast = document.querySelector('#toast');
    toast.textContent = message;
    toast.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove('is-visible'), 2800);
  }

  function unlockExperience() {
    invitation.classList.add('is-opening');
    experience.classList.remove('is-locked');
    experience.classList.add('is-unlocked');
    experience.setAttribute('aria-hidden', 'false');
    window.setTimeout(() => {
      invitation.classList.add('is-open');
      document.querySelector('#welcome').scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      document.querySelector('#welcome .welcome-content').classList.add('is-visible');
    }, prefersReducedMotion ? 50 : 650);
  }

  const pinInput = document.querySelector('#pinInput');
  const pinIndicators = document.querySelector('#pinIndicators');
  const pinError = document.querySelector('#pinError');
  const pinUnlock = document.querySelector('#pinUnlock');
  let pinIsUnlocking = false;
  function refreshPinIndicators() {
    const digits = pinInput.value.slice(0, 4);
    [...pinIndicators.children].forEach((indicator, index) => indicator.classList.toggle('is-filled', index < digits.length));
    pinIndicators.setAttribute('aria-label', `${digits.length} of 4 PIN digits entered`);
  }
  function addPinDigit(digit) {
    if (!pinGate.classList.contains('is-visible') || pinIsUnlocking || pinInput.value.length >= 4) return;
    pinError.textContent = '';
    pinIndicators.classList.remove('is-error');
    pinInput.value += digit;
    refreshPinIndicators();
  }
  function deletePinDigit() {
    if (!pinGate.classList.contains('is-visible') || pinIsUnlocking) return;
    pinError.textContent = '';
    pinIndicators.classList.remove('is-error');
    pinInput.value = pinInput.value.slice(0, -1);
    refreshPinIndicators();
  }
  function clearPin() {
    if (pinIsUnlocking) return;
    pinInput.value = '';
    pinError.textContent = '';
    pinIndicators.classList.remove('is-error');
    refreshPinIndicators();
  }
  function openPinGate() {
    pinInput.value = '';
    pinError.textContent = '';
    pinIsUnlocking = false;
    pinUnlock.disabled = false;
    pinGate.classList.remove('is-unlocking');
    pinGate.classList.add('is-visible');
    pinGate.setAttribute('aria-hidden', 'false');
    pinGate.inert = false;
    refreshPinIndicators();
    window.setTimeout(() => pinInput.focus({ preventScroll: true }), 100);
  }
  function verifyPin() {
    if (pinIsUnlocking || !pinGate.classList.contains('is-visible')) return;
    if (pinInput.value !== SECRET_PIN) {
      pinError.textContent = 'Oops Potti! That\'s not our secret. Try again 🥺';
      pinIndicators.classList.remove('is-error');
      void pinIndicators.offsetWidth;
      pinIndicators.classList.add('is-error');
      pinInput.value = '';
      refreshPinIndicators();
      pinInput.focus({ preventScroll: true });
      return;
    }

    pinIsUnlocking = true;
    pinUnlock.disabled = true;
    pinGate.classList.add('is-unlocking');
    burstPinConfetti();
    floatHearts(16);
    window.setTimeout(() => {
      pinGate.classList.remove('is-visible', 'is-unlocking');
      pinGate.setAttribute('aria-hidden', 'true');
      pinGate.inert = true;
      unlockExperience();
    }, prefersReducedMotion ? 80 : 700);
  }
  document.querySelector('#openSurprise').addEventListener('click', openPinGate);
  pinUnlock.addEventListener('click', verifyPin);
  pinInput.addEventListener('input', () => {
    pinInput.value = pinInput.value.replace(/\D/g, '').slice(0, 4);
    pinError.textContent = '';
    pinIndicators.classList.remove('is-error');
    refreshPinIndicators();
  });
  document.querySelectorAll('[data-pin-key]').forEach((button) => button.addEventListener('click', () => addPinDigit(button.dataset.pinKey)));
  document.querySelector('[data-pin-action="delete"]').addEventListener('click', deletePinDigit);
  document.querySelector('[data-pin-action="clear"]').addEventListener('click', clearPin);
  document.addEventListener('keydown', (event) => {
    if (!pinGate.classList.contains('is-visible') || pinIsUnlocking) return;
    if (/^\d$/.test(event.key)) {
      event.preventDefault();
      addPinDigit(event.key);
    } else if (event.key === 'Backspace') {
      event.preventDefault();
      deletePinDigit();
    } else if (event.key === 'Enter') {
      event.preventDefault();
      verifyPin();
    }
  });
  function burstPinConfetti() {
    const colors = ['#d98c99', '#f1c77d', '#f8e7df', '#a77b9a', '#d4aa78', '#ffffff'];
    for (let index = 0; index < 54; index += 1) {
      const piece = document.createElement('i');
      piece.className = 'pin-confetti';
      piece.style.background = colors[index % colors.length];
      piece.style.setProperty('--pin-x', `${Math.round(Math.random() * 540 - 270)}px`);
      piece.style.setProperty('--pin-y', `${Math.round(Math.random() * 540 - 270)}px`);
      piece.style.setProperty('--pin-spin', `${Math.round(Math.random() * 720 - 360)}deg`);
      piece.style.animationDelay = `${Math.random() * .2}s`;
      document.body.append(piece);
      window.setTimeout(() => piece.remove(), 1900);
    }
  }

  // Create the 11 chapter markers from the sections, keeping chapter 1 as the invitation.
  const chapters = [...document.querySelectorAll('main .chapter')];
  const dots = document.querySelector('#chapterDots');
  chapters.forEach((chapter) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'chapter-dot';
    dot.setAttribute('aria-label', `Go to chapter ${chapter.dataset.chapter}: ${chapter.dataset.title}`);
    dot.title = chapter.dataset.title;
    dot.addEventListener('click', () => chapter.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' }));
    dots.append(dot);
  });
  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const index = chapters.indexOf(entry.target);
      document.querySelector('#chapterCurrent').textContent = entry.target.dataset.chapter.padStart(2, '0');
      document.querySelector('#chapterTitle').textContent = entry.target.dataset.title;
      [...dots.children].forEach((dot, dotIndex) => {
        dot.classList.toggle('is-active', dotIndex === index);
        dot.setAttribute('aria-current', dotIndex === index ? 'step' : 'false');
      });
    });
  }, { threshold: 0.42 });
  chapters.forEach((chapter) => navObserver.observe(chapter));

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.13 });
  document.querySelectorAll('.reveal').forEach((element) => revealObserver.observe(element));

  // The letter is written into the card character by character when it first comes into view.
  const letterLines = [
    'On your birthday, I want you to know how deeply grateful I am that you are you.',
    'You bring a kind of warmth to the ordinary — in the way you laugh, the way you care, and all the little things you may not even notice.',
    'I hope this new year gives back a little of the joy you give to everyone around you. You deserve soft days, big dreams, and all the love in the world.',
    'And whenever you need reminding: you are treasured, celebrated, and so very loved. Today and every day.'
  ];
  let letterStarted = false;
  const letterObserver = new IntersectionObserver((entries) => {
    if (!entries.some((entry) => entry.isIntersecting) || letterStarted) return;
    letterStarted = true;
    const targets = [...document.querySelectorAll('[data-letter]')];
    let lineIndex = 0;
    let charIndex = 0;
    const typeNext = () => {
      if (lineIndex >= letterLines.length) return;
      const line = letterLines[lineIndex];
      targets[lineIndex].textContent = line.slice(0, ++charIndex);
      if (charIndex >= line.length) {
        lineIndex += 1;
        charIndex = 0;
        window.setTimeout(typeNext, 370);
      } else {
        window.setTimeout(typeNext, prefersReducedMotion ? 0 : 22);
      }
    };
    typeNext();
  }, { threshold: 0.3 });
  letterObserver.observe(document.querySelector('#letter'));

  // Render the 15 clickable reasons without repeating the visual card markup.
  const reasons = [
    'The way your smile changes a whole room.', 'Your heart, so full of kindness.', 'How you make little things feel special.',
    'Your laugh — my favourite sound.', 'The way you keep being wonderfully you.', 'How safe and understood you make me feel.',
    'Your thoughtful, beautiful mind.', 'The softness you bring to hard days.', 'Your courage, even when you doubt it.',
    'The magic in your smallest gestures.', 'How you make anywhere feel like home.', 'Your one-of-a-kind way of seeing things.',
    'The joy you find in your favourite things.', 'Every version of you, on every kind of day.', 'Simply because you are my Neyaa.'
  ];
  const reasonGrid = document.querySelector('#reasonGrid');
  reasons.forEach((reason, index) => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'reason-card';
    card.setAttribute('aria-expanded', 'false');
    card.innerHTML = `<span class="reason-number">0${index + 1}</span><span class="reason-heart" aria-hidden="true">♡</span><span class="reason-text"></span>`;
    card.querySelector('.reason-text').textContent = reason;
    card.addEventListener('click', () => {
      const isOpen = card.classList.toggle('is-open');
      card.setAttribute('aria-expanded', String(isOpen));
    });
    reasonGrid.append(card);
  });

  document.querySelectorAll('.if-card').forEach((card) => {
    card.addEventListener('click', () => {
      const isOpen = card.classList.toggle('is-open');
      card.setAttribute('aria-expanded', String(isOpen));
    });
    card.setAttribute('aria-expanded', 'false');
    card.setAttribute('type', 'button');
  });

  // Photo slots look intentional when empty; local files replace them only after a successful load.
  const photoData = [...document.querySelectorAll('.memory-card')].map((card) => ({
    name: card.dataset.photo,
    caption: card.dataset.caption,
    element: card,
    image: null,
    artClass: card.querySelector('.photo-art').classList[1]
  }));
  function tryPhoto(photo) {
    const source = PHOTO_ASSETS[photo.name];
    if (!source) return;
    const image = new Image();
    image.decoding = 'async';
    image.onload = () => {
      photo.image = image.src;
      const frame = photo.element.querySelector('.photo-art');
      const frameImage = document.createElement('img');
      frameImage.src = image.src;
      frameImage.alt = '';
      frameImage.loading = 'lazy';
      frame.append(frameImage);
    };
    image.onerror = () => { photo.image = null; };
    image.src = source;
  }
  photoData.forEach((photo) => tryPhoto(photo));

  const viewer = document.querySelector('#photoViewer');
  const viewerArt = document.querySelector('#viewerArt');
  const viewerImage = document.querySelector('#viewerImage');
  const viewerCaption = document.querySelector('#viewerCaption');
  let lastFocusedElement;
  function openViewer(photo) {
    lastFocusedElement = document.activeElement;
    viewer.classList.add('is-open');
    viewer.setAttribute('aria-hidden', 'false');
    viewerCaption.textContent = photo.caption;
    viewerArt.className = `viewer-art ${photo.artClass}`;
    viewerArt.hidden = Boolean(photo.image);
    viewerImage.hidden = !photo.image;
    if (photo.image) viewerImage.src = photo.image;
    document.querySelector('#viewerClose').focus();
    document.body.style.overflow = 'hidden';
  }
  function closeViewer() {
    viewer.classList.remove('is-open');
    viewer.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocusedElement) lastFocusedElement.focus();
  }
  photoData.forEach((photo) => photo.element.addEventListener('click', () => openViewer(photo)));
  document.querySelector('#viewerClose').addEventListener('click', closeViewer);
  viewer.addEventListener('click', (event) => { if (event.target === viewer) closeViewer(); });
  document.addEventListener('keydown', (event) => { if (event.key === 'Escape' && viewer.classList.contains('is-open')) closeViewer(); });

  const compliments = [
    'You make being around you feel like exhaling.', 'You are somehow both my calm and my favourite adventure.',
    'Your smile deserves its own little holiday.', 'The world is lucky to get a little of your light.',
    'You make kindness look effortless.', 'You are so easy to celebrate, Potti.',
    'Even your ordinary days have a little magic in them.', 'You have the loveliest way of making people feel seen.',
    'My favourite place is wherever I get to hear your laugh.', 'You are more wonderful than you give yourself credit for.',
    'You make my heart feel at home.', 'Being loved by you is one of my favourite things.'
  ];
  let complimentIndex = -1;
  document.querySelector('#complimentButton').addEventListener('click', () => {
    let nextIndex = Math.floor(Math.random() * compliments.length);
    if (compliments.length > 1 && nextIndex === complimentIndex) nextIndex = (nextIndex + 1) % compliments.length;
    complimentIndex = nextIndex;
    document.querySelector('#complimentOutput').textContent = compliments[nextIndex];
    document.querySelector('#complimentCounter').textContent = `A little reminder, just for you · ${nextIndex + 1} / ${compliments.length}`;
    document.querySelector('.compliment-orb').classList.remove('pulse');
    requestAnimationFrame(() => document.querySelector('.compliment-orb').classList.add('pulse'));
  });

  const bucketInputs = [...document.querySelectorAll('[data-bucket]')];
  bucketInputs.forEach((input) => {
    const stored = localStorage.getItem(`neyaa-bucket-${input.dataset.bucket}`);
    input.checked = stored === 'true';
    input.closest('.bucket-card').classList.toggle('is-checked', input.checked);
    input.addEventListener('change', () => {
      localStorage.setItem(`neyaa-bucket-${input.dataset.bucket}`, String(input.checked));
      input.closest('.bucket-card').classList.toggle('is-checked', input.checked);
      updateBucketProgress();
    });
  });
  function updateBucketProgress() {
    const count = bucketInputs.filter((input) => input.checked).length;
    document.querySelector('#bucketProgress').textContent = `${count} of ${bucketInputs.length} little dreams checked off`;
  }
  updateBucketProgress();

  // Slideshow shares the local image slots used by the memory gallery.
  const slideStage = document.querySelector('#slideStage');
  const slideImage = document.querySelector('.slide-image');
  const slideArt = document.querySelector('.slide-art');
  const slideCaption = document.querySelector('#slideCaption');
  const slideIndex = document.querySelector('#slideIndex');
  let activeSlide = 0;
  let slideshowTimer = null;
  function renderSlide() {
    const photo = photoData[activeSlide];
    slideCaption.textContent = photo.image ? photo.caption : 'A lovely moment is waiting to be added';
    slideIndex.innerHTML = `${String(activeSlide + 1).padStart(2, '0')} <i>/ ${String(photoData.length).padStart(2, '0')}</i>`;
    slideStage.classList.add('is-changing');
    if (photo.image) {
      slideImage.src = photo.image;
      slideImage.hidden = false;
      slideArt.hidden = true;
    } else {
      slideImage.hidden = true;
      slideArt.hidden = false;
      slideArt.className = `slide-art ${photo.artClass}`;
    }
    window.setTimeout(() => slideStage.classList.remove('is-changing'), 100);
  }
  function moveSlide(direction) {
    activeSlide = (activeSlide + direction + photoData.length) % photoData.length;
    renderSlide();
  }
  document.querySelector('#slidePrev').addEventListener('click', () => moveSlide(-1));
  document.querySelector('#slideNext').addEventListener('click', () => moveSlide(1));
  const slidePlay = document.querySelector('#slidePlay');
  slidePlay.addEventListener('click', () => {
    if (slideshowTimer) {
      window.clearInterval(slideshowTimer);
      slideshowTimer = null;
      slidePlay.innerHTML = '<span>▶</span> <small>Play</small>';
      slidePlay.setAttribute('aria-pressed', 'false');
      slidePlay.setAttribute('aria-label', 'Play slideshow');
    } else {
      slideshowTimer = window.setInterval(() => moveSlide(1), 3500);
      slidePlay.innerHTML = '<span>Ⅱ</span> <small>Pause</small>';
      slidePlay.setAttribute('aria-pressed', 'true');
      slidePlay.setAttribute('aria-label', 'Pause slideshow');
    }
  });

  const cakeScene = document.querySelector('#cakeScene');
  function celebrate() {
    if (cakeScene.classList.contains('is-blown')) return;
    cakeScene.classList.add('is-blown');
    document.querySelector('#cakeMessage').textContent = 'Wish made. May this year be as lovely as you. Happy birthday, Neyaa!';
    document.querySelector('#blowCandles').textContent = 'Your wish is on its way ♡';
    burstConfetti();
    floatHearts(13);
  }
  document.querySelector('#blowCandles').addEventListener('click', celebrate);
  cakeScene.addEventListener('click', celebrate);
  cakeScene.addEventListener('keydown', (event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); celebrate(); } });
  function burstConfetti() {
    const colors = ['#d98c99', '#f1c77d', '#f8e7df', '#a77b9a', '#d4aa78', '#ffffff'];
    for (let i = 0; i < 62; i += 1) {
      const piece = document.createElement('i');
      piece.className = 'confetti-piece';
      piece.style.background = colors[i % colors.length];
      piece.style.setProperty('--drift', `${Math.round(Math.random() * 470 - 235)}px`);
      piece.style.setProperty('--spin', `${Math.round(Math.random() * 800 - 400)}deg`);
      piece.style.animationDelay = `${Math.random() * .45}s`;
      document.body.append(piece);
      window.setTimeout(() => piece.remove(), 2400);
    }
  }
  function floatHearts(count) {
    for (let i = 0; i < count; i += 1) {
      const heart = document.createElement('span');
      heart.className = 'floating-heart';
      heart.textContent = i % 3 === 0 ? '♡' : '♥';
      heart.style.left = `${10 + Math.random() * 80}%`;
      heart.style.fontSize = `${14 + Math.random() * 24}px`;
      heart.style.setProperty('--drift', `${Math.round(Math.random() * 140 - 70)}px`);
      heart.style.animationDelay = `${Math.random() * .7}s`;
      document.body.append(heart);
      window.setTimeout(() => heart.remove(), 3400);
    }
  }

  // Subtle ambient hearts drift through the opening chapter; kept low-count for mobile.
  if (!prefersReducedMotion) {
    window.setInterval(() => {
      if (!experience.classList.contains('is-unlocked') || document.visibilityState !== 'visible') return;
      const heart = document.createElement('span');
      heart.className = 'ambient-heart';
      heart.textContent = Math.random() > .5 ? '♡' : '·';
      heart.style.left = `${Math.random() * 100}%`;
      heart.style.fontSize = `${12 + Math.random() * 14}px`;
      heart.style.animationDuration = `${8 + Math.random() * 5}s`;
      document.body.append(heart);
      window.setTimeout(() => heart.remove(), 14000);
    }, 2400);
  }

  // Background music intentionally points only to a user-provided local file.
  const music = document.querySelector('#backgroundMusic');
  const musicToggle = document.querySelector('#musicToggle');
  musicToggle.addEventListener('click', async () => {
    if (!MUSIC_SOURCE) {
      document.querySelector('#musicNotice').textContent = 'Add your own track as assets/music/our-song.mp3 and set MUSIC_SOURCE in script.js.';
      window.setTimeout(() => { document.querySelector('#musicNotice').textContent = ''; }, 4500);
      return;
    }
    if (!music.src) music.src = MUSIC_SOURCE;
    if (music.paused) {
      try {
        await music.play();
        musicToggle.classList.add('is-playing');
        musicToggle.setAttribute('aria-pressed', 'true');
        musicToggle.setAttribute('aria-label', 'Pause background music');
        document.querySelector('#musicNotice').textContent = '';
      } catch (error) {
        document.querySelector('#musicNotice').textContent = 'Check that your local music file exists at the MUSIC_SOURCE path in script.js.';
        window.setTimeout(() => { document.querySelector('#musicNotice').textContent = ''; }, 4500);
      }
    } else {
      music.pause();
      musicToggle.classList.remove('is-playing');
      musicToggle.setAttribute('aria-pressed', 'false');
      musicToggle.setAttribute('aria-label', 'Play background music');
    }
  });
  music.addEventListener('ended', () => musicToggle.classList.remove('is-playing'));
  music.addEventListener('error', () => {
    musicToggle.classList.remove('is-playing');
    musicToggle.setAttribute('aria-pressed', 'false');
  });

  function resetExperience() {
    if (slideshowTimer) {
      window.clearInterval(slideshowTimer);
      slideshowTimer = null;
      slidePlay.innerHTML = '<span>▶</span> <small>Play</small>';
      slidePlay.setAttribute('aria-pressed', 'false');
    }
    music.pause();
    music.currentTime = 0;
    musicToggle.classList.remove('is-playing');
    musicToggle.setAttribute('aria-pressed', 'false');
    cakeScene.classList.remove('is-blown');
    document.querySelector('#cakeMessage').textContent = 'Tap the cake or the button when you\'re ready.';
    document.querySelector('#blowCandles').innerHTML = 'Blow out the candles <span aria-hidden="true">✦</span>';
    experience.classList.add('is-locked');
    experience.classList.remove('is-unlocked');
    experience.setAttribute('aria-hidden', 'true');
    invitation.classList.remove('is-open', 'is-opening');
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    document.querySelector('#openSurprise').focus({ preventScroll: true });
  }
  document.querySelector('#replaySurprise').addEventListener('click', resetExperience);

  // Build a deterministic, lightweight constellation in the final chapter.
  const nightSky = document.querySelector('#nightSky');
  let seed = 73;
  function random() { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }
  for (let i = 0; i < 85; i += 1) {
    const star = document.createElement('i');
    star.className = 'star';
    star.style.left = `${random() * 100}%`;
    star.style.top = `${random() * 100}%`;
    star.style.opacity = `${.25 + random() * .7}`;
    star.style.animationDelay = `${random() * 3}s`;
    nightSky.append(star);
  }
})();
