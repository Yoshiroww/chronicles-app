function togglePassword(inputId, btnEl) {
  const input = document.getElementById(inputId);
  if (!input) return;
  const show = input.type === 'password';
  input.type = show ? 'text' : 'password';
  btnEl.textContent = show ? '🙈' : '👁';
  btnEl.setAttribute('aria-label', show ? 'Hide password' : 'Show password');
}
const INITIAL_URL = window.location.href;
let isRecoverySession = INITIAL_URL.includes('type=recovery') || INITIAL_URL.includes('code=');

const SUPABASE_URL = "https://symbnaaymfzdwvaxopyp.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_a7YhgOYhCHceyliC0azVWg_6Jo8WOei";
const sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

function openRecoveryUI() {
  isRecoverySession = true;
  const modal = document.getElementById('modal-reset-password');
  if (modal) modal.classList.remove('hidden');

  const currentPwInput = document.querySelector('input[placeholder*="current password" i]');
  if (currentPwInput) {
    currentPwInput.removeAttribute('required');
    currentPwInput.placeholder = 'Not required (Password Recovery active)';
  }
}

sb.auth.onAuthStateChange((event, session) => {
  if (event === 'PASSWORD_RECOVERY') {
    openRecoveryUI();
  }
});

if (isRecoverySession) {
  window.addEventListener('DOMContentLoaded', () => setTimeout(openRecoveryUI, 200));
  setTimeout(openRecoveryUI, 400);
}

let supabaseUser = null;
async function saveCloudProgress(playerState) {
  if (!supabaseUser) return;
  const { error } = await sb.from("user_progress").upsert({
    user_id: supabaseUser.id,
    data: playerState,
    updated_at: new Date().toISOString()
  });
  if (error) console.error("Cloud save failed:", error.message);
}

async function loadCloudProgress() {
  if (!supabaseUser) return null;
  const { data, error } = await sb
    .from("user_progress")
    .select("data")
    .eq("user_id", supabaseUser.id)
    .maybeSingle();

  if (error) {
    console.error("Cloud load failed:", error.message);
    return null;
  }
  return data?.data || null;
}
const STORAGE_KEYS = {
  ACCOUNTS: 'chronicles_accounts_v2',
  SESSION: 'chronicles_session_v2',
  CUSTOM_STORIES: 'chronicles_custom_stories_v2',
  PROMOS: 'chronicles_promos_v2'
};

const DAILY_KEYS_AMOUNT = 4;
function saveMidChapterProgress(storyId, chapterId, stateData) {
  const key = `mid_progress_${currentUser ? currentUser.username : 'guest'}`;
  const saved = JSON.parse(localStorage.getItem(key) || '{}');
  saved[chapterId] = { storyId, chapterId, ...stateData, updatedAt: Date.now() };
  localStorage.setItem(key, JSON.stringify(saved));
}

function getMidChapterProgress(chapterId) {
  const key = `mid_progress_${currentUser ? currentUser.username : 'guest'}`;
  const saved = JSON.parse(localStorage.getItem(key) || '{}');
  return saved[chapterId] || null;
}

function clearMidChapterProgress(chapterId) {
  const key = `mid_progress_${currentUser ? currentUser.username : 'guest'}`;
  const saved = JSON.parse(localStorage.getItem(key) || '{}');
  delete saved[chapterId];
  localStorage.setItem(key, JSON.stringify(saved));
}

const DEFAULT_PROMOS = {
  CHRONICLES25: 25,
  VIP50: 50,
  DARKNESS40: 40
};

let currentUser = null; // null = Guest (nothing saved)
let activeGenreFilter = 'ALL';
let activeHubStoryId = 'it_lives_in_darkness';
let activeStatsStoryId = 'it_lives_in_darkness';
let soundEnabled = true;
let currentLang = 'en';


function t(key) {
  if (typeof UI_TRANSLATIONS !== 'undefined') {
    if (UI_TRANSLATIONS[currentLang] && UI_TRANSLATIONS[currentLang][key]) {
      return UI_TRANSLATIONS[currentLang][key];
    }
    if (UI_TRANSLATIONS.en && UI_TRANSLATIONS.en[key]) {
      return UI_TRANSLATIONS.en[key];
    }
  }
  return key;
}

function getLocalizedStoryMeta(story) {
  const tr = typeof STORY_TRANSLATIONS !== 'undefined' && STORY_TRANSLATIONS[currentLang]?.[story.id];
  return {
    title: tr?.title || story.title,
    description: tr?.description || story.description
  };
}

function getLocalizedChapterMeta(storyId, chapter) {
  const tr = typeof STORY_TRANSLATIONS !== 'undefined' && STORY_TRANSLATIONS[currentLang]?.[storyId]?.chapters?.[chapter.id];
  return {
    title: tr?.title || chapter.title,
    summary: tr?.summary || chapter.summary,
    recap: tr?.recap || chapter.recap
  };
}


let audioCtx = null;

// Active Reader State
let readerState = {
  story: null,
  chapter: null,
  chapterIndex: 0,
  expandedScenes: [],
  sceneIndex: 0,
  lineIndex: 0,
  relScore: 0,
  activeNpcName: null, // Remains null until an NPC actually enters the scene!
  sessionChoices: [],
  dialogueLog: [],
  autoPlay: false,
  autoTimer: null,
  choiceTimer: null,
  isTyping: false,
  typeTimer: null
};

function createDefaultAvatar(gender = 'female') {
  return {
    gender,
    name: gender === 'female' ? 'Aria' : 'Julian',
    skin: '#eab896',
    hairstyle: gender === 'female' ? 'waves' : 'quiff',
    hairColor: '#18181f',
    outfit: 'cyber',
    trait: 'Bold'
  };
}

let guestAvatar = createDefaultAvatar('female');

// --- Daily Key Refill Logic (4 Keys Every Day) ---
function syncDailyKeys(user) {
  if (!user) return;
  const todayStr = new Date().toISOString().slice(0, 10);
  if (typeof user.keys !== 'number') user.keys = DAILY_KEYS_AMOUNT;
  if (!Array.isArray(user.unlockedChapters)) user.unlockedChapters = [];

  if (user.lastKeyGrantDate !== todayStr) {
    user.keys = (user.keys || 0) + DAILY_KEYS_AMOUNT;
    user.lastKeyGrantDate = todayStr;
    saveAccounts(getAccounts());
  }
}

function recordPlayerBookActivity(story, chapter, sceneIndex = 0) {
  if (!currentUser || !story || !chapter) return;
  const nowIso = new Date().toISOString();
  currentUser.lastPlayedBook = {
    storyId: story.id,
    title: story.title,
    chapterNumber: chapter.number,
    chapterTitle: chapter.title,
    sceneIndex,
    playedAt: nowIso
  };
  if (!currentUser.playedBooks || typeof currentUser.playedBooks !== 'object') {
    currentUser.playedBooks = {};
  }
  const existing = currentUser.playedBooks[story.id];
  const highestChapter = Math.max(existing?.chapterNumber || 0, chapter.number);
  currentUser.playedBooks[story.id] = {
    storyId: story.id,
    title: story.title,
    chapterNumber: highestChapter,
    lastChapterNumber: chapter.number,
    sceneIndex,
    lastPlayedAt: nowIso
  };
  saveCurrentUser();
}

// --- Storage Helpers ---
function getAccounts() {
  let accounts = JSON.parse(localStorage.getItem(STORAGE_KEYS.ACCOUNTS) || 'null');
  if (!accounts) {
    accounts = {};
    localStorage.setItem(STORAGE_KEYS.ACCOUNTS, JSON.stringify(accounts));
  }
  return accounts;
}

function saveAccounts(accounts) {
  localStorage.setItem(STORAGE_KEYS.ACCOUNTS, JSON.stringify(accounts));
}

function saveCurrentUser() {
  if (!currentUser) return;
  const accounts = getAccounts();
  accounts[currentUser.username.toLowerCase()] = currentUser;
  saveAccounts(accounts);
  if (typeof saveCloudProgress === "function" && supabaseUser) {
    saveCloudProgress(currentUser);
  }
}

function getAllStories() {
  const custom = JSON.parse(localStorage.getItem(STORAGE_KEYS.CUSTOM_STORIES) || '[]');
  return [...DEFAULT_STORIES, ...custom];
}

function getPromos() {
  const saved = JSON.parse(localStorage.getItem(STORAGE_KEYS.PROMOS) || 'null');
  if (!saved) {
    localStorage.setItem(STORAGE_KEYS.PROMOS, JSON.stringify(DEFAULT_PROMOS));
    return { ...DEFAULT_PROMOS };
  }
  return saved;
}

function getActiveAvatar() {
  return currentUser ? currentUser.avatar : guestAvatar;
}

// --- Web Audio SFX ---
function playSfx(type) {
  if (!soundEnabled) return;
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);

    const now = audioCtx.currentTime;
    if (type === 'tap') {
      osc.frequency.setValueAtTime(520, now);
      gain.gain.setValueAtTime(0.03, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
      osc.start(now);
      osc.stop(now + 0.06);
    } else if (type === 'choice') {
      osc.frequency.setValueAtTime(440, now);
      osc.frequency.exponentialRampToValueAtTime(680, now + 0.14);
      gain.gain.setValueAtTime(0.05, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
      osc.start(now);
      osc.stop(now + 0.15);
    } else if (type === 'win') {
      osc.frequency.setValueAtTime(523.25, now);
      osc.frequency.setValueAtTime(659.25, now + 0.1);
      osc.frequency.setValueAtTime(783.99, now + 0.2);
      gain.gain.setValueAtTime(0.06, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.45);
      osc.start(now);
      osc.stop(now + 0.45);
    }
  } catch (e) {}
}

function toggleAudio() {
  soundEnabled = !soundEnabled;
  document.getElementById('sound-toggle-btn').textContent = soundEnabled ? '🔊' : '🔇';
  showToast(soundEnabled ? 'Sound effects enabled' : 'Sound muted');
}

function showToast(msg) {
  const container = document.getElementById('toast-container');
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = msg;
  container.appendChild(el);
  setTimeout(() => el.remove(), 3400);
}

// --- SVG Portrait Renderer ---
function renderCharacterSVG(avatar) {
  const isMale = avatar.gender === 'male';
  const skin = avatar.skin || '#eab896';
  const hair = avatar.hairColor || '#18181f';
  const outfitList = AVATAR_CATALOG.outfits[isMale ? 'male' : 'female'];
  const outfit = outfitList.find(o => o.id === avatar.outfit) || outfitList[0];

  const shoulderPath = isMale
    ? 'M22,200 C25,152 55,142 100,142 C145,142 175,152 178,200 Z'
    : 'M34,200 C38,156 62,146 100,146 C138,146 162,156 166,200 Z';

  const jawPath = isMale
    ? 'M66,78 C66,46 134,46 134,78 L131,112 C127,130 114,138 100,138 C86,138 73,130 69,112 Z'
    : 'M68,78 C68,46 132,46 132,78 L128,110 C123,128 112,136 100,136 C88,136 77,128 72,110 Z';

  let backHair = '';
  let frontHair = '';

  if (!isMale && avatar.hairstyle === 'waves') {
    backHair = `<path d="M56,74 C50,120 52,162 64,174 L136,174 C148,162 150,120 144,74 Z" fill="${hair}"/>`;
    frontHair = `<path d="M64,78 C64,38 136,38 136,78 C124,56 96,56 64,78 Z" fill="${hair}"/>`;
  } else if (!isMale && avatar.hairstyle === 'ponytail') {
    backHair = `<circle cx="136" cy="54" r="22" fill="${hair}"/><path d="M138,54 Q162,90 148,145" stroke="${hair}" stroke-width="18" stroke-linecap="round" fill="none"/>`;
    frontHair = `<path d="M65,76 C65,38 135,38 135,76 C120,58 80,58 65,76 Z" fill="${hair}"/>`;
  } else if (!isMale && avatar.hairstyle === 'bob') {
    backHair = `<path d="M58,74 C56,112 62,134 72,138 L128,138 C138,134 144,112 142,74 Z" fill="${hair}"/>`;
    frontHair = `<path d="M63,78 C63,38 137,38 137,78 C118,62 82,62 63,78 Z" fill="${hair}"/>`;
  } else if (isMale && avatar.hairstyle === 'quiff') {
    frontHair = `<path d="M64,76 C62,40 94,24 132,42 C140,48 138,68 135,76 C120,54 82,54 64,76 Z" fill="${hair}"/>`;
  } else if (isMale && avatar.hairstyle === 'fringe') {
    frontHair = `<path d="M63,80 C63,38 137,38 137,80 L124,68 L110,82 L96,68 L80,82 Z" fill="${hair}"/>`;
  } else {
    frontHair = `<path d="M65,74 C65,40 135,40 135,74 C118,56 82,56 65,74 Z" fill="${hair}"/>`;
  }

  return `
    <svg viewBox="0 0 200 200" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      ${backHair}
      <rect x="87" y="124" width="26" height="28" rx="8" fill="${skin}"/>
      <path d="${shoulderPath}" fill="${outfit.primary}"/>
      <path d="M78,144 L100,174 L122,144" fill="none" stroke="${outfit.accent}" stroke-width="4"/>
      <path d="${jawPath}" fill="${skin}"/>
      <path d="M78,84 Q86,80 94,84" stroke="${hair}" stroke-width="${isMale ? 3.5 : 2.4}" fill="none" stroke-linecap="round"/>
      <path d="M106,84 Q114,80 122,84" stroke="${hair}" stroke-width="${isMale ? 3.5 : 2.4}" fill="none" stroke-linecap="round"/>
      <circle cx="86" cy="94" r="4.2" fill="#18181b"/>
      <circle cx="114" cy="94" r="4.2" fill="#18181b"/>
      <circle cx="87.2" cy="92.8" r="1.3" fill="#ffffff"/>
      <circle cx="115.2" cy="92.8" r="1.3" fill="#ffffff"/>
      <path d="M91,116 Q100,122 109,116" stroke="#9f4a4a" stroke-width="2.6" fill="none" stroke-linecap="round"/>
      ${frontHair}
    </svg>
  `;
}

