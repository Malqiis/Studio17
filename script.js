"use strict";

// Twelve story chapters (English & Bahasa Melayu).
const story = {
  en: [
    ["Two islands off Labuan", "Long ago, two green islands lay close together in the waters off Labuan. The villagers called them Pulau Mayat. Behind the name is the story of two people named Nilam and Anding."],
    ["Nilam and Anding", "Nilam and Anding lived in a village by the sea. They loved talking in a garden near a wooden house. Whenever they met, they shared their dreams of someday making a life together."],
    ["Their families object", "Their families refused to give them their blessing. Nilam and Anding were heartbroken when they learned they could not be together. The garden that once rang with their laughter fell quiet."],
    ["Leaving the village", "At last, Nilam and Anding decided to leave. They took what little they had and followed the sandy path down to the beach. From time to time, they looked back at the home they were leaving."],
    ["Anding’s oath", "Angry and hurt, Anding took Nilam’s hand and swore, “We will never come back to this village!” They did not yet know how hard it would be to forget the place they called home."],
    ["Longing for home", "Years passed, and Nilam and Anding made a new life far away. One evening, they sat outside their house looking out to sea. The sound of the waves reminded them how much they missed their village."],
    ["A storm at sea", "Nilam and Anding finally decided to sail home. From their sampan, they could see the village in the distance. Suddenly, the wind grew fierce. Dark clouds covered the sky, and waves struck their boat."],
    ["Two islands appear", "A huge wave swallowed their sampan. As light broke through the dark clouds, something extraordinary happened. Anding became a large island, and Nilam became a smaller one."],
    ["The sea grows calm", "When the storm passed, the sea grew calm again. The ripples slowly faded. Where the boat was last seen, two islands now lay close together."],
    ["So close to shore", "Nilam and Anding were close to home, but they never reached the beach. The oath spoken in anger had led them to a fate they could never have imagined."],
    ["Rusukan Besar and Rusukan Kecil", "The larger island is known as Pulau Rusukan Besar and the smaller as Pulau Rusukan Kecil. In Labuan folklore, the islands are linked to Anding and Nilam.\n\nLocal stories say that, from above, the islands resemble people lying on their sides. This is how they came to be known as Pulau Mayat."],
    ["A story passed down", "Nilam and Anding’s story reminds us to think before we speak. When you feel angry, pause and give yourself time to calm down. Words are hard to take back once you have spoken them.\n\nPulau Rusukan Besar and Pulau Rusukan Kecil still lie side by side in the waters off Labuan. The story of Nilam and Anding continues to be told from one generation to the next."]
  ],
  ms: [
    ["Dua pulau di perairan Labuan", "Pada zaman dahulu, di perairan Labuan, terdapat dua buah pulau hijau yang terletak berdekatan. Orang kampung menggelarkannya Pulau Mayat. Di sebalik nama itu, tersimpan kisah dua insan bernama Nilam dan Anding."],
    ["Nilam dan Anding", "Di sebuah kampung di tepi laut, tinggallah Nilam dan Anding. Mereka suka berbual di taman berhampiran rumah kayu. Setiap kali bertemu, mereka bercerita tentang impian untuk hidup bersama suatu hari nanti."],
    ["Hubungan yang tidak direstui", "Namun, keluarga mereka tidak merestui hubungan itu. Nilam dan Anding sedih apabila mengetahui mereka tidak dibenarkan bersama. Taman yang selalu dipenuhi gelak tawa mereka kini terasa sunyi."],
    ["Meninggalkan kampung", "Akhirnya, Nilam dan Anding mengambil keputusan untuk meninggalkan kampung. Dengan membawa bekalan seadanya, mereka menyusuri jalan berpasir menuju ke pantai. Sesekali, mereka menoleh ke arah rumah yang bakal ditinggalkan."],
    ["Sumpah Anding", "Dalam marah dan kecewa, Anding menggenggam tangan Nilam lalu bersumpah, “Kami tidak akan kembali ke kampung ini!” Ketika itu, mereka belum tahu betapa sukarnya untuk melupakan tempat yang mereka panggil rumah."],
    ["Rindu kampung halaman", "Bertahun-tahun berlalu. Nilam dan Anding membina kehidupan baharu di tempat orang. Pada suatu petang, mereka duduk di hadapan rumah sambil memandang laut. Bunyi ombak mengingatkan mereka pada kampung halaman yang semakin dirindui."],
    ["Ribut melanda", "Akhirnya, Nilam dan Anding nekad untuk pulang. Dari dalam sampan, mereka mula nampak kampung di kejauhan. Tiba-tiba, angin bertiup kencang. Awan gelap menutup langit dan ombak mula memukul sampan mereka."],
    ["Dua pulau terbentuk", "Ombak besar menelan sampan mereka. Dalam cahaya yang menembusi awan gelap, berlakulah satu keajaiban. Anding bertukar menjadi sebuah pulau besar, manakala Nilam menjadi sebuah pulau yang lebih kecil."],
    ["Laut kembali tenang", "Apabila ribut reda, laut kembali tenang. Riak air perlahan-lahan surut. Di tempat sampan itu kali terakhir kelihatan, kini ada dua buah pulau yang terletak berdekatan."],
    ["Tidak sempat menjejak pantai", "Nilam dan Anding sudah menghampiri kampung halaman, tetapi mereka tidak sempat menjejakkan kaki ke pantai. Sumpah yang pernah dilafazkan ketika marah membawa mereka kepada takdir yang tidak pernah mereka bayangkan."],
    ["Pulau Rusukan Besar dan Kecil", "Pulau yang lebih besar dikenali sebagai Pulau Rusukan Besar, manakala pulau yang lebih kecil dikenali sebagai Pulau Rusukan Kecil. Dalam cerita rakyat Labuan, kedua-dua pulau ini dikaitkan dengan Anding dan Nilam.\n\nMenurut cerita orang tempatan, apabila dilihat dari atas, bentuk pulau-pulau itu dikatakan menyerupai tubuh manusia yang sedang berbaring mengiring. Daripada situlah datangnya gelaran Pulau Mayat."],
    ["Kisah yang terus diceritakan", "Kisah Nilam dan Anding mengingatkan kita supaya berfikir sebelum berkata-kata. Apabila marah, berhenti seketika dan tenangkan diri. Kata-kata yang terucap sukar ditarik balik.\n\nHingga hari ini, Pulau Rusukan Besar dan Pulau Rusukan Kecil masih terletak berdekatan di perairan Labuan. Kisah Nilam dan Anding terus diceritakan daripada satu generasi kepada generasi seterusnya."]
  ]
};

