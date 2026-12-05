window.ILID_CHAPTER_1 = {
  id: 'ilid_ch1',
  number: 1,
  title: 'Chapter 1: Whispers in the Pines',
  summary: 'An ordinary October afternoon in Hollowbrook turns into a nightmare when Toby vanishes near the timberline—awakening a ten-year-old childhood pact.',
  recap: '',
  entryScenes: { A: 0, B: 0, C: 0 },
  scenes: [
    {
      bg: 'linear-gradient(180deg, #1b2432 0%, #0d131c 100%)',
      lines: [
        { speaker: 'Narrator', text: 'Tucked deep inside a mist-wrapped valley in the Pacific Northwest, Hollowbrook is the kind of town where everyone knows your last name before you ever introduce yourself.' },
        { speaker: 'Narrator', text: 'Main Street is barely four blocks long—a hardware store with peeling green paint, a neon-lit diner that still serves cherry pie in glass cases, and an old timber mill that closed before you were born.' },
        { speaker: 'Narrator', text: 'Surrounding the valley on every side is the Timberline: miles of towering Douglas fir and hemlock climbing toward jagged ridges that swallow the sun an hour before official dusk.' },
        { speaker: 'Narrator', text: 'In Hollowbrook, autumn smells like woodsmoke, wet cedar, and fried apples from the Friday night high school bleachers.' },
        { speaker: 'Narrator', text: 'Upstairs in your bedroom overlooking the street, afternoon sunlight slants across your desk, your worn sneakers by the door, and a shelf of dog-eared paperbacks.' },
        { speaker: 'Narrator', text: 'Downstairs, the muffled clatter of pans and the low murmur of the local radio broadcast drift up through the floorboards—your mom getting an early start on Friday supper before heading into town.' },
        { speaker: '{name}', text: 'Friday at last. No homework until Monday, and Caleb said he’s buying milkshakes at Miller’s if we beat the after-school rush.' },
        { speaker: 'Narrator', text: 'You grab your jacket off the back of your chair and head downstairs, pausing briefly by the kitchen counter where your mom is chopping vegetables.' },
        { speaker: 'Narrator', text: 'She glances up with a tired smile, wiping flour onto her apron: "Don’t stay out past dark tonight, {name}. The sheriff issued a fog advisory for the valley roads, and your dad won’t be back from the depot until nine."' }
      ],
      choiceId: 'ilid_ch1_scene0',
      prompt: 'Before heading out to meet your friends at Miller’s Diner, how do you reply to your mom?',
      timed: false,
      options: [
        { id: 'ilid_ch1_0a1', flags: ['promised_mom'], text: 'Promise you’ll be home before eight and grab a warm apple slice off the board', globalPct: 58, relDelta: 2, nextScene: 1 },
        { id: 'ilid_ch1_0a2', flags: ['knows_county_trucks'], text: 'Ask if she heard why the county trucks were up near the old logging road earlier', trait: 'Analytical', globalPct: 27, relDelta: 2, nextScene: 1 },
        { id: 'ilid_ch1_0a3', flags: ['helped_mom'], text: 'Offer to pick up her pharmacy prescription downtown on your way back', trait: 'Diplomatic', globalPct: 15, relDelta: 3, nextScene: 1 }
      ]
    },
    {
      bg: 'linear-gradient(180deg, #241b24 0%, #0f121a 100%)',
      lines: [
        { speaker: 'Narrator', text: 'Twenty minutes later, the brass bell above the door of Miller’s Diner jingles as you step into the warm glow of red vinyl booths and sizzling grill smoke.' },
        { speaker: 'Caleb', text: 'Over here, {name}! Saved you the corner booth before the varsity team claimed the whole back row.' },
        { speaker: 'Narrator', text: 'Caleb has been your best friend since second grade—loyalty wired straight into his bones, even if he still dresses like he’s about to hike Mount Rainier between classes.' },
        { speaker: 'Narrator', text: 'Across from him sit Maya and Devon, sharing a basket of curly fries, while Maya’s fourteen-year-old brother Toby carefully polishes the brass mouthpiece of his alto saxophone.' },
        { speaker: 'Maya', text: 'Tell Toby he’s not allowed to bring that thing to the Friday night game unless he stops practicing scales in the hallway at six in the morning.' },
        { speaker: 'Toby', text: 'Hey, state band auditions are next month! Besides, {name} likes the jazz solo I’ve been working on—right, {name}?' },
        { speaker: 'Devon', text: 'Don’t drag {name} into sibling warfare, man. I’m just trying to survive until Saturday without Coach running us another five miles.' },
        { speaker: 'Narrator', text: 'For a little while, everything feels effortless—easy laughter, clinking soda glasses, and plans for the weekend bonfire down by the lake.' },
        { speaker: 'Narrator', text: 'Only when Hannah and Lucas walk past the diner window outside—offering a brief, awkward wave before crossing the street without coming in—does a quiet shadow cross the table.' },
        { speaker: 'Caleb', text: 'Crazy how all six of us used to be inseparable until seventh grade. Now Lucas acts like he barely knows us.' },
        { speaker: 'Maya', text: 'People grow apart, Caleb. Especially after... well, after we all swore we’d stop talking about that summer.' }
      ],
      choiceId: 'ilid_ch1_scene1',
      prompt: 'The table goes quiet for a beat as Hannah and Lucas walk away down Main Street. How do you steer the conversation?',
      timed: false,
      options: [
        { id: 'ilid_ch1_1a1', flags: ['hyped_toby'], rel: { Toby: 1 }, text: 'Hype up Toby’s saxophone audition to lighten the mood at the table', trait: 'Diplomatic', globalPct: 52, relDelta: 3, nextScene: 2 },
        { id: 'ilid_ch1_1a2', rel: { Devon: 1, Caleb: 1 }, text: 'Joke with Caleb and Devon about who’s paying for the next round of fries', globalPct: 33, relDelta: 2, nextScene: 2 },
        { id: 'ilid_ch1_1a3', flags: ['noticed_hannah_stress'], rel: { Maya: 1 }, text: 'Quietly ask Maya if Hannah has seemed stressed lately at school', trait: 'Analytical', globalPct: 15, relDelta: 2, nextScene: 2 }
      ]
    },
    {
      bg: 'linear-gradient(180deg, #291a22 0%, #0b0e16 100%)',
      lines: [
        { speaker: 'Narrator', text: 'By 4:15 PM, the sun dips behind the western ridge, painting the clouds over Hollowbrook in streaks of copper and bruised violet.' },
        { speaker: 'Narrator', text: 'Outside the diner, Toby straps his saxophone case across his shoulders and unlocks his silver mountain bike from the lamppost.' },
        { speaker: 'Maya', text: "Go straight home and start your math worksheet, Toby. Mom's pulling a double shift at St. Jude's tonight, and I’ll be back by six with takeout." },
        { speaker: 'Toby', text: "Yeah, yeah, straight home. See you tonight, {name}! Don't forget to come cheer at halftime tomorrow!" },
        { speaker: '{name}', text: "Wouldn't miss it, kid. Keep your headlight on—it's getting dark fast." },
        { speaker: 'Narrator', text: 'You watch Toby pedal down Elm Street toward the residential avenue, his red reflector blinking until he rounds the corner by the old hardware store.' },
        { speaker: 'Narrator', text: "Caleb heads north toward his uncle's auto shop, while you take the quiet leaf-strewn walk back toward your porch." },
        { speaker: 'Narrator', text: 'Halfway home, a sudden gust of wind sweeps down from the pine ridge—carrying the sharp, unmistakable scent of damp ash and turned earth.' },
        { speaker: 'Narrator', text: 'Every crow perched along the telephone wires goes dead silent at the exact same second, lifting off toward the valley in a black, soundless wave.' }
      ],
      choiceId: 'ilid_ch1_scene2',
      prompt: 'An eerie stillness settles over the street as dusk falls:',
      timed: false,
      options: [
        { id: 'ilid_ch1_2a1', flags: ['went_inside_early'], text: 'Quickly head up onto your porch as the first chill of evening sets in', globalPct: 61, relDelta: 1, nextScene: 3 },
        { id: 'ilid_ch1_2a2', flags: ['saw_pine_ridge'], text: 'Pause and look up toward the darkening pine ridge above the valley', globalPct: 39, relDelta: 1, nextScene: 3 }
      ]
    },
    {
      bg: 'linear-gradient(180deg, #0d1717 0%, #07090d 100%)',
      lines: [
        { speaker: 'Narrator', text: 'Two hours later, October settles over Hollowbrook like cold iron, stripping the maples along Main Street down to crooked black ribs.' },
        { when: 'flag:hyped_toby', speaker: 'Maya', text: 'He was so excited about that saxophone audition, {name}. You saw it too.' },
        { speaker: 'Narrator', text: "From the porch of your family's timber-frame house, you can see the pine ridge rising above the valley—a jagged wall of evergreens that has swallowed the last light of sunset." },
        { speaker: 'Narrator', text: 'Every town in the Pacific Northwest has a stretch of woods kids are told not to enter after dark. In Hollowbrook, nobody even has to say it out loud.' },
        { speaker: 'Narrator', text: 'For ten years, you kept your promise. You stayed on the paved roads. You ignored the creek trail behind the old sawmill. You never looked back toward the Hollow Oak.' },
        { speaker: 'Narrator', text: 'Your phone buzzes against the porch railing. The screen lights up with an incoming call from Maya.' },
        { speaker: '{name}', text: "Maya? Hey—what's going on? You sound out of breath." },
        { speaker: 'Maya', text: '{name}, please tell me Toby stopped by your place after we left the diner.' },
        { speaker: '{name}', text: "Toby? No, I haven't seen him since he rode off down Elm Street. Why? Did he miss dinner?" },
        { speaker: 'Maya', text: "He never misses Friday dinner—and his saxophone case is sitting right inside the front hall, like he dropped it and walked straight back out. I've called his cell twelve times." },
        { speaker: 'Maya', text: 'Straight to voicemail every single time. Even his location tracker went dark at 4:40 PM.' },
        { speaker: '{name}', text: 'Where was his last ping before the signal dropped?' },
        { speaker: 'Maya', text: "Right where Miller's Creek meets the old logging road. Right near the timberline." }
      ],
      choiceId: 'ilid_ch1_scene3',
      prompt: 'Toby vanished near the edge of the Hollowbrook woods. How do you respond to Maya?',
      timed: false,
      options: [
        { id: 'ilid_ch1_3a1', flags: ['rushed_to_creek'], rel: { Maya: 1 }, text: "Tell her you're grabbing a flashlight and heading to Miller's Creek right now", globalPct: 54, relDelta: 2, nextScene: 4 },
        { id: 'ilid_ch1_3a2', rel: { Maya: 1 }, text: 'Ask if anyone along Elm Street saw which way he turned after dropping his case', trait: 'Analytical', globalPct: 31, relDelta: 2, nextScene: 4 },
        { id: 'ilid_ch1_3a3', rel: { Maya: 1, Caleb: 1 }, text: 'Tell her to stay calm and text Caleb so you can cover both sides of the creek', trait: 'Diplomatic', globalPct: 15, relDelta: 3, nextScene: 4 }
      ]
    },
    {
      bg: 'linear-gradient(180deg, #10151c 0%, #07090d 100%)',
      lines: [
        { speaker: 'Maya', text: "I'm already pulling on my boots. Devon's picking me up in five minutes—we're checking the bus depot and the arcade downtown first just in case." },
        { when: 'flag:knows_county_trucks', speaker: '{name}', text: 'Those county trucks this afternoon... they were on this exact logging road.' },
        { speaker: 'Maya', text: 'Be careful out by the creek, {name}. That trail washes out every autumn, and... well, you remember what happened to us out there.' },
        { speaker: '{name}', text: 'We were twelve, Maya. It was a stupid childhood dare. Text me the second you check downtown.' },
        { speaker: 'Narrator', text: 'The line clicks dead, leaving only the wind hissing through the dry leaves in your yard.' },
        { speaker: 'Narrator', text: 'You step inside long enough to grab a heavy-duty aluminum flashlight, your windbreaker, and a spare battery pack from the kitchen drawer.' },
        { speaker: 'Narrator', text: 'On the counter sits a faded Polaroid tucked beneath a magnet—six kids grinning beside a massive, split-trunk oak tree, each of you holding a hand wrapped in a red bandana.' },
        { speaker: 'Narrator', text: "You haven't looked at that photo in years. Yet even in the dim kitchen light, the shadow behind the tree trunk in the background looks taller than you remember." },
        { speaker: 'Narrator', text: "Twenty minutes later, you stand at the wooden footbridge spanning Miller's Creek. Beyond the bridge, the gravel path dissolves into dense hemlock and pine." }
      ],
      choiceId: 'ilid_ch1_scene4',
      prompt: 'Before crossing the footbridge into the dark timberline, what do you check?',
      timed: false,
      options: [
        { id: 'ilid_ch1_4a1', flags: ['loyal_maya'], rel: { Caleb: 1 }, text: 'Sweep your flashlight beam across the culvert beneath the bridge', globalPct: 48, relDelta: 1, nextScene: 5 },
        { id: 'ilid_ch1_4a2', flags: ['pragmatic_maya'], rel: { Caleb: 1 }, text: 'Check the muddy tire ruts on the old logging road', globalPct: 52, relDelta: 1, nextScene: 5 }
      ]
    },
    {
      bg: 'linear-gradient(180deg, #0d1717 0%, #07090d 100%)',
      lines: [
        { speaker: 'Narrator', text: "A sharp crunch of gravel breaks the silence behind you. You spin around, raising your flashlight beam straight into someone's eyes." },
        { speaker: 'Caleb', text: 'Whoa—easy, {name}! Point that spotlight at the dirt before you blind me!', expression: 'scared' },
        { speaker: '{name}', text: 'Caleb? What are you doing out here?' },
        { speaker: 'Caleb', text: "Maya sent a blast to the old group chat ten minutes ago. Half the thread hasn't been active since middle school, but when she said Toby's phone died near Miller's Creek...", expression: 'neutral' },
        { speaker: 'Caleb', text: "I figured you'd come straight here alone. Didn't seem right letting you walk into those trees by yourself.", expression: 'happy' },
        { speaker: 'Narrator', text: 'Caleb adjusts the strap of his canvas backpack, his breath pluming white in the dropping temperature.' },
        { speaker: 'Caleb', text: "Look over there—by the drainage culvert. Tell me that isn't what I think it is.", expression: 'angry' },
        { speaker: 'Narrator', text: 'Half-buried in wet ferns beside the concrete pipe lies a silver mountain bike. Reflective tape gleams on the frame—and the front tire is still spinning slowly in the breeze.' }
      ],
      choiceId: 'ilid_ch1_scene5',
      prompt: "Toby's mountain bike lies abandoned by the culvert. What is your first move?",
      timed: false,
      options: [
        { id: 'ilid_ch1_5a1', rel: { Caleb: 1 }, text: 'Examine the bike frame and handlebars for signs of a crash', globalPct: 44, relDelta: 2, nextScene: 6 },
        { id: 'ilid_ch1_5a2', rel: { Caleb: 1 }, text: 'Follow the boot prints leading off the gravel toward the Hollow Oak', globalPct: 37, relDelta: 2, nextScene: 6 },
        { id: 'ilid_ch1_5a3', flags: ['has_toby_recorder'], rel: { Caleb: 1 }, recap: "You recovered Toby's silver compass and voice recorder from the weeds.", text: "💎 Recover Toby's dropped silver compass & voice recorder in the weeds (10 Gems)", gemCost: 10, globalPct: 19, relDelta: 4, nextScene: 6 }
      ]
    },
    {
      bg: 'linear-gradient(180deg, #0e191a 0%, #07090d 100%)',
      lines: [
        { speaker: '{name}', text: "There's no mud on the pedals and the chain isn't bent. He didn't wipe out on the gravel." },
        { speaker: 'Caleb', text: 'No. Look at the kickstand—it was kicked down before the bike fell over. He parked it here on purpose.' },
        { speaker: '{name}', text: 'Why would Toby ride all the way out to the creek trail at dusk, park his bike, and walk deeper into the woods without his phone?' },
        { speaker: 'Caleb', text: 'Look at the ground ten feet past the culvert. Only one set of sneaker prints goes in... and nothing comes back out.' },
        { speaker: 'Narrator', text: 'You shine your light along the narrow deer path winding uphill toward the center of the ridge.' },
        { speaker: 'Narrator', text: 'Every few yards, strips of faded red cloth are tied around low pine branches—fresh fabric, untouched by winter rot.' },
        { speaker: 'Caleb', text: '{name}... those ribbons. Someone tied them to mark a trail straight toward the clearing.' },
        { speaker: '{name}', text: "Not just any clearing. That's the path to the Hollow Oak." }
      ],
      choiceId: 'ilid_ch1_scene6',
      prompt: 'Fresh crimson ribbons lead deeper uphill into the dark pines:',
      timed: false,
      options: [
        { id: 'ilid_ch1_6a1', rel: { Caleb: 1 }, text: 'Follow the red ribbons uphill before Toby gets any further ahead', globalPct: 58, relDelta: 2, nextScene: 7 },
        { id: 'ilid_ch1_6a2', rel: { Maya: 1, Devon: 1 }, text: 'Pin your live location to Maya and Devon before losing cell bars', trait: 'Analytical', globalPct: 42, relDelta: 3, nextScene: 7 }
      ]
    },
    {
      bg: 'linear-gradient(180deg, #0b1315 0%, #06080b 100%)',
      lines: [
        { speaker: 'Narrator', text: 'Within fifty paces, the canopy closes overhead like a vaulted roof, blocking out the last sliver of twilight.' },
        { speaker: 'Narrator', text: 'The usual night sounds of Hollowbrook—crickets, owls, distant highway hum—drop away into a heavy, suffocating hush.' },
        { speaker: 'Caleb', text: 'You feel that? The air just dropped ten degrees.', expression: 'scared' },
        { speaker: '{name}', text: "Keep your light low so we don't ruin our night vision. Toby! Can you hear us?!" },
        { speaker: 'Narrator', text: 'Your voice dies flat against the thick trunks without an echo.' },
        { speaker: 'Caleb', text: 'Do you remember the night we came up here in sixth grade, {name}? Lucas dared everyone to stay until midnight.', expression: 'happy' },
        { speaker: '{name}', text: 'I remember Hannah crying when the fog rolled in, and you swearing you saw antlers moving between the trees.' },
        { speaker: 'Caleb', text: 'I never told anyone this... but the next morning, I found a strip of red cloth knotted around my bedroom doorknob. Second floor. Locked window.', expression: 'neutral' }
      ],
      choiceId: 'ilid_ch1_scene7',
      prompt: 'Caleb admits something he kept secret for ten years:',
      timed: false,
      options: [
        { id: 'ilid_ch1_7a1', remember: 'Caleb', flags: ['caleb_confided'], rel: { Caleb: 2 }, recap: 'You told Caleb about your own nightmares of the Hollow Oak, and he finally stopped carrying his secret alone.', major: true, text: "Admit you've had nightmares about the Hollow Oak every autumn since", globalPct: 61, relDelta: 3, nextScene: 8 },
        { id: 'ilid_ch1_7a2', flags: ['caleb_skeptical'], rel: { Caleb: -1 }, recap: 'You shut Caleb down when he tried to confess about the Hollow Oak, and he has barely looked at you since.', major: true, text: "Stay focused—tell him panic won't help find Toby", globalPct: 39, relDelta: 1, nextScene: 8 }
      ]
    },
    {
      bg: 'linear-gradient(180deg, #131820 0%, #07090d 100%)',
      lines: [
        { speaker: 'Narrator', text: 'The pines part abruptly around a circular hollow where nothing grows except pale moss and a colossal, lightning-split oak tree.' },
        { speaker: 'Narrator', text: "Its trunk is easily twelve feet wide, hollowed down the center into a jagged vertical cleft that looks like a screaming mouth." },
        { speaker: 'Caleb', text: "There! Inside the hollow of the trunk—something's glowing!" },
        { speaker: 'Narrator', text: "You step closer and aim your beam into the dark cavity. Lying atop a bed of ash is Toby's cracked smartphone, screen spiderwebbed—and next to it, six tarnished pocketknives arranged in a neat circle." },
        { speaker: '{name}', text: 'Wait... those are our knives. From ten years ago. We buried them in a tin box under the roots!' },
        { speaker: 'Caleb', text: 'Who dug them up? Look at the bark above the hollow, {name}!' },
        { speaker: 'Narrator', text: 'Five long, parallel gouges tear three inches deep through the ancient oak bark—starting twelve feet off the ground and dragging downward.' }
      ],
      choiceId: 'ilid_ch1_scene8',
      prompt: 'The claw marks start twelve feet up the trunk. How do you react?',
      timed: false,
      options: [
        { id: 'ilid_ch1_8a1', rel: { Caleb: 1 }, text: 'Inspect the ash bed inside the hollow for fresh footprints', globalPct: 49, relDelta: 2, nextScene: 9 },
        { id: 'ilid_ch1_8a2', flags: ['has_toby_phone'], rel: { Maya: 1 }, text: "Grab Toby's cracked phone to check his last recorded message", globalPct: 51, relDelta: 2, nextScene: 9 }
      ]
    },
    {
      bg: 'linear-gradient(180deg, #141722 0%, #07090d 100%)',
      lines: [
        { speaker: 'Narrator', text: "You pick up Toby's phone. Despite the shattered glass, the battery icon flickers at 2%—and a voice memo app is paused mid-playback." },
        { speaker: 'Caleb', text: 'Play it, {name}. Hurry before the battery dies!' },
        { speaker: 'Narrator', text: "Static crackles from the tiny speaker, followed by Toby's shaky breathing: \"I'm at the big oak by the creek. Someone left my name carved in the bark... wait—who's standing behind the ridge? Hey! That's not funny—\"" },
        { speaker: 'Narrator', text: "A dry, wooden clicking sound fills the recording—like antlers clacking together—followed by a wet thud and the phone hitting dirt." },
        { speaker: 'Caleb', text: "That wasn't a person, {name}. Whatever took him is still out here." },
        { speaker: 'Narrator', text: "From the high branches directly above the clearing, a single pine cone drops—and strikes Caleb's shoulder." }
      ],
      choiceId: 'ilid_ch1_scene9',
      prompt: 'Something just moved in the canopy right above you!',
      timed: true,
      options: [
        { id: 'ilid_ch1_9a1', flags: ['hid_from_creature'], rel: { Caleb: 1 }, recap: 'You killed the lights and hid Caleb under the oak roots.', text: 'Kill both flashlights immediately and pull Caleb under the oak roots', globalPct: 63, relDelta: 3, nextScene: 10 },
        { id: 'ilid_ch1_9a2', flags: ['confronted_creature'], rel: { Caleb: -1 }, recap: 'You shone your beam straight up at the thing in the canopy.', text: "Shine your beam straight up into the branches to confront whatever's there", trait: 'Bold', globalPct: 37, relDelta: 2, nextScene: 10 }
      ]
    },
    {
      bg: 'linear-gradient(180deg, #18131d 0%, #06070a 100%)',
      lines: [
        { speaker: 'Narrator', text: 'Thick silver fog pours down the hillside like water spilling over a dam, swallowing the clearing in seconds.' },
        { speaker: 'Narrator', text: 'Then, forty yards north toward the old sawmill trail, a voice calls out through the mist.' },
        { speaker: 'Toby', text: "{name}...? Caleb...? Help me... my ankle's stuck..." },
        { speaker: 'Caleb', text: "Toby?! He's alive—come on!" },
        { speaker: '{name}', text: 'Wait, Caleb—stop! Listen to the cadence of his voice!' },
        { speaker: 'Toby', text: "{name}...? Caleb...? Help me... my ankle's stuck..." },
        { speaker: 'Narrator', text: 'Every syllable, every hitch of breath, every inflection is identical to the first call—word for word, like a tape loop played on an empty stage.' },
        { speaker: 'Caleb', text: "Oh god... it's imitating him. It's trying to lure us toward the ravine." }
      ],
      choiceId: 'ilid_ch1_scene10',
      prompt: "The mimic repeats Toby's plea from the fog. What is your plan?",
      timed: false,
      options: [
        { id: 'ilid_ch1_10a1', rel: { Caleb: 1 }, text: 'Keep silent and circle east toward the old ranger lookout tower', globalPct: 56, relDelta: 3, nextScene: 11 },
        { id: 'ilid_ch1_10a2', rel: { Caleb: 1 }, text: 'Throw a rock into the brush to test where the creature is standing', trait: 'Analytical', globalPct: 44, relDelta: 2, nextScene: 11 }
      ]
    },
    {
      bg: 'linear-gradient(180deg, #1f0d12 0%, #07090d 100%)',
      lines: [
        { speaker: 'Narrator', text: 'Ten yards ahead, the fog parts around a figure standing motionless beside a rotting hemlock.' },
        { speaker: 'Narrator', text: 'It towers nearly eight feet tall—gaunt, bark-pale limbs draped in tattered crimson burial cloth, its elongated head crowned with crooked bone branches.' },
        { speaker: 'Narrator', text: 'Two hollow, milk-white eyes lock onto yours without blinking.' },
        { speaker: 'Caleb', text: "Don't breathe, {name}. Don't even blink." },
        { speaker: 'Narrator', text: "In unison, your phone and Caleb's phone buzz violently inside your pockets—the harsh vibration echoing like thunder in the dead silence." },
        { speaker: 'Narrator', text: "The creature's head snaps ninety degrees to the side with a sickening crack of bone." }
      ],
      choiceId: 'ilid_ch1_scene11',
      prompt: 'The Pale Whisperer has spotted you in the fog!',
      timed: true,
      options: [
        { id: 'ilid_ch1_11a1', flags: ['betrayed_caleb', 'state_caleb_hostile'], rel: { Caleb: 1 }, text: 'Sprint downhill toward the creek bridge while throwing your lit flashlight decoy left', globalPct: 62, relDelta: 3, nextScene: 12 },
        { id: 'ilid_ch1_11b1', flags: ['flared_whisperer', 'saved_caleb', 'state_caleb_loyal'], rel: { Caleb: 1 }, recap: "You burned the Pale Whisperer's face with a road flare, and it will not forget the light.", major: true, text: "Ignite a magnesium road flare from Caleb's pack straight in its face", trait: 'Bold', globalPct: 38, relDelta: 4, nextScene: 12 }
      ]
    },
    {
      bg: 'linear-gradient(180deg, #131924 0%, #07090d 100%)',
      lines: [
        { speaker: 'Narrator', text: 'Branches whip across your face as you and Caleb tear down the steep ridge, leaping exposed roots in the near-darkness.' },
        { speaker: 'Narrator', text: 'Behind you, trees splinter as something massive bounds through the upper canopy—keeping pace effortlessly until you burst onto the gravel road beside headlights.' },
        { speaker: 'Devon', text: 'GET IN! Doors are unlocked—move, move!' },
        { speaker: 'Maya', text: '{name}! Caleb! What happened out there?! Why are you covered in ash?!' },
        { speaker: 'Narrator', text: 'Devon slams his Bronco into reverse, tires spitting gravel as you speed back toward the streetlights of Hollowbrook.' },
        { speaker: 'Caleb', text: 'Check your phones... all of you. Look at the text that just came through.' },
        { speaker: 'Narrator', text: 'On every screen in the truck glows an untraceable message sent simultaneously to you, Caleb, Maya, Devon, Hannah, and Lucas: "ONE DEBT PAID. FIVE REMAIN."' }
      ],
      choiceId: 'ilid_ch1_scene12',
      prompt: "You're back in town, Toby is still in the woods, and all six of you are marked:",
      timed: false,
      options: [
        { id: 'ilid_ch1_12a1', flags: ['summoned_group', 'ch1_outcome_A'], rel: { Devon: 1, Hannah: 1, Lucas: 1 }, text: "Tell Devon to drive straight to Miller's Diner and summon Hannah and Lucas tonight", globalPct: 67, relDelta: 3, endingTitle: "The Pact Reopened", endingType: "Chapter 1 Complete", endingDesc: "You escaped the timberline alive—and reunited the six kids of Hollowbrook to face the ancient debt coming due." },
        { id: 'ilid_ch1_12b1', remember: 'Maya', flags: ['swore_to_maya', 'ch1_outcome_B'], rel: { Maya: 2 }, recap: 'You swore to Maya on your life that you would bring Toby home.', major: true, text: 'Swear to Maya on your life that you will bring Toby home before dawn', trait: 'Diplomatic', globalPct: 33, relDelta: 4, endingTitle: "Oath in the Dark", endingType: "Chapter 1 Complete", endingDesc: "With Toby's cracked phone as proof, you rallied your fractured friends for a midnight stand against the Pale Whisperer." },
        { id: 'ilid_ch1_12c1', flags: ['lost_caleb', 'state_caleb_lost', 'ch1_outcome_C'], rel: { Maya: 1, Devon: 1, Hannah: 1, Lucas: 1 }, text: 'Hold the line against the Pale Whisperer—Caleb will draw it back into the trees, and we press on without him', globalPct: 50, relDelta: 2, endingTitle: "The Cost of Survival", endingType: "Chapter 1 Complete", endingDesc: "You escaped the woods, but Caleb was left behind in the dark. The debt is paid in blood, and the woods are not finished with you." }
      ]
    }
  ]
};