function renderNpcSVG(npc, expression = 'neutral') {
  // If npc is a string name, look up the full NPC data
  if (typeof npc === 'string') {
    npc = window.getNPCLook(npc);
  }
  if (!npc) npc = window.NPC_LOOKS.Caleb;

  const expr = window.getNPCExpression(npc.name, expression);

  // Face shape variations
  const facePaths = {
    oval: 'M67,78 C67,46 133,46 133,78 L130,111 C125,129 113,137 100,137 C87,137 75,129 70,111 Z',
    square: 'M55,78 C55,42 145,42 145,78 L142,111 C138,135 110,142 100,142 C90,142 62,135 58,111 Z',
    round: 'M65,78 C65,46 135,46 135,78 L132,111 C128,130 105,138 100,138 C95,138 68,130 68,111 Z',
    heart: 'M72,78 C72,44 128,44 128,78 L125,111 C120,128 100,136 100,136 C100,136 80,128 75,111 Z',
    diamond: 'M78,70 C78,38 122,38 122,70 L115,111 C108,128 100,138 100,138 C100,138 92,128 85,111 Z',
    long: 'M72,82 C72,52 128,52 128,82 L125,111 C120,128 100,136 100,136 C100,136 80,128 75,111 Z',
    angular: 'M62,78 C62,42 138,42 138,78 L135,111 C130,129 105,137 100,137 C95,137 70,129 65,111 Z'
  };

  const facePath = facePaths[npc.faceShape] || facePaths.oval;

  // Build variations
  const buildPaths = {
    athletic: 'M22,200 C25,152 55,142 100,142 C145,142 175,152 178,200 Z',
    lean: 'M30,200 C33,154 62,144 100,144 C138,144 167,154 170,200 Z',
    broad: 'M15,200 C18,150 48,140 100,140 C152,140 182,150 185,200 Z',
    slender: 'M38,200 C41,156 68,146 100,146 C132,146 159,156 162,200 Z',
    graceful: 'M32,200 C35,154 62,144 100,144 C138,144 165,154 168,200 Z',
    slight: 'M42,200 C45,158 70,148 100,148 C130,148 155,158 158,200 Z',
    lanky: 'M40,200 C43,156 70,146 100,146 C130,146 157,156 160,200 Z',
    stocky: 'M20,200 C23,150 53,140 100,140 C147,140 177,150 180,200 Z',
    average: 'M34,200 C37,154 64,144 100,144 C136,144 163,154 166,200 Z',
    petite: 'M38,200 C41,156 68,146 100,146 C132,146 159,156 162,200 Z',
    commanding: 'M18,200 C21,150 51,140 100,140 C149,140 179,150 182,200 Z'
  };

  const shoulderPath = buildPaths[npc.build] || buildPaths.athletic;

  // Outfit variations
  const outfitPaths = {
    flannel: 'M78,144 L100,172 L122,144',
    jacket: 'M76,144 L100,168 L124,144',
    hoodie: 'M80,144 L100,176 L120,144',
    workshirt: 'M78,144 L100,170 L122,144',
    cardigan: 'M80,144 L100,174 L120,144',
    fieldjacket: 'M76,144 L100,168 L124,144',
    coat: 'M74,144 L100,166 L126,144',
    forestry: 'M76,144 L100,168 L124,144',
    techjacket: 'M78,144 L100,172 L122,144',
    robes: 'M70,144 L100,160 L130,144',
    uniform: 'M76,144 L100,170 L124,144',
    royalcoat: 'M72,144 L100,164 L128,144'
  };

  const outfitV = outfitPaths[npc.outfitType] || outfitPaths.flannel;

  // Hair variations
  const hairPaths = {
    undercut: 'M58,76 C58,38 142,38 142,76 C130,56 90,56 58,76 Z',
    fringe: 'M64,76 C64,38 136,38 136,76 C122,54 98,54 64,76 Z',
    quiff: 'M62,76 C60,36 98,24 136,40 C142,46 140,64 138,76 C118,54 82,54 62,76 Z',
    buzz: 'M60,76 C60,40 140,40 140,76 C128,56 92,56 60,76 Z',
    waves: 'M56,74 C50,120 52,162 64,174 L136,174 C148,162 150,120 144,74 Z',
    bob: 'M58,74 C56,112 62,134 72,138 L128,138 C138,134 144,112 142,74 Z',
    ponytail: '<circle cx="136" cy="54" r="22" fill="${npc.hairColor}"/><path d="M138,54 Q162,90 148,145" stroke="${npc.hairColor}" stroke-width="18" stroke-linecap="round" fill="none"/>',
    pixie: 'M62,76 C62,42 138,42 138,76 C124,58 96,58 62,76 Z'
  };

  // For ponytail we need special handling
  let backHair = '';
  let frontHair = '';

  if (npc.hairStyle === 'ponytail') {
    backHair = `<circle cx="136" cy="54" r="22" fill="${npc.hairColor}"/><path d="M138,54 Q162,90 148,145" stroke="${npc.hairColor}" stroke-width="18" stroke-linecap="round" fill="none"/>`;
    frontHair = `<path d="M65,76 C65,38 135,38 135,76 C120,56 80,56 65,76 Z" fill="${npc.hairColor}"/>`;
  } else {
    frontHair = `<path d="${hairPaths[npc.hairStyle] || hairPaths.undercut}" fill="${npc.hairColor}"/>`;
  }

  // Expression modifiers
  const browPaths = {
    flat: 'M78,84 Q86,80 94,84',
    relaxed: 'M78,86 Q86,78 94,86',
    furrowed: 'M78,80 Q86,88 94,80',
    raised: 'M78,88 Q86,76 94,88',
    curious: 'M78,84 Q86,78 94,84',
    skeptical: 'M78,82 Q86,88 94,82',
    soft: 'M78,86 Q86,78 94,86',
    wise: 'M78,86 Q86,78 94,86',
    stern: 'M78,80 Q86,88 94,80',
    weary: 'M78,86 Q86,88 94,86',
    thoughtful: 'M78,84 Q86,80 94,84',
    cool: 'M78,84 Q86,80 94,84',
    serene: 'M78,86 Q86,78 94,86',
    composed: 'M78,84 Q86,80 94,84',
    tired: 'M78,86 Q86,88 94,86'
  };

  const browPath = browPaths[expr.brow] || browPaths.flat;

  const mouthPaths = {
    line: 'M92,116 Q100,121 108,116',
    smile: 'M92,118 Q100,110 108,118',
    grin: 'M90,118 Q100,105 110,118',
    smirk: 'M92,116 Q100,118 108,116',
    grimace: 'M92,116 Q100,124 108,116',
    pressed: 'M92,118 Q100,121 108,118',
    frown: 'M92,120 Q100,126 108,120',
    open: 'M92,114 Q100,110 108,114'
  };

  const mouthPath = mouthPaths[expr.mouth] || mouthPaths.line;

  // Eye openness affects eye size
  const eyeR = 4 * expr.eyeOpenness;
  const eyeY = 94 - (expr.eyeOpenness - 1) * 4;

  // Head tilt rotation (applied via transform on face group)
  const tilt = expr.headTilt;

  // Signature feature rendering
  let signatureSVG = '';
  if (npc.signature) {
    switch (npc.signature) {
      case 'scar-eyebrow':
        signatureSVG = `<path d="M${86 - 20},${84 - 5} Q${86},${84 - 15} ${86 + 20},${84 - 5}" stroke="${npc.signatureColor}" stroke-width="2" fill="none" stroke-linecap="round"/>`;
        break;
      case 'feather-earring':
        signatureSVG = `<path d="M${120},${98} Q${128},${90} ${132},${100} Q${128},${110} ${120},${100}" fill="${npc.signatureColor}" opacity="0.9"/>`;
        break;
      case 'drumstick-ear':
        signatureSVG = `<rect x="${118}" y="${88}" width="4" height="18" rx="2" fill="${npc.signatureColor}" transform="rotate(-30, 120, 97)"/>`;
        break;
      case 'badge-loop':
        signatureSVG = `<circle cx="${100}" cy="170" r="10" fill="${npc.signatureColor}" stroke="#111" stroke-width="1.5"/><text x="100" y="174" text-anchor="middle" font-size="8" fill="#111">★</text>`;
        break;
      case 'glasses':
        signatureSVG = `<ellipse cx="86" cy="94" rx="12" ry="8" fill="none" stroke="${npc.signatureColor}" stroke-width="2"/><ellipse cx="114" cy="94" rx="12" ry="8" fill="none" stroke="${npc.signatureColor}" stroke-width="2"/><line x1="98" y1="94" x2="102" y2="94" stroke="${npc.signatureColor}" stroke-width="2"/>`;
        break;
      case 'antler-pendant':
        signatureSVG = `<path d="M100,120 L90,100 M100,120 L110,100 M100,120 L100,135" stroke="${npc.signatureColor}" stroke-width="2.5" fill="none" stroke-linecap="round"/>`;
        break;
      case 'pen-tattoo':
        signatureSVG = `<path d="M130,160 Q135,150 130,140" stroke="${npc.signatureColor}" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="130" cy="135" r="3" fill="${npc.signatureColor}"/>`;
        break;
      case 'watch-chain':
        signatureSVG = `<path d="M90,130 Q100,125 110,130" stroke="${npc.signatureColor}" stroke-width="2" fill="none"/><circle cx="100" cy="120" r="6" fill="${npc.signatureColor}" stroke="#111" stroke-width="1"/>`;
        break;
      case 'glasses-chain':
        signatureSVG = `<ellipse cx="86" cy="94" rx="12" ry="8" fill="none" stroke="${npc.signatureColor}" stroke-width="2"/><ellipse cx="114" cy="94" rx="12" ry="8" fill="none" stroke="${npc.signatureColor}" stroke-width="2"/><line x1="98" y1="94" x2="102" y2="94" stroke="${npc.signatureColor}" stroke-width="2"/><path d="M74,94 Q80,110 90,120" stroke="${npc.signatureColor}" stroke-width="1.5" fill="none"/>`;
        break;
      case 'visor':
        signatureSVG = `<rect x="70" y="88" width="60" height="16" rx="4" fill="${npc.signatureColor}" opacity="0.3"/><rect x="72" y="90" width="56" height="12" rx="2" fill="${npc.signatureColor}" opacity="0.5"/>`;
        break;
      case 'star-mark':
        signatureSVG = `<polygon points="86,78 88,84 94,84 89,88 91,94 86,91 81,94 83,88 78,84 84,84" fill="${npc.signatureColor}"/>`;
        break;
      case 'signet-ring':
        signatureSVG = `<circle cx="128" cy="168" r="8" fill="${npc.signatureColor}" stroke="#111" stroke-width="1.5"/><text x="128" y="171" text-anchor="middle" font-size="8" fill="#111">◆</text>`;
        break;
      case 'feather-earring':
        signatureSVG = `<path d="M${120},${98} Q${128},${90} ${132},${100} Q${128},${110} ${120},${100}" fill="${npc.signatureColor}" opacity="0.9"/>`;
        break;
    }
  }

  return `
    <svg viewBox="0 0 200 200" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <g transform="rotate(${tilt}, 100, 100)">
        <!-- Shoulders/outfit -->
        <path d="${shoulderPath}" fill="${npc.outfitPrimary}"/>
        <path d="${outfitV}" fill="none" stroke="${npc.outfitAccent}" stroke-width="4"/>

        <!-- Face base -->
        <path d="${facePath}" fill="${npc.skin}"/>

        <!-- Back hair (for long styles) -->
        ${backHair}

        <!-- Front hair -->
        ${frontHair}

        <!-- Eyes -->
        <circle cx="86" cy="${eyeY}" r="${eyeR}" fill="#18181b"/>
        <circle cx="114" cy="${eyeY}" r="${eyeR}" fill="#18181b"/>

        <!-- Eyebrows -->
        <path d="${browPath}" stroke="${npc.hairColor}" stroke-width="3" fill="none" stroke-linecap="round"/>

        <!-- Mouth -->
        <path d="${mouthPath}" stroke="#883c3c" stroke-width="2.5" fill="none" stroke-linecap="round"/>

        <!-- Signature feature -->
        ${signatureSVG}
      </g>
    </svg>
  `;
}