const el = id => document.getElementById(id);
const pad = value => String(value).padStart(2, "0");
const language = el("language");
const textLang = () => (language.value === "ms" ? "ms" : "en");
const say = (en, ms) => (language.value === "ms" ? ms : en);
const pageLabel = number => `${say("Chapter", "Halaman")} ${number}`;

const scenes = story.en.map((_, index) => {
  const number = index + 1;
  return {
    number,
    model: `./assets/models/scene${number}.glb`,
    poster: `./assets/site/page-${pad(number)}.jpg`,
    marker: `./assets/markers/page-${pad(number)}.png`,
    scale: index === 0 ? 0.3 : index === 1 ? 0.2 : 0.005,
    y: index === 0 ? 0.2 : index === 1 ? 0 : -0.4
  };
});

// Theme Toggle
const themeButton = el("themeToggle");
function setTheme(dark, persist = false) {
  const theme = dark ? "dark" : "light";
  document.documentElement.dataset.theme = theme;
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) metaTheme.content = dark ? "#2d1229" : "#0D2E92";
  themeButton.textContent = dark ? "☀" : "☾";
  themeButton.setAttribute("aria-pressed", String(dark));
  themeButton.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
  if (persist) {
    try { localStorage.setItem("pulau-mayat-theme", theme); } catch {}
  }
}
let savedTheme;
try { savedTheme = localStorage.getItem("pulau-mayat-theme"); } catch {}
setTheme(savedTheme ? savedTheme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches);
themeButton.addEventListener("click", () => setTheme(document.documentElement.dataset.theme !== "dark", true));

// Journey Scroll Animation
const journey = document.querySelector(".journey");
if (journey) {
  [...journey.children].forEach((item, index) => item.style.setProperty("--step", index));
  if ("IntersectionObserver" in window) {
    const observeJourney = new IntersectionObserver(entries => {
      if (!entries[0].isIntersecting) return;
      journey.classList.add("in-view");
      observeJourney.disconnect();
    }, { threshold: 0.15 });
    observeJourney.observe(journey);
  } else {
    journey.classList.add("in-view");
  }
}

// Smooth Scroll Parallax for Hero & Ocean Rays
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
if (!reducedMotion) {
  let scrollTicking = false;
  window.addEventListener("scroll", () => {
    if (scrollTicking) return;
    scrollTicking = true;
    requestAnimationFrame(() => {
      document.documentElement.style.setProperty("--scroll-y", `${Math.min(window.scrollY, 900)}px`);
      scrollTicking = false;
    });
  }, { passive: true });
}

// Digital Storybook & Narration
let bookPage = 0;
let currentAudio;
let voiceRequest = 0;
const bookArt = el("bookArt");
const pageImage = el("pageImage");
const markerDialog = el("markerDialog");

const pageButtons = scenes.map(({ number }, index) => {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = number;
  button.setAttribute("aria-label", `Chapter ${number}`);
  button.addEventListener("click", () => selectPage(index));
  el("pageJumpGrid").append(button);
  return button;
});

function renderBook() {
  const activeLang = textLang();
  const [title, copy] = story[activeLang][bookPage];
  const scene = scenes[bookPage];
  el("pageTitle").textContent = title;
  el("pageTitle").lang = activeLang;
  el("pageText").textContent = copy;
  el("pageText").lang = activeLang;
  el("pageCount").textContent = `${scene.number} / ${scenes.length}`;
  if (pageImage.getAttribute("src") !== scene.poster) pageImage.src = scene.poster;
  pageImage.alt = `${pageLabel(scene.number)} · ${title}`;
  el("prevPage").disabled = bookPage === 0;
  el("nextPage").disabled = bookPage === scenes.length - 1;
  el("bookEnding").hidden = bookPage !== scenes.length - 1;
  pageButtons.forEach((button, index) => {
    if (index === bookPage) button.setAttribute("aria-current", "page");
    else button.removeAttribute("aria-current");
  });
}

function selectPage(index, detected = false) {
  if (!scenes[index] || index === bookPage) return;
  if (!detected) stopVoice();
  bookArt.dataset.direction = index < bookPage ? "back" : "forward";
  bookPage = index;
  bookArt.classList.remove("turn");
  renderBook();
  if (!detected) requestAnimationFrame(() => requestAnimationFrame(() => bookArt.classList.add("turn")));
}

function stopVoice() {
  voiceRequest++;
  if (currentAudio) {
    currentAudio.pause();
    currentAudio = null;
  }
  el("voiceStatus").textContent = "";
}

