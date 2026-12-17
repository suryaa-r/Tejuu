/* ===== ORU CHINNA ULAGAM - SCRIPT.JS ===== */

// ===== DATA =====
const photos = [
  { src: "photos/1.jpeg", caption: "Indha moment nyabagam irukka? 🥹" },
  { src: "photos/2.jpeg", caption: "Nee romba cute-ah irukka, seriously! 💗" },
  { src: "photos/3.jpeg", caption: "Idha paatha smile varudhu! 😊" },
  { src: "photos/4.png",  caption: "One of my absolute favourites. ✨" },
  { src: "photos/5.jpeg", caption: "Azhaguuu! 🥹" },
  { src: "photos/6.jpeg", caption: "Un smile-ku oru alag-e irukku! 💫" },
  { src: "photos/7.jpeg", caption: "Semma cute moment, not gonna lie! 😂" },
  { src: "photos/8.jpeg", caption: "This one just makes me smile. 💗" },
];

const reasons = [
  "Your smile genuinely makes my whole day better.",
  "You turn ordinary moments into something special.",
  "I like you exactly the way you are. No edits needed.",
  "You're literally my favourite notification. No contest.",
  "Even the most boring day feels better when I talk to you.",
  "Your happiness actually makes me happy. Weird but true.",
  "I can talk to you about absolutely nothing and still not want to stop.",
  "You have this way of making people around you smile without even trying.",
  "You're beautiful in ways you probably don't even notice.",
  "Your cute little habits? Yeah, I notice them. 😊",
  "You make me smile without even trying. It's unfair honestly.",
  "Talking to you is genuinely one of my favourite parts of the day.",
  "I enjoy teasing you way too much. No apologies. 😂",
  "You're someone I genuinely want to irritate more (Don't unlove mee for this sentence stranger).",
  "Simply because you're TEJUUU. That's reason enough. 🥹❤️"
];

const reasonsTanglish = [
  { after: 3, text: "Innum irukku, patience-ah iru! 😂" },
  { after: 6, text: "Idhu unakku mattum dhaan, seriously! 💗" },
  { after: 9, text: "Aiyooo, evlo cute ah irukka unakku! 🥹" },
  { after: 12, text: "Okay don't blush too much now! 😂" },
  { after: 14, text: "Last one! Best one! ✨" },
];

const quizData = [
  {
    q: "Who is my favourite notification? 🤔",
    opts: ["Instagram", "TEJUUU ❤️", "YouTube"],
    ans: 1,
    correct: "Ayyo correct! Semma smart-ah irukka! 😂💗",
    wrong: "Aiyooo thappa! Hint: it's definitely not YouTube 😂"
  },
  {
    q: "What do I enjoy doing the most?",
    opts: ["Sleeping 😴", "Teasing you 😂", "Studying 📚"],
    ans: 1,
    correct: "Haha yes! You know me too well, Tejuu! 😂❤️",
    wrong: "Nope! Konjam think pannuuu! 🤔"
  },
  {
    q: "What happens when you smile?",
    opts: ["Nothing happens", "I smile too! 😊", "I forget everything 😂"],
    ans: 1,
    correct: "Exactly! Un smile is contagious, what to do! 💗",
    wrong: "Thappa! The real answer is much sweeter! 😊"
  }
];

const popups = [
  "Oii Tejuu! Sirikiriya-ahh? Just checking. 👀",
  "Enna paakura? Keep scrolling, best part is ahead! 😂",
  "Random reminder: You're genuinely pretty special. 💗",
  "Un smile-ku oru separate fan club venum, seriously! 🥹",
  "Okay pause. One virtual hug for you right now! 🫂",
  "Seri seri, innoru surprise wait pannuthu! ✨",
  "Don't close this tab! Best part is still coming! 💌",
  "Nee romba special nu theriyuma unakku? 😊",
  "Unna tease panradhu enakku romba romba pudikkum! 😂",
  "Eppovume ippadiye smile pannitu iru, please! 💗",
  "Hey Tejuu, enna panra? This website misses you already! 😂",
  "Konjam sirichu paaru! Un smile worth it! ✨"
];