// --- Navigation & UI State Sync ---
function navigateTo(viewName) {
  if ((viewName === 'creator' || viewName === 'stats') && !currentUser) {
    showToast('Sign in to customize your character and track community stats');
    viewName = 'auth';
  }
  if (viewName === 'admin' && (!currentUser || currentUser.role !== 'admin')) {
    viewName = 'auth';
  }

  document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
  const target = document.getElementById(`view-${viewName}`);
  if (target) target.classList.add('active');

  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.view === viewName);
  });

  if (viewName === 'library') renderLibrary();
  if (viewName === 'creator') initCreatorView();
  if (viewName === 'stats') renderStatsView();
  if (viewName === 'profile') renderProfileView();
  if (viewName === 'admin') renderAdminView();

  // Ensure auth tab is initialized when navigating to auth view
  if (viewName === 'auth') {
    switchAuthTab('signin');
  }
}

function updateHeaderAndVisibility() {
  const isLoggedIn = Boolean(currentUser);
  const isAdmin = isLoggedIn && currentUser.role === 'admin';

  if (isLoggedIn) syncDailyKeys(currentUser);

  document.getElementById('nav-creator-btn').classList.toggle('hidden', !isLoggedIn);
  document.getElementById('nav-stats-btn').classList.toggle('hidden', !isLoggedIn);
  document.getElementById('nav-admin-btn').classList.toggle('hidden', !isAdmin);

  document.getElementById('hero-customize-btn').classList.toggle('hidden', !isLoggedIn);
  document.getElementById('hero-signin-btn').classList.toggle('hidden', isLoggedIn);

  document.getElementById('gem-balance-label').textContent = isLoggedIn ? currentUser.gems : '30';
  document.getElementById('key-balance-label').textContent = isLoggedIn ? currentUser.keys : 'Guest';
  document.getElementById('streak-count-label').textContent = isLoggedIn ? `${currentUser.streak || 0}d` : '0d';
  document.getElementById('account-header-label').textContent = isLoggedIn ? currentUser.username : 'Sign In';

  const av = getActiveAvatar();
  document.getElementById('hero-avatar-svg').innerHTML = renderCharacterSVG(av);
  const nameEl = document.getElementById('hero-char-name');
  const traitEl = document.getElementById('hero-char-trait');

  if (isLoggedIn) {
    nameEl.textContent = av.name;
    traitEl.innerHTML = `
      <span class="hero-trait-badge">✦ ${av.trait}</span>
      <span class="hero-stat-pill">🔑 ${currentUser.keys}</span>
      <span class="hero-stat-pill">💎 ${currentUser.gems}</span>
    `;
  } else {
    nameEl.textContent = 'Guest Reader';
    traitEl.innerHTML = `<span class="hero-trait-badge">Chapter 1 Free • Sign in for 4 Daily Keys</span>`;
  }
}

function handleAccountButtonClick() {
  navigateTo(currentUser ? 'profile' : 'auth');
}

function scrollToBooks() {
  document.getElementById('books-section').scrollIntoView({ behavior: 'smooth' });
}

// --- Library & Book Chapters Hub (Sequential Lock Enforced) ---
function filterBooks(genre, btn) {
  activeGenreFilter = genre;
  document.querySelectorAll('#genre-filters .filter-chip').forEach(c => c.classList.remove('active'));
  if (btn) btn.classList.add('active');
  renderLibrary();
}

function renderLibrary() {
  updateHeaderAndVisibility();
  const grid = document.getElementById('books-grid');
  const books = getAllStories().filter(b => activeGenreFilter === 'ALL' || b.genre === activeGenreFilter);

  grid.innerHTML = books.map(book => {
    const meta = getLocalizedStoryMeta(book);
    const chCount = book.chapters.length;
    const completedCount = currentUser
      ? book.chapters.filter(ch => currentUser.completedEndings.some(e => e.chapterId === ch.id)).length
      : 0;

    const activeChapterIdx = book.chapters.findIndex(ch => Boolean(getMidChapterProgress(ch.id)));
    const hasMidSave = activeChapterIdx !== -1;
    const activeChNum = hasMidSave ? book.chapters[activeChapterIdx].number : null;

    const cardActionsHtml = hasMidSave
      ? `
        <div style="display:flex;flex-direction:column;gap:8px;width:100%;">
          <button class="btn-primary full-width" onclick="launchChapter('${book.id}', ${activeChapterIdx})">
            ▶ Continue Chapter ${activeChNum}
          </button>
          <button class="btn-secondary full-width" onclick="openBookHub('${book.id}')">
            Browse Chapters (${chCount})
          </button>
        </div>
      `
      : `
        <button class="btn-primary full-width" onclick="openBookHub('${book.id}')">
          Browse Chapters (${chCount})
        </button>
      `;

    return `
      <article class="book-card">
        <div class="book-cover" style="background:${book.coverGradient}">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span class="badge-gold">${book.genre}</span>
            <span class="badge-gold" style="background:rgba(11,13,19,0.75);">${chCount} ${chCount === 1 ? 'Chapter' : 'Chapters'}</span>
          </div>
          ${completedCount > 0 ? `<span class="badge-gold" style="width:fit-content;background:rgba(16,185,129,0.25);color:#6ee7b7;border-color:#10b981;">✓ ${completedCount}/${chCount} Cleared</span>` : ''}
        </div>
        <div class="book-body">
          <div>
            <h3>${meta.title}</h3>
            <p class="muted">${meta.description}</p>
          </div>
          ${cardActionsHtml}
        </div>
      </article>
    `;
  }).join('');
}

function openBookHub(storyId) {
  const story = getAllStories().find(s => s.id === storyId);
  if (!story) return;

  activeHubStoryId = storyId;
  const meta = getLocalizedStoryMeta(story);

  document.getElementById('hub-book-genre').textContent = story.genre;
  document.getElementById('hub-book-title').textContent = meta.title;
  document.getElementById('hub-book-desc').textContent = meta.description;

  const keysLeft = currentUser ? currentUser.keys : GUEST_STARTING_KEYS;
  document.getElementById('hub-key-label').textContent = keysLeft;

  const storyChapterIds = story.chapters.map(c => c.id);
  const hasAnyProgress = currentUser && (
    currentUser.completedEndings.some(e => storyChapterIds.includes(e.chapterId)) ||
    (currentUser.unlockedChapters || []).some(id => storyChapterIds.includes(id))
  );
  const resetBtn = document.getElementById('hub-reset-story-btn');
  if (resetBtn) resetBtn.classList.toggle('hidden', !hasAnyProgress);

  const completedCount = currentUser
    ? story.chapters.filter(ch => currentUser.completedEndings.some(e => e.chapterId === ch.id)).length
    : 0;
  document.getElementById('hub-progress-text').textContent = `${completedCount} / ${story.chapters.length}`;

  const container = document.getElementById('chapters-list-container');
  container.innerHTML = story.chapters.map((ch, idx) => {
    const chMeta = getLocalizedChapterMeta(story.id, ch);
    const isFree = idx === 0;
    const isPrevDone = idx === 0 || (currentUser && currentUser.completedEndings.some(e => e.chapterId === story.chapters[idx - 1].id));
    const isUnlocked = isFree || (currentUser && (currentUser.unlockedChapters || []).includes(ch.id));
    const isCompleted = currentUser && currentUser.completedEndings.some(e => e.chapterId === ch.id);

    let actionHtml = '';
  let rowClass = 'chapter-row';
  const midSave = getMidChapterProgress(ch.id);

  if (!isPrevDone) {
    rowClass += ' prereq-locked';
    actionHtml = `<button class="btn-secondary" disabled>🔒 ${t('btn_locked')}</button>`;
  } else if (midSave) {
    const continueLabel = typeof t === 'function' && t('btn_continue') !== 'btn_continue' ? t('btn_continue') : 'Continue';
    actionHtml = `<button class="btn-primary" onclick="launchChapter('${story.id}', ${idx})">${continueLabel}</button>`;
  } else if (isCompleted) {
    actionHtml = `<button class="btn-secondary" onclick="launchChapter('${story.id}', ${idx})">✓ ${t('btn_replay')}</button>`;
  } else if (isUnlocked) {
    const label = isFree ? t('btn_play_free') : t('btn_play_chapter');
    actionHtml = `<button class="btn-primary" onclick="launchChapter('${story.id}', ${idx})">${label}</button>`;
  } else {
    actionHtml = `<button class="btn-primary" onclick="unlockAndPlayChapter('${story.id}', ${idx})">${t('btn_unlock_play')}</button>`;
  }

    return `
      <div class="${rowClass}">
        <div class="chapter-info">
          <span class="chapter-num">0${ch.number}</span>
          <div>
            <h3>${chMeta.title}</h3>
            <p class="muted">${chMeta.summary}</p>
          </div>
        </div>
        <div class="chapter-action">${actionHtml}</div>
      </div>
    `;
  }).join('');

  document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
  document.getElementById('view-chapters').classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });

  // Render consequences timeline
  if (currentUser) renderBookConsequences(story);
};

function renderBookConsequences(story) {
  const panel = document.getElementById('story-consequences-panel');
  const list = document.getElementById('story-consequences-list');
  if (!panel || !list) return;

  // Find all choices in currentUser.choiceHistory for this story
  const history = (currentUser && currentUser.choiceHistory) || [];
  const storyChoices = history.filter(c => c.storyId === story.id);

  // Cross-reference with chapter data to find major choices (those with recap or major:true)
  // We need to check the original option data to see if it has recap or major
  const majorChoices = [];
  story.chapters.forEach(ch => {
    (ch.scenes || []).forEach(sc => {
      (sc.options || []).forEach(opt => {
        const choiceRecord = storyChoices.find(c => c.choiceId === sc.choiceId && c.optionId === opt.id);
        if (choiceRecord && (opt.recap || opt.major)) {
          majorChoices.push({
            chapterTitle: ch.title,
            optionText: formatStoryText(opt.text),
            prompt: sc.prompt,
            recap: opt.recap
          });
        }
      });
    });
  });

  if (majorChoices.length === 0) {
    panel.style.display = 'none';
    return;
  }

  panel.style.display = 'block';
  list.innerHTML = majorChoices.map(mc => `
    <div class="stat-row-card">
      <strong>${mc.chapterTitle}</strong>: ${mc.optionText}
      ${mc.recap ? `<p class="muted" style="font-size:0.85rem; margin-top:4px;">${mc.recap}</p>` : ''}
    </div>
  `).join('');
}