function narrationCandidates(index, lang) {
  const number = index + 1;
  const p = pad(number);
  const folder = { ms: "vo_bm", en: "vo_en", kdy: "kedayan" }[lang];
  const primary = lang === "en" ? `p${p}-en-vo.mp3` : `p${p}-vo.mp3`;
  const names = [primary, `page${number}-${lang}.mp3`];
  if (lang === "kdy") names.push(`p${p}-kdy-vo.mp3`);
  return names.map(name => `./assets/audio/${folder}/${name}`);
}

async function playPageVoice(index = bookPage) {
  if (!scenes[index]) return;
  stopVoice();
  const request = voiceRequest;
  const lang = language.value;
  const recordings = index < 10 || lang === "kdy" ? [index] : index === 10 ? [10, 11] : [12, 13];
  for (const recording of recordings) {
    if (request !== voiceRequest) return;
    let played = false;
    for (const path of narrationCandidates(recording, lang)) {
      if (request !== voiceRequest) return;
      const audio = new Audio(path);
      currentAudio = audio;
      let complete;
      const finished = new Promise(resolve => { complete = resolve; });
      audio.addEventListener("ended", () => complete(), { once: true });
      audio.addEventListener("error", () => complete(), { once: true });
      audio.addEventListener("pause", () => complete(), { once: true });
      try {
        await audio.play();
        if (request !== voiceRequest) return;
        el("voiceStatus").textContent = `Narrating · ${pageLabel(index + 1)}`;
        await finished;
        played = true;
        break;
      } catch (error) {
        if (request !== voiceRequest) return;
        if (error.name === "NotAllowedError") {
          el("voiceStatus").textContent = "Tap 'Hear The Tale' or 'Replay Narration' to start audio.";
          return;
        }
      }
    }
    if (!played && request === voiceRequest) {
      el("voiceStatus").textContent = "Narration audio for this chapter and language is unavailable.";
      return;
    }
  }
  if (request === voiceRequest) el("voiceStatus").textContent = "";
}

function showMarker(index = bookPage) {
  const scene = scenes[index];
  const image = el("fullMarker");
  el("markerTitle").textContent = `AR Marker · Chapter ${pad(scene.number)}`;
  image.alt = `AR Marker for chapter ${scene.number}`;
  image.src = scene.marker;
  if (!markerDialog.open) markerDialog.showModal();
}

markerDialog.addEventListener("close", () => el("fullMarker").removeAttribute("src"));
el("openMarker").addEventListener("click", () => showMarker());
const openCurrentMarkerBtn = el("openCurrentMarkerBtn");
if (openCurrentMarkerBtn) openCurrentMarkerBtn.addEventListener("click", () => showMarker());
el("prevPage").addEventListener("click", () => selectPage(bookPage - 1));
el("nextPage").addEventListener("click", () => selectPage(bookPage + 1));
el("playVoiceBtn").addEventListener("click", () => playPageVoice());
el("stopVoiceBtn").addEventListener("click", stopVoice);
language.addEventListener("change", () => { stopVoice(); renderBook(); });

// Touch Swipe for Storybook
let finger;
bookArt.addEventListener("touchstart", event => {
  finger = event.touches.length === 1 ? event.touches[0] : null;
}, { passive: true });
bookArt.addEventListener("touchend", event => {
  if (!finger || !event.changedTouches.length) return;
  const touch = event.changedTouches[0];
  const dx = touch.clientX - finger.clientX;
  const dy = touch.clientY - finger.clientY;
  if (Math.abs(dx) > 46 && Math.abs(dx) > Math.abs(dy) * 1.4) {
    selectPage(bookPage + (dx < 0 ? 1 : -1));
  }
  finger = null;
}, { passive: true });
bookArt.addEventListener("touchcancel", () => { finger = null; }, { passive: true });
renderBook();

// Interactive 3-Card Carousel (12 Scenes)
const sceneDescriptions = [
  "Two emerald islands resting side by side keep alive an ancient whisper across Labuan's waters.",
  "Beneath coastal palms, Nilam and Anding share quiet dreams of a life bound together.",
  "Disapproval falls over their love, turning a garden of laughter into heavy silence.",
  "With heavy hearts and modest provisions, they follow the sandy shore away from home.",
  "In sorrow and pride, Anding swears an oath that fate will never let them undo.",
  "Years later across distant waters, the rhythm of the waves awakens a deep longing for home.",
  "As familiar shores appear on the horizon, dark clouds gather and a fierce tempest strikes.",
  "Amid lightning and surging waves, a sea miracle transforms Anding and Nilam into two islands.",
  "When the storm subsides, calm waters reveal two islands where their sampan vanished.",
  "So close to the beach they yearned for, yet bound forever by an oath spoken in anger.",
  "Pulau Rusukan Besar and Pulau Rusukan Kecil lie together — known in legend as Pulau Mayat.",
  "A timeless reminder to pause before speaking in anger, passed from storyteller to storyteller."
];

let carouselGroup = 0;
const CARDS_PER_GROUP = 3;
const totalGroups = Math.ceil(scenes.length / CARDS_PER_GROUP);
const arCardsContainer = el("arCards");
const carouselDotsContainer = el("carouselDots");

const dotButtons = Array.from({ length: totalGroups }, (_, groupIndex) => {
  const dot = document.createElement("button");
  dot.type = "button";
  dot.setAttribute("role", "tab");
  dot.setAttribute("aria-label", `Chapters ${groupIndex * 3 + 1} to ${groupIndex * 3 + 3}`);
  dot.addEventListener("click", () => {
    carouselGroup = groupIndex;
    renderCarousel();
  });
  carouselDotsContainer.append(dot);
  return dot;
});