const letterContent = `Hey Tejuu,

Suma oru vishayam sollanum nu thonuchu... so here we are!

I don't say this enough, but you're genuinely someone special to me.

Talking to you, teasing you, those random late-night conversations, the silly back-and-forth — all of it makes my days genuinely better.

Honestly? Even a small message from you can flip my whole mood.

I made this little website because I wanted to do something different. Something that actually felt like it was made just for you.

I'm not always great with words, but I hope this tiny world says what I sometimes can't.

So keep smiling, keep being your wonderful self, and please don't forget — you're pretty special to someone. ❤️

And one last thing...

Un smile mattum konjam extra special-ah irukku. Don't ever stop!

From your favourite person... Nahh favourite stranger (hopefully😂)`;

// ===== STATE =====
const sections = ['opening', 'ulagam', 'memories', 'reasons', 'letter', 'game', 'final', 'question'];
let currentSection = 'opening';
let letterDone = false;
let quizAnswered = [false, false, false];
let popupTimer = null;
let popupDismissTimer = null;
let musicPlaying = false;
let ytPlayer = null;
let ytReady = false;
let ytStartPending = false;
const YT_VIDEO_ID = 'sZ_lHOlFBsQ'; // Munbe Vaa - Sillunu Oru Kaadhal (Sony Music India official)
const MUSIC_VOLUME = 12; // 10-15% volume

// Called automatically by YouTube IFrame API when script loads
function onYouTubeIframeAPIReady() {
  ytPlayer = new YT.Player('ytPlayer', {
    height: '1',
    width: '1',
    videoId: YT_VIDEO_ID,
    playerVars: {
      autoplay: 0,
      controls: 0,
      loop: 1,
      playlist: YT_VIDEO_ID,
      rel: 0,
      modestbranding: 1,
      playsinline: 1,
    },
    events: {
      onReady: (e) => {
        ytReady = true;
        e.target.setVolume(MUSIC_VOLUME);
        if (ytStartPending) startMusic();
      },
      onStateChange: (e) => {
        // Keep play button icon in sync
        const isPlaying = e.data === YT.PlayerState.PLAYING;
        musicPlaying = isPlaying;
        document.getElementById('musicPlayBtn').textContent = isPlaying ? '⏸' : '▶';
      }
    }
  });
}

function startMusic() {
  if (!ytReady) { ytStartPending = true; return; }
  ytPlayer.setVolume(MUSIC_VOLUME);
  ytPlayer.playVideo();
  musicPlaying = true;
  document.getElementById('musicPlayBtn').textContent = '⏸';
  document.getElementById('musicPlayer').classList.add('visible');
}

function toggleMusic() {
  if (!ytReady) return;
  if (musicPlaying) {
    ytPlayer.pauseVideo();
    musicPlaying = false;
    document.getElementById('musicPlayBtn').textContent = '▶';
  } else {
    ytPlayer.playVideo();
    musicPlaying = true;
    document.getElementById('musicPlayBtn').textContent = '⏸';
  }
}

function toggleMute() {
  if (!ytReady) return;
  const btn = document.getElementById('musicMuteBtn');
  if (ytPlayer.isMuted()) {
    ytPlayer.unMute();
    btn.textContent = '🔊';
  } else {
    ytPlayer.mute();
    btn.textContent = '🔇';
  }
}

// ===== LOADER =====
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader').classList.add('hide');
    setTimeout(() => document.getElementById('loader').remove(), 900);
    startFloatingHearts();
    schedulePopups();
    // Bind popup close button via JS so it always works regardless of z-index stacking
    document.getElementById('popupCloseBtn').addEventListener('click', closePopup);
    document.getElementById('popupCloseBtn').addEventListener('touchend', (e) => {
      e.preventDefault();
      closePopup();
    }, { passive: false });
    // Music player controls
    document.getElementById('musicPlayBtn').addEventListener('click', toggleMusic);
    document.getElementById('musicMuteBtn').addEventListener('click', toggleMute);
  }, 2800);
});

// ===== NAVIGATION =====
function goTo(id) {
  const prev = document.getElementById(currentSection);
  const next = document.getElementById(id);
  if (!next || currentSection === id) return;

  prev.classList.remove('active-section');
  prev.style.display = 'none';
  next.style.display = 'flex';
  setTimeout(() => next.classList.add('active-section'), 10);

  currentSection = id;
  updateDots();
  updateProgress();
  window.scrollTo({ top: 0, behavior: 'smooth' });

  if (id === 'memories') buildGallery();
  if (id === 'reasons') buildReasons();
  if (id === 'letter' && !letterDone) startLetterTyping();
  if (id === 'game') buildQuiz();
  if (id === 'final') startPetals();
  if (id === 'final' || id === 'question') document.getElementById('siteFooter').classList.add('show');
  if (id === 'question') initNoButton();
}