function unlockAndPlayChapter(storyId, chapterIndex) {
  const story = getAllStories().find(s => s.id === storyId);
  if (!story) return;

  // Enforce sequential completion rule
  if (chapterIndex > 0) {
    const prevCh = story.chapters[chapterIndex - 1];
    const prevDone = currentUser && currentUser.completedEndings.some(e => e.chapterId === prevCh.id);
    if (!prevDone) {
      showToast(`Complete Chapter ${chapterIndex} first before playing Chapter ${chapterIndex + 1}!`);
      return;
    }
  }

  if (!currentUser) {
    showToast('Chapter 1 is free for Guests! Sign in to save progress and get 4 Keys daily.');
    navigateTo('auth');
    return;
  }

  syncDailyKeys(currentUser);
  const chapter = story.chapters[chapterIndex];

  if ((currentUser.unlockedChapters || []).includes(chapter.id)) {
    launchChapter(storyId, chapterIndex);
    return;
  }

  if (currentUser.keys < 1) {
    showToast('Out of Keys! You receive 4 fresh Keys tomorrow.');
    return;
  }

  currentUser.keys -= 1;
  currentUser.unlockedChapters = [...(currentUser.unlockedChapters || []), { id: chapter.id, currency: 'key' }];
  saveCurrentUser();
  updateHeaderAndVisibility();
  showToast(`🔑 Unlocked ${chapter.title}! (${currentUser.keys} Keys remaining)`);
  launchChapter(storyId, chapterIndex);
}

// --- Character Creator ---
function initCreatorView() {
  const av = getActiveAvatar();
  document.getElementById('char-name-input').value = av.name;
  document.getElementById('btn-gender-female').classList.toggle('active', av.gender === 'female');
  document.getElementById('btn-gender-male').classList.toggle('active', av.gender === 'male');

  document.getElementById('skin-swatches').innerHTML = AVATAR_CATALOG.skinTones.map(s => `
    <button type="button" class="swatch-btn ${av.skin === s.hex ? 'active' : ''}"
      style="background:${s.hex}" onclick="updateAvatarField('skin', '${s.hex}')"></button>
  `).join('');

  document.getElementById('haircolor-swatches').innerHTML = AVATAR_CATALOG.hairColors.map(h => `
    <button type="button" class="swatch-btn ${av.hairColor === h.hex ? 'active' : ''}"
      style="background:${h.hex}" onclick="updateAvatarField('hairColor', '${h.hex}')"></button>
  `).join('');

  const styles = AVATAR_CATALOG.hairstyles[av.gender];
  document.getElementById('hairstyle-options').innerHTML = styles.map(st => `
    <button type="button" class="choice-pill ${av.hairstyle === st.id ? 'active' : ''}"
      onclick="updateAvatarField('hairstyle', '${st.id}')">${st.label}</button>
  `).join('');

  const outfits = AVATAR_CATALOG.outfits[av.gender];
  document.getElementById('outfit-options').innerHTML = outfits.map(of => `
    <button type="button" class="choice-pill ${av.outfit === of.id ? 'active' : ''}"
      onclick="updateAvatarField('outfit', '${of.id}')">${of.label}</button>
  `).join('');

  document.getElementById('trait-options').innerHTML = AVATAR_CATALOG.traits.map(tr => `
    <button type="button" class="choice-pill ${av.trait === tr.id ? 'active' : ''}"
      onclick="updateAvatarField('trait', '${tr.id}')">${tr.label}<br><small class="muted">${tr.desc}</small></button>
  `).join('');

  refreshCreatorStage();
}

function setAvatarGender(gender) {
  const av = getActiveAvatar();
  if (av.gender === gender) return;
  av.gender = gender;
  if (av.name === 'Aria' && gender === 'male') av.name = 'Julian';
  if (av.name === 'Julian' && gender === 'female') av.name = 'Aria';
  av.hairstyle = AVATAR_CATALOG.hairstyles[gender][0].id;
  av.outfit = AVATAR_CATALOG.outfits[gender][0].id;
  initCreatorView();
}

function updateAvatarName(val) {
  const av = getActiveAvatar();
  av.name = val.trim() || (av.gender === 'female' ? 'Aria' : 'Julian');
  refreshCreatorStage();
}

function updateAvatarField(field, value) {
  const av = getActiveAvatar();
  av[field] = value;
  initCreatorView();
}

function refreshCreatorStage() {
  const av = getActiveAvatar();
  document.getElementById('creator-avatar-svg').innerHTML = renderCharacterSVG(av);
  document.getElementById('preview-name-display').textContent = av.name;
  document.getElementById('preview-trait-display').textContent = `✦ ${av.trait}`;
}

function saveAvatarAndReturn() {
  saveCurrentUser();
  updateHeaderAndVisibility();
  showToast('Character appearance saved!');
  navigateTo('library');
}

// --- Interactive Story Reader (Recap + Spoiler-Free NPC Entrance) ---
function formatStoryText(raw) {
  const av = getActiveAvatar();
  const isMale = av.gender === 'male';
  return raw
    .replaceAll('{name}', av.name)
    .replaceAll('{title}', isMale ? 'Lord' : 'Lady')
    .replaceAll('{he}', isMale ? 'he' : 'she')
    .replaceAll('{him}', isMale ? 'him' : 'her')
    .replaceAll('{his}', isMale ? 'his' : 'her');
}

function buildExpandedChapterScenes(story, chapter) {
  if (!story.longFormPacing) return chapter.scenes;

  const sensoryBeats = [
    'Cold mist curls between the pine trunks, muffling every footstep until only your heartbeat fills the silence.',
    'Somewhere deeper in the timberline, dry branches snap in a slow, deliberate rhythm.',
    'A chill wind sweeps across Hollowbrook, carrying the faint scent of wet ash and pine resin.',
    'Shadows stretch across the ground like reaching fingers whenever the clouds drift across the moon.',
    'You tighten your grip on your flashlight, scanning the dark perimeter between the ancient evergreens.',
    'Even the nocturnal insects have gone dead silent—leaving an unnatural stillness hanging over the ridge.'
  ];

  return chapter.scenes.map((scene, sIdx) => {
    const enrichedLines = [];
    scene.lines.forEach((ln, lIdx) => {
      enrichedLines.push(ln);
      if (lIdx % 2 === 1 && lIdx < scene.lines.length - 1) {
        enrichedLines.push({
          speaker: 'Narrator',
          text: sensoryBeats[(sIdx * 3 + lIdx) % sensoryBeats.length]
        });
      }
    });
    return { ...scene, lines: enrichedLines };
  });
}
   

// --- Choice Continuity (whole-book memory) ---
// State is DERIVED from saved choices every time, so replays, new chapters and edits stay consistent.
// Options may carry:  flags:['x']  unflags:['x']  rel:{Caleb:2}  recap:'one sentence'  major:true  remember:'Caleb'
// `when` accepts: 'optionId' | 'flag:name' | 'rel:Caleb>=3' | '!<any of those>' | [all] | {any:[...]} | fn(state)
function computeStoryState(story) {
  const past = ((currentUser && currentUser.choiceHistory) || []).filter(c => c.storyId === story.id);
  const now = (typeof readerState !== 'undefined' && readerState && readerState.sessionChoices) || [];
  const chosen = new Set([...past, ...now].map(c => c.optionId));
  const st = { chosen, flags: {}, rel: {} };
  story.chapters.forEach(ch => (ch.scenes || []).forEach(sc => (sc.options || []).forEach(o => {
    if (!chosen.has(o.id)) return;
    (o.flags || []).forEach(f => { st.flags[f] = true; });
    (o.unflags || []).forEach(f => { delete st.flags[f]; });
    Object.entries(o.rel || {}).forEach(([k, v]) => { st.rel[k] = (st.rel[k] || 0) + v; });
  })));

  // Apply STATE_TRANSITIONS from state_machine.js to derive character states
  if (typeof STATE_TRANSITIONS !== 'undefined') {
    Object.entries(STATE_TRANSITIONS).forEach(([flag, transition]) => {
      if (st.flags[flag]) {
        if (transition.char && transition.newState) {
          const char = transition.char;
          const newState = transition.newState;
          // Clear all conflicting state flags for this character
          const allStates = ['loyal', 'hostile', 'lost', 'dead', 'sacrificed', 'neutral'];
          allStates.forEach(state => {
            delete st.flags[`state_${char}_${state}`];
          });
          // Apply new state
          st.flags[`state_${char}_${newState}`] = true;
        }
        // Handle injury/saved/guilt flags
        if (transition.injury) {
          st.flags[`injured_by_${transition.injury}`] = true;
        }
        if (transition.saved) {
          st.flags[`saved_by_${transition.saved}`] = true;
        }
        if (transition.guilt) {
          st.flags[`guilt_${transition.guilt}`] = true;
        }
      }
    });
  }

  return st;
}

function checkWhen(cond) {
  if (cond === undefined || cond === null) return true;
  const st = readerState.cont;
  if (typeof cond === 'function') return !!cond(st);
  if (Array.isArray(cond)) return cond.every(checkWhen);
  if (typeof cond === 'object') return Array.isArray(cond.any) ? cond.any.some(checkWhen) : true;

  // Handle negation: !flag:name, !optionId, !rel:Caleb>=3
  let neg = false;
  let key = cond;
  if (typeof cond === 'string' && cond.startsWith('!')) {
    neg = true;
    key = cond.slice(1);
  }

  let ok;
  if (key.startsWith('flag:')) {
    ok = !!st.flags[key.slice(5)];
  } else if (key.startsWith('rel:')) {
    const m = key.slice(4).match(/^(.+?)(>=|<=|>|<|=)(-?\d+)$/);
    const v = m ? (st.rel[m[1]] || 0) : 0, x = m ? Number(m[3]) : 0;
    ok = !m ? false : m[2] === '>=' ? v >= x : m[2] === '<=' ? v <= x : m[2] === '>' ? v > x : m[2] === '<' ? v < x : v === x;
  } else {
    ok = st.chosen.has(key);
  }
  return neg ? !ok : ok;
}

function resolveScene(scene) {
  const lines = scene.lines.filter(l => checkWhen(l.when));
  const out = { ...scene, lines: lines.length ? lines : [{ speaker: 'Narrator', text: '...' }] };
  if (scene.options) out.options = scene.options.filter(o => checkWhen(o.when));
  return out;
}

// Recap = hand-written parts (recap / recapParts) + AUTO sentences from earlier chosen options that have `recap:`.
// Auto sentences come from the previous `story.recapDepth` chapters (default 2) plus any option marked major:true.
function buildRecap(chapter) {
  const { story, chapterIndex } = readerState;
  const manual = Array.isArray(chapter.recapParts)
    ? chapter.recapParts.filter(p => checkWhen(p.when)).map(p => p.text)
    : (chapter.recap ? [chapter.recap] : []);
  const depth = story.recapDepth || 2;
  const auto = [];
  story.chapters.slice(0, chapterIndex).forEach((ch, idx) => (ch.scenes || []).forEach(sc => (sc.options || []).forEach(o => {
    if (o.recap && readerState.cont.chosen.has(o.id) && (chapterIndex - idx <= depth || o.major)) auto.push(o.recap);
  })));
  return [...manual, ...auto].join(' ');
}