function renderCarousel() {
  const start = carouselGroup * CARDS_PER_GROUP;
  const groupScenes = scenes.slice(start, start + CARDS_PER_GROUP);

  arCardsContainer.style.opacity = "0.4";
  requestAnimationFrame(() => {
    arCardsContainer.replaceChildren(...groupScenes.map((scene, idx) => {
      const index = scene.number - 1;
      const card = document.createElement("article");
      card.className = `scene-card${idx === 1 ? " featured" : ""}`;
      card.style.animationDelay = `${idx * 65}ms`;

      const badge = document.createElement("span");
      badge.className = "scene-badge";
      badge.textContent = pad(scene.number);

      const image = new Image();
      image.src = scene.poster;
      image.loading = "lazy";
      image.decoding = "async";
      image.width = 400;
      image.height = 250;
      image.alt = story.en[index][0];

      const heading = document.createElement("h4");
      heading.textContent = story.en[index][0];

      const summary = document.createElement("p");
      summary.textContent = sceneDescriptions[index];

      const markerBtn = document.createElement("button");
      markerBtn.type = "button";
      markerBtn.className = "button bare";
      markerBtn.textContent = "🔍 View Marker In Full";
      markerBtn.addEventListener("click", () => showMarker(index));

      const scanBtn = document.createElement("a");
      scanBtn.className = "button main-button";
      scanBtn.href = "#ar";
      scanBtn.dataset.scan = "";
      scanBtn.textContent = "📱 Experience This Scene";
      scanBtn.addEventListener("click", () => {
        selectPage(index);
        if (!pending && !session) startCamera();
      });

      const controls = document.createElement("div");
      controls.className = "voice-bar";
      controls.append(markerBtn, scanBtn);

      card.append(badge, image, heading, summary, controls);
      return card;
    }));
    arCardsContainer.style.opacity = "1";
  });

  dotButtons.forEach((dot, idx) => {
    dot.setAttribute("aria-selected", String(idx === carouselGroup));
  });
}

el("carouselPrev").addEventListener("click", () => {
  carouselGroup = (carouselGroup - 1 + totalGroups) % totalGroups;
  renderCarousel();
});
el("carouselNext").addEventListener("click", () => {
  carouselGroup = (carouselGroup + 1) % totalGroups;
  renderCarousel();
});
renderCarousel();

// Character Portrait Motion Preview
const characterMoves = {
  nilam: [
    ["gesture-wave", "Nilam gazes toward the horizon"],
    ["gesture-story", "Nilam recalls the coastal garden"]
  ],
  anding: [
    ["gesture-greet", "Anding stands resolute by the shore"],
    ["gesture-point", "Anding looks across the Labuan waters"]
  ]
};
for (const card of document.querySelectorAll("[data-character]")) {
  const image = card.querySelector("img");
  const status = card.querySelector(".model-status");
  const moves = characterMoves[card.dataset.character];
  let index = 0;
  let clear;
  card.querySelector("button").addEventListener("click", () => {
    const [motion, label] = moves[index];
    index = (index + 1) % moves.length;
    clearTimeout(clear);
    image.className = "";
    status.textContent = label;
    requestAnimationFrame(() => requestAnimationFrame(() => { image.className = motion; }));
    clear = setTimeout(() => { image.className = ""; }, 850);
  });
}

// AR Viewport Fullscreen
const expand = el("expandAR");
function setExpanded(open) {
  el("arPreview").classList.toggle("expanded", open);
  expand.setAttribute("aria-pressed", String(open));
  expand.setAttribute("aria-label", open ? "Exit fullscreen AR" : "Expand AR viewport");
  expand.textContent = open ? "×" : "⛶";
}
expand.addEventListener("click", () => setExpanded(expand.getAttribute("aria-pressed") !== "true"));
document.addEventListener("keydown", event => { if (event.key === "Escape") setExpanded(false); });
const cameraHelpLink = document.querySelector('a[href="#camera-help"]');
if (cameraHelpLink) {
  cameraHelpLink.addEventListener("click", () => {
    el("camera-help").open = true;
  });
}

// The Legend Challenge (10-Question Quiz)
const questions = [
  ["Where does the legend of Pulau Mayat take place?", ["In the waters off Labuan", "Along the Rajang River", "At the foot of Mount Kinabalu", "In Brunei Bay"], 0],
  ["Who are the two central souls in this legend?", ["Nilam and Gombunan", "Nilam and Anding", "Anding and Tamasin", "Nilam and Awang Usop"], 1],
  ["Where did Nilam and Anding often meet to share their dreams?", ["On a wooden jetty", "Out at open sea", "In a garden near a wooden house", "Atop a coastal hill"], 2],
  ["Why did Nilam and Anding leave their village?", ["To buy a new sampan", "Because the village was abandoned", "To join distant fishermen", "Their families refused to bless their union"], 3],
  ["What oath did Anding swear when leaving the village?", ["That they would never return to the village", "That he would return before nightfall", "That he would never sail again", "That they would never leave the shore"], 0],
  ["What reminded Nilam and Anding of home years later?", ["The beat of distant drums", "The sound of ocean waves", "Rolling thunder", "Birdsong in the trees"], 1],
  ["What happened as their sampan neared their homeland?", ["They docked safely at the jetty", "Villagers welcomed them ashore", "A fierce storm engulfed the sea", "The wind ceased and the sea froze"], 2],
  ["Which island is linked to Anding in Labuan folklore?", ["Pulau Papan", "Pulau Rusukan Kecil", "Pulau Kuraman", "Pulau Rusukan Besar"], 3],
  ["Which island is linked to Nilam in Labuan folklore?", ["Pulau Rusukan Kecil", "Pulau Kuraman", "Pulau Papan", "Pulau Rusukan Besar"], 0],
  ["What timeless lesson is carried by the legend of Pulau Mayat?", ["Never travel across the sea", "Pause and think before speaking in anger", "Keep all troubles to yourself", "Always act immediately on impulse"], 1]
];

