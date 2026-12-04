const AVATAR_CATALOG = {
  skinTones: [
    { id: 'porcelain', hex: '#f8d9c6' },
    { id: 'warmIvory', hex: '#eab896' },
    { id: 'goldenOlive', hex: '#c98e63' },
    { id: 'richAmber', hex: '#9c623e' },
    { id: 'deepEspresso', hex: '#5c3824' }
  ],
  hairColors: [
    { id: 'obsidian', hex: '#18181f' },
    { id: 'chestnut', hex: '#5a3222' },
    { id: 'honeyGold', hex: '#d4a24c' },
    { id: 'crimson', hex: '#9e2638' },
    { id: 'silverNeon', hex: '#cbd5e1' }
  ],
  hairstyles: {
    female: [
      { id: 'waves', label: 'Flowing Waves' },
      { id: 'ponytail', label: 'High Ponytail' },
      { id: 'bob', label: 'Sleek Bob' },
      { id: 'pixie', label: 'Pixie Cut' }
    ],
    male: [
      { id: 'quiff', label: 'Textured Quiff' },
      { id: 'fringe', label: 'Messy Fringe' },
      { id: 'undercut', label: 'Undercut Fade' },
      { id: 'buzz', label: 'Buzz Cut' }
    ]
  },
  outfits: {
    female: [
      { id: 'cyber', label: 'Cyber Crop Jacket', primary: '#1e293b', accent: '#38bdf8' },
      { id: 'gown', label: 'Velvet Evening Gown', primary: '#581c38', accent: '#f5c469' },
      { id: 'royal', label: 'Royal Corset Blazer', primary: '#1e1b4b', accent: '#f5c469' },
      { id: 'tactical', label: 'Tactical Bodysuit', primary: '#18181b', accent: '#f43f5e' }
    ],
    male: [
      { id: 'cyber', label: 'Cyber Tech Jacket', primary: '#1e293b', accent: '#38bdf8' },
      { id: 'tuxedo', label: 'Tailored Tuxedo Suit', primary: '#111827', accent: '#f5c469' },
      { id: 'royal', label: 'Royal Double Coat', primary: '#1e1b4b', accent: '#f5c469' },
      { id: 'tactical', label: 'Tactical Combat Armor', primary: '#18181b', accent: '#f43f5e' }
    ]
  },
  traits: [
    { id: 'Bold', label: '⚡ Bold', desc: 'Fearless & direct' },
    { id: 'Diplomatic', label: '🕊️ Diplomatic', desc: 'Charming & persuasive' },
    { id: 'Analytical', label: '🧠 Analytical', desc: 'Observant & strategic' }
  ]
};

const ACHIEVEMENTS_LIST = [
  { id: 'first_story', icon: '📖', title: 'First Chapter Closed', desc: 'Complete your first interactive chapter.', check: (u) => u.completedEndings.length >= 1 },
  { id: 'five_choices', icon: '⚡', title: 'Decisive Soul', desc: 'Make at least 5 story choices.', check: (u) => u.choiceHistory.length >= 5 },
  { id: 'gem_hoarder', icon: '💎', title: 'Diamond Hoarder', desc: 'Hold 50 or more Gems at once.', check: (u) => u.gems >= 50 },
  { id: 'horror_survivor', icon: '🕯️', title: 'Into the Pines', desc: 'Complete Chapter 1 of It Lives in Darkness.', check: (u) => u.completedEndings.some(e => e.chapterId === 'ilid_ch1') },
  { id: 'streak_player', icon: '🔥', title: 'Devoted Reader', desc: 'Claim a Daily Check-In streak.', check: (u) => (u.streak || 0) >= 1 }
];