function resolveChapterStartScene(chapter) {
  // Use entryScenes object { A: 0, B: 1, C: 2 } and check previous chapter outcome flags
  if (chapter.entryScenes && typeof chapter.entryScenes === 'object') {
    const entryScenes = chapter.entryScenes;
    // Determine which outcome from previous chapter (chX_outcome_A/B/C)
    // The chapter number is in chapter.number, so previous chapter is chapter.number - 1
    const prevChapterNum = chapter.number - 1;
    if (prevChapterNum >= 1) {
      const outcomeFlags = [`ch${prevChapterNum}_outcome_A`, `ch${prevChapterNum}_outcome_B`, `ch${prevChapterNum}_outcome_C`];
      for (const flag of outcomeFlags) {
        if (readerState.cont && readerState.cont.flags && readerState.cont.flags[flag]) {
          const outcomeKey = flag.slice(-1); // 'A', 'B', or 'C'
          if (entryScenes[outcomeKey] !== undefined) {
            return entryScenes[outcomeKey];
          }
        }
      }
    }
    // Fallback: if no outcome flag found, default to entry A (index 0)
    return entryScenes['A'] ?? 0;
  }
  // Legacy fallback for entryRoutes array
  if (Array.isArray(chapter.entryRoutes)) {
    const match = chapter.entryRoutes.find(route => checkWhen(route.when));
    return match && typeof match.sceneIndex === 'number' ? match.sceneIndex : 0;
  }
  return 0;
}

function launchChapter(storyId, chapterIndex = 0) {
  const story = getAllStories().find(s => s.id === storyId);
  if (!story || !story.chapters[chapterIndex]) return;

  // Enforce sequential completion rule even if called directly
  if (chapterIndex > 0) {
    const prevCh = story.chapters[chapterIndex - 1];
    const prevDone = currentUser && currentUser.completedEndings.some(e => e.chapterId === prevCh.id);
    if (!prevDone) {
      showToast(`Complete Chapter ${chapterIndex} first!`);
      openBookHub(storyId);
      return;
    }
  }

  const chapter = story.chapters[chapterIndex];
  const midSave = getMidChapterProgress(chapter.id);
  clearReaderTimers();

  readerState = {
    story,
    chapter,
    chapterIndex,
    rawScenes: buildExpandedChapterScenes(story, chapter),
    expandedScenes: [],
    sceneIndex: 0,
    lineIndex: midSave ? midSave.lineIndex : 0,
    relScore: midSave ? midSave.relScore : 1,
    activeNpcName: midSave ? midSave.activeNpcName : null,
    sessionChoices: midSave ? (midSave.sessionChoices || []) : [],
    dialogueLog: midSave ? (midSave.dialogueLog || []) : [],
    autoPlay: false,
    autoTimer: null,
    choiceTimer: null,
    isTyping: false,
    typeTimer: null
  };

  readerState.cont = computeStoryState(story);
  const startSceneIndex = resolveChapterStartScene(chapter);
  readerState.sceneIndex = midSave ? midSave.sceneIndex : startSceneIndex;

  recordPlayerBookActivity(story, chapter, readerState.sceneIndex);

  readerState.expandedScenes = readerState.rawScenes.map(resolveScene);
  const recapText = buildRecap(chapter);

  document.getElementById('autoplay-btn').classList.remove('active');
  document.getElementById('reader-book-title').textContent = `${story.title} — ${chapter.title}`;
  document.getElementById('reader-player-portrait').innerHTML = renderCharacterSVG(getActiveAvatar());

  // Hide NPC portrait initially until they enter the scene
  const npcSlot = document.getElementById('reader-npc-portrait');
  npcSlot.innerHTML = '';
  npcSlot.classList.add('hidden');

  navigateTo('reader');

  // Show "Previously On..." Recap before starting connected chapters (Chapter 2+)
  if (!midSave && recapText.trim().length > 0) {
    document.getElementById('reader-backdrop').style.background = readerState.expandedScenes[startSceneIndex].bg;
    document.getElementById('relationship-bar').innerHTML = '';
    document.getElementById('reader-active-stage').classList.add('hidden');
    document.getElementById('chapter-recap-overlay').classList.remove('hidden');
    document.getElementById('recap-badge').textContent = `Previously in ${story.title}...`;
    document.getElementById('recap-chapter-title').textContent = chapter.title;
    document.getElementById('recap-text').textContent = formatStoryText(recapText);
  } else {
    document.getElementById('chapter-recap-overlay').classList.add('hidden');
    document.getElementById('reader-active-stage').classList.remove('hidden');
    renderCurrentSceneLine();
  }
}

function dismissRecapAndStart() {
  playSfx('tap');
  document.getElementById('chapter-recap-overlay').classList.add('hidden');
  document.getElementById('reader-active-stage').classList.remove('hidden');
  renderCurrentSceneLine();
}

function highlightLocationsHTML(escapedText) {
  const places = [
    'Hollowbrook',
    'Timberline',
    'Main Street',
    "Miller’s Diner",
    "Miller's Diner",
    "Miller’s Creek",
    "Miller's Creek",
    'Hollow Oak',
    'Blackwater Sawmill',
    "St. Jude’s",
    "St. Jude's",
    'Hollowbrook High',
    'Blackwood Manor',
    'Briar Bog',
    'Elm Street',
    'County Road 9',
    'Sky-Tower 9',
    'Neo-Kyoto',
    'Astral Arena',
    'Grand Ballroom'
  ];

  let safe = escapedText
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');

  const pattern = new RegExp(`\\b(${places.map(p => p.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})\\b`, 'g');
  return safe.replace(pattern, '<span class="place-highlight">$1</span>');
}

function renderCurrentSceneLine() {
  const { story, expandedScenes, sceneIndex, lineIndex } = readerState;
  const scene = expandedScenes[sceneIndex];
  const line = scene.lines[lineIndex];

  document.getElementById('reader-backdrop').style.background = scene.bg;
  const pct = Math.round(((sceneIndex + (lineIndex + 1) / scene.lines.length) / expandedScenes.length) * 100);
  document.getElementById('reader-progress-bar').style.width = `${pct}%`;

  const formattedText = formatStoryText(line.text);
  const resolvedSpeaker = line.speaker === '{name}' ? getActiveAvatar().name : line.speaker;
  const nameTagEl = document.getElementById('speaker-name-tag');
  const textEl = document.getElementById('dialogue-text');
  const dialogueBox = textEl.parentElement;

  nameTagEl.textContent = resolvedSpeaker;

  // Player = Left, Narrator = Center, Other Characters = Right
  const isPlayer = line.speaker === '{name}';
  const isNarrator = line.speaker === 'Narrator';
  const alignClass = isNarrator ? 'align-center' : isPlayer ? 'align-left' : 'align-right';

  dialogueBox.classList.remove('align-left', 'align-center', 'align-right');
  dialogueBox.classList.add(alignClass);

  // Reveal NPC portrait & HUD badge ONLY when a cast character enters the scene
  const castMap = story.cast || {};
  const npcSlot = document.getElementById('reader-npc-portrait');

  if (castMap[line.speaker]) {
    readerState.activeNpcName = line.speaker;
    // Pass the NPC name to renderNpcSVG so it can look up full data from NPC_LOOKS
    // Also pass the optional expression field from the dialogue line
    const expr = line.expression || 'neutral';
    npcSlot.innerHTML = renderNpcSVG(line.speaker, expr);
    npcSlot.classList.remove('hidden');
    npcSlot.classList.remove('dimmed');
    document.getElementById('reader-player-portrait').classList.add('dimmed');
  } else {
    if (readerState.activeNpcName) {
      npcSlot.classList.add('dimmed');
    }
    document.getElementById('reader-player-portrait').classList.remove('dimmed');
  }

  if (readerState.activeNpcName) {
    const meterLabel = story.genre === 'Horror'
      ? `🕯️ ${readerState.activeNpcName} Bond`
      : `❤️ ${readerState.activeNpcName} Trust`;
    document.getElementById('relationship-bar').innerHTML = `
      <span class="rel-badge">${meterLabel}: <strong>${readerState.relScore}</strong></span>
    `;
  } else {
    document.getElementById('relationship-bar').innerHTML = '';
  }

  readerState.dialogueLog.push({ speaker: resolvedSpeaker, text: formattedText });
  saveMidChapterProgress(story.id, readerState.chapter.id, {
    sceneIndex,
    lineIndex,
    relScore: readerState.relScore,
    activeNpcName: readerState.activeNpcName,
    sessionChoices: readerState.sessionChoices,
    dialogueLog: readerState.dialogueLog
  });

  document.getElementById('choices-container').innerHTML = '';
  document.getElementById('timed-choice-bar').classList.add('hidden');
  document.getElementById('tap-continue-hint').classList.remove('hidden');

  clearInterval(readerState.typeTimer);
  readerState.isTyping = false;

  // Render full formatted text immediately & trigger Choices-style speech bubble pop
  textEl.innerHTML = highlightLocationsHTML(formattedText);
  dialogueBox.classList.remove('choices-bubble-pop');
  void dialogueBox.offsetWidth;
  dialogueBox.classList.add('choices-bubble-pop');

  onLineFinished();
}

function onLineFinished() {
  const scene = readerState.expandedScenes[readerState.sceneIndex];
  const isLastLineInScene = readerState.lineIndex >= scene.lines.length - 1;

  if (isLastLineInScene) {
    document.getElementById('tap-continue-hint').classList.add('hidden');
    renderSceneChoices(scene);
  } else if (readerState.autoPlay) {
    clearTimeout(readerState.autoTimer);
    readerState.autoTimer = setTimeout(() => {
      readerState.lineIndex++;
      renderCurrentSceneLine();
    }, 1500);
  }
}

function advanceDialogueOnClick() {
  const scene = readerState.expandedScenes[readerState.sceneIndex];
  if (readerState.lineIndex < scene.lines.length - 1) {
    playSfx('tap');
    readerState.lineIndex++;
    renderCurrentSceneLine();
  }
}

function renderSceneChoices(scene) {
  const container = document.getElementById('choices-container');
  const playerTrait = getActiveAvatar().trait;

  container.innerHTML = scene.options.map((opt, idx) => {
    const isTraitMatch = opt.trait && opt.trait === playerTrait;
    const isGem = Boolean(opt.gemCost);
    const badge = isGem
      ? `<span class="badge-gold">💎 ${opt.gemCost}</span>`
      : isTraitMatch
        ? `<span class="badge-gold">✦ ${opt.trait} Bonus</span>`
        : '';

    return `
      <button class="story-choice-btn ${isGem ? 'premium' : ''} ${isTraitMatch ? 'trait-locked' : ''}"
        onclick="selectStoryChoice(${idx})">
        <span>${formatStoryText(opt.text)}</span>
        ${badge}
      </button>
    `;
  }).join('');

  if (scene.timed) {
    const bar = document.getElementById('timed-choice-bar');
    const fill = document.getElementById('timed-choice-fill');
    bar.classList.remove('hidden');
    fill.style.transition = 'none';
    fill.style.width = '100%';
    setTimeout(() => {
      fill.style.transition = 'width 8s linear';
      fill.style.width = '0%';
    }, 30);

    clearTimeout(readerState.choiceTimer);
    readerState.choiceTimer = setTimeout(() => {
      showToast('⏱ Time expired! Default action taken.');
      selectStoryChoice(0);
    }, 8050);
  }
}

function selectStoryChoice(optionIdx) {
  clearTimeout(readerState.choiceTimer);
  document.getElementById('timed-choice-bar').classList.add('hidden');

  const scene = readerState.expandedScenes[readerState.sceneIndex];
  const opt = scene.options[optionIdx];
  const availableGems = currentUser ? currentUser.gems : 30;

  if (opt.gemCost && availableGems < opt.gemCost) {
    showToast(`Not enough Gems! You need ${opt.gemCost} 💎`);
    return;
  }

  playSfx('choice');
  if (opt.remember) showToast(`${opt.remember} will remember that.`);

  if (opt.gemCost && currentUser) {
    currentUser.gems -= opt.gemCost;
    updateHeaderAndVisibility();
  }

  const traitBonus = opt.trait && opt.trait === getActiveAvatar().trait ? 1 : 0;
  readerState.relScore += (opt.relDelta || 1) + traitBonus;

  const choiceRecord = {
    storyId: readerState.story.id,
    storyTitle: readerState.story.title,
    chapterId: readerState.chapter.id,
    choiceId: scene.choiceId,
    prompt: scene.prompt,
    optionId: opt.id,
    optionText: formatStoryText(opt.text),
    globalPct: opt.globalPct || 50
  };

  readerState.sessionChoices.push(choiceRecord);
  readerState.dialogueLog.push({ speaker: 'Your Choice', text: `➤ ${choiceRecord.optionText}` });

  if (currentUser) {
    const existingIdx = currentUser.choiceHistory.findIndex(c => c.choiceId === scene.choiceId);
    if (existingIdx >= 0) currentUser.choiceHistory[existingIdx] = choiceRecord;
    else currentUser.choiceHistory.push(choiceRecord);
    saveCurrentUser();
  }

  if (opt.endingTitle) {
    finishChapter(opt);
  } else {
    readerState.sceneIndex = opt.nextScene ?? readerState.sceneIndex + 1;
    readerState.lineIndex = 0;
    readerState.cont = computeStoryState(readerState.story);
    readerState.expandedScenes[readerState.sceneIndex] = resolveScene(readerState.rawScenes[readerState.sceneIndex]);
    renderCurrentSceneLine();
  }
}

