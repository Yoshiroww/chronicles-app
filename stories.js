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
    description: 'Deep in the pine barrens of Hollowbrook, an ancient entity awakens to collect an unpaid childhood debt. Survive sixteen connected chapters of small-town terror.',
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
      
      {
        id: 'ilid_ch3',
        number: 3,
        title: 'Chapter 3: Lanterns in the Fog',
        summary: 'The decision is made to search the sunken mill for Toby... but your old childhood haunt has become a hunting ground.',
        recap: 'Previously on It Lives in Darkness: At Miller’s Diner, Maya, Lucas, Devon, and Hannah witnessed the Pale Whisperer outside the glass—confirming your worst fears and uniting the group to search for Toby.',
        scenes: [
          {
            bg: 'linear-gradient(180deg, #0d1614 0%, #07090c 100%)',
            lines: [
              { speaker: 'Narrator', text: 'The abandoned Blackwater Sawmill stands half-sunken in the marsh two miles north of town—the exact place you used to hide out as kids.' },
              { speaker: 'Devon', text: 'Floorboards are rotted through on the east catwalk, {name}. Watch every step.' },
              { speaker: 'Toby', text: '{name}...? Caleb...? Down here—under the mill wheel! Please hurry, it’s freezing!' }
            ],
            choiceId: 'ilid_3_1',
            prompt: 'You hear Toby trapped beneath the rusted iron floor grate:',
            timed: false,
            options: [
              { id: 'ilid_3_1a', text: 'Use a steel pry-bar with Devon to wrench the grate open', globalPct: 54, relDelta: 3, endingTitle: 'Pulled from the Abyss', endingType: 'Chapter 3 Complete', endingDesc: 'You dragged Toby out of the flooded cellar just seconds before shadow-claws tore through the mill roof.' },
              { id: 'ilid_3_1b', text: 'Set a timed lantern decoy upstairs before lifting the grate', trait: 'Analytical', globalPct: 46, relDelta: 3, endingTitle: 'Ghost of the Sawmill', endingType: 'Chapter 3 Complete', endingDesc: 'Your decoy drew the stalker to the upper rafters while you extracted Toby safely into the night.' }
            ]
          }
        ]
      },
      {
        id: 'ilid_ch4',
        number: 4,
        title: 'Chapter 4: Quiet Before the Howl',
        summary: 'With Toby safe at home, an eerie calm settles over Hollowbrook... until strange marks appear on bedroom windows.',
        recap: 'Previously on It Lives in Darkness: You rescued Toby from the flooded cellar of the Blackwater Sawmill, barely escaping the entity’s ambush in the rafters.',
        scenes: [
          {
            bg: 'linear-gradient(180deg, #161826 0%, #090b10 100%)',
            lines: [
              { speaker: 'Maya', text: 'He’s asleep under three blankets, {name}, but his hands are ice-cold and he keeps muttering about "the crimson man."' },
              { speaker: 'Hannah', text: 'I found the same three-claw scratch mark on my bedroom sill this morning. It’s marking our houses.' }
            ],
            choiceId: 'ilid_4_1',
            prompt: 'How do you spend the afternoon before sundown?',
            timed: false,
            options: [
              { id: 'ilid_4_1a', text: 'Dig through Hollowbrook’s 1890s courthouse disappearance files', globalPct: 51, relDelta: 2, endingTitle: 'The Vespera Ledger', endingType: 'Chapter 4 Complete', endingDesc: 'Old town records reveal a chilling pattern: every fifty years, the woods claim six lives unless bound.' },
              { id: 'ilid_4_1b', text: 'Help Maya and Caleb fortify Toby’s house with iron salt', globalPct: 49, relDelta: 3, endingTitle: 'Threshold of Salt', endingType: 'Chapter 4 Complete', endingDesc: 'You secured the house, though every stray dog in town began howling toward the high school stadium at dusk.' }
            ]
          }
        ]
      },
      {
        id: 'ilid_ch5',
        number: 5,
        title: 'Chapter 5: Red Stadium Lights',
        summary: 'On the night of the season opener, Hollowbrook High is thrown into chaos when frenzied woodland beasts storm the field.',
        recap: 'Previously on It Lives in Darkness: Strange claw marks appeared on your friends’ windows, and at dusk unnatural howls echoed toward the Hollowbrook High stadium.',
        scenes: [
          {
            bg: 'linear-gradient(180deg, #290e14 0%, #090b10 100%)',
            lines: [
              { speaker: 'Narrator', text: 'Halftime at Hollowbrook High. Suddenly, the stadium floodlights flicker crimson—and packs of rabid wolves and crows burst through the perimeter fence!' },
              { speaker: 'Caleb', text: 'They’re not acting like animals, {name}! Something at the edge of the field is driving them!' }
            ],
            choiceId: 'ilid_5_1',
            prompt: 'Students are trapped on the bleachers as the pack closes in!',
            timed: true,
            options: [
              { id: 'ilid_5_1a', text: 'Pull the gymnasium fire alarm and guide the crowd inside', globalPct: 62, relDelta: 3, endingTitle: 'Shelter in the Storm', endingType: 'Chapter 5 Complete', endingDesc: 'You saved dozens of classmates, though Toby collapsed with a sudden black fever as paramedics arrived.' },
              { id: 'ilid_5_1b', text: '💎 Fire a distress flare into the tree line to blind the pack (12 Gems)', gemCost: 12, globalPct: 38, relDelta: 4, endingTitle: 'Blinding Crimson', endingType: 'Chapter 5 Complete', endingDesc: 'The flare exposed the Pale Whisperer standing behind the scoreboard before it vanished into smoke.' }
            ]
          }
        ]
      },
      {
        id: 'ilid_ch6',
        number: 6,
        title: 'Chapter 6: Cold Ward',
        summary: 'Visiting Toby in St. Jude’s Hospital leads to a chilling discovery inside his medical chart—and an offer from the dark.',
        recap: 'Previously on It Lives in Darkness: After frenzied animals attacked the Hollowbrook High game, Toby collapsed with a mysterious fever and was rushed to St. Jude’s Hospital.',
        scenes: [
          {
            bg: 'linear-gradient(180deg, #0e1d24 0%, #080b10 100%)',
            lines: [
              { speaker: 'Maya', text: 'The doctors say his core temperature is 90 degrees, {name}, yet he isn’t shivering. Look what I found under his pillow.' },
              { speaker: 'Narrator', text: 'A black parchment envelope sealed in crimson wax bears your name—offering to spare Toby if you surrender yourself at midnight.' }
            ],
            choiceId: 'ilid_6_1',
            prompt: 'The Pale Whisperer has offered a dark bargain:',
            timed: false,
            options: [
              { id: 'ilid_6_1a', text: 'Refuse the bargain and tear the parchment apart', trait: 'Bold', globalPct: 58, relDelta: 3, endingTitle: 'No Deals with Monsters', endingType: 'Chapter 6 Complete', endingDesc: 'The moment the parchment tore, every fluorescent bulb down the hospital corridor exploded.' },
              { id: 'ilid_6_1b', text: 'Keep the wax seal to trace its archaic symbol', trait: 'Analytical', globalPct: 42, relDelta: 3, endingTitle: 'The Crimson Crest', endingType: 'Chapter 6 Complete', endingDesc: 'You rejected the surrender—and realized the crest matches an old hermit’s cabin in Briar Bog.' }
            ]
          }
        ]
      },
      {
        id: 'ilid_ch7',
        number: 7,
        title: 'Chapter 7: Last Call at Blackwood Manor',
        summary: 'Hoping to feel normal for one night, your group attends Chloe’s lakeside party—until the fog rolls across the dock.',
        recap: 'Previously on It Lives in Darkness: You rejected the entity’s hospital bargain to trade your life for Toby’s—knowing its retaliation was only a matter of time.',
        scenes: [
          {
            bg: 'linear-gradient(180deg, #1c1229 0%, #08090f 100%)',
            lines: [
              { speaker: 'Lucas', text: 'Relax for five minutes, {name}. We’re surrounded by eighty people—nothing’s coming near Blackwood Manor.' },
              { speaker: 'Narrator', text: 'Twenty minutes later, the power dies—and a blood-curdling scream echoes from the wooden boathouse pier.' }
            ],
            choiceId: 'ilid_7_1',
            prompt: 'Lucas is missing by the lake pier!',
            timed: true,
            options: [
              { id: 'ilid_7_1a', text: 'Sprint down the fog-choked dock to reach Lucas', globalPct: 60, relDelta: 3, endingTitle: 'Blood on the Pier', endingType: 'Chapter 7 Complete', endingDesc: 'You found Lucas’s jacket floating in the black water—and whispers spread through town blaming your group.' },
              { id: 'ilid_7_1b', text: 'Barricade the manor French doors to keep partygoers alive', globalPct: 40, relDelta: 2, endingTitle: 'Trapped Behind Glass', endingType: 'Chapter 7 Complete', endingDesc: 'You prevented a massacre inside the house, but Lucas vanished beneath the lake fog.' }
            ]
          }
        ]
      },
      {
        id: 'ilid_ch8',
        number: 8,
        title: 'Chapter 8: Fractured Trust',
        summary: 'In the wake of Lucas’s death, suspicion spreads through Hollowbrook—and your friends’ loyalty is tested to the limit.',
        recap: 'Previously on It Lives in Darkness: Tragedy struck at Blackwood Manor when Lucas was taken at the lake pier, leaving the town suspicious and your friends shaken.',
        scenes: [
          {
            bg: 'linear-gradient(180deg, #1c1518 0%, #090b10 100%)',
            lines: [
              { speaker: 'Hannah', text: 'The sheriff questioned me for two hours, {name}. Everyone in town thinks we’re hiding something!' },
              { speaker: 'Caleb', text: 'We ARE hiding something, Hannah. Either we stick together right now, or it picks us off one by one.' }
            ],
            choiceId: 'ilid_8_1',
            prompt: 'How do you keep the group from falling apart?',
            timed: false,
            options: [
              { id: 'ilid_8_1a', text: 'Stand up for Hannah and remind everyone how far you’ve come', trait: 'Diplomatic', globalPct: 65, relDelta: 4, endingTitle: 'Unbroken Circle', endingType: 'Chapter 8 Complete', endingDesc: 'Grief turned into iron resolve. None of you will let Lucas’s death be in vain.' },
              { id: 'ilid_8_1b', text: 'Lay out a survival plan so no one is ever caught alone again', globalPct: 35, relDelta: 3, endingTitle: 'Ironclad Pact', endingType: 'Chapter 8 Complete', endingDesc: 'With paired watch shifts and emergency radios, your group refused to break.' }
            ]
          }
        ]
      },
      {
        id: 'ilid_ch9',
        number: 9,
        title: 'Chapter 9: The Crimson Ultimatum',
        summary: 'You rejected the entity’s bargain—and now its vengeance strikes directly at your homes.',
        recap: 'Previously on It Lives in Darkness: Refusing to turn on one another after Lucas’s death, your group swore to stand united against the Pale Whisperer.',
        scenes: [
          {
            bg: 'linear-gradient(180deg, #2d0a0e 0%, #08090d 100%)',
            lines: [
              { speaker: 'Narrator', text: 'Black frost spiderwebs across your bedroom mirror as a rasping whisper fills the room: "Defiance has a price."' },
              { speaker: 'Devon', text: '{name}! Come quick—something’s tearing through Hannah’s porch screen!' }
            ],
            choiceId: 'ilid_9_1',
            prompt: 'The entity attacks Hannah’s house during a blackout!',
            timed: true,
            options: [
              { id: 'ilid_9_1a', text: 'Smash through the side window with a crowbar to pull Hannah out', globalPct: 57, relDelta: 3, endingTitle: 'Through the Glass', endingType: 'Chapter 9 Complete', endingDesc: 'You saved Hannah’s life, realizing hiding behind locked doors won’t stop it—you must hunt it.' },
              { id: 'ilid_9_1b', text: '💎 Ignite an iron-salt magnesium flare on the porch (15 Gems)', gemCost: 15, globalPct: 43, relDelta: 4, endingTitle: 'Burned Back', endingType: 'Chapter 9 Complete', endingDesc: 'The flare scorched the entity’s crimson cloak, proving it can be wounded.' }
            ]
          }
        ]
      },
      {
        id: 'ilid_ch10',
        number: 10,
        title: 'Chapter 10: Strike Back',
        summary: 'Done running, your reunited group raids the old chapel and hardware depot to forge weapons against the dark.',
        recap: 'Previously on It Lives in Darkness: After rescuing Hannah from the entity’s attack on her home, you discovered that intense light and consecrated iron can burn it.',
        scenes: [
          {
            bg: 'linear-gradient(180deg, #1b1926 0%, #090b10 100%)',
            lines: [
              { speaker: 'Caleb', text: 'High-lumen UV spotlights, iron spikes, and flare guns, {name}. Tonight, the woods don’t own us.' }
            ],
            choiceId: 'ilid_10_1',
            prompt: 'You confront the Pale Whisperer at the Hollow Oak:',
            timed: false,
            options: [
              { id: 'ilid_10_1a', text: 'Trigger the crossfire UV floodlights on your signal', globalPct: 54, relDelta: 3, endingTitle: 'Blinded in the Clearing', endingType: 'Chapter 10 Complete', endingDesc: 'Caught in the beam, the creature fled toward Briar Bog—leading you straight to the one person who knows its secret.' },
              { id: 'ilid_10_1b', text: 'Fire an iron-tipped flare directly into its shoulder', trait: 'Bold', globalPct: 46, relDelta: 3, endingTitle: 'First Blood', endingType: 'Chapter 10 Complete', endingDesc: 'Black ash spilled onto the pine needles as the wounded entity retreated toward Briar Bog.' }
            ]
          }
        ]
      },
      {
        id: 'ilid_ch11',
        number: 11,
        title: 'Chapter 11: The Hermit of Briar Bog',
        summary: 'Your hunt leads to Evelyn Thorne’s isolated bog cabin. What does she know about the creature—and will she help?',
        recap: 'Previously on It Lives in Darkness: Your counter-ambush at the Hollow Oak wounded the entity and drove it toward Briar Bog, where town outcast Evelyn Thorne lives.',
        scenes: [
          {
            bg: 'linear-gradient(180deg, #14211a 0%, #080a0e 100%)',
            lines: [
              { speaker: 'Evelyn', text: 'Lower those flashlights before you draw it back to my porch! So... the 1978 binding finally broke.' },
              { speaker: 'Maya', text: 'You know what that thing is, Miss Thorne? Please—tell us how to end it!' }
            ],
            choiceId: 'ilid_11_1',
            prompt: 'Evelyn Thorne holds the secret to stopping the entity:',
            timed: false,
            options: [
              { id: 'ilid_11_1a', text: 'Show her the matching pact scars on your palms', globalPct: 62, relDelta: 3, endingTitle: 'The Name of Malakor', endingType: 'Chapter 11 Complete', endingDesc: 'Evelyn gave you the Binding Dagger and revealed the entity’s true name: Malakor—a banished ritualist bound to the oak.' },
              { id: 'ilid_11_1b', text: 'Offer to complete the banishment ritual she started in 1978', trait: 'Diplomatic', globalPct: 38, relDelta: 3, endingTitle: 'Keeper of the Rite', endingType: 'Chapter 11 Complete', endingDesc: 'Moved by your courage, Evelyn armed you with the Binding Dagger and the ancient banishment incantation.' }
            ]
          }
        ]
      },
      {
        id: 'ilid_ch12',
        number: 12,
        title: 'Chapter 12: Autumn Masquerade',
        summary: 'With the Binding Ritual completed at dusk, Hollowbrook celebrates the Autumn Formal... believing the nightmare is over.',
        recap: 'Previously on It Lives in Darkness: With Evelyn Thorne’s Binding Dagger and the true name Malakor, you performed the banishment ritual at the Hollow Oak.',
        scenes: [
          {
            bg: 'linear-gradient(180deg, #2b1826 0%, #0b0d13 100%)',
            lines: [
              { speaker: 'Caleb', text: 'The woods are quiet, Toby’s color is back, and for once nobody’s looking over their shoulder, {name}.' },
              { speaker: 'Narrator', text: 'Music echoes across the decorated gymnasium—until every clock on the wall stops at 11:59 PM.' }
            ],
            choiceId: 'ilid_12_1',
            prompt: 'A rare moment of calm before midnight:',
            timed: false,
            options: [
              { id: 'ilid_12_1a', text: 'Share a dance with Caleb under the paper lanterns', globalPct: 67, relDelta: 4, endingTitle: 'Before the Midnight Bell', endingType: 'Chapter 12 Complete', endingDesc: 'For one song, everything felt normal—until the gymnasium doors blew inward in a blast of freezing wind.' },
              { id: 'ilid_12_1b', text: 'Keep Evelyn’s Binding Dagger strapped inside your coat', globalPct: 33, relDelta: 3, endingTitle: 'Never Off Guard', endingType: 'Chapter 12 Complete', endingDesc: 'Your instincts proved right the instant crimson mist poured beneath the gym doors.' }
            ]
          }
        ]
      },
      {
        id: 'ilid_ch13',
        number: 13,
        title: 'Chapter 13: Shattered Crown',
        summary: 'The Autumn Formal is ruined, Malakor has broken free—and Toby has been dragged into the sunken catacombs!',
        recap: 'Previously on It Lives in Darkness: Malakor shattered the incomplete binding at the Autumn Formal, plunging the gymnasium into chaos.',
        scenes: [
          {
            bg: 'linear-gradient(180deg, #300a10 0%, #07080c 100%)',
            lines: [
              { speaker: 'Maya', text: 'He grabbed Toby and went down the old storm culvert behind the bleachers! {name}, we have to go NOW!' }
            ],
            choiceId: 'ilid_13_1',
            prompt: 'Malakor is dragging Toby into the tunnels beneath Hollowbrook!',
            timed: true,
            options: [
              { id: 'ilid_13_1a', text: 'Drop into the flooded culvert immediately with Caleb and Maya', globalPct: 61, relDelta: 3, endingTitle: 'Into the Catacombs', endingType: 'Chapter 13 Complete', endingDesc: 'You descended into the pitch-black tunnels beneath Hollowbrook before the iron grate sealed behind you.' },
              { id: 'ilid_13_1b', text: 'Send Devon to bring Evelyn’s lantern while you pursue the trail', globalPct: 39, relDelta: 3, endingTitle: 'Reinforcements Incoming', endingType: 'Chapter 13 Complete', endingDesc: 'You tracked the trail of black frost straight toward the subterranean ritual chamber.' }
            ]
          }
        ]
      },
      {
        id: 'ilid_ch14',
        number: 14,
        title: 'Chapter 14: Echoes of the Lost',
        summary: 'Your rescue mission turns perilous when Malakor turns his former victims into spectral puppets in the dark.',
        recap: 'Previously on It Lives in Darkness: Following Malakor into the subterranean tunnels beneath Hollowbrook, you raced to save Toby before the eclipse.',
        scenes: [
          {
            bg: 'linear-gradient(180deg, #131126 0%, #07080c 100%)',
            lines: [
              { speaker: 'Narrator', text: 'Shadowy silhouettes wearing the faces of missing townsfolk—including Lucas—step out from the cavern pillars.' },
              { speaker: 'Hannah', text: 'It’s a trap, {name}! He’s using their voices to pull us apart!' }
            ],
            choiceId: 'ilid_14_1',
            prompt: 'The spectral illusions surround your group in the cavern:',
            timed: false,
            options: [
              { id: 'ilid_14_1a', text: 'Speak Lucas’s true memory aloud to shatter the illusion', globalPct: 59, relDelta: 4, endingTitle: 'Unchained Spirits', endingType: 'Chapter 14 Complete', endingDesc: 'The phantoms dissolved into warm light, opening the archway to Malakor’s altar.' },
              { id: 'ilid_14_1b', text: '💎 Detonate a consecrated sun-flare (15 Gems)', gemCost: 15, globalPct: 41, relDelta: 4, endingTitle: 'Dawn Underground', endingType: 'Chapter 14 Complete', endingDesc: 'Blinding sunlight cleared the cavern in an instant, revealing the inner sanctum ahead.' }
            ]
          }
        ]
      },
      {
        id: 'ilid_ch15',
        number: 15,
        title: 'Chapter 15: One Last Game',
        summary: 'Buried secrets come out and things turn deadly during one final game at the subterranean altar.',
        recap: 'Previously on It Lives in Darkness: Breaking free of Malakor’s spectral illusions in the catacombs, you reached the inner altar where Toby is held.',
        scenes: [
          {
            bg: 'linear-gradient(180deg, #2b090d 0%, #06070a 100%)',
            lines: [
              { speaker: 'Narrator', text: 'At the center of the sunken altar, Malakor raises a ritual blade over Toby: "One final game, children of the oak. Name the coward who first broke your childhood oath, and the boy lives."' },
              { speaker: 'Caleb', text: 'It’s a lie, {name}! He wants us divided so the dagger won’t work—strike the altar core NOW!' }
            ],
            choiceId: 'ilid_15_1',
            prompt: 'Final confrontation at the Hollowbrook Altar!',
            timed: true,
            options: [
              { id: 'ilid_15_1a', text: 'Refuse his game and drive Evelyn’s Binding Dagger into the crimson heart', globalPct: 65, relDelta: 5, endingTitle: 'Silence in the Pines', endingType: 'True Survival Ending', endingDesc: 'Standing together without blame, you shattered Malakor’s crimson core into ash. Toby gasped awake as sunlight pierced the cavern.' },
              { id: 'ilid_15_1b', text: 'Use Malakor’s own blood-pact words to invert the ritual circle', trait: 'Analytical', globalPct: 35, relDelta: 5, endingTitle: 'The Sealed Lantern', endingType: 'Mastermind Ending', endingDesc: 'You turned the entity’s ancient law against itself, trapping Malakor permanently inside the stone altar.' }
            ]
          }
        ]
      },
      {
        id: 'ilid_ch16',
        number: 16,
        title: 'Chapter 16: In Memoriam',
        summary: 'One year later... how has life changed for the survivors of Hollowbrook, and how will the fallen be remembered?',
        recap: 'Previously on It Lives in Darkness: In the subterranean altar beneath Hollowbrook, you defeated Malakor and saved Toby—ending the nightmare forever.',
        scenes: [
          {
            bg: 'linear-gradient(180deg, #1b2234 0%, #0b0d13 100%)',
            lines: [
              { speaker: 'Narrator', text: 'One year later. Golden autumn sunlight filters through the pines of Hollowbrook, where wildflowers now grow over the collapsed entrance to the catacombs.' },
              { speaker: 'Maya', text: 'Toby just got accepted into state music camp, {name}. Neither of us would be here if you hadn’t come back for him.' },
              { speaker: 'Caleb', text: 'The whole town came down to the lake for the memorial. Whenever you’re ready... they’re waiting for you.' }
            ],
            choiceId: 'ilid_16_1',
            prompt: 'One year later, how do you close this chapter of Hollowbrook?',
            timed: false,
            options: [
              { id: 'ilid_16_1a', text: 'Release a memorial lantern across the lake in honor of Lucas', globalPct: 68, relDelta: 5, endingTitle: 'Light Beyond the Pines', endingType: 'Series Finale', endingDesc: 'As golden lanterns drifted across the water, you and your friends stepped into a bright future—free from the dark at last.' },
              { id: 'ilid_16_1b', text: 'Accept Evelyn Thorne’s journal as Hollowbrook’s sworn guardian', globalPct: 32, relDelta: 5, endingTitle: 'Guardian of Hollowbrook', endingType: 'Series Finale', endingDesc: 'Peace returned to the valley, and with Evelyn’s wisdom in hand, you ensured nothing would ever threaten Hollowbrook again.' }
            ]
          }
        ]
      }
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