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

const ILID_CHAPTER_4 = {
  id: 'ilid_ch4',
  number: 4,
  title: 'Chapter 4: Roots of the Oath',
  summary: 'After resealing the 1978 relic, the six friends approach the Hollow Oak to unmake their sixth-grade oath—only to discover the crimson ribbons have been moved and each ribbon ties to a personal promise being altered by the woods.',
  recap: 'Previously on It Lives in Darkness: After recovering the stolen 1978 antler-marrow relic from the Hollowbrook Sheriff’s Station evidence vault, escaping the Pale Whisperer in Cedar Alley, and laying all six blood-bound pocketknives across Evelyn Thorne’s iron strongbox, the immediate hunt eased—but the unfinished sixth-grade oath at the Hollow Oak still pulls on all six of you.',
  scenes: [
    // SCENE 0: Monday After School at the Hollow Oak
    {
      bg: 'linear-gradient(180deg, #161f29 0%, #07090e 100%)',
      lines: [
        { speaker: 'Narrator', text: 'Late Monday afternoon, amber light filters through the tall pines along the north ridge above Miller’s Creek as the six of you hike toward the lightning-split Hollow Oak.' },
        { when: 'flag:promised_unity', speaker: 'Maya', text: 'You promised Evelyn we’d stay together through this, {name}. Let’s make sure we mean it.' },
        { when: 'flag:asked_for_ash', speaker: 'Hannah', text: 'Evelyn’s consecrated ash is sealed in this jar—and her notes say the ribbons have to burn where we tied them.' },
        { speaker: 'Caleb', text: 'I’ve got two magnesium flares and my lock tools packed just in case, though honestly it feels weird walking up here without the fog breathing down our necks.' },
        { speaker: 'Devon', text: 'Keep your eyes on the roots, Caleb. Easy does not last long in Hollowbrook.' },
        { speaker: 'Lucas', text: 'I still say once we burn those red ribbons, we get out of here and let the adults figure out the rest.' },
        { speaker: '{name}', text: 'First we actually see what’s left in the hollow trunk. If the oath’s still active, we finish it right.' },
        { speaker: 'Narrator', text: 'When you reach the blackened, split trunk of the Hollow Oak, the wind dies down abruptly—and the inside of the hollow sits eerily empty.' }
      ],
      choiceId: 'ilid_4_0',
      prompt: 'All six crimson ribbons are gone from the Hollow Oak’s inner trunk. How do you react first?',
      timed: false,
      options: [
        { id: 'ilid_4_0a', flags: ['checked_hollow_ash'], rel: { Hannah: 1 }, text: 'Inspect the bark and ash inside the hollow trunk before jumping to conclusions', trait: 'Analytical', globalPct: 57, relDelta: 3, nextScene: 1 },
        { id: 'ilid_4_0b', flags: ['called_out_missing_ribbons'], rel: { Caleb: 1 }, text: 'Demand right away who came up the ridge and touched the ribbons', trait: 'Bold', globalPct: 43, relDelta: 3, nextScene: 1 }
      ]
    },
    // SCENE 1: The Altered Promises
    {
      bg: 'linear-gradient(180deg, #1b1724 0%, #07080d 100%)',
      lines: [
        { speaker: 'Narrator', text: 'Kneeling beside the split root flare, Hannah spots a faint, thread-thin crimson fiber snagged on a thorny briar pointing west toward the ridge.' },
        { speaker: 'Hannah', text: 'Look—this isn’t just one bundle. Each of the six ribbons had a knot tied in sixth grade for a specific promise we made that day.' },
        { speaker: 'Maya', text: 'Wait... mine was tied to never leaving anyone behind when things got bad. Why would it be pulled toward the old quarry?' },
        { speaker: 'Caleb', text: 'Mine was about always standing in front when a fight started. The knot’s pulled tight like someone tried to wrench it straight.' },
        { speaker: 'Lucas', text: 'My ribbon’s frayed almost in half—like something’s been sawing at it for days.' },
        { speaker: 'Devon', text: 'The woods aren’t just holding an old dare anymore, {name}. They’re twisting what each of those six promises meant.' },
        { speaker: '{name}', text: 'If each ribbon belongs to one of our promises, then the ritual isn’t a simple switch we flip anymore. It’s tied to what each of us actually holds onto.' },
        { speaker: 'Narrator', text: 'A low, hollow vibration hums through the oak’s roots—not loud, yet unmistakable beneath your boots.' }
      ],
      choiceId: 'ilid_4_1',
      prompt: 'Each crimson ribbon represents one of the six childhood promises—and they’ve been scattered and altered:',
      timed: false,
      options: [
        { id: 'ilid_4_1a', flags: ['mapped_ribbon_trails'], rel: { Hannah: 1, Maya: 1 }, text: 'Trace the direction each ribbon was pulled so nobody charges off blindly', trait: 'Analytical', globalPct: 61, relDelta: 3, nextScene: 2 },
        { id: 'ilid_4_1b', flags: ['split_to_find_ribbons'], rel: { Caleb: 1, Lucas: 1 }, text: 'Split into pairs along the closest trails to recover the moved ribbons before dusk', trait: 'Bold', globalPct: 39, relDelta: 3, nextScene: 3 }
      ]
    },
    // SCENE 2: Tracing the Threads (Analytical Trail Branch)
    {
      bg: 'linear-gradient(180deg, #18212c 0%, #07090e 100%)',
      lines: [
        { speaker: 'Narrator', text: 'Following faint crimson snags along the moss and pine needles, you map out where the six promises lead: two toward the old slate quarry, two along the creek wall, and two deeper toward the bog edge.' },
        { speaker: 'Hannah', text: 'Whoever—or whatever—moved them didn’t scatter them randomly. Every path matches the fault line in what that person promised back in October 2020.' },
        { speaker: 'Lucas', text: 'Oh, great. Now the trees are grading our sixth-grade character.' },
        { speaker: 'Devon', text: 'He’s not entirely wrong, {name}. Look at how quiet the ridge gets the farther you step from the oak.' },
        { speaker: '{name}', text: 'We stay in two tight pairs and meet back at the split rock before full dark. No lone wandering.' }
      ],
      choiceId: 'ilid_4_2',
      prompt: 'Which pair do you take first as you follow the altered ribbon trails?',
      timed: false,
      options: [
        { id: 'ilid_4_2a', rel: { Maya: 2 }, text: 'Walk with Maya toward the slate quarry where her ribbon of loyalty was pulled', trait: 'Diplomatic', globalPct: 54, relDelta: 3, nextScene: 4 },
        { id: 'ilid_4_2b', rel: { Caleb: 2 }, text: 'Walk with Caleb along the creek wall where his ribbon of protection was wrenched', trait: 'Bold', globalPct: 46, relDelta: 3, nextScene: 5 }
      ]
    },
    // SCENE 3: Splitting the Search (Bold Search Branch)
    {
      bg: 'linear-gradient(180deg, #1a1c28 0%, #07080d 100%)',
      lines: [
        { speaker: 'Narrator', text: 'Before the sun dips below the western pines, you set out along the closest ridge trail while Caleb pushes hard for speed and Lucas grumbles two paces behind.' },
        { speaker: 'Caleb', text: 'If we move fast, we can grab two or three ribbons before the light drops.' },
        { speaker: 'Lucas', text: 'Yeah, or we walk straight into whatever pulled them out of the tree.' },
        { speaker: 'Hannah', text: 'Keep your voices down—the woods sound hollow tonight.' },
        { speaker: '{name}', text: 'Eyes open and stay within shouting distance. If a ribbon’s changed, we look closely before touching it.' }
      ],
      choiceId: 'ilid_4_2',
      prompt: 'Which trail do you push down first as dusk begins to gather?',
      timed: false,
      options: [
        { id: 'ilid_4_2a', rel: { Maya: 2 }, text: 'Head toward the slate quarry with Maya to check her altered ribbon', trait: 'Diplomatic', globalPct: 54, relDelta: 3, nextScene: 4 },
        { id: 'ilid_4_2b', rel: { Caleb: 2 }, text: 'Push along the creek wall with Caleb to check his wrenched ribbon', trait: 'Bold', globalPct: 46, relDelta: 3, nextScene: 5 }
      ]
    },
    // SCENE 4: Maya’s Ribbon at the Slate Quarry
    {
      bg: 'linear-gradient(180deg, #151c26 0%, #06080c 100%)',
      lines: [
        { speaker: 'Narrator', text: 'At the edge of the abandoned slate quarry, Maya’s crimson ribbon hangs tied around a rusted iron survey stake—pulled taut as if straining against a heavy weight.' },
        { speaker: 'Maya', text: 'I swore in sixth grade I’d always hold the line for my people. Lately I feel like I’m holding onto Toby with one hand and barely keeping myself from slipping with the other.' },
        { speaker: '{name}', text: 'You don’t have to carry every weight by yourself, Maya. We’re right here.' },
        { speaker: 'Maya', text: 'I know. It’s just hard to let go of that armor when everyone we care about keeps getting pulled into this.' },
        { speaker: 'Narrator', text: 'As you untie the ribbon from the iron stake, cold frost beads across the red cloth—leaving a faint mark on your fingertips.' }
      ],
      choiceId: 'ilid_4_3',
      prompt: 'Maya hesitates with her hand on the frost-rimed ribbon tied to the stake:',
      timed: false,
      options: [
        { id: 'ilid_4_3a', flags: ['shared_maya_burden'], rel: { Maya: 2 }, text: 'Tell Maya she can lean on the group instead of carrying everything alone', trait: 'Diplomatic', globalPct: 62, relDelta: 4, nextScene: 6 },
        { id: 'ilid_4_3b', flags: ['urged_maya_focus'], rel: { Maya: 1 }, text: 'Remind Maya to stay sharp and keep her guard up until the ritual is done', trait: 'Analytical', globalPct: 38, relDelta: 2, nextScene: 6 }
      ]
    },
    // SCENE 5: Caleb’s Ribbon Along the Creek Wall
    {
      bg: 'linear-gradient(180deg, #151b24 0%, #06080c 100%)',
      lines: [
        { speaker: 'Narrator', text: 'Along the mossy shale wall above Miller’s Creek, Caleb’s crimson ribbon is knotted tightly around a snapped sapling—its fibers stretched thin from sudden force.' },
        { speaker: 'Caleb', text: 'My promise was simple: if something comes for us, I step in front. Problem is, stepping in front doesn’t stop the fog or keep people from getting hurt.' },
        { speaker: '{name}', text: 'Your gut has saved us more than once, Caleb. Just don’t charge in blind when there’s another way.' },
        { speaker: 'Caleb', text: 'Yeah... easy to say when you’re not the one watching someone take a hit.' },
        { speaker: 'Narrator', text: 'You slip the knot loose from the sapling, feeling a sharp static sting across your palm as the ribbon comes free.' }
      ],
      choiceId: 'ilid_4_4',
      prompt: 'Caleb stares down at the stretched ribbon and the dark water below the shale ledge:',
      timed: false,
      options: [
        { id: 'ilid_4_4a', flags: ['checked_caleb_recklessness'], rel: { Caleb: 2 }, text: 'Push Caleb to think before throwing himself into danger first', trait: 'Analytical', globalPct: 55, relDelta: 3, nextScene: 6 },
        { id: 'ilid_4_4b', flags: ['backed_caleb_instinct'], rel: { Caleb: 1 }, text: 'Back Caleb’s instinct to protect the group while keeping his flare ready', trait: 'Bold', globalPct: 45, relDelta: 3, nextScene: 6 }
      ]
    },
    // SCENE 6: Regrouping With Uneasy Clues
    {
      bg: 'linear-gradient(180deg, #171b27 0%, #07080e 100%)',
      lines: [
        { speaker: 'Narrator', text: 'By the time you regroup near the split rock, Hannah and Devon have gathered two more altered ribbons—one knotted with dark bramble, the other scorched at the tip—while Lucas still holds his frayed strip.' },
        { when: 'flag:checked_hollow_ash', speaker: 'Hannah', text: 'What you noticed in the hollow trunk matches what we found: old ash mixed with fresh sap, like the tree is feeding on the changes.' },
        { speaker: 'Lucas', text: 'Four ribbons back, two still missing, and the light’s already turning gray. Remind me why we didn’t bring backup?' },
        { speaker: 'Devon', text: 'Because nobody in town would believe a word of it, Lucas. Keep moving.' },
        { speaker: '{name}', text: 'We’re not leaving the last two ribbons behind. Let’s find them before night settles.' }
      ],
      choiceId: 'ilid_4_5',
      prompt: 'With four ribbons recovered and dusk closing in, how do you push for the final two?',
      timed: false,
      options: [
        { id: 'ilid_4_5a', flags: ['read_woods_signs'], rel: { Hannah: 2 }, text: 'Follow Hannah’s careful reading of broken twigs and bark marks toward the final two ribbons', trait: 'Analytical', globalPct: 59, relDelta: 3, nextScene: 7 },
        { id: 'ilid_4_5b', flags: ['pressed_pace_dusk'], rel: { Devon: 1 }, text: 'Keep a steady, disciplined pace with Devon at the rear so nobody falls behind', trait: 'Diplomatic', globalPct: 41, relDelta: 3, nextScene: 7 }
      ]
    },
    // SCENE 7: The Final Two Ribbons
    {
      bg: 'linear-gradient(180deg, #141923 0%, #06070c 100%)',
      lines: [
        { speaker: 'Narrator', text: 'Deep in a hollow of silver birches near the bog edge, the last two crimson ribbons hang twisted together around a split branch—one bound tight, the other loosely unraveled.' },
        { speaker: 'Hannah', text: 'One’s mine—promising I’d always find the truth behind what happened here. And the unbound one... that’s the sixth promise from the circle.' },
        { speaker: 'Lucas', text: 'Yeah. The one where I swore I wouldn’t bail when things got real. Funny how that knot came loose on its own.' },
        { speaker: '{name}', text: 'You’re still here, Lucas. That counts for something.' },
        { speaker: 'Narrator', text: 'All six ribbons are gathered again—cold, stiff, and humming faintly as twilight settles over the ridge.' }
      ],
      choiceId: 'ilid_4_6',
      prompt: 'All six ribbons are in hand as nightfall approaches the Hollow Oak:',
      timed: false,
      options: [
        { id: 'ilid_4_6a', flags: ['eased_lucas_guard'], rel: { Lucas: 2 }, text: 'Give Lucas space to speak honestly without mocking his doubts', trait: 'Diplomatic', globalPct: 52, relDelta: 4, nextScene: 8 },
        { id: 'ilid_4_6b', flags: ['kept_strict_order'], rel: { Hannah: 1 }, text: 'Keep everyone focused on preparing the circle at the Hollow Oak', trait: 'Analytical', globalPct: 48, relDelta: 2, nextScene: 8 }
      ]
    },
    // SCENE 8: Preparing the Altered Circle
    {
      bg: 'linear-gradient(180deg, #191624 0%, #06070c 100%)',
      lines: [
        { speaker: 'Narrator', text: 'Back at the Hollow Oak, lantern light catches the six crimson ribbons laid out around the base of the trunk beside Evelyn’s jar of consecrated ash.' },
        { speaker: 'Hannah', text: 'Evelyn’s instructions assumed the ribbons hadn’t been tampered with. If each one carries a shifted promise, burning them all the exact same way might backfire.' },
        { speaker: 'Caleb', text: 'So how do we light them—one by one, or all together?' },
        { speaker: 'Devon', text: 'Whatever we do, we decide before the fog rolls in.' },
        { speaker: '{name}', text: 'Listen to the bark. We aren’t unmaking a simple dare—we’re answering what each promise turned into.' }
      ],
      choiceId: 'ilid_4_7',
      prompt: 'How do you prepare to burn the six altered ribbons in the consecrated ash?',
      timed: false,
      options: [
        { id: 'ilid_4_7a', flags: ['spoke_personal_oaths'], rel: { Maya: 1, Lucas: 1 }, text: 'Have each person name what their promise means now before lighting the ash', trait: 'Diplomatic', globalPct: 60, relDelta: 4, nextScene: 9 },
        { id: 'ilid_4_7b', flags: ['measured_ash_ritual'], rel: { Hannah: 2 }, text: 'Measure the ash carefully and feed the ribbons in a controlled ring first', trait: 'Analytical', globalPct: 40, relDelta: 3, nextScene: 9 }
      ]
    },
    // SCENE 9: The Ritual Shifts
    {
      bg: 'linear-gradient(180deg, #21121d 0%, #06070c 100%)',
      lines: [
        { speaker: 'Narrator', text: 'As the consecrated ash catches fire inside the iron bowl, the flames flare pale silver instead of warm gold—and the six ribbons twist upward like living roots.' },
        { speaker: 'Maya', text: 'Why is the fire cold?!' },
        { speaker: 'Narrator', text: 'A dry, rattling breath rustles through the dead leaves inside the oak’s hollow, echoing six voices overlapping in a single rasping chorus.' },
        { speaker: 'Lucas', text: 'That’s not Evelyn’s ritual! Something’s hijacking the smoke!' },
        { speaker: 'Devon', text: 'Hold the bowl steady, {name}! Don’t let the ash scatter!' },
        { speaker: '{name}', text: 'Stay in the ring! Nobody steps back unless I call it!' }
      ],
      choiceId: 'ilid_4_8',
      prompt: 'The ritual fire turns pale silver and pulls at the circle—how do you hold it?',
      timed: true,
      options: [
        { id: 'ilid_4_8a', flags: ['anchored_circle_calmly'], rel: { Devon: 2, Maya: 1 }, text: 'Anchor the center of the circle and keep everyone steady through the pull', trait: 'Diplomatic', globalPct: 57, relDelta: 4, nextScene: 10 },
        { id: 'ilid_4_8b', flags: ['used_flare_against_rift'], rel: { Caleb: 2 }, text: 'Strike a flare near the edge of the silver flame to push back the creeping chill', trait: 'Bold', globalPct: 43, relDelta: 3, nextScene: 10 }
      ]
    },
    // SCENE 10: The Cost of the Unmaking
    {
      bg: 'linear-gradient(180deg, #241018 0%, #05060a 100%)',
      lines: [
        { speaker: 'Narrator', text: 'With a sharp, wooden crack, a root beneath the oak snaps upward—clipping Devon’s shoulder as he shoves Hannah clear of a whipping branch.' },
        { when: 'flag:used_flare_against_rift', speaker: 'Caleb', text: 'The flare bought us seconds—move while the silver smoke’s breaking!' },
        { speaker: 'Devon', text: 'Ugh—damn it... left shoulder took a hard knock. I’m fine, keep going!' },
        { speaker: 'Hannah', text: 'The ribbons are turning to black ash—the old oath’s cracking, {name}, but it’s leaving a scar in the ground!' },
        { speaker: '{name}', text: 'Finish the last of the ash! Don’t stop until the flame dies down!' }
      ],
      choiceId: 'ilid_4_9',
      prompt: 'Devon takes a hard hit to his shoulder as the ritual strains against the roots:',
      timed: true,
      options: [
        { id: 'ilid_4_9a', flags: ['devon_shoulder_strain'], rel: { Devon: 2 }, text: 'Let Devon pull back slightly while you steady his arm and finish the seal', trait: 'Diplomatic', globalPct: 53, relDelta: 3, nextScene: 11 },
        { id: 'ilid_4_9b', flags: ['pushed_through_ritual'], rel: { Hannah: 1, Caleb: 1 }, text: 'Push straight through to complete the ash burn before the rift widens', trait: 'Bold', globalPct: 47, relDelta: 3, nextScene: 11 }
      ]
    },
    // SCENE 11: When the Smoke Clears
    {
      bg: 'linear-gradient(180deg, #161b26 0%, #07080e 100%)',
      lines: [
        { speaker: 'Narrator', text: 'Slowly, the silver fire sinks into cold gray ash. The snapping roots settle back into the earth, leaving a faint, scorched ring around the Hollow Oak.' },
        { speaker: 'Lucas', text: 'Did it work? Is the oath broken?' },
        { speaker: 'Hannah', text: 'Half-broken. The six ribbons burned, but the mark under the roots didn’t close—it shifted.' },
        { speaker: 'Maya', text: 'Like the woods didn’t reject the ritual... they rewrote the terms.' },
        { speaker: '{name}', text: 'Then we didn’t end it. We just changed the ground rules.' }
      ],
      choiceId: 'ilid_4_10',
      prompt: 'The ribbons are ash, yet the mark beneath the Hollow Oak remains active:',
      timed: false,
      options: [
        { id: 'ilid_4_10a', flags: ['noted_rewritten_terms'], rel: { Hannah: 1 }, text: 'Examine the scorched ring carefully to see how the pattern changed', trait: 'Analytical', globalPct: 58, relDelta: 3, nextScene: 12 },
        { id: 'ilid_4_10b', flags: ['checked_everyone_after_ritual'], rel: { Maya: 1, Devon: 1 }, text: 'Check on everyone’s breathing and injuries before moving a step', trait: 'Diplomatic', globalPct: 42, relDelta: 3, nextScene: 12 }
      ]
    },
    // SCENE 12: Toby’s Call From Town
    {
      bg: 'linear-gradient(180deg, #141c28 0%, #07090e 100%)',
      lines: [
        { speaker: 'Narrator', text: 'As you head back toward the ridge trail, your phone buzzes with an incoming call from Maya’s house—it’s Toby, his voice sharp and wide awake rather than panicked.' },
        { speaker: 'Toby', text: '{name}, listen—I’ve been going through the town folders on the desk while you were out. Arthur Vance wasn’t just at the Sheriff’s Station for nothing.' },
        { speaker: 'Maya', text: 'Toby? Why are you awake reading county files?' },
        { speaker: 'Toby', text: 'Because my ankle hurts too much to sleep, and I noticed something weird on the old parcel map—the 1978 timber boundary lines up with Vance’s annex files.' },
        { speaker: '{name}', text: 'Hold onto that, Toby. Don’t go anywhere by yourself—we’re heading back down now.' }
      ],
      choiceId: 'ilid_4_11',
      prompt: 'Toby spotted a link between Arthur Vance’s annex files and the 1978 timber boundary:',
      timed: false,
      options: [
        { id: 'ilid_4_11a', flags: ['toby_trusted_lead'], rel: { Toby: 2 }, text: 'Thank Toby and tell him to keep notes ready for when you get back', trait: 'Diplomatic', globalPct: 66, relDelta: 4, nextScene: 13 },
        { id: 'ilid_4_11b', flags: ['toby_cautious_check'], rel: { Toby: 1, Devon: 1 }, text: 'Tell Toby to lock the doors and wait until the whole group arrives', trait: 'Analytical', globalPct: 34, relDelta: 2, nextScene: 13 }
      ]
    },
    // SCENE 13: Descending Into the Mist
    {
      bg: 'linear-gradient(180deg, #121722 0%, #06070c 100%)',
      lines: [
        { speaker: 'Narrator', text: 'Night settles fully over the timberline as you hike down toward the trucks, lanterns swaying through patches of low mist.' },
        { speaker: 'Caleb', text: 'We walked up here thinking burning the ribbons would put a lid on everything. Instead we’re walking down with more questions.' },
        { speaker: 'Lucas', text: 'Yeah. Turns out the woods don’t care much about our sixth-grade rules.' },
        { speaker: '{name}', text: 'Then we stop guessing and start checking the paper trail.' }
      ],
      choiceId: 'ilid_4_12',
      prompt: 'Heading back toward the trucks in the dark, how do you set the tone for the group?',
      timed: false,
      options: [
        { id: 'ilid_4_12a', rel: { Caleb: 1, Lucas: 1 }, text: 'Own the fact that the ritual didn’t finish the job and keep everyone together', trait: 'Diplomatic', globalPct: 55, relDelta: 3, nextScene: 14 },
        { id: 'ilid_4_12b', rel: { Hannah: 1 }, text: 'Focus on what the altered ribbons revealed about each person’s promise', trait: 'Analytical', globalPct: 45, relDelta: 3, nextScene: 14 }
      ]
    },
    // SCENE 14: Chapter 4 Finale — Roots of the Oath
    {
      bg: 'linear-gradient(180deg, #171e2e 0%, #080a10 100%)',
      lines: [
        { speaker: 'Narrator', text: 'Back at the edge of the ridge, the lights of Hollowbrook glow faintly through the trees—closer than they looked at dusk, yet harder to read than before.' },
        { when: 'rel:Maya>=16', speaker: 'Maya', text: 'Whatever’s in those annex files, {name}, we’re facing it together.' },
        { when: 'rel:Caleb>=20', speaker: 'Caleb', text: 'Next time we swing, we’ll know what we’re swinging at.' },
        { when: 'rel:Devon>=11', speaker: 'Devon', text: 'Shoulder’s stiff, {name}, not broken. I’ve got the wheel.' },
        { when: 'rel:Hannah>=13', speaker: 'Hannah', text: 'The ribbons showed how the pact twists around us. Now we find out who pulled the strings in 1978.' },
        { when: 'rel:Lucas>=9', speaker: 'Lucas', text: 'Fine. Let’s go see what Arthur Vance is hiding.' },
        { when: 'rel:Toby>=7', speaker: 'Toby', text: 'I’ve got the map spread out on the table, {name}. Hurry back.' },
        { speaker: '{name}', text: 'We recovered the relic, but the woods changed the terms. Tomorrow we dig into Arthur Vance’s ledger.' },
        { speaker: 'Narrator', text: 'The six ribbons have turned to ash, yet the promises tied to them now pull deeper into Hollowbrook’s past—setting the stage for Chapter 5.' }
      ],
      choiceId: 'ilid_4_13',
      prompt: 'The ritual at the Hollow Oak altered the stakes and pointed toward Arthur Vance’s records:',
      timed: false,
      options: [
        { id: 'ilid_4_13a', rel: { Hannah: 1, Toby: 1 }, text: 'Head back to town to examine Toby’s map notes and track Arthur Vance’s records', trait: 'Analytical', globalPct: 60, relDelta: 4, endingTitle: 'Roots of the Oath', endingType: 'Chapter 4 Complete', endingDesc: 'You discovered that the six moved ribbons mirrored personal promises, survived the altered ash ritual, and set out to trace Arthur Vance’s records.' },
        { id: 'ilid_4_13b', rel: { Maya: 1, Caleb: 1 }, text: 'Return to the group in town with your guard up and every promise accounted for', trait: 'Diplomatic', globalPct: 40, relDelta: 4, endingTitle: 'Tangled Threads', endingType: 'Chapter 4 Complete', endingDesc: 'You recovered all six altered ribbons, steadied the group through the shifting ritual, and carried your hard-won unity into the next stage.' }
      ]
    }
  ]
};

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
      ILID_CHAPTER_4,
      {
        id: 'ilid_ch5',
        number: 5,
        title: 'Chapter 5: The Assessor’s Ledger',
        summary: 'Toby’s parcel map links Arthur Vance’s municipal annex records to the 1978 timber boundary as you dig into why the relic was kept and what Evelyn Thorne held back.',
        recap: 'Previously on It Lives in Darkness: At the Hollow Oak, you found the six crimson ribbons altered around personal promises, survived the silver ash ritual, and heard from Toby about Arthur Vance’s 1978 annex records.',
        scenes: [
          {
            bg: 'linear-gradient(180deg, #161826 0%, #090b10 100%)',
            lines: [
              { speaker: 'Narrator', text: 'Morning rain taps against the municipal archive windows as Toby spreads out the 1978 timber survey sheets beside Arthur Vance’s annex notes.' },
              { when: 'flag:devon_shoulder_strain', speaker: 'Devon', text: 'Left shoulder’s wrapped and aching, {name}, but I can still drive wherever the paper trail leads.' },
              { when: 'flag:toby_trusted_lead', speaker: 'Toby', text: 'I highlighted every parcel border that changed right after the 1978 fire—Vance signed off on keeping the relic sealed rather than destroyed.' },
              { speaker: 'Hannah', text: 'Evelyn helped us with the ash and knives, {name}, yet she never mentioned Vance’s annex or why the boundary was redrawn.' }
            ],
            choiceId: 'ilid_5_1',
            prompt: 'The 1978 timber records point to Arthur Vance’s annex and raise hard questions about Evelyn Thorne:',
            timed: false,
            options: [
              { id: 'ilid_5_1a', flags: ['traced_vance_records'], rel: { Hannah: 2, Toby: 1 }, text: 'Cross-check Vance’s 1978 timber ledger against the town’s oldest deed books', trait: 'Analytical', globalPct: 56, relDelta: 3, endingTitle: 'The 1978 Boundary', endingType: 'Chapter 5 Complete', endingDesc: 'You uncovered how Vance’s annex kept the relic contained—and why Evelyn Thorne’s story only told half of 1978.' },
              { id: 'ilid_5_1b', flags: ['confronted_evelyn_omission'], rel: { Maya: 2, Caleb: 1 }, text: 'Head back toward Briar Bog to press Evelyn Thorne on what she left out', trait: 'Diplomatic', globalPct: 44, relDelta: 3, endingTitle: 'Half-Told Truths', endingType: 'Chapter 5 Complete', endingDesc: 'You learned the ledger’s paper trail was deliberate, forcing a closer look at Evelyn’s hidden motives before nightfall.' }
            ]
          }
        ]
      },
      {
        id: 'ilid_ch6',
        number: 6,
        title: 'Chapter 6: Shadows on the Ridge',
        summary: 'Thick ridge fog and shifting weather isolate the group across the creek and timber trails while the Pale Whisperer tests every bond of trust.',
        recap: 'Previously on It Lives in Darkness: Uncovering Arthur Vance’s 1978 boundary records revealed that the relic was preserved on purpose—leaving unanswered questions around Evelyn Thorne as evening fog closed in.',
        scenes: [
          {
            bg: 'linear-gradient(180deg, #121a22 0%, #07090e 100%)',
            lines: [
              { speaker: 'Narrator', text: 'By nightfall, heavy ridge fog swallows the trail markers around Miller’s Creek, cutting radio chatter to static and stretching every shadow.' },
              { speaker: 'Caleb', text: 'We can’t see ten feet past the lantern beam, {name}. Keep Toby where you can hear him and watch the tree line.' },
              { speaker: 'Lucas', text: 'Great. Now we’re playing hide-and-seek with a thing that mimics voices in the fog.' }
            ],
            choiceId: 'ilid_6_1',
            prompt: 'Fog splits visibility across the ridge and creek trail while voices call from the dark:',
            timed: true,
            options: [
              { id: 'ilid_6_1a', flags: ['steady_ridge_command'], rel: { Caleb: 2, Toby: 1 }, text: 'Keep the group tight in formation and give Toby a clear, active role beside you', trait: 'Diplomatic', globalPct: 60, relDelta: 3, endingTitle: 'Through the Whiteout', endingType: 'Chapter 6 Complete', endingDesc: 'You kept the group from splintering in the fog and gave Toby a real hand in navigating out.' },
              { id: 'ilid_6_1b', flags: ['tested_fog_echoes'], rel: { Hannah: 2 }, text: '💎 Use a high-beam flare to cut the ridge fog and expose the mimic (12 Gems)', gemCost: 12, globalPct: 40, relDelta: 4, endingTitle: 'Hollow Echoes', endingType: 'Chapter 6 Complete', endingDesc: 'The flare pierced the ridge mist, driving back the mimic while leaving raw tension over who gets left behind.' }
            ]
          }
        ]
      },
      {
        id: 'ilid_ch7',
        number: 7,
        title: 'Chapter 7: The Broken Ward',
        summary: 'A crack in the town ward turns Hollowbrook’s autumn festival night into a desperate race to protect the consecrated ash, blood-bound knives, and fractured alliances.',
        recap: 'Previously on It Lives in Darkness: Surviving the ridge fog forced hard calls on leadership, Toby’s role, and trust as the Pale Whisperer probed for cracks in the group.',
        scenes: [
          {
            bg: 'linear-gradient(180deg, #290e14 0%, #090b10 100%)',
            lines: [
              { speaker: 'Narrator', text: 'String lights flicker and die along Main Street during Hollowbrook’s autumn festival as a cold tremor splits the ward stone and sends panicked crowds running.' },
              { speaker: 'Maya', text: 'The ward line just gave way near the square, {name}! If the ash and the six knives aren’t secured together, we’re wide open!' },
              { speaker: 'Devon', text: 'Half the street’s panicking and the dark is using the noise to slip in closer!' }
            ],
            choiceId: 'ilid_7_1',
            prompt: 'The town ward fractures during the autumn festival—what do you protect first?',
            timed: true,
            options: [
              { id: 'ilid_7_1a', flags: ['guarded_ash_and_knives'], rel: { Hannah: 2, Maya: 1 }, text: 'Rally the group to secure the consecrated ash and blood-bound knives before the breach widens', trait: 'Analytical', globalPct: 58, relDelta: 3, endingTitle: 'Ash and Iron', endingType: 'Chapter 7 Complete', endingDesc: 'You kept the ash and blood-bound blades out of reach as the ward failed—though old tensions flared under pressure.' },
              { id: 'ilid_7_1b', flags: ['sheltered_festival_crowd'], rel: { Caleb: 2, Devon: 1 }, text: 'Clear civilians off Main Street first while holding the line against the creeping dark', trait: 'Bold', globalPct: 42, relDelta: 3, endingTitle: 'Embers on Main Street', endingType: 'Chapter 7 Complete', endingDesc: 'You got townsfolk clear of the festival crush, paying for the delay as the breach pressed closer to the woods.' }
            ]
          }
        ]
      },
      {
        id: 'ilid_ch8',
        number: 8,
        title: 'Chapter 8: Into the Hollow',
        summary: 'Deep inside the timberline, buried resentments and past trust choices surface as Toby steps up on his own terms and a costly choice defines the path ahead.',
        recap: 'Previously on It Lives in Darkness: When the town ward broke during the autumn festival, you fought to hold the line while strain built across the group.',
        scenes: [
          {
            bg: 'linear-gradient(180deg, #1b1224 0%, #07080d 100%)',
            lines: [
              { speaker: 'Narrator', text: 'Below the gnarled roots of the Hollow Oak, the earth opens into a sunken hollow where every old doubt and unspoken grudge hangs in the cold air.' },
              { speaker: 'Lucas', text: 'Look around, {name}. Every shortcut, every time someone got pushed aside or kept in the dark—it’s all sitting right here with us.' },
              { speaker: 'Toby', text: 'I’m not the little kid you have to hide in a closet anymore, {name}. I brought the survey markings—let me do my part.' }
            ],
            choiceId: 'ilid_8_1',
            prompt: 'Inside the sunken hollow, old resentments surface and Toby stands ready—how do you commit?',
            timed: false,
            options: [
              { id: 'ilid_8_1a', flags: ['reckoned_with_resentments'], rel: { Maya: 2, Lucas: 2, Toby: 2 }, text: 'Face the group’s resentments openly and let Toby take his stand alongside you', trait: 'Diplomatic', globalPct: 61, relDelta: 4, endingTitle: 'Root and Reckoning', endingType: 'Chapter 8 Complete', endingDesc: 'You confronted what had been festering beneath the surface and stood beside Toby as the final threshold opened.' },
              { id: 'ilid_8_1b', flags: ['bore_the_hollow_cost'], rel: { Caleb: 2, Hannah: 2 }, text: 'Shoulder the heaviest burden yourself so the others can press forward', trait: 'Bold', globalPct: 39, relDelta: 4, endingTitle: 'Price of the Descent', endingType: 'Chapter 8 Complete', endingDesc: 'You took the hardest weight onto your own shoulders, carrying the group to the brink of the final oath.' }
            ]
          }
        ]
      },
      {
        id: 'ilid_ch9',
        number: 9,
        title: 'Chapter 9: Dawn Over Hollowbrook',
        summary: 'At the heart of the oath, your relationships, trust, survival, and knowledge shape whether you break the pact for freedom or fulfill it in unity.',
        recap: 'Previously on It Lives in Darkness: Descending into the hollow beneath the oak, you faced the truth of 1978, the fractures between friends, and the cost of ending the cycle.',
        scenes: [
          {
            bg: 'linear-gradient(180deg, #1b2234 0%, #080a10 100%)',
            lines: [
              { speaker: 'Narrator', text: 'At the heart of the hollow, the oath’s final seal hums—shaped by every bond you kept, every truth you uncovered, and who stood beside you to the end.' },
              { when: 'rel:Maya>=16', speaker: 'Maya', text: 'Whatever happens when the sun comes up, {name}, we made it this far because we didn’t quit on each other.' },
              { when: 'rel:Caleb>=20', speaker: 'Caleb', text: 'Your call, {name}. Break the chain for good, or bind it on our terms.' },
              { when: 'rel:Hannah>=13', speaker: 'Hannah', text: 'Everything from 1978 to tonight leads to this moment. Every piece of what we learned matters now.' }
            ],
            choiceId: 'ilid_9_1',
            prompt: 'The final choice over the Hollowbrook oath—shaped by your journey, trust, and knowledge:',
            timed: false,
            options: [
              { id: 'ilid_9_1a', rel: { Maya: 2, Caleb: 2, Hannah: 2, Devon: 2, Lucas: 2, Toby: 2 }, text: 'Shatter the old oath completely to claim hard-won freedom for Hollowbrook', trait: 'Bold', globalPct: 55, relDelta: 5, endingTitle: 'Breaking the Oath — Freedom', endingType: 'Series Finale', endingDesc: 'Drawing on everything you survived and uncovered, you broke the ancient pact—freeing Hollowbrook from its cycle at a lasting price.' },
              { id: 'ilid_9_1b', rel: { Maya: 2, Caleb: 2, Hannah: 2, Devon: 2, Lucas: 2, Toby: 2 }, text: 'Fulfill and reshape the oath in unity to bind the dark and protect the valley together', trait: 'Diplomatic', globalPct: 45, relDelta: 5, endingTitle: 'Fulfilling the Oath — Unity', endingType: 'Series Finale', endingDesc: 'Standing together in full trust and shared resolve, you fulfilled the oath on your own terms—uniting the survivors as dawn broke over Hollowbrook.' }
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