function updateDots() {
  document.querySelectorAll('.dot').forEach((d, i) => {
    d.classList.toggle('active', sections[i] === currentSection);
  });
}

function updateProgress() {
  const idx = sections.indexOf(currentSection);
  const pct = ((idx) / (sections.length - 1)) * 100;
  document.getElementById('progressBar').style.width = pct + '%';
}

// ===== OPENING =====
document.getElementById('openBtn').addEventListener('click', () => {
  const env = document.getElementById('envelope');
  env.classList.add('open');
  burstHearts(document.getElementById('envelopeWrap'), 12);
  startMusic(); // begin Munbe Vaa on first user interaction
  setTimeout(() => goTo('ulagam'), 900);
});

// ===== FLOATING HEARTS =====
function startFloatingHearts() {
  const container = document.getElementById('floatingHearts');
  const emojis = ['💗', '🌸', '✨', '💫', '🌺', '💕', '⭐'];
  setInterval(() => {
    const h = document.createElement('div');
    h.className = 'float-heart';
    h.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    h.style.left = Math.random() * 100 + 'vw';
    h.style.fontSize = (0.8 + Math.random() * 1.2) + 'rem';
    h.style.animationDuration = (6 + Math.random() * 8) + 's';
    h.style.animationDelay = Math.random() * 2 + 's';
    container.appendChild(h);
    setTimeout(() => h.remove(), 16000);
  }, 800);
}

function burstHearts(el, count) {
  const rect = el.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;
  for (let i = 0; i < count; i++) {
    const h = document.createElement('div');
    h.style.cssText = `position:fixed;left:${cx}px;top:${cy}px;font-size:1.5rem;pointer-events:none;z-index:9999;transition:all 0.8s ease;`;
    h.textContent = '💗';
    document.body.appendChild(h);
    const angle = (i / count) * 360;
    const dist = 80 + Math.random() * 60;
    const tx = Math.cos(angle * Math.PI / 180) * dist;
    const ty = Math.sin(angle * Math.PI / 180) * dist;
    setTimeout(() => { h.style.transform = `translate(${tx}px,${ty}px) scale(0)`; h.style.opacity = '0'; }, 50);
    setTimeout(() => h.remove(), 900);
  }
}

// ===== GALLERY =====
function buildGallery() {
  const grid = document.getElementById('polaroidGrid');
  if (grid.children.length > 0) return;
  photos.forEach((p, i) => {
    const div = document.createElement('div');
    div.className = 'polaroid';
    div.innerHTML = `
      <span class="polaroid-heart">💗</span>
      <img src="${p.src}" alt="memory ${i+1}" onerror="this.src='placeholder.jpg'" loading="lazy" />
      <div class="polaroid-caption">${p.caption}</div>
    `;
    div.addEventListener('click', () => openLightbox(p.src, p.caption));
    grid.appendChild(div);
  });
}

function openLightbox(src, caption) {
  const lb = document.getElementById('lightbox');
  document.getElementById('lightboxImg').src = src;
  document.getElementById('lightboxCaption').textContent = caption;
  lb.classList.add('open');
}
function closeLightbox() {
  document.getElementById('lightbox').classList.remove('open');
}

// ===== REASONS =====
function buildReasons() {
  const grid = document.getElementById('reasonsGrid');
  if (grid.children.length > 0) return;

  reasons.forEach((r, i) => {
    // Insert tanglish message before certain cards
    const tl = reasonsTanglish.find(t => t.after === i);
    if (tl) {
      const msg = document.createElement('div');
      msg.className = 'reasons-tanglish';
      msg.style.gridColumn = '1 / -1';
      msg.textContent = tl.text;
      grid.appendChild(msg);
    }

    const card = document.createElement('div');
    card.className = 'reason-card';
    card.innerHTML = `
      <div class="reason-num">${i + 1}</div>
      <div class="reason-heart" style="display:none">💗</div>
      <div class="reason-text">${r}</div>
    `;
    card.addEventListener('click', () => {
      if (!card.classList.contains('revealed')) {
        card.classList.add('revealed');
        card.querySelector('.reason-heart').style.display = 'block';
        burstHearts(card, 6);
      }
    });
    grid.appendChild(card);
  });
}