function finishChapter(endingOpt) {
  clearReaderTimers();
  clearMidChapterProgress(readerState.chapter.id);
  playSfx('win');

  const gemsReward = 10;
  if (currentUser) {
    currentUser.gems += gemsReward;
    const alreadyCleared = currentUser.completedEndings.some(e => e.chapterId === readerState.chapter.id);
    if (!alreadyCleared) {
      currentUser.completedEndings.push({
        storyId: readerState.story.id,
        storyTitle: readerState.story.title,
        chapterId: readerState.chapter.id,
        endingTitle: endingOpt.endingTitle,
        endingType: endingOpt.endingType
      });
    }
    recordPlayerBookActivity(readerState.story, readerState.chapter, 0);
    saveCurrentUser();
    updateHeaderAndVisibility();
  }

  document.getElementById('ending-chapter-badge').textContent = readerState.chapter.title;
  document.getElementById('ending-title').textContent = endingOpt.endingTitle;
  document.getElementById('ending-summary-text').textContent = formatStoryText(endingOpt.endingDesc);
  document.getElementById('ending-gems-earned').textContent = currentUser ? `+${gemsReward} 💎` : 'Guest (Unsaved)';
  document.getElementById('ending-type-label').textContent = endingOpt.endingType;

  const hasNextChapter = readerState.chapterIndex + 1 < readerState.story.chapters.length;
  const nextBtn = document.getElementById('next-chapter-btn');
  nextBtn.classList.toggle('hidden', !hasNextChapter);
  if (hasNextChapter) {
    const nextCh = readerState.story.chapters[readerState.chapterIndex + 1];
    const alreadyUnlocked = currentUser && (currentUser.unlockedChapters || []).includes(nextCh.id);
    nextBtn.textContent = alreadyUnlocked
      ? `Play Chapter ${readerState.chapterIndex + 2} →`
      : `Unlock Chapter ${readerState.chapterIndex + 2} (1 🔑) →`;
  }

  document.getElementById('ending-choices-list').innerHTML = readerState.sessionChoices.map(c => `
    <div class="stat-row-card">
      <div style="display:flex;justify-content:space-between;gap:10px;">
        <strong>${c.optionText}</strong>
        <span class="badge-gold">${c.globalPct}% chose this</span>
      </div>
      <div class="stat-bar-track">
        <div class="stat-bar-fill" style="width:${c.globalPct}%"></div>
      </div>
      <small class="muted">${c.prompt}</small>
    </div>
  `).join('');

  navigateTo('ending');
}

function playNextChapterFromEnding() {
  const nextIdx = readerState.chapterIndex + 1;
  if (nextIdx < readerState.story.chapters.length) {
    unlockAndPlayChapter(readerState.story.id, nextIdx);
  }
}

function toggleAutoPlay() {
  readerState.autoPlay = !readerState.autoPlay;
  document.getElementById('autoplay-btn').classList.toggle('active', readerState.autoPlay);
  if (readerState.autoPlay && !readerState.isTyping) onLineFinished();
}

function openStoryLog() {
  document.getElementById('story-log-entries').innerHTML = readerState.dialogueLog.map(entry => `
    <div class="log-item">
      <strong style="color:var(--gold)">${entry.speaker}:</strong> ${entry.text}
    </div>
  `).join('');
  document.getElementById('modal-story-log').classList.remove('hidden');
}

function exitReader() {
  clearReaderTimers();
  readerState.isTyping = false;
  readerState.autoPlay = false;
  const autoBtn = document.getElementById('autoplay-btn');
  if (autoBtn) autoBtn.classList.remove('active');
  renderLibrary();
  openBookHub(readerState.story.id);
}

function clearReaderTimers() {
  clearInterval(readerState.typeTimer);
  clearTimeout(readerState.autoTimer);
  clearTimeout(readerState.choiceTimer);
}

// --- Community & Spoiler-Free Achieved Stats ---
function renderStatsView() {
  if (!currentUser) return;
  const stories = getAllStories();
  const choices = currentUser.choiceHistory;
  const rarest = choices.length ? Math.min(...choices.map(c => c.globalPct)) + '%' : '—';

  document.getElementById('player-kpi-grid').innerHTML = `
    <div class="kpi-card"><span>Chapters Cleared</span><strong>${currentUser.completedEndings.length}</strong></div>
    <div class="kpi-card"><span>Choices Achieved</span><strong>${choices.length}</strong></div>
    <div class="kpi-card"><span>Rarest Choice Made</span><strong>${rarest}</strong></div>
    <div class="kpi-card"><span>Daily Keys</span><strong>${currentUser.keys} 🔑</strong></div>
  `;

  if (!stories.some(s => s.id === activeStatsStoryId)) activeStatsStoryId = stories[0].id;

  document.getElementById('stats-story-tabs').innerHTML = stories.map(s => `
    <button class="filter-chip ${s.id === activeStatsStoryId ? 'active' : ''}"
      onclick="selectStatsStory('${s.id}')">${s.title}</button>
  `).join('');

  const achievedForBook = choices.filter(c => c.storyId === activeStatsStoryId);
  const container = document.getElementById('achieved-choices-container');

  if (!achievedForBook.length) {
    container.innerHTML = `
      <div style="text-align:center;padding:24px 10px;">
        <p class="muted" style="margin-bottom:14px;">You haven't unlocked any choices in this story yet. Unplayed chapters stay hidden so nothing is spoiled!</p>
        <button class="btn-primary" onclick="openBookHub('${activeStatsStoryId}')">Open Chapters</button>
      </div>
    `;
    return;
  }

  container.innerHTML = achievedForBook.map(c => `
    <div class="stat-row-card">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
        <div>
          <small class="muted">${c.prompt}</small>
          <div><strong>✓ ${c.optionText}</strong></div>
        </div>
        <span class="badge-gold">${c.globalPct}% of players chose this</span>
      </div>
      <div class="stat-bar-track">
        <div class="stat-bar-fill" style="width:${c.globalPct}%"></div>
      </div>
    </div>
  `).join('');
}

function selectStatsStory(storyId) {
  activeStatsStoryId = storyId;
  renderStatsView();
}

// --- Auth, Profile & Self-Service Password Change ---
function switchAuthTab(tab) {
  document.getElementById('tab-signin').classList.toggle('active', tab === 'signin');
  document.getElementById('tab-register').classList.toggle('active', tab === 'register');
  document.getElementById('signin-form').classList.toggle('hidden', tab !== 'signin');
  document.getElementById('register-form').classList.toggle('hidden', tab !== 'register');
}

async function handleForgotPassword() {
  const emailInput = document.getElementById('signin-email');
  const email = (emailInput?.value || '').trim().toLowerCase();

  if (!email) {
    showToast('Type your email address above first, then click Forgot password.');
    emailInput?.focus();
    return;
  }

  const { error } = await sb.auth.resetPasswordForEmail(email, {
    redirectTo: 'https://yoshiroww.github.io/chronicles-app/reset-password.html'
  });

  if (error) {
    showToast('Could not send reset email: ' + error.message);
    return;
  }

  showToast(`Password reset link sent to ${email}! Check your inbox.`);
}

async function submitNewPassword(e) {
  e.preventDefault();
  const newPassword = document.getElementById('new-reset-password').value;
  if (!newPassword || newPassword.length < 6) {
    showToast('Password must be at least 6 characters.');
    return;
  }

  const { error } = await sb.auth.updateUser({ password: newPassword });
  if (error) {
    showToast('Password update failed: ' + error.message);
    return;
  }

  document.getElementById('new-reset-password').value = '';
  closeModal('modal-reset-password');
  showToast('Password updated! You are now signed in.');
}
async function handleSignIn(e) {
  e.preventDefault();
  const id = document.getElementById('signin-email').value.trim().toLowerCase();
  const password = document.getElementById('signin-password').value;
  const accounts = getAccounts();

  const { data, error } = await sb.auth.signInWithPassword({ email: id, password });
  if (error) {
    showToast(error.message || 'Invalid email or password.');
    return;
  }



  supabaseUser = data.user;
  const cloudData = await loadCloudProgress();
  const todayStr = new Date().toISOString().slice(0, 10);

  let base = id.split('@')[0].replace(/[^A-Za-z0-9_.-]/g, '').slice(0, 16);
  if (base.length < 3) base = (base + 'reader').slice(0, 16);

  const acc = cloudData || {
    username: base,
    email: id,
    role: 'player',
    gems: 30,
    keys: DAILY_KEYS_AMOUNT,
    lastKeyGrantDate: todayStr,
    unlockedChapters: [],
    avatar: createDefaultAvatar('female'),
    completedEndings: [],
    choiceHistory: [],
    streak: 0,
    lastStreakDate: '',
    redeemedPromos: []
  };

  acc.email = id;
  acc.lastLoginAt = new Date().toISOString();
  delete acc.password;
  accounts[acc.username.toLowerCase()] = acc;
  saveAccounts(accounts);

  currentUser = acc;
  syncDailyKeys(currentUser);
  saveCurrentUser();
  localStorage.setItem(STORAGE_KEYS.SESSION, acc.username.toLowerCase());
  updateHeaderAndVisibility();
  showToast(`Welcome back, ${acc.username}! (${currentUser.keys} 🔑 Keys ready)`);
  navigateTo(acc.role === 'admin' ? 'admin' : 'library');
}

async function handleRegister(e) {
  e.preventDefault();
  const email = document.getElementById('reg-email').value.trim().toLowerCase();
  const password = document.getElementById('reg-password').value;
  const accounts = getAccounts();

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    showToast('Please enter a valid email address.');
    return;
  }
  if (password.length < 6) {
    showToast('Password must be at least 6 characters.');
    return;
  }

  const { data, error } = await sb.auth.signUp({ email, password });
  if (error) {
    showToast(error.message || 'Could not create account.');
    return;
  }

  supabaseUser = data.user;

  let base = email.split('@')[0].replace(/[^A-Za-z0-9_.-]/g, '').slice(0, 16);
  if (base.length < 3) base = (base + 'reader').slice(0, 16);
  let username = base;
  for (let i = 2; accounts[username.toLowerCase()]; i++) username = base + i;

  const todayStr = new Date().toISOString().slice(0, 10);
  const newAcc = {
    username,
    email,
    role: 'player',
    gems: 30,
    keys: DAILY_KEYS_AMOUNT,
    lastKeyGrantDate: todayStr,
    lastLoginAt: new Date().toISOString(),
    unlockedChapters: [],
    avatar: createDefaultAvatar('female'),
    completedEndings: [],
    choiceHistory: [],
    streak: 0,
    lastStreakDate: '',
    redeemedPromos: []
  };

  accounts[username.toLowerCase()] = newAcc;
  saveAccounts(accounts);
  currentUser = newAcc;
  await saveCloudProgress(newAcc);
  localStorage.setItem(STORAGE_KEYS.SESSION, username.toLowerCase());
  updateHeaderAndVisibility();
  showToast('Account created! +30 💎 & +4 🔑 added.');
  navigateTo('creator');
}

function continueAsGuest() {
  supabaseUser = null;
  currentUser = null;
  localStorage.removeItem(STORAGE_KEYS.SESSION);
  updateHeaderAndVisibility();
  navigateTo('library');
}

async function signOutUser() {
  await sb.auth.signOut();
  supabaseUser = null;
  currentUser = null;
  localStorage.removeItem(STORAGE_KEYS.SESSION);
  if (window.location.hash === '#admin') {
    history.replaceState(null, '', window.location.pathname + window.location.search);
  }
  updateHeaderAndVisibility();
  showToast('Signed out.');
  navigateTo('library');
}