const tiers = [
  {
    name: "Story Explorer",
    level: "Bronze Tier",
    color: "#855026",
    message: "Every legend begins with curiosity.\nThe story has revealed itself, but many secrets still await discovery.\nReturn to the pages of the story and continue your journey."
  },
  {
    name: "Legend Guardian",
    level: "Silver Tier",
    color: "#3e647d",
    message: "You have walked far into the legend and uncovered many of its truths.\nYet some mysteries remain hidden beneath the waves."
  },
  {
    name: "Legend Master",
    level: "Gold Tier",
    color: "#8b5a12",
    message: "Outstanding.\nYou stand among the true keepers of the tale.\nThe legend of Pulau Mayat now lives within your memory, ready to be shared with others."
  }
];
const selectTier = score => tiers[score <= 4 ? 0 : score <= 8 ? 1 : 2];

let quiz;
let ticker;
let certificate;

function startQuiz() {
  quiz = {
    index: 0,
    answers: Array(questions.length).fill(undefined),
    untimed: el("untimed").checked,
    remaining: Array(questions.length).fill(20000),
    deadline: 0
  };
  clearInterval(ticker);
  certificate = null;
  el("quizIntro").hidden = true;
  el("quizResult").hidden = true;
  el("quizPlay").hidden = false;
  el("certificate").hidden = true;
  el("certificateForm").reset();
  renderQuiz();
  el("questionText").focus({ preventScroll: true });
}

function saveTime() {
  if (quiz.deadline) quiz.remaining[quiz.index] = Math.max(0, quiz.deadline - performance.now());
  quiz.deadline = 0;
  clearInterval(ticker);
}

function answerQuestion(answer) {
  const { index } = quiz;
  if (quiz.answers[index] !== undefined) return;
  if (quiz.deadline && performance.now() >= quiz.deadline) answer = null;
  saveTime();
  quiz.answers[index] = answer;
  renderQuiz();
  el("nextQuestion").focus({ preventScroll: true });
}

function renderQuiz() {
  const { index, answers } = quiz;
  const [question, options, correct] = questions[index];
  const answer = answers[index];
  const answered = answer !== undefined;
  el("questionCount").textContent = `Trial ${index + 1} of ${questions.length}`;
  el("quizProgress").value = index + 1;
  el("questionText").textContent = question;
  el("quizFeedback").textContent = !answered
    ? ""
    : answer === correct
      ? "True! You have remembered well."
      : `${answer === null ? "Time has passed." : "Not quite."} The truth is: ${options[correct]}.`;
  el("prevQuestion").disabled = index === 0;
  el("nextQuestion").disabled = !answered;
  el("nextQuestion").textContent = index === questions.length - 1 ? "Reveal Outcome" : "Next Trial →";
  el("quizOptions").replaceChildren(...options.map((option, optionIndex) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "button bare";
    button.textContent = option;
    button.disabled = answered;
    if (answered && optionIndex === correct) button.dataset.answer = "correct";
    else if (answer === optionIndex) button.dataset.answer = "incorrect";
    button.addEventListener("click", () => answerQuestion(optionIndex));
    return button;
  }));
  el("quizTimer").textContent = quiz.untimed
    ? "Untimed Exploration"
    : `${Math.ceil(quiz.remaining[index] / 1000)}s remaining`;
  if (!answered && !quiz.untimed) {
    quiz.deadline = performance.now() + quiz.remaining[index];
    ticker = setInterval(() => {
      const remaining = Math.max(0, quiz.deadline - performance.now());
      el("quizTimer").textContent = `${Math.ceil(remaining / 1000)}s remaining`;
      if (!remaining) answerQuestion(null);
    }, 200);
  }
}

function moveQuestion(change) {
  if (quiz.deadline && performance.now() >= quiz.deadline) answerQuestion(null);
  saveTime();
  quiz.index += change;
  renderQuiz();
  el("questionText").focus({ preventScroll: true });
}

function finishQuiz() {
  saveTime();
  const score = quiz.answers.reduce((total, answer, index) => total + Number(answer === questions[index][2]), 0);
  const tier = selectTier(score);
  quiz.result = {
    score,
    tier,
    date: new Intl.DateTimeFormat("en-MY", { dateStyle: "long" }).format(new Date())
  };
  el("quizPlay").hidden = true;
  el("quizResult").hidden = false;
  el("scoreBadge").textContent = `${tier.level} · ${score} / ${questions.length}`;
  el("scoreTitle").textContent = tier.name;
  el("scoreText").textContent = tier.message;
  el("scoreTitle").focus({ preventScroll: true });
}

el("startQuiz").addEventListener("click", startQuiz);
el("restartQuiz").addEventListener("click", () => {
  el("quizResult").hidden = true;
  el("quizIntro").hidden = false;
  el("startQuiz").focus();
});
el("prevQuestion").addEventListener("click", () => moveQuestion(-1));
el("nextQuestion").addEventListener("click", () => (quiz.index === questions.length - 1 ? finishQuiz() : moveQuestion(1)));

// On-Device Certificate Generation (PNG & PDF)
el("certificateForm").addEventListener("submit", event => {
  event.preventDefault();
  const field = el("personName");
  const name = field.value.trim();
  if (!name) {
    field.setCustomValidity("Please enter your name for the certificate.");
    field.reportValidity();
    return;
  }
  certificate = { name, ...quiz.result };
  el("certificateName").textContent = name;
  el("certificateDetails").textContent = `${certificate.tier.name} (${certificate.tier.level}) · ${certificate.score}/10 · ${certificate.date}`;
  el("certificateStatus").textContent = "";
  el("certificate").hidden = false;
});
el("personName").addEventListener("input", event => event.target.setCustomValidity(""));