// ===== LETTER TYPING =====
function startLetterTyping() {
  const el = document.getElementById('letterText');
  el.innerHTML = '';

  const lines = letterContent.split('\n');
  let lineIdx = 0, charIdx = 0;
  // Use a document fragment approach: build as text nodes + br elements
  // to avoid innerHTML XSS risk and special-char rendering bugs
  let typingActive = true;

  function typeNext() {
    if (!typingActive) return;
    if (lineIdx >= lines.length) {
      // Remove cursor span
      const cur = el.querySelector('.letter-cursor');
      if (cur) cur.remove();
      letterDone = true;
      document.getElementById('letterBtn').style.display = 'inline-block';
      return;
    }
    const line = lines[lineIdx];
    if (charIdx < line.length) {
      // Remove old cursor, append char as text node, re-add cursor
      const cur = el.querySelector('.letter-cursor');
      if (cur) cur.remove();
      el.appendChild(document.createTextNode(line[charIdx]));
      charIdx++;
      const newCur = document.createElement('span');
      newCur.className = 'letter-cursor';
      el.appendChild(newCur);
      setTimeout(typeNext, 22);
    } else {
      // End of line — add <br>
      const cur = el.querySelector('.letter-cursor');
      if (cur) cur.remove();
      el.appendChild(document.createElement('br'));
      lineIdx++;
      charIdx = 0;
      const newCur = document.createElement('span');
      newCur.className = 'letter-cursor';
      el.appendChild(newCur);
      setTimeout(typeNext, 80);
    }
  }
  typeNext();
  return () => { typingActive = false; }; // return cancel fn
}

// ===== QUIZ =====
function buildQuiz() {
  const container = document.getElementById('quizContainer');
  if (container.children.length > 0) return;

  quizData.forEach((q, qi) => {
    const div = document.createElement('div');
    div.className = 'quiz-question glass-card';
    div.style.marginBottom = '1.5rem';
    div.innerHTML = `<p class="quiz-q-text">Q${qi+1}. ${q.q}</p><div class="quiz-options" id="opts${qi}"></div><div class="quiz-feedback" id="fb${qi}" style="font-family:'Dancing Script',cursive;font-size:1.1rem;margin-top:0.5rem;min-height:1.5rem;"></div>`;
    container.appendChild(div);

    const optsDiv = div.querySelector(`#opts${qi}`);
    q.opts.forEach((opt, oi) => {
      const btn = document.createElement('button');
      btn.className = 'quiz-opt';
      btn.textContent = opt;
      btn.addEventListener('click', () => {
        if (quizAnswered[qi]) return;
        quizAnswered[qi] = true;
        const fb = document.getElementById(`fb${qi}`);
        if (oi === q.ans) {
          btn.classList.add('correct');
          fb.textContent = q.correct;
          fb.style.color = '#4caf50';
        } else {
          btn.classList.add('wrong');
          optsDiv.children[q.ans].classList.add('correct');
          fb.textContent = q.wrong;
          fb.style.color = '#e57373';
        }
        if (quizAnswered.every(Boolean)) {
          setTimeout(() => {
            document.getElementById('quizResult').style.display = 'block';
            document.getElementById('quizResult').textContent = "Ayyo! You actually know me well, Tejuu! Semma! 😂💗";
            document.getElementById('nextFromGame').style.display = 'inline-block';
          }, 600);
        }
      });
      optsDiv.appendChild(btn);
    });
  });
}

// ===== FINAL SURPRISE =====
document.getElementById('finalBtn').addEventListener('click', () => {
  document.getElementById('finalPre').style.display = 'none';
  document.getElementById('finalReveal').style.display = 'block';
  triggerHeartExplosion();
  burstHearts(document.getElementById('finalBtn'), 20);
});

function triggerHeartExplosion() {
  const container = document.getElementById('heartExplosion');
  const emojis = ['💗', '❤️', '🌸', '✨', '💕', '🌺'];
  for (let i = 0; i < 16; i++) {
    const h = document.createElement('div');
    h.className = 'exp-heart';
    h.textContent = emojis[i % emojis.length];
    const angle = (i / 16) * 360;
    const dist = 60 + Math.random() * 80;
    h.style.setProperty('--tx', Math.cos(angle * Math.PI / 180) * dist + 'px');
    h.style.setProperty('--ty', Math.sin(angle * Math.PI / 180) * dist + 'px');
    h.style.left = '50%';
    h.style.top = '50%';
    h.style.animationDelay = Math.random() * 0.3 + 's';
    container.appendChild(h);
  }
}