function renderProfileView() {
  if (!currentUser) return;
  syncDailyKeys(currentUser);
  document.getElementById('profile-avatar-svg').innerHTML = renderCharacterSVG(currentUser.avatar);
  document.getElementById('profile-username-title').textContent = currentUser.username;
  document.getElementById('profile-role-badge').textContent = currentUser.role === 'admin' ? 'Administrator' : 'Reader Account';
  document.getElementById('profile-gems').textContent = currentUser.gems;
  document.getElementById('profile-keys').textContent = currentUser.keys;
  document.getElementById('profile-endings').textContent = currentUser.completedEndings.length;

  document.getElementById('achievements-grid').innerHTML = ACHIEVEMENTS_LIST.map(a => {
    const unlocked = a.check(currentUser);
    return `
      <div class="ach-card ${unlocked ? 'unlocked' : ''}">
        <div style="font-size:1.4rem;margin-bottom:4px;">${a.icon}</div>
        <strong>${a.title}</strong>
        <p class="muted" style="font-size:0.8rem;">${a.desc}</p>
      </div>
    `;
  }).join('');

  document.getElementById('cp-feedback').textContent = '';
  document.getElementById('change-password-form').reset();
}

async function handleChangeOwnPassword(e) {
  e.preventDefault();
  if (!currentUser) return;
  const cur = document.getElementById('cp-current').value;
  const next = document.getElementById('cp-new').value;
  const conf = document.getElementById('cp-confirm').value;
  const fb = document.getElementById('cp-feedback');
  const fail = (msg) => { fb.style.color = '#fda4af'; fb.textContent = msg; };

  if (next.length < 6) return fail('Password must be at least 6 characters.');
  if (next !== conf) return fail('New passwords do not match.');

  // Normal case: verify the current password with Supabase (the real source of truth).
  if (!isRecoverySession) {
    if (!cur) return fail('Enter your current password.');
    if (next === cur) return fail('New password must be different from current password.');
    const email = (supabaseUser && supabaseUser.email) || currentUser.email;
    if (!email) return fail('Could not find your account email. Please sign in again.');
    const { error: verifyError } = await sb.auth.signInWithPassword({ email, password: cur });
    if (verifyError) return fail('Current password is incorrect.');
  }

  const { error } = await sb.auth.updateUser({ password: next });
  if (error) return fail(error.message);

  isRecoverySession = false;
  delete currentUser.password; // never keep a password in the saved player data
  saveCurrentUser();           // re-saves the player data without it
  fb.style.color = '#6ee7b7';
  fb.textContent = '✓ Password updated successfully!';
  e.target.reset();
  showToast('Password updated!');
}

// --- Daily Streak & Promo Codes ---
function openStreakModal() {
  const streak = currentUser ? (currentUser.streak || 0) : 0;
  const rewards = [5, 10, 15, 20, 25, 30, 50];
  document.getElementById('streak-days-grid').innerHTML = rewards.map((amt, i) => `
    <div class="streak-day ${i < streak ? 'claimed' : ''}">
      <div>Day ${i + 1}</div>
      <strong>+${amt}💎</strong>
    </div>
  `).join('');
  document.getElementById('modal-streak').classList.remove('hidden');
}

function claimDailyStreak() {
  if (!currentUser) {
    showToast('Sign in to claim Daily Check-In Gems!');
    return;
  }
  const today = new Date().toDateString();
  if (currentUser.lastStreakDate === today) {
    showToast('Already claimed today! Come back tomorrow.');
    return;
  }
  const rewards = [5, 10, 15, 20, 25, 30, 50];
  const dayIdx = (currentUser.streak || 0) % 7;
  const earned = rewards[dayIdx];

  currentUser.streak = (currentUser.streak || 0) + 1;
  currentUser.lastStreakDate = today;
  currentUser.gems += earned;
  saveCurrentUser();
  updateHeaderAndVisibility();
  openStreakModal();
  showToast(`Day ${currentUser.streak} streak! +${earned} 💎 claimed!`);
}

function redeemPromoCode() {
  if (!currentUser) {
    showToast('Sign in to redeem promo codes!');
    return;
  }
  const input = document.getElementById('redeem-code-input');
  const code = input.value.trim().toUpperCase();
  const promos = getPromos();

  if (!promos[code]) {
    showToast('Invalid promo code.');
    return;
  }
  if ((currentUser.redeemedPromos || []).includes(code)) {
    showToast('You already redeemed this code.');
    return;
  }

  currentUser.redeemedPromos = [...(currentUser.redeemedPromos || []), code];
  currentUser.gems += promos[code];
  saveCurrentUser();
  updateHeaderAndVisibility();
  input.value = '';
  showToast(`Promo redeemed! +${promos[code]} 💎`);
}

// --- Private Admin Console ---
let adminCloudCache = [];

async function fetchAllCloudAccounts() {
  if (!currentUser || currentUser.role !== 'admin') return [];
  const { data, error } = await sb
    .from('user_progress')
    .select('user_id, data, updated_at')
    .order('updated_at', { ascending: false });

  if (error) {
    console.error('Admin fetch error:', error.message);
    showToast('Failed to load cloud players.');
    return [];
  }

  adminCloudCache = (data || [])
    .filter(row => row.data && row.data.username)
    .map(row => ({
      user_id: row.user_id,
      cloudUpdatedAt: row.updated_at,
      ...row.data
    }));

  return adminCloudCache;
}

async function renderAdminView() {
  if (!currentUser || currentUser.role !== 'admin') return;
  const accounts = await fetchAllCloudAccounts();
  const totalGems = accounts.reduce((sum, a) => sum + (a.gems || 0), 0);
  const totalKeys = accounts.reduce((sum, a) => sum + (a.keys || 0), 0);
  const totalEndings = accounts.reduce((sum, a) => sum + (a.completedEndings?.length || 0), 0);

  document.getElementById('admin-kpi-grid').innerHTML = `
    <div class="kpi-card"><span>Joined Accounts</span><strong>${accounts.length}</strong></div>
    <div class="kpi-card"><span>Total Gems Held</span><strong>${totalGems} 💎</strong></div>
    <div class="kpi-card"><span>Total Keys Held</span><strong>${totalKeys} 🔑</strong></div>
    <div class="kpi-card"><span>Chapters Cleared</span><strong>${totalEndings}</strong></div>
  `;

  renderAdminAccountsTable();
  renderAdminPromoList();
}

function switchAdminSubtab(subtab, btn) {
  document.querySelectorAll('.admin-tabs .filter-chip').forEach(c => c.classList.remove('active'));
  if (btn) btn.classList.add('active');
  document.getElementById('admin-subtab-accounts').classList.toggle('hidden', subtab !== 'accounts');
  document.getElementById('admin-subtab-promos').classList.toggle('hidden', subtab !== 'promos');
}

function renderAdminAccountsTable() {
  const query = (document.getElementById('admin-search-input').value || '').toLowerCase();
  const accounts = adminCloudCache.filter(a =>
    (a.username || '').toLowerCase().includes(query) ||
    (a.email || '').toLowerCase().includes(query)
  );

  document.getElementById('admin-accounts-tbody').innerHTML = accounts.map(acc => `
    <tr>
      <td><strong>${acc.username}</strong>${acc.email ? `<div class="muted" style="font-size:.8em">${acc.email}</div>` : ''} ${acc.role === 'admin' ? '<span class="badge-gold">Admin</span>' : ''}</td>
      <td>${acc.avatar?.name || 'Reader'} (${acc.avatar?.gender || 'female'})</td>
      <td>${acc.gems ?? 0} 💎</td>
      <td>${acc.keys ?? 4} 🔑</td>
      <td>${acc.completedEndings?.length || 0}</td>
      <td>
        <button class="hud-btn" onclick="openAdminEditModal('${acc.user_id}')">Edit</button>
        ${acc.role !== 'admin' ? `<button class="hud-btn" style="color:#fda4af" onclick="deletePlayerAccount('${acc.user_id}')">Delete</button>` : ''}
      </td>
    </tr>
  `).join('');
}

function formatAdminDateTime(isoString) {
  if (!isoString) return 'No login recorded yet';
  const dt = new Date(isoString);
  if (isNaN(dt.getTime())) return 'No login recorded yet';
  return dt.toLocaleString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
}

function openAdminEditModal(userId) {
  const acc = adminCloudCache.find(a => a.user_id === userId);
  if (!acc) return;
  document.getElementById('edit-acc-title').textContent = acc.username;
  document.getElementById('edit-acc-username').value = userId;
  document.getElementById('edit-acc-gems').value = acc.gems ?? 0;
  document.getElementById('edit-acc-keys').value = acc.keys ?? 4;
  document.getElementById('edit-acc-charname').value = acc.avatar?.name || '';

  const pwInput = document.getElementById('edit-acc-password');
  if (pwInput) pwInput.value = '';

  const lastLoginRaw = acc.lastLoginAt || acc.cloudUpdatedAt || null;
  document.getElementById('edit-acc-lastlogin').textContent = formatAdminDateTime(lastLoginRaw);

  const lastBookEl = document.getElementById('edit-acc-lastbook');
  const booksListEl = document.getElementById('edit-acc-bookslist');
  const allStories = getAllStories();

  // Build unified map of books played from playedBooks + historical completedEndings/choiceHistory
  const booksMap = {};
  if (acc.playedBooks && typeof acc.playedBooks === 'object') {
    Object.values(acc.playedBooks).forEach(entry => {
      booksMap[entry.storyId] = {
        title: entry.title,
        chapterNumber: entry.lastChapterNumber || entry.chapterNumber || 1,
        sceneIndex: entry.sceneIndex ?? 0
      };
    });
  }

  (acc.completedEndings || []).forEach(end => {
    const storyMeta = allStories.find(s => s.id === end.storyId);
    const chObj = storyMeta?.chapters.find(c => c.id === end.chapterId);
    const chNum = chObj ? chObj.number : 1;
    if (!booksMap[end.storyId]) {
      booksMap[end.storyId] = {
        title: end.storyTitle || storyMeta?.title || end.storyId,
        chapterNumber: chNum,
        sceneIndex: 0
      };
    } else if (chNum > booksMap[end.storyId].chapterNumber) {
      booksMap[end.storyId].chapterNumber = chNum;
    }
  });

  (acc.choiceHistory || []).forEach(ch => {
    const storyMeta = allStories.find(s => s.id === ch.storyId);
    const chObj = storyMeta?.chapters.find(c => c.id === ch.chapterId);
    const chNum = chObj ? chObj.number : 1;
    if (!booksMap[ch.storyId]) {
      booksMap[ch.storyId] = {
        title: ch.storyTitle || storyMeta?.title || ch.storyId,
        chapterNumber: chNum,
        sceneIndex: 0
      };
    }
  });

  const bookEntries = Object.values(booksMap);

  if (acc.lastPlayedBook && acc.lastPlayedBook.title) {
    lastBookEl.textContent = `${acc.lastPlayedBook.title} (Ch. ${acc.lastPlayedBook.chapterNumber || 1})`;
  } else if (bookEntries.length > 0) {
    const fallbackLast = bookEntries[bookEntries.length - 1];
    lastBookEl.textContent = `${fallbackLast.title} (Ch. ${fallbackLast.chapterNumber})`;
  } else {
    lastBookEl.textContent = 'None played yet';
  }

  if (bookEntries.length === 0) {
    booksListEl.innerHTML = `<span class="muted" style="font-style:italic; font-size:0.84rem;">No books played yet</span>`;
  } else {
    booksListEl.innerHTML = bookEntries.map(b => `
      <div style="display:flex; justify-content:space-between; align-items:center; background:rgba(0,0,0,0.3); padding:6px 10px; border-radius:6px; font-size:0.84rem;">
        <strong>${b.title}</strong>
        <span class="muted">Chapter ${b.chapterNumber}</span>
      </div>
    `).join('');
  }

  document.getElementById('modal-admin-edit').classList.remove('hidden');
}