function certificateCanvas(data) {
  const canvas = document.createElement("canvas");
  canvas.width = 1440;
  canvas.height = 1018;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#fff9ec";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.lineWidth = 12;
  ctx.strokeStyle = "#1e80a0";
  ctx.strokeRect(38, 38, 1364, 942);
  ctx.lineWidth = 3;
  ctx.strokeStyle = data.tier.color;
  ctx.strokeRect(64, 64, 1312, 890);

  for (const y of [118, 898]) {
    ctx.beginPath();
    ctx.moveTo(165, y);
    for (let x = 165; x < 1275; x += 42) ctx.quadraticCurveTo(x + 21, y + 13, x + 42, y);
    ctx.stroke();
  }

  ctx.textAlign = "center";
  ctx.fillStyle = "#0d2e92";
  ctx.font = "700 24px sans-serif";
  ctx.fillText("KISAH PULAU MAYAT LABUAN · KEEPER OF THE LEGEND", 720, 195);

  ctx.font = "700 68px serif";
  ctx.fillText("Certificate of Folklore Mastery", 720, 295);

  ctx.fillStyle = "#3e5578";
  ctx.font = "26px sans-serif";
  ctx.fillText("Presented in recognition of outstanding achievement in exploring and understanding the legend of Pulau Mayat.", 720, 365, 1180);

  ctx.fillStyle = "#102a54";
  ctx.font = "700 72px serif";
  ctx.fillText(data.name, 720, 475, 1140);

  ctx.fillStyle = data.tier.color;
  ctx.font = "700 44px serif";
  ctx.fillText(`${data.tier.name} · ${data.tier.level}`, 720, 575);

  ctx.fillStyle = "#102a54";
  ctx.font = "28px sans-serif";
  ctx.fillText(`Score: ${data.score} / 10  ·  ${data.date}`, 720, 635);

  ctx.fillStyle = "#3e5578";
  ctx.font = "italic 24px serif";
  ctx.fillText("May this certificate stand as a reminder that stories endure when they are remembered and shared.", 720, 725, 1160);

  ctx.fillStyle = "#0d2e92";
  ctx.font = "700 22px sans-serif";
  ctx.fillText("GROUP 17 · IT32603 AUGMENTED REALITY · UMSKAL", 720, 845);
  return canvas;
}

const canvasBlob = (canvas, type) => new Promise((resolve, reject) => {
  canvas.toBlob(blob => (blob ? resolve(blob) : reject(new Error("Canvas export failed"))), type, 0.94);
});

async function certificatePDF(canvas) {
  const jpeg = new Uint8Array(await (await canvasBlob(canvas, "image/jpeg")).arrayBuffer());
  const encoder = new TextEncoder();
  const chunks = [];
  const offsets = [0];
  let size = 0;
  const write = value => {
    const bytes = typeof value === "string" ? encoder.encode(value) : value;
    size += bytes.length;
    chunks.push(bytes);
  };
  const object = (number, value) => {
    offsets[number] = size;
    write(`${number} 0 obj\n`);
    for (const segment of Array.isArray(value) ? value : [value]) write(segment);
    write("\nendobj\n");
  };
  write("%PDF-1.4\n");
  object(1, "<< /Type /Catalog /Pages 2 0 R >>");
  object(2, "<< /Type /Pages /Kids [3 0 R] /Count 1 >>");
  object(3, "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 842 595] /Resources << /XObject << /Cert 4 0 R >> >> /Contents 5 0 R >>");
  object(4, [
    `<< /Type /XObject /Subtype /Image /Width ${canvas.width} /Height ${canvas.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpeg.length} >>\nstream\n`,
    jpeg,
    "\nendstream"
  ]);
  const draw = "q\n842 0 0 595 0 0 cm\n/Cert Do\nQ\n";
  object(5, `<< /Length ${draw.length} >>\nstream\n${draw}endstream`);
  const xref = size;
  write("xref\n0 6\n0000000000 65535 f \n");
  for (const offset of offsets.slice(1)) write(`${String(offset).padStart(10, "0")} 00000 n \n`);
  write(`trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`);
  return new Blob(chunks, { type: "application/pdf" });
}

function download(blob, extension) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `Certificate-Pulau-Mayat.${extension}`;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 10000);
}

async function exportCertificate(extension) {
  try {
    const canvas = certificateCanvas(certificate);
    download(extension === "pdf" ? await certificatePDF(canvas) : await canvasBlob(canvas, "image/png"), extension);
  } catch {
    el("certificateStatus").textContent = "Certificate download failed. Please try again.";
  }
}

el("downloadPNG").addEventListener("click", () => exportCertificate("png"));
el("downloadPDF").addEventListener("click", () => exportCertificate("pdf"));
el("shareResult").addEventListener("click", async () => {
  const text = `I earned the rank of ${certificate.tier.name} (${certificate.score}/10) in The Legend Challenge: Kisah Pulau Mayat Labuan!`;
  try {
    if (navigator.share) await navigator.share({ title: "Kisah Pulau Mayat Labuan", text });
    else if (navigator.clipboard) {
      await navigator.clipboard.writeText(text);
      el("certificateStatus").textContent = "Achievement summary copied to clipboard.";
    } else el("certificateStatus").textContent = text;
  } catch (error) {
    if (error.name !== "AbortError") el("certificateStatus").textContent = text;
  }
});