// ===== PETALS =====
function startPetals() {
  const container = document.getElementById('petalContainer');
  if (container.children.length > 0) return;
  const petals = ['🌸', '🌺', '🌹', '💮', '🏵️'];
  for (let i = 0; i < 18; i++) {
    const p = document.createElement('div');
    p.className = 'petal';
    p.textContent = petals[i % petals.length];
    p.style.left = Math.random() * 100 + 'vw';
    p.style.animationDuration = (5 + Math.random() * 8) + 's';
    p.style.animationDelay = Math.random() * 5 + 's';
    p.style.fontSize = (0.8 + Math.random() * 1.2) + 'rem';
    container.appendChild(p);
  }
}

// ===== POP-UPS =====
function schedulePopups() {
  let idx = 0;
  function showNext() {
    if (idx >= popups.length) idx = 0;
    showPopup(popups[idx++]);
    const delay = 18000 + Math.random() * 15000;
    popupTimer = setTimeout(showNext, delay);
  }
  setTimeout(showNext, 12000);
}

function showPopup(msg) {
  const popup = document.getElementById('popup');
  document.getElementById('popupText').textContent = msg;
  popup.classList.add('show');
  // Clear any existing auto-dismiss before setting a new one
  clearTimeout(popupDismissTimer);
  popupDismissTimer = setTimeout(closePopup, 5000);
}

function closePopup() {
  clearTimeout(popupDismissTimer);
  document.getElementById('popup').classList.remove('show');
}

// ===== MUSIC =====
function toggleMusic() {
  const audio = document.getElementById('bgMusic');
  const btn = document.getElementById('musicBtn');
  if (musicPlaying) {
    audio.pause();
    btn.textContent = '🎵';
    musicPlaying = false;
  } else {
    audio.play().catch(() => {});
    btn.textContent = '⏸️';
    musicPlaying = true;
  }
}

// ===== REPLAY =====
function replaySurprise() {
  if (ytReady) ytPlayer.stopVideo();
  location.reload();
}

// ===== SHARE =====
function shareSite() {
  if (navigator.share) {
    navigator.share({ title: 'Oru Chinna Ulagam Just For Tejuu 💗', url: location.href });
  } else {
    navigator.clipboard.writeText(location.href).then(() => showPopup('Link copied! Share it with Tejuu! 💗'));
  }
}

// ===== KEYBOARD NAV =====
document.addEventListener('keydown', e => {
  const idx = sections.indexOf(currentSection);
  if (idx === -1) return; // guard: unknown section
  if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
    if (idx < sections.length - 1) goTo(sections[idx + 1]);
  }
  if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
    if (idx >= 1) goTo(sections[idx - 1]); // fix: was > 0, skipped index 0 (opening)
  }
  if (e.key === 'Escape') closeLightbox();
});

// ===== INIT =====
updateDots();
updateProgress();

// ===== SECTION 8: ONE LAST QUESTION =====
const noTaunts = [
  "Hehe, try again! 😂",
  "No button-ku enna bayam? 🙈",
  "Athu click aagadhu, Tejuu! 😂",
  "Catch me if you can! 😂",
  "Nope nope nope! 🙈",
  "Ayyo, wrong button! 😂",
  "That button is very shy! 🙈",
  "Nice try though! 😂",
  "It's not gonna happen! 🙈",
];
let noTauntIdx = 0;
let noInitDone = false;
let noDodging = false;

function initNoButton() {
  if (noInitDone) return;
  noInitDone = true;

  const btn   = document.getElementById('noBtn');
  const arena = document.getElementById('qButtonsWrap');

  // Place NO button at initial position (bottom-center of arena)
  placeNoAt(50, 65);

  // Pointer Events covers mouse, touch, stylus — all in one
  // pointerdown fires BEFORE click, so we dodge before tap registers
  btn.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    e.stopPropagation();
    dodgeNo();
  }, { passive: false });

  // Also dodge on pointermove when pointer is close (desktop hover)
  arena.addEventListener('pointermove', (e) => {
    const btnRect   = btn.getBoundingClientRect();
    const proximity = 60; // px — start dodging before finger lands
    const cx = btnRect.left + btnRect.width  / 2;
    const cy = btnRect.top  + btnRect.height / 2;
    const dx = Math.abs(e.clientX - cx);
    const dy = Math.abs(e.clientY - cy);
    if (dx < btnRect.width  / 2 + proximity &&
        dy < btnRect.height / 2 + proximity) {
      dodgeNo();
    }
  }, { passive: true });

  // Block any accidental click / keyboard activation
  btn.addEventListener('click',   (e) => { e.preventDefault(); e.stopPropagation(); }, true);
  btn.addEventListener('keydown', (e) => { e.preventDefault(); }, true);
}