async function saveAdminAccountEdit(e) {
  e.preventDefault();
  const userId = document.getElementById('edit-acc-username').value;
  const acc = adminCloudCache.find(a => a.user_id === userId);
  if (!acc) return;

  const updatedData = { ...acc };
  delete updatedData.user_id;
  delete updatedData.cloudUpdatedAt;
  updatedData.gems = parseInt(document.getElementById('edit-acc-gems').value, 10) || 0;
  updatedData.keys = parseInt(document.getElementById('edit-acc-keys').value, 10) || 0;
  if (!updatedData.avatar) updatedData.avatar = createDefaultAvatar('female');
  updatedData.avatar.name = document.getElementById('edit-acc-charname').value.trim();

  const newPw = (document.getElementById('edit-acc-password')?.value || '').trim();
  if (newPw) {
    updatedData.adminResetPassword = newPw;
  }

  const { error } = await sb
    .from('user_progress')
    .update({
      data: updatedData,
      updated_at: new Date().toISOString()
    })
    .eq('user_id', userId);

  if (error) {
    showToast('Cloud update failed: ' + error.message);
    return;
  }

  if (supabaseUser && supabaseUser.id === userId) {
    currentUser = updatedData;
    saveCurrentUser();
    updateHeaderAndVisibility();
  }

  closeModal('modal-admin-edit');
  await renderAdminView();
  showToast(`Updated ${updatedData.username}`);
}

async function deletePlayerAccount(userId) {
  const { error } = await sb
    .from('user_progress')
    .delete()
    .eq('user_id', userId);

  if (error) {
    showToast('Delete failed: ' + error.message);
    return;
  }

  await renderAdminView();
  showToast('Player progress deleted.');
}

async function grantAllBonusGems() {
  if (!currentUser || currentUser.role !== 'admin') return;
  for (const acc of adminCloudCache) {
    const updatedData = { ...acc, gems: (acc.gems || 0) + 25 };
    delete updatedData.user_id;
    delete updatedData.cloudUpdatedAt;
    await sb
      .from('user_progress')
      .update({
        data: updatedData,
        updated_at: new Date().toISOString()
      })
      .eq('user_id', acc.user_id);

    if (supabaseUser && supabaseUser.id === acc.user_id) {
      currentUser = updatedData;
      saveCurrentUser();
      updateHeaderAndVisibility();
    }
  }
  await renderAdminView();
  showToast('Granted +25 Gems to all cloud players!');
}

function grantAllBonusKeys() {
  const accounts = getAccounts();
  Object.values(accounts).forEach(acc => { acc.keys = (acc.keys || 0) + 4; });
  saveAccounts(accounts);
  if (currentUser) currentUser = accounts[currentUser.username.toLowerCase()];
  updateHeaderAndVisibility();
  renderAdminView();
  showToast('Granted +4 🔑 to all accounts!');
}

function createPromoCode(e) {
  e.preventDefault();
  const code = document.getElementById('promo-new-code').value.trim().toUpperCase();
  const gems = parseInt(document.getElementById('promo-new-gems').value, 10) || 25;
  const promos = getPromos();
  promos[code] = gems;
  localStorage.setItem(STORAGE_KEYS.PROMOS, JSON.stringify(promos));
  e.target.reset();
  renderAdminPromoList();
  showToast(`Promo code ${code} (+${gems} 💎) created!`);
}

function renderAdminPromoList() {
  const promos = getPromos();
  document.getElementById('admin-promo-list').innerHTML = Object.entries(promos).map(([code, gems]) => `
    <span class="badge-gold promo-chip" data-code="${code}">
      ${code}: +${gems} 💎
      <button class="promo-delete-btn" data-code="${code}" title="Delete promo code" aria-label="Delete ${code}">✕</button>
    </span>
  `).join('');

  // Attach click handlers for delete buttons
  document.querySelectorAll('.promo-delete-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const code = btn.dataset.code;
      confirmDeletePromoCode(code);
    });
  });
}

function confirmDeletePromoCode(code) {
  // Enforce admin check
  if (!currentUser || currentUser.role !== 'admin') {
    showToast('Only administrators can delete promo codes.');
    return;
  }

  // Create confirmation modal using existing modal pattern
  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay';
  overlay.innerHTML = `
    <div class="modal-box" style="max-width:400px;">
      <div class="modal-header">
        <h3>Delete Promo Code</h3>
        <button class="icon-btn" onclick="closeModalOnBg({target: {id: 'modal-delete-promo'}}, 'modal-delete-promo')">✕</button>
      </div>
      <p class="muted" style="margin-bottom:18px;">Delete promo code <strong>${code}</strong>? This cannot be undone.</p>
      <p class="muted" style="font-size:0.85rem; margin-bottom:20px;">Players who already redeemed it will keep their Gems.</p>
      <div style="display:flex;gap:10px;justify-content:flex-end;">
        <button class="btn-secondary" onclick="closeModal('modal-delete-promo')">Cancel</button>
        <button class="btn-danger" onclick="deletePromoCodeConfirmed('${code}')">Delete</button>
      </div>
    </div>
  `;
  overlay.id = 'modal-delete-promo';
  overlay.onclick = (e) => closeModalOnBg(e, 'modal-delete-promo');
  document.body.appendChild(overlay);
  // Remove hidden class to show
  setTimeout(() => overlay.classList.remove('hidden'), 10);
}

function deletePromoCodeConfirmed(code) {
  // Enforce admin check again (security)
  if (!currentUser || currentUser.role !== 'admin') {
    showToast('Only administrators can delete promo codes.');
    return;
  }

  const promos = getPromos();
  if (!promos[code]) {
    showToast('Promo code not found.');
    closeModal('modal-delete-promo');
    return;
  }

  // Delete from localStorage
  delete promos[code];
  localStorage.setItem(STORAGE_KEYS.PROMOS, JSON.stringify(promos));

  // Close modal and re-render
  closeModal('modal-delete-promo');
  renderAdminPromoList();
  showToast(`Promo code ${code} deleted`);
}

// --- Modal Helpers & Boot ---
function closeModal(id) {
  const modal = document.getElementById(id);
  if (modal) {
    modal.classList.add('hidden');
    // Remove dynamic modals from DOM
    if (id === 'modal-delete-promo') {
      setTimeout(() => modal.remove(), 300);
    }
  }
}

function closeModalOnBg(e, id) {
  if (e.target.id === id) closeModal(id);
}

window.addEventListener('keydown', (e) => {
  if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'a') {
    navigateTo(currentUser && currentUser.role === 'admin' ? 'admin' : 'auth');
  }
});

(function initApp() {
  const savedSession = localStorage.getItem(STORAGE_KEYS.SESSION);
  if (savedSession) {
    const accounts = getAccounts();
    if (accounts[savedSession]) {
      currentUser = accounts[savedSession];
      syncDailyKeys(currentUser);
    }
  }

  updateHeaderAndVisibility();
  renderLibrary();

  if (window.location.hash === '#admin') {
    navigateTo(currentUser && currentUser.role === 'admin' ? 'admin' : 'auth');
  }
})();
// --- Story Reset & Half-Key + 10 Gems Refund ---
function calculateStoryResetRefund(story) {
  if (!currentUser || !story) return { keysSpent: 0, keysRefund: 0, gemsRefund: 0, keyUnlocks: 0, gemUnlocks: 0 };
  // Chapter 1 (index 0) is always free; count paid unlocked chapters (index >= 1)
  const paidChapterIds = story.chapters.slice(1).map(ch => ch.id);

  // Handle both old format (array of strings) and new format (array of objects with id + currency)
  const unlocked = currentUser.unlockedChapters || [];
  let keyUnlocks = 0;
  let gemUnlocks = 0;

  paidChapterIds.forEach(id => {
    const found = unlocked.find(u => {
      if (typeof u === 'string') return u === id;
      if (typeof u === 'object' && u.id) return u.id === id;
      return false;
    });
    if (found) {
      if (typeof found === 'object' && found.currency === 'gem') {
        gemUnlocks++;
      } else {
        keyUnlocks++;
      }
    }
  });

  const keysSpent = keyUnlocks + gemUnlocks; // Total chapters unlocked
  // Refund: 1 Key per key-unlocked chapter, 15 Gems per gem-unlocked chapter
  const keysRefund = keyUnlocks;
  const gemsRefund = gemUnlocks * 15;

  return { keysSpent, keysRefund, gemsRefund, keyUnlocks, gemUnlocks };
}

function openResetStoryModal() {
  if (!currentUser) return;
  const story = getAllStories().find(s => s.id === activeHubStoryId);
  if (!story) return;

  const { keysSpent, keysRefund, gemsRefund, keyUnlocks, gemUnlocks } = calculateStoryResetRefund(story);
  document.getElementById('reset-story-warning-text').textContent =
    `Are you sure you want to reset "${story.title}"? You unlocked ${keysSpent} chapter${keysSpent === 1 ? '' : 's'} (${keyUnlocks} with Keys, ${gemUnlocks} with Gems).`;

  let refundText = `+${keysRefund} 🔑 Key${keysRefund === 1 ? '' : 's'}`;
  if (gemsRefund > 0) refundText += ` & +${gemsRefund} 💎 Diamonds`;
  document.getElementById('reset-refund-preview').textContent = refundText;

  document.getElementById('modal-reset-story').classList.remove('hidden');
}

function confirmResetStory() {
  if (!currentUser) return;
  const story = getAllStories().find(s => s.id === activeHubStoryId);
  if (!story) return;

  const { keysRefund, gemsRefund } = calculateStoryResetRefund(story);
  const storyChapterIds = story.chapters.map(c => c.id);

  // Wipe unlocked chapters (handling new object format), completed endings, and choice history for this story only
  currentUser.unlockedChapters = (currentUser.unlockedChapters || []).filter(u => {
    const id = typeof u === 'object' ? u.id : u;
    return !storyChapterIds.includes(id);
  });
  currentUser.completedEndings = currentUser.completedEndings.filter(e => e.storyId !== story.id);
  currentUser.choiceHistory = currentUser.choiceHistory.filter(c => c.storyId !== story.id);
  storyChapterIds.forEach(id => clearMidChapterProgress(id));

  // Apply refund
  currentUser.keys += keysRefund;
  currentUser.gems += gemsRefund;

  saveCurrentUser();
  updateHeaderAndVisibility();
  closeModal('modal-reset-story');
  renderLibrary();
  openBookHub(story.id);

  const rewardMsg = gemsRefund > 0
    ? `+${keysRefund} 🔑 & +${gemsRefund} 💎 refunded!`
    : `+${keysRefund} 🔑 refunded!`;
  showToast(`Story reset! ${rewardMsg}`);
}

// --- Clickable Diamonds Vault Modal ---
function openGemsModal() {
  const bal = currentUser ? currentUser.gems : 30;
  document.getElementById('gems-modal-balance').textContent = bal;
  document.getElementById('modal-gems').classList.remove('hidden');
}

function exchangeGemsForKey() {
  if (!currentUser) {
    showToast('Sign in first to exchange Diamonds for Keys!');
    return;
  }
  if (currentUser.gems < 15) {
    showToast('You need at least 15 💎 Diamonds for 1 Key.');
    return;
  }
  currentUser.gems -= 15;
  currentUser.keys += 1;
  saveCurrentUser();
  updateHeaderAndVisibility();
  document.getElementById('gems-modal-balance').textContent = currentUser.gems;
  if (document.getElementById('view-chapters').classList.contains('active')) {
    openBookHub(activeHubStoryId);
  }
  showToast('Exchanged 15 💎 for +1 🔑 Key!');
}
window.addEventListener("DOMContentLoaded", async () => {
  try {
    const { data: { session } } = await sb.auth.getSession();
    if (session?.user) {
      supabaseUser = session.user;
      const cloudData = await loadCloudProgress();
      if (cloudData) {
        const accounts = getAccounts();
        const key = (cloudData.username || session.user.email.split("@")[0]).toLowerCase();
        delete cloudData.password;
        cloudData.lastLoginAt = new Date().toISOString();
        accounts[key] = cloudData;
        saveAccounts(accounts);
        currentUser = cloudData;
        syncDailyKeys(currentUser);
        saveCurrentUser();
        localStorage.setItem(STORAGE_KEYS.SESSION, key);
        updateHeaderAndVisibility();
      }
    }
  } catch (err) {
    console.error("Session restore error:", err);
  }
});