// On-Demand MindAR + Three.js Scanner
const testScene = scenes[0];
const container = document.getElementById("ar-container");
const previewBox = el("arPreview");
const vfStateLabel = el("vfStateLabel");
const button = document.getElementById("cameraButton");
const replay = document.getElementById("replayDetectedVoice");
const overlay = document.getElementById("arOverlayText");
const status = document.getElementById("cameraStatus");
const clipStatus = document.getElementById("clip-name");
let session;
let pending = false;

function setCameraCopy(state = session) {
  button.textContent = state ? "⏹ End AR Session" : "🚀 Awaken The Legend";
  if (previewBox) previewBox.classList.toggle("is-live", Boolean(state));
  if (vfStateLabel) vfStateLabel.textContent = state ? "CAMERA LIVE · SCANNING" : "CAMERA OFF";
  if (!state) {
    overlay.textContent = "Camera standing by. Tap \"Awaken The Legend\" and frame a story page.";
    return;
  }
  const active = state.active;
  if (!active) {
    overlay.textContent = "Point your camera at the Chapter 1 marker.";
    status.textContent = "";
  } else {
    status.textContent = `Tracking · ${pageLabel(active.config.number)}`;
    overlay.textContent = active.failed
      ? "Marker detected, but the 3D scene could not load."
      : active.pivot
        ? "Tap model to switch animation · Drag to rotate · Pinch to zoom"
        : "Summoning 3D scene…";
  }
}

function prepareModel(state, item, loadGLTF) {
  item.promise ??= (async () => {
    const gltf = await loadGLTF(item.config.model);
    if (state.closed || state.active !== item) {
      disposeModel(gltf.scene);
      item.promise = null;
      return;
    }
    for (const other of state.items) {
      if (other !== item && other.pivot) releaseScene(other);
    }
    const { THREE } = state;
    const placement = new THREE.Group();
    placement.position.y = item.config.y;
    const pivot = new THREE.Group();
    placement.add(pivot);
    pivot.add(gltf.scene);
    gltf.scene.scale.setScalar(item.config.scale);
    item.anchor.group.add(placement);
    item.placement = placement;
    item.pivot = pivot;
    item.clips = gltf.animations ?? [];
    if (item.clips.length) {
      item.mixer = new THREE.AnimationMixer(gltf.scene);
      item.currentClip = 0;
      item.action = item.mixer.clipAction(item.clips[0]).play();
    }
  })().catch(error => {
    console.error("WebAR model:", item.config.number, error);
    item.promise = null;
    item.failed = true;
  });
  return item.promise;
}

function cycleClip(item) {
  if (!item?.mixer || item.clips.length < 2) return;
  const index = (item.currentClip + 1) % item.clips.length;
  const clip = item.clips[index];
  const next = item.mixer.clipAction(clip).reset().setEffectiveTimeScale(1).setEffectiveWeight(1);
  item.action.fadeOut(0.3);
  next.fadeIn(0.3).play();
  item.action = next;
  item.currentClip = index;
  clipStatus.textContent = `${pageLabel(item.config.number)} · ${clip.name || `Animation ${index + 1}`}`;
}

function bindTouch(state) {
  const { THREE, engine } = state;
  const canvas = engine.renderer.domElement;
  const pointers = new Map();
  const ray = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  const distance = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
  const point = event => ({ x: event.clientX, y: event.clientY });
  let moved = false;
  let initial;
  let itemAtStart;
  const zoom = (item, ratio) => item.pivot.scale.setScalar(Math.max(0.65, Math.min(1.8, item.pivot.scale.x * ratio)));

  canvas.addEventListener("pointerdown", event => {
    if (event.button !== 0) return;
    const position = point(event);
    if (!pointers.size) {
      moved = false;
      initial = position;
      itemAtStart = state.active;
    }
    pointers.set(event.pointerId, position);
    canvas.setPointerCapture(event.pointerId);
    if (pointers.size > 1) moved = true;
  });

  canvas.addEventListener("pointermove", event => {
    const previous = pointers.get(event.pointerId);
    if (!previous) return;
    const item = state.active;
    const next = point(event);
    const before = [...pointers.values()];
    pointers.set(event.pointerId, next);
    if (item !== itemAtStart || !item?.pivot) return;
    if (pointers.size > 1) {
      const prior = distance(...before);
      const latest = distance(...pointers.values());
      if (prior > 0 && latest > 0) zoom(item, latest / prior);
    } else {
      if (distance(initial, next) > 7) moved = true;
      if (moved) item.pivot.rotation.z += (next.x - previous.x) * 0.012;
    }
  });

  function finish(event) {
    if (!pointers.delete(event.pointerId)) return;
    const item = state.active;
    if (
      event.type !== "pointerup" ||
      moved ||
      pointers.size ||
      item !== itemAtStart ||
      !item?.pivot ||
      distance(initial, point(event)) > 7
    ) return;
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    ndc.set((2 * (event.clientX - rect.left)) / rect.width - 1, 1 - (2 * (event.clientY - rect.top)) / rect.height);
    item.pivot.updateWorldMatrix(true, true);
    engine.camera.updateMatrixWorld();
    ray.setFromCamera(ndc, engine.camera);
    if (ray.intersectObject(item.pivot, true).some(({ object }) => object.visible)) cycleClip(item);
  }

  for (const type of ["pointerup", "pointercancel", "lostpointercapture"]) canvas.addEventListener(type, finish);
  canvas.addEventListener("wheel", event => {
    if (!state.active?.pivot) return;
    event.preventDefault();
    zoom(state.active, Math.exp(-Math.max(-100, Math.min(100, event.deltaY)) * 0.003));
  }, { passive: false });
}