function placeNoAt(pctX, pctY) {
  // pctX / pctY are percentages within the arena
  const btn   = document.getElementById('noBtn');
  const arena = document.getElementById('qButtonsWrap');
  const aw = arena.offsetWidth;
  const ah = arena.offsetHeight;
  const bw = btn.offsetWidth  || 160;
  const bh = btn.offsetHeight || 56;
  const margin = 12;
  const x = Math.min(Math.max(pctX / 100 * aw - bw / 2, margin), aw - bw - margin);
  const y = Math.min(Math.max(pctY / 100 * ah - bh / 2, margin), ah - bh - margin);
  btn.style.left = x + 'px';
  btn.style.top  = y + 'px';
}

function dodgeNo() {
  if (noDodging) return;
  noDodging = true;
  setTimeout(() => { noDodging = false; }, 250);

  const btn   = document.getElementById('noBtn');
  const arena = document.getElementById('qButtonsWrap');
  const aw = arena.offsetWidth;
  const ah = arena.offsetHeight;
  const bw = btn.offsetWidth  || 160;
  const bh = btn.offsetHeight || 56;
  const margin = 12;

  // Current position
  const curX = parseFloat(btn.style.left) || aw / 2 - bw / 2;
  const curY = parseFloat(btn.style.top)  || ah * 0.65 - bh / 2;

  // Pick a new position far from current
  let newX, newY, attempts = 0;
  do {
    newX = margin + Math.random() * (aw - bw - margin * 2);
    newY = margin + Math.random() * (ah - bh - margin * 2);
    attempts++;
  } while (
    attempts < 10 &&
    Math.abs(newX - curX) < aw * 0.25 &&
    Math.abs(newY - curY) < ah * 0.25
  );

  btn.style.left = newX + 'px';
  btn.style.top  = newY + 'px';

  // Show taunt
  const taunt = document.getElementById('noTaunt');
  taunt.textContent = noTaunts[noTauntIdx % noTaunts.length];
  taunt.classList.add('taunt-show');
  noTauntIdx++;
  clearTimeout(taunt._t);
  taunt._t = setTimeout(() => taunt.classList.remove('taunt-show'), 1800);
}

function handleYes() {
  // Reset NO button to static so it doesn't float over celebration
  const noBtn = document.getElementById('noBtn');
  if (noBtn) noBtn.style.display = 'none';

  document.getElementById('questionState').style.display = 'none';
  document.getElementById('yesCelebration').style.display = 'block';
  launchConfetti();
  triggerYesExplosion();
  burstHearts(document.getElementById('yesBtn'), 20);
}

function triggerYesExplosion() {
  const container = document.getElementById('yesExplosion');
  const emojis = ['💗','❤️','🌸','✨','💕','🥹','💫','🌺'];
  for (let i = 0; i < 20; i++) {
    const h = document.createElement('div');
    h.className = 'exp-heart';
    h.textContent = emojis[i % emojis.length];
    const angle = (i / 20) * 360;
    const dist = 70 + Math.random() * 90;
    h.style.setProperty('--tx', Math.cos(angle * Math.PI / 180) * dist + 'px');
    h.style.setProperty('--ty', Math.sin(angle * Math.PI / 180) * dist + 'px');
    h.style.left = '50%';
    h.style.top = '50%';
    h.style.animationDelay = Math.random() * 0.4 + 's';
    h.style.fontSize = (1.2 + Math.random()) + 'rem';
    container.appendChild(h);
  }
}

function launchConfetti() {
  const container = document.getElementById('confettiContainer');
  const colors = ['#f4a7b9','#c9b8e8','#ffcba4','#fff','#e8637a','#7b2d42','#ffd700'];
  for (let i = 0; i < 80; i++) {
    const c = document.createElement('div');
    c.className = 'confetti-piece';
    c.style.left = Math.random() * 100 + 'vw';
    c.style.background = colors[Math.floor(Math.random() * colors.length)];
    c.style.width  = (6 + Math.random() * 8) + 'px';
    c.style.height = (6 + Math.random() * 8) + 'px';
    c.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
    c.style.animationDuration = (2 + Math.random() * 3) + 's';
    c.style.animationDelay = Math.random() * 1.5 + 's';
    container.appendChild(c);
    setTimeout(() => c.remove(), 5000);
  }
}