const DEFAULT_STORIES = [
  {
    id: 'it_lives_in_darkness',
    title: 'It Lives in Darkness',
    genre: 'Horror',
    longFormPacing: true, // Expands scenes with deep atmospheric beats (~350-450 taps per chapter)
    coverGradient: 'linear-gradient(135deg, #090d16 0%, #3f0d12 52%, #991b1b 100%)',
    description: 'Deep in the pine barrens of Hollowbrook, an ancient entity awakens to collect an unpaid childhood debt. Survive nine connected chapters of small-town terror.',
    cast: {
      Caleb: { name: 'Caleb', skin: '#eab896', hairColor: '#18181f', outfitPrimary: '#1c1917', outfitAccent: '#dc2626' },
      Maya: { name: 'Maya', skin: '#c98e63', hairColor: '#3b1d14', outfitPrimary: '#31102f', outfitAccent: '#f43f5e' },
      Devon: { name: 'Devon', skin: '#9c623e', hairColor: '#18181f', outfitPrimary: '#1e293b', outfitAccent: '#38bdf8' },
      Hannah: { name: 'Hannah', skin: '#f8d9c6', hairColor: '#d4a24c', outfitPrimary: '#1e1b4b', outfitAccent: '#f5c469' },
      Lucas: { name: 'Lucas', skin: '#eab896', hairColor: '#5a3222', outfitPrimary: '#14532d', outfitAccent: '#f5c469' },
      Toby: { name: 'Toby', skin: '#eab896', hairColor: '#5a3222', outfitPrimary: '#1f2937', outfitAccent: '#94a3b8' },
      Evelyn: { name: 'Evelyn', skin: '#f8d9c6', hairColor: '#cbd5e1', outfitPrimary: '#18181b', outfitAccent: '#f5c469' }
    },
    chapters: [
      window.ILID_CHAPTER_1,
      window.ILID_CHAPTER_2,
      window.ILID_CHAPTER_3,
      window.ILID_CHAPTER_4,
      window.ILID_CHAPTER_5,
      window.ILID_CHAPTER_6,
      window.ILID_CHAPTER_7,
      window.ILID_CHAPTER_8,
      window.ILID_CHAPTER_9
    ]
  },
  {
    id: 'neon_requiem',
    title: 'Neon Requiem',
    genre: 'Sci-Fi',
    coverGradient: 'linear-gradient(135deg, #0f172a 0%, #1d4ed8 55%, #06b6d4 100%)',
    description: 'In 2094 Neo-Kyoto, a stolen memory drive holds the truth behind the city’s ruling syndicate.',
    cast: {
      Kaelen: { name: 'Kaelen', skin: '#c98e63', hairColor: '#18181f', outfitPrimary: '#0f172a', outfitAccent: '#38bdf8' }
    },
    chapters: [
      {
        id: 'nr_ch1',
        number: 1,
        title: 'Chapter 1: Ghosts in the Rain',
        summary: 'Breach Sky-Tower 9 with rogue hacker Kaelen to steal the syndicate’s encrypted memory core.',
        recap: '',
        scenes: [
          {
            bg: 'linear-gradient(180deg, #0c192c 0%, #090d16 100%)',
            lines: [
              { speaker: 'Narrator', text: 'Acid rain streaks the neon glass of Sky-Tower 9. Tonight, you infiltrate the upper vault.' },
              { speaker: 'Kaelen', text: 'Security drones sweep this corridor every twelve seconds, {name}. How do we play this?' }
            ],
            choiceId: 'nr_1',
            prompt: 'How do you breach the vault?',
            timed: false,
            options: [
              { id: 'nr_1a', text: 'Overload the grid with a plasma pulse', globalPct: 44, relDelta: 2, nextScene: 1 },
              { id: 'nr_1b', text: 'Clone the guard’s biometric badge silently', trait: 'Analytical', globalPct: 38, relDelta: 2, nextScene: 1 },
              { id: 'nr_1c', text: '💎 Deploy stealth cloaking drone (10 Gems)', gemCost: 10, globalPct: 18, relDelta: 4, nextScene: 1 }
            ]
          },
          {
            bg: 'linear-gradient(180deg, #17153b 0%, #090d16 100%)',
            lines: [
              { speaker: 'Kaelen', text: 'We’re in! Look at the central core—Director Vance erased an entire district’s memories.' },
              { speaker: 'Narrator', text: 'Red alarms erupt across the chamber as blast doors begin sealing!' }
            ],
            choiceId: 'nr_2',
            prompt: 'Split-second decision before the doors lock!',
            timed: true,
            options: [
              { id: 'nr_2a', text: 'Broadcast the memory files live to the entire city', globalPct: 61, relDelta: 3, endingTitle: 'Signal of Freedom', endingType: 'Heroic Ending', endingDesc: 'You exposed Vance’s conspiracy to millions, sparking a neon revolution across Neo-Kyoto.' },
              { id: 'nr_2b', text: 'Encrypt the drive and vanish into the underworld with Kaelen', globalPct: 39, relDelta: 3, endingTitle: 'Ghosts in the Wire', endingType: 'Shadow Ending', endingDesc: 'With the syndicate’s darkest secrets in hand, you and Kaelen became untouchable legends.' }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'academy_gifted',
    title: 'Academy of the Gifted',
    genre: 'Fantasy',
    coverGradient: 'linear-gradient(135deg, #311042 0%, #7e22ce 55%, #ec4899 100%)',
    description: 'Awakening rare starlight magic lands you inside an elite floating academy hiding an ancient secret.',
    cast: {
      Lyra: { name: 'Lyra', skin: '#f8d9c6', hairColor: '#d4a24c', outfitPrimary: '#3b0764', outfitAccent: '#f5c469' }
    },
    chapters: [
      {
        id: 'ag_ch1',
        number: 1,
        title: 'Chapter 1: The Astral Trial',
        summary: 'Prove your rare Starlight magic in front of the floating academy’s council.',
        recap: '',
        scenes: [
          {
            bg: 'linear-gradient(180deg, #241138 0%, #0d0b14 100%)',
            lines: [
              { speaker: 'Narrator', text: 'Floating chandeliers illuminate the Astral Arena as hundreds of initiates watch your placement trial.' },
              { speaker: 'Lyra', text: 'Don’t hold back, {name}. The Headmaster is watching every spark.' }
            ],
            choiceId: 'ag_1',
            prompt: 'How do you channel your Starlight power?',
            timed: false,
            options: [
              { id: 'ag_1a', text: 'Unleash a dazzling supernova burst', globalPct: 49, relDelta: 2, nextScene: 1 },
              { id: 'ag_1b', text: 'Weave a precise geometric barrier', trait: 'Analytical', globalPct: 33, relDelta: 2, nextScene: 1 },
              { id: 'ag_1c', text: '💎 Summon the Ancient Astral Phoenix (10 Gems)', gemCost: 10, globalPct: 18, relDelta: 4, nextScene: 1 }
            ]
          },
          {
            bg: 'linear-gradient(180deg, #35143c 0%, #0d0b14 100%)',
            lines: [
              { speaker: 'Lyra', text: 'Beneath the library, I found the forbidden seal cracking. Someone inside the faculty is draining the core!' }
            ],
            choiceId: 'ag_2',
            prompt: 'What do you do with the discovery?',
            timed: false,
            options: [
              { id: 'ag_2a', text: 'Rally the student council to defend the core', globalPct: 57, relDelta: 3, endingTitle: 'Guardians of Starlight', endingType: 'True Ending', endingDesc: 'United under your leadership, the initiates sealed the rift and saved the floating academy.' },
              { id: 'ag_2b', text: 'Absorb the unstable rift energy into yourself', globalPct: 43, relDelta: 2, endingTitle: 'Sovereign of the Rift', endingType: 'Ascendant Ending', endingDesc: 'You contained the forbidden magic within your own soul, becoming the strongest mage of the era.' }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'crown_ashes',
    title: 'Crown of Ashes',
    genre: 'Royal',
    coverGradient: 'linear-gradient(135deg, #450a0a 0%, #991b1b 55%, #d97706 100%)',
    description: 'At the Royal Masquerade, every whisper is a dagger and the vacant throne awaits a worthy ruler.',
    cast: {
      Cassian: { name: 'Cassian', skin: '#eab896', hairColor: '#5a3222', outfitPrimary: '#450a0a', outfitAccent: '#f5c469' }
    },
    chapters: [
      {
        id: 'ca_ch1',
        number: 1,
        title: 'Chapter 1: Masks of Gold',
        summary: 'Outmaneuver Duke Vane at the Royal Masquerade before midnight strikes.',
        recap: '',
        scenes: [
          {
            bg: 'linear-gradient(180deg, #2b1116 0%, #0e0a0c 100%)',
            lines: [
              { speaker: 'Narrator', text: 'Golden masks gleam across the Grand Ballroom as candles flicker along the marble balcony.' },
              { speaker: 'Cassian', text: 'Duke Vane plans to forge the King’s decree at midnight, {title} {name}. What is our move?' }
            ],
            choiceId: 'ca_1',
            prompt: 'How do you outmaneuver Duke Vane?',
            timed: false,
            options: [
              { id: 'ca_1a', text: 'Charm the High Chancellor into an alliance', trait: 'Diplomatic', globalPct: 52, relDelta: 3, nextScene: 1 },
              { id: 'ca_1b', text: 'Intercept the forged scroll in the royal study', globalPct: 31, relDelta: 2, nextScene: 1 },
              { id: 'ca_1c', text: '💎 Reveal the Royal Signet Ring in front of the court (10 Gems)', gemCost: 10, globalPct: 17, relDelta: 4, nextScene: 1 }
            ]
          },
          {
            bg: 'linear-gradient(180deg, #3b1518 0%, #0e0a0c 100%)',
            lines: [
              { speaker: 'Cassian', text: 'The bells strike midnight. The court awaits your word, {name}.' }
            ],
            choiceId: 'ca_2',
            prompt: 'Claim your destiny before the realm:',
            timed: false,
            options: [
              { id: 'ca_2a', text: 'Ascend the throne and usher in a golden peace', globalPct: 64, relDelta: 3, endingTitle: 'The Golden Sovereign', endingType: 'Royal Ending', endingDesc: 'With Cassian at your side, you united the rival houses and restored glory to the realm.' },
              { id: 'ca_2b', text: 'Dissolve the old council and rule from the shadows', globalPct: 36, relDelta: 2, endingTitle: 'Architect of the Realm', endingType: 'Mastermind Ending', endingDesc: 'You dismantled centuries of corruption and reshaped the kingdom on your own terms.' }
            ]
          }
        ]
      }
    ]
  }
];