function disposeModel(root) {
  const materials = new Set();
  const textures = new Set();
  root.traverse(object => {
    if (!object.isMesh) return;
    object.geometry.dispose();
    for (const material of Array.isArray(object.material) ? object.material : [object.material]) {
      materials.add(material);
      for (const value of Object.values(material)) if (value?.isTexture) textures.add(value);
    }
  });
  for (const texture of textures) texture.dispose();
  for (const material of materials) material.dispose();
}

function releaseScene(item) {
  item.mixer?.stopAllAction();
  if (item.pivot) disposeModel(item.pivot);
  item.placement?.removeFromParent();
  item.placement = item.pivot = item.mixer = item.action = item.promise = null;
}

function closeCamera(state) {
  state.closed = true;
  state.observer?.disconnect();
  state.engine.renderer.setAnimationLoop(null);
  try { state.engine.stop(); } catch {}
  state.engine.video?.srcObject?.getTracks().forEach(track => track.stop());
  for (const item of state.items) releaseScene(item);
  state.decoder.dispose();
  state.engine.renderer.dispose();
  session = null;
  container.replaceChildren();
  replay.disabled = true;
  status.textContent = "";
  clipStatus.textContent = "";
  stopVoice();
  setCameraCopy();
}

async function startCamera() {
  if (!navigator.mediaDevices?.getUserMedia) {
    status.textContent = "Open this site over HTTPS to grant camera access.";
    if (vfStateLabel) vfStateLabel.textContent = "HTTPS REQUIRED";
    return;
  }
  pending = true;
  button.disabled = true;
  overlay.textContent = "Awakening AR camera…";
  let state;
  let targetUrl;
  try {
    const [THREE, { MindARThree }, { GLTFLoader }, { DRACOLoader }, markers] = await Promise.all([
      import("three"),
      import("./assets/ar/mindar-image-three.prod.js"),
      import("./assets/ar/loaders/GLTFLoader.js"),
      import("./assets/ar/loaders/DRACOLoader.js"),
      fetch("./assets/targets/targets.mind").then(response => {
        if (!response.ok || response.headers.get("Content-Type")?.includes("text/html")) {
          throw new Error("targets.mind is unavailable");
        }
        return response.blob();
      })
    ]);
    targetUrl = URL.createObjectURL(markers);
    const decoder = new DRACOLoader().setDecoderPath("./assets/ar/draco/").setWorkerLimit(1);
    const modelLoader = new GLTFLoader().setDRACOLoader(decoder);
    const loadGLTF = path => modelLoader.loadAsync(path);
    const engine = new MindARThree({
      container,
      imageTargetSrc: targetUrl,
      maxTrack: 1,
      uiLoading: "no",
      uiScanning: "no",
      uiError: "no"
    });
    state = { engine, THREE, decoder, items: [], active: null, lastVoicePage: null, closed: false };
    session = state;
    const { renderer, scene, camera } = engine;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.3));
    if (engine.cssRenderer) engine.cssRenderer.domElement.style.pointerEvents = "none";

    const directional = new THREE.DirectionalLight(0xffffff, 0.85);
    directional.position.set(1, 2, 3);
    scene.add(new THREE.HemisphereLight(0xffffff, 0xbbbbff, 1.15), directional);

    for (const [index, config] of [testScene].entries()) {
      const anchor = engine.addAnchor(index);
      const item = { anchor, config };
      state.items.push(item);
      anchor.onTargetFound = () => {
        if (state.closed) return;
        state.active = item;
        item.failed = false;
        replay.disabled = false;
        clipStatus.textContent = "";
        setCameraCopy(state);
        selectPage(index, true);
        if (state.lastVoicePage !== index) {
          state.lastVoicePage = index;
          playPageVoice(index);
        }
        prepareModel(state, item, loadGLTF).then(() => {
          if (!state.closed && state.active === item) setCameraCopy(state);
        });
      };
      anchor.onTargetLost = () => {
        if (state.closed || state.active !== item) return;
        state.active = null;
        replay.disabled = true;
        clipStatus.textContent = "";
        setCameraCopy(state);
      };
    }

    bindTouch(state);
    await engine.start();
    if (state.closed) {
      try { engine.stop(); } catch {}
      return;
    }
    state.observer = new ResizeObserver(() => {
      if (container.clientWidth && container.clientHeight) engine.resize?.();
    });
    state.observer.observe(container);
    setCameraCopy(state);

    const clock = new THREE.Clock();
    renderer.setAnimationLoop(() => {
      state.active?.mixer?.update(Math.min(clock.getDelta(), 0.08));
      renderer.render(scene, camera);
    });
  } catch (error) {
    if (state && !state.closed) closeCamera(state);
    console.error("WebAR camera:", error);
    if (vfStateLabel) vfStateLabel.textContent = "CAMERA BLOCKED";
    status.textContent = "Camera permission blocked or targets.mind unavailable. Allow camera access in your browser settings, then retry.";
    overlay.textContent = status.textContent;
  } finally {
    if (targetUrl) URL.revokeObjectURL(targetUrl);
    pending = false;
    button.disabled = false;
  }
}

setCameraCopy();

button.addEventListener("click", () => {
  if (pending) return;
  if (session) closeCamera(session);
  else startCamera();
});
replay.addEventListener("click", () => {
  if (session?.active) playPageVoice(session.active.config.number - 1);
});
language.addEventListener("change", () => {
  setCameraCopy();
  if (session) session.lastVoicePage = null;
});
window.addEventListener("pagehide", () => { if (session && !pending) closeCamera(session); });

for (const shortcut of document.querySelectorAll("[data-scan]")) {
  shortcut.addEventListener("click", () => {
    if (!pending && !session) startCamera();
  });
}
