window.ILID_CHAPTER_2 = {
  id: "ilid_ch2",
  number: 2,
  title: "Chapter 2: Ashes of the Pact",
  summary: "Your estranged friends reunite at midnight to discuss Toby’s disappearance... but old betrayals and something outside the glass threaten to tear the group apart.",
  recap: "Previously on It Lives in Darkness: After finding Toby’s abandoned bike by Miller’s Creek, you and Caleb encountered a towering, crimson-clad entity near the Hollow Oak—and received a chilling group text warning that the childhood pact you made ten years ago has come due.",
  entryScenes: { A: 0, B: 1, C: 2 },
  scenes: [
    // Entry Scenes (Fixed)
    { 
      bg: "linear-gradient(180deg, #0d131f 0%, #06080c 100%)",
      lines: [{ speaker: "Narrator", text: "The Bronco roars down County Road 9. The group is intact. You have a plan." }],
      choiceId: "ilid_ch2_entry_A", 
      prompt: "Head to Miller's Diner.", 
      timed: false,
      options: [{ id: "ilid_ch2_entry_A1", flags: ["ch1_outcome_A"], text: "Go inside.", nextScene: 3 }] 
    },
    { 
      bg: "linear-gradient(180deg, #0d131f 0%, #06080c 100%)",
      lines: [{ speaker: "Narrator", text: "The Bronco roars down County Road 9. Maya stares out the window, silent. You swore to her you'd save Toby." }],
      choiceId: "ilid_ch2_entry_B", 
      prompt: "Head to Miller's Diner.", 
      timed: false,
      options: [{ id: "ilid_ch2_entry_B1", flags: ["ch1_outcome_B"], text: "Go inside.", nextScene: 3 }] 
    },
    { 
      bg: "linear-gradient(180deg, #0d131f 0%, #06080c 100%)",
      lines: [{ speaker: "Narrator", text: "The Bronco roars down County Road 9. The back seat is terrifyingly empty. Caleb is gone, left behind in the dark." }],
      choiceId: "ilid_ch2_entry_C", 
      prompt: "Head to Miller's Diner.", 
      timed: false,
      options: [{ id: "ilid_ch2_entry_C1", flags: ["ch1_outcome_C"], text: "Go inside in grim silence.", nextScene: 3 }] 
    },
    // Existing scenes shifted (+3)
    {
      bg: "linear-gradient(180deg, #0d131f 0%, #06080c 100%)",
      lines: [
        { speaker: "Narrator", text: "Tires spit wet gravel as Devon’s Bronco fishtails onto County Road 9, putting distance between the rear bumper and the black wall of trees at Miller’s Creek." },
        { when: "flag:swore_to_maya", speaker: "Maya", text: "You swore on your life, {name}. Don’t you dare make that a lie." },
        { when: "flag:summoned_group", speaker: "Devon", text: "You wanted all six of us together tonight. Fine. Miller’s Diner. Light and locks." },
        { when: "flag:caleb_confided", speaker: "Caleb", text: "Thanks for telling me about your nightmares, {name}. I thought I was losing my mind alone." },
        { when: "!flag:caleb_confided", speaker: "Caleb", text: "You told me panic wouldn’t help. Fine. But I’m done pretending I’m not scared." },
        { when: "flag:has_toby_phone", speaker: "Maya", text: "Toby’s phone... is there anything on it we missed?" },
        { speaker: "Narrator", text: "Inside the cab, nobody speaks for the first half mile—the only sounds are the rhythmic thump of the windshield wipers and Caleb’s ragged breathing in the back seat." },
        { speaker: "Devon", text: "Somebody start talking right now! Why did you two come tearing out of the Timberline like a bear was on your heels?!" },
        { speaker: "Maya", text: "And what is that text on my phone?! Look at the sender ID—there isn’t even a number attached to it!" },
        { speaker: "{name}", text: "Check the recipient list, Maya. It didn’t just go to the four of us." },
        { speaker: "Caleb", text: "It went to Hannah and Lucas too. All six of us. The exact same six names from the Polaroid." },
        { speaker: "Devon", text: "Okay, seriously, is this some sick senior prank? Because if Lucas is hiding in the bushes with a Bluetooth speaker—" },
        { speaker: "{name}", text: "Lucas wasn’t out there, Devon. We saw it. Eight feet tall, pale as bleached bark, wearing tattered red cloth." },
        { speaker: "Maya", text: "Stop it! Toby is fourteen years old—he’s out in those woods alone in the freezing rain!" },
        { speaker: "Narrator", text: "Ahead through the downpour, the amber streetlights of Main Street flicker into view, casting long reflections across the empty asphalt of Hollowbrook." }
      ],
      choiceId: "ilid_ch2_scene0",
      prompt: "Panic is rising inside the Bronco as you reach Main Street. How do you take control?",
      timed: false,
      options: [
        { id: "ilid_2_0a", flags: ["diner_refuge"], rel: { Devon: 1 }, text: "Tell Devon to pull into Miller’s Diner—we need light, locks, and all six of us in one room", globalPct: 58, relDelta: 2, nextScene: 4 },
        { id: "ilid_2_0b", flags: ["reassured_maya"], rel: { Maya: 1 }, text: "Reassure Maya first that Toby’s last recording proves he was still alive at the Hollow Oak", trait: "Diplomatic", globalPct: 42, relDelta: 3, nextScene: 4 }
      ]
    },
    {
      bg: "linear-gradient(180deg, #161822 0%, #080a0f 100%)",
      lines: [
        { speaker: "Narrator", text: "Devon swings the Bronco beneath the buzzing neon sign of Miller’s Diner, parking nose-first against the rain-streaked plate glass window." },
        { when: "flag:noticed_hannah_stress", speaker: "{name}", text: "Hannah, you’ve looked wrecked all week. Whatever you know, say it now." },
        { speaker: "Narrator", text: "At 1:05 AM, the diner is locked for the night—except old man Miller always leaves the side employee latch unlocked for early-morning pie deliveries." },
        { speaker: "Devon", text: "Good thing I worked dish shifts here all summer. Come on, through the side vestibule before a deputy cruises by." },
        { speaker: "Maya", text: "I’m calling Hannah right now. Her phone’s been ringing nonstop since that group message dropped." },
        { speaker: "{name}", text: "I’ll message Lucas. Even if he thinks we’re crazy, he got the exact same text—he won’t be able to ignore it." },
        { speaker: "Caleb", text: "Tell him if he doesn’t show up in ten minutes, we’re telling Sheriff Miller why his pocketknife was sitting inside the Hollow Oak." },
        { speaker: "Narrator", text: "Inside the darkened diner, the hum of the walk-in refrigerators fills the silence while blue neon from the front window paints stripes across the checkered floor." },
        { speaker: "Maya", text: "Hannah’s on her way—she sounded terrified. She said she was already awake because something knocked twice on her second-floor window." },
        { speaker: "{name}", text: "Just like Caleb’s doorknob ten years ago. It’s already making rounds through town." },
        { speaker: "Narrator", text: "Ten minutes later, headlights sweep across the wet parking lot as two more cars pull in beside Devon’s Bronco." }
      ],
      choiceId: "ilid_ch2_scene1",
      prompt: "Hannah and Lucas are stepping out of their cars in the rain. What do you do before letting them in?",
      timed: false,
      options: [
        { id: "ilid_2_1a", rel: { Hannah: 1 }, text: "Check the parking lot shadows and tree line behind them before unlocking the side door", trait: "Analytical", globalPct: 53, relDelta: 2, nextScene: 5 },
        { id: "ilid_2_1b", rel: { Hannah: 1 }, text: "Wave them quickly inside out of the downpour and lock the deadbolt behind them", globalPct: 47, relDelta: 2, nextScene: 5 }
      ]
    },
    {
      bg: "linear-gradient(180deg, #1b1318 0%, #090b10 100%)",
      lines: [
        { speaker: "Narrator", text: "For the first time since seventh grade, all six childhood friends sit crowded into the corner vinyl booth of Miller’s Diner." },
        { when: "flag:flared_whisperer", speaker: "Caleb", text: "{name} lit that thing up with a flare, Lucas. I watched it flinch." },
        { speaker: "Hannah", text: "I’m shaking so badly I can barely hold my keys. Look at what was tied around my windshield wiper when I ran out to my car." },
        { speaker: "Narrator", text: "Hannah drops a damp strip of faded crimson cloth onto the laminate table—identical to the ribbons tied along the ridge trail." },
        { speaker: "Lucas", text: "Okay, hilarious. Very creepy. Now somebody tell me who’s behind this before I call my dad and go back to sleep." },
        { speaker: "Caleb", text: "Look at my jacket, Lucas. Look at the mud on {name}’s boots. Do we look like we’re pulling a prank at one in the morning?" },
        { speaker: "Lucas", text: "You and {name} always loved the ghost stories about the Timberline! Toby probably hopped a Greyhound to Portland and you’re spinning it into some Halloween bullshit!" },
        { speaker: "Maya", text: "Shut up, Lucas! My brother would never leave without his saxophone—and he’d never leave me alone!" },
        { speaker: "Devon", text: "Easy, man. Watch your tone with Maya right now." },
        { speaker: "{name}", text: "Enough. Arguing isn’t going to bring Toby back, and Lucas isn’t going to believe words alone." },
        { speaker: "Narrator", text: "Tension hangs razor-tight over the table as Lucas already starts sliding toward the edge of the vinyl seat." }
      ],
      choiceId: "ilid_ch2_scene2",
      prompt: "Lucas is ready to walk out the door. How do you stop him?",
      timed: false,
      options: [
        { id: "ilid_2_2a", flags: ["showed_proof"], rel: { Lucas: 1 }, recap: "You laid Toby’s phone and the six pocketknives in front of Lucas until he stayed.", text: "Set Toby’s cracked phone and the six tarnished pocketknives directly in front of him", globalPct: 61, relDelta: 3, nextScene: 6 },
        { id: "ilid_2_2b", remember: "Lucas", flags: ["confronted_lucas"], rel: { Lucas: -1 }, recap: "You called Lucas out for avoiding you, and the distrust has not fully healed.", text: "Challenge him directly—ask why he crossed the street to avoid us outside this diner earlier", trait: "Bold", globalPct: 39, relDelta: 2, nextScene: 6 }
      ]
    },
    {
      bg: "linear-gradient(180deg, #1a141b 0%, #090b10 100%)",
      lines: [
        { speaker: "Narrator", text: "The six tarnished pocketknives clatter softly against the Formica tabletop, each handle etched with faded initials from ten years ago." },
        { speaker: "Lucas", text: "Where... where did you get those? We buried that tin box three feet deep under the roots of the Hollow Oak!" },
        { speaker: "Hannah", text: "Nobody knew where that box was except the six of us. We didn’t even tell Toby when he was little." },
        { speaker: "{name}", text: "They were arranged in a circle inside the hollow trunk. Right beside Toby’s phone." },
        { speaker: "Narrator", text: "You press play on Toby’s spiderweb-cracked screen. His shaky voice fills the quiet diner, followed by the dry, unmistakable clacking of bone antlers and a sickening thud." },
        { speaker: "Narrator", text: "The color drains completely from Lucas’s face as the recording cuts to static." },
        { speaker: "Lucas", text: "That clicking sound... I heard that same sound outside my bedroom window three nights ago. I thought it was branches scraping the gutters." },
        { speaker: "Devon", text: "Wait—three nights ago? Why didn’t you say anything at school?" },
        { speaker: "Lucas", text: "What was I supposed to say, Devon?! \"Hey guys, remember the monster we swore wasn’t real in sixth grade? I think it’s outside my house\"?!" },
        { speaker: "Maya", text: "Then it’s true. All of it. The Pale Whisperer from our drawings is real—and it has Toby." }
      ],
      choiceId: "ilid_ch2_scene3",
      prompt: "Now that everyone believes the truth, what is your immediate priority?",
      timed: false,
      options: [
        { id: "ilid_2_3a", rel: { Hannah: 1 }, text: "Piece together why the entity waited ten years to come after us", trait: "Analytical", globalPct: 54, relDelta: 2, nextScene: 7 },
        { id: "ilid_2_3b", rel: { Maya: 1 }, text: "Focus on figuring out where it took Toby—and why it tried to lure us toward the ravine", globalPct: 46, relDelta: 3, nextScene: 7 }
      ]
    },
    {
      bg: "linear-gradient(180deg, #18131d 0%, #08090e 100%)",
      lines: [
        { speaker: "Hannah", text: "Think back to that night in sixth grade. We didn’t just dare each other to stay until midnight—we made a blood-and-bandana oath at the Hollow Oak." },
        { speaker: "Caleb", text: "Lucas wrote the words on a piece of notebook paper and burned it in the hollow. \"Six stand together in the dark, or the woods claim what’s owed.\"" },
        { speaker: "Lucas", text: "I copied it out of an old town history book from the library basement! I didn’t think anything lived out there!" },
        { speaker: "Devon", text: "Wait a minute... if the pact said \"six stand together,\" when did we break it?" },
        { speaker: "Narrator", text: "Silence falls heavy across the booth as six pairs of eyes glance down at the tabletop." },
        { speaker: "Hannah", text: "Seventh grade. After Caleb told us about the red ribbon on his doorknob, we all stopped hanging out. We stopped speaking to each other so we wouldn’t have to remember." },
        { speaker: "{name}", text: "We broke the circle ourselves. And the moment Toby wandered near the Hollow Oak today, it used him as bait to drag the rest of us back." },
        { speaker: "Maya", text: "Toby wasn’t even part of our pact! Why take him instead of one of us?" },
        { speaker: "Caleb", text: "Because Maya’s part of the six. Hurting Toby is the fastest way to break her—and make the rest of us walk straight into a trap." },
        { speaker: "Narrator", text: "Across the dining room, the vintage wall clock above the pie case gives a sharp, metallic click—and its second hand freezes." }
      ],
      choiceId: "ilid_ch2_scene4",
      prompt: "The diner clock just stopped dead at 1:33 AM. What do you notice first?",
      timed: false,
      options: [
        { id: "ilid_2_4a", rel: { Lucas: 1 }, text: "Look toward the front parking lot windows behind Lucas’s shoulder", globalPct: 62, relDelta: 2, nextScene: 8 },
        { id: "ilid_2_4b", rel: { Devon: 1 }, text: "Check the walk-in refrigerators—their constant mechanical hum just went completely silent", trait: "Analytical", globalPct: 38, relDelta: 2, nextScene: 8 }
      ]
    },
    {
      bg: "linear-gradient(180deg, #140c12 0%, #07080c 100%)",
      lines: [
        { speaker: "Hannah", text: "Guys... look at the window behind Lucas. Why isn’t the rain hitting the glass anymore?" },
        { speaker: "Narrator", text: "Thick, unnatural silver fog has rolled off the Timberline into the middle of Main Street, pressing flat against the diner windows like breathing lungs." },
        { speaker: "Lucas", text: "Whoa—what the hell is that?! Where did all that fog come from?!" },
        { speaker: "Narrator", text: "Outside in the empty lot, the overhead streetlamps pop one by one in a shower of sparks—until the glowing red Miller’s Diner sign is the only light left." },
        { speaker: "Devon", text: "Everyone get down below the booth backs! Now!" },
        { speaker: "Narrator", text: "A towering silhouette steps out of the mist inches from the plate glass—bark-pale skin, tattered crimson burial cloth, and crooked bone antlers scraping the awning." },
        { speaker: "Narrator", text: "Two hollow, milk-white eyes peer straight down into the corner booth, locking directly onto Maya." },
        { speaker: "Maya", text: "Oh god... {name}, it’s right there. It’s looking right at me." },
        { speaker: "Narrator", text: "Five elongated, blackened fingernails press against the outside of the window—and drag slowly downward with an ear-splitting screech." },
        { speaker: "Caleb", text: "The glass is cracking! It’s going to break straight through!" }
      ],
      choiceId: "ilid_ch2_scene5",
      prompt: "The Pale Whisperer’s claws are fracturing the diner window inches from Lucas and Maya!",
      timed: true,
      options: [
        { id: "ilid_2_5a", rel: { Maya: 1, Lucas: 1 }, text: "Pull Lucas and Maya out of the booth and herd everyone toward the kitchen swinging doors", globalPct: 64, relDelta: 3, nextScene: 9 },
        { id: "ilid_2_5b", rel: { Maya: 1 }, text: "💎 Ignite your father’s magnesium fire-starter and slam it against the glass (12 Gems)", gemCost: 12, globalPct: 36, relDelta: 4, nextScene: 9 }
      ]
    },
    {
      bg: "linear-gradient(180deg, #110d14 0%, #07080c 100%)",
      lines: [
        { speaker: "Narrator", text: "With a deafening crash, the front plate-glass window explodes inward—sending shards skittering across the checkered tiles as freezing mist pours into the dining room." },
        { speaker: "Devon", text: "Through the kitchen! Move, move, don’t look back!" },
        { speaker: "Narrator", text: "All six of you burst through the stainless-steel swinging doors into the dark prep kitchen, knocking over metal prep carts behind you to block the aisle." },
        { speaker: "Lucas", text: "It’s inside! I can hear those antlers scraping the ceiling tiles!" },
        { speaker: "Hannah", text: "The back alley exit is through the dry-goods storeroom—right past the walk-in freezer!" },
        { speaker: "{name}", text: "Stay together! Nobody falls behind!" },
        { speaker: "Narrator", text: "Halfway down the narrow storeroom corridor, a voice calls out softly from inside the pitch-black walk-in freezer." },
        { speaker: "Toby", text: "{name}...? Maya...? Help me... it’s so cold in here..." },
        { speaker: "Maya", text: "Toby?! He’s in the freezer—!" },
        { speaker: "{name}", text: "NO, MAYA, DON’T TOUCH THAT HANDLE! Remember the mimic in the woods!" }
      ],
      choiceId: "ilid_ch2_scene6",
      prompt: "The entity is mimicking Toby’s voice inside the freezer while approaching from the kitchen!",
      timed: true,
      options: [
        { id: "ilid_2_6a", flags: ["state_maya_lost"], rel: { Maya: 1 }, text: "Grab Maya’s hand and sprint straight through the rear alley exit door", globalPct: 68, relDelta: 3, nextScene: 10 },
        { id: "ilid_2_6b", rel: { Maya: 1, Devon: 1 }, text: "Jam a heavy steel mop handle through the freezer latch before running out the back", trait: "Analytical", globalPct: 32, relDelta: 3, nextScene: 10 }
      ]
    },
    {
      bg: "linear-gradient(180deg, #0d141f 0%, #06070a 100%)",
      lines: [
        { speaker: "Narrator", text: "You shove open the heavy steel fire door and burst out into the rain-lashed service alley behind Main Street." },
        { when: "flag:helped_mom", speaker: "Narrator", text: "Your mom’s pharmacy bag is still crumpled on the truck floor, a quiet reminder of a normal evening." },
        { speaker: "Narrator", text: "Behind you, the storeroom shelves collapse with the sound of tearing metal as something massive slams against the inside of the steel door." },
        { speaker: "Caleb", text: "My pickup’s parked twenty feet down the alley by the dumpsters! Everyone pile in—Devon’s Bronco is blocked by the fog in front!" },
        { speaker: "Devon", text: "Get in the cab and the covered bed—go, go!" },
        { speaker: "Narrator", text: "Caleb cranks the ignition; the V8 engine roars to life on the second turn, headlights slicing through the swirling mist at the end of the alley." },
        { speaker: "Lucas", text: "Step on it, Caleb! It’s on the roof of the diner!" },
        { speaker: "Narrator", text: "Glancing through the rear window, you see a gaunt, crimson-draped silhouette perched atop the corrugated roof of Miller’s Diner—watching silently as the truck speeds away." },
        { speaker: "Hannah", text: "It didn’t chase us past the alley... why did it stop at the street?" },
        { speaker: "{name}", text: "Because it already got what it wanted tonight. It proved none of us are safe—even in the middle of town." },
        { speaker: "Maya", text: "And Toby is still out there with it. All night." }
      ],
      choiceId: "ilid_ch2_scene7",
      prompt: "You are speeding down Elm Street in Caleb’s pickup. Where do you tell him to head?",
      timed: false,
      options: [
        { id: "ilid_2_7a", flags: ["maya_house"], rel: { Maya: 2 }, text: "Head to Maya’s house—her mom is working at St. Jude’s and it’s the safest place to regroup", globalPct: 56, relDelta: 3, nextScene: 11 },
        { id: "ilid_2_7b", flags: ["grabbed_maps"], rel: { Caleb: 1 }, text: "Stop by your house first so you can grab your dad’s old forestry maps and spotlights", trait: "Analytical", globalPct: 44, relDelta: 2, nextScene: 11 }
      ]
    },
    {
      bg: "linear-gradient(180deg, #131824 0%, #07090d 100%)",
      lines: [
        { speaker: "Narrator", text: "By 2:45 AM, the six of you sit huddled around the living room of Maya’s house on Elm Street, curtains drawn tight and every porch light blazing." },
        { when: "flag:promised_mom", speaker: "Narrator", text: "Your phone buzzes with missed calls from Mom. You promised to be home before eight." },
        { speaker: "Narrator", text: "Outside, the unnatural fog has finally retreated back toward the Timberline, leaving only steady autumn rain tapping against the eaves." },
        { speaker: "Devon", text: "I locked the deadbolts on the front and back doors, and checked every downstairs window." },
        { speaker: "Lucas", text: "Look, I’m sorry about earlier at the diner, okay? To all of you. Especially you, Maya." },
        { speaker: "Maya", text: "Just... don’t bail on us again, Lucas. Not when Toby’s life is on the line." },
        { speaker: "Lucas", text: "I’m not going anywhere. After seeing that thing outside the glass, I wouldn’t survive five minutes alone anyway." },
        { speaker: "Hannah", text: "Nobody goes anywhere alone from now on. Pairs only—even walking to a car." },
        { speaker: "Caleb", text: "Agreed. Devon and I will take the first watch by the front window until dawn. The rest of you try to get at least two hours of sleep." },
        { speaker: "{name}", text: "Wake me at five sharp. The second the sun comes up, we’re going back into those woods to find Toby." },
        { speaker: "Narrator", text: "Exhaustion finally pulls at your eyelids as you lean back against the armchair—though every creak of the floorboards sounds like footsteps on the porch." }
      ],
      choiceId: "ilid_ch2_scene8",
      prompt: "Before trying to rest until dawn, who do you check in with quietly?",
      timed: false,
      options: [
        { id: "ilid_2_8a", remember: "Maya", flags: ["comforted_maya"], rel: { Maya: 2 }, recap: "You promised Maya she would not face the dawn alone.", text: "Sit beside Maya and promise she won’t have to face tomorrow alone", trait: "Diplomatic", globalPct: 55, relDelta: 3, nextScene: 12 },
        { id: "ilid_2_8b", flags: ["state_caleb_loyal"], rel: { Caleb: 1, Devon: 1 }, text: "Review the timberline trail layout with Caleb and Devon by the window", trait: "Analytical", globalPct: 45, relDelta: 3, nextScene: 12 }
      ]
    },
    {
      bg: "linear-gradient(180deg, #1f0c14 0%, #06070a 100%)",
      lines: [
        { speaker: "Narrator", text: "Sleep comes in fractured, feverish flashes—pulling you straight back beneath the towering canopy of the Hollow Oak." },
        { when: "flag:saw_pine_ridge", speaker: "Narrator", text: "You catch yourself staring toward the pine ridge again, the same way you did the night before it all began." },
        { when: "flag:went_inside_early", speaker: "Narrator", text: "You remember how safe your porch felt that last ordinary evening." },
        { speaker: "Narrator", text: "In the dream, black ash falls like snow across a sunken wooden wheel half-buried in marsh water." },
        { speaker: "Toby", text: "{name}... down here under the iron grate... hurry before the water rises..." },
        { speaker: "Narrator", text: "You reach through the rusted bars—only for a gaunt, bark-pale hand to clamp around your wrist from beneath the black water." },
        { speaker: "Narrator", text: "A rasping voice echoes inside your skull: \"The sawmill remembers what the town forgot.\"" },
        { speaker: "{name}", text: "—!" },
        { speaker: "Caleb", text: "Hey—easy, {name}! You were thrashing in your sleep. It’s 6:15 AM, sun’s coming up." },
        { speaker: "Narrator", text: "Gray morning light filters through the living room blinds, illuminating dust motes in the quiet house." },
        { speaker: "{name}", text: "Caleb... I know where it’s keeping Toby. Not the Hollow Oak. The old Blackwater Sawmill." },
        { speaker: "Narrator", text: "Before Caleb can answer, heavy footsteps thud onto the front porch—followed by three sharp, authoritative knocks on the front door." }
      ],
      choiceId: "ilid_ch2_scene9",
      prompt: "Someone is knocking hard on Maya’s front door at 6:15 AM:",
      timed: false,
      options: [
        { id: "ilid_2_9a", rel: { Maya: 1 }, text: "Peek through the side curtain before opening the deadbolt", globalPct: 63, relDelta: 2, nextScene: 13 },
        { id: "ilid_2_9b", rel: { Maya: 1 }, text: "Wake Maya immediately—it could be news about Toby from the sheriff’s office", globalPct: 37, relDelta: 2, nextScene: 13 }
      ]
    },
    {
      bg: "linear-gradient(180deg, #1b2230 0%, #0b0e14 100%)",
      lines: [
        { speaker: "Narrator", text: "Outside on Maya’s porch stands Deputy Miller—broad-shouldered, coffee cup in one hand, a yellow legal pad tucked under the other." },
        { speaker: "Narrator", text: "Maya pulls the front door open, her eyes rimmed red from two hours of restless sleep." },
        { speaker: "Maya", text: "Deputy Miller? Did you find Toby?! Is he okay?!" },
        { speaker: "Narrator", text: "The deputy sighs, glancing past Maya into the living room where you, Caleb, Devon, Hannah, and Lucas are standing in yesterday’s mud-streaked clothes." },
        { speaker: "Narrator", text: "\"Morning, kids. Look, Maya—we ran a patrol loop down County Road 9 at first light after your mom called dispatch from St. Jude’s.\"" },
        { speaker: "Narrator", text: "\"Turns out a clerk at the regional bus terminal in Alder Creek remembers selling a one-way ticket to a kid matching Toby’s height around six last night.\"" },
        { speaker: "Maya", text: "That’s impossible! His bike is lying in the weeds by Miller’s Creek and his phone was smashed up on the ridge!" },
        { speaker: "{name}", text: "We found his bike and his phone ourselves, Deputy. Nobody takes a bus without their wallet, their phone, or their saxophone." },
        { speaker: "Narrator", text: "Deputy Miller’s jaw tightens slightly as he eyes Caleb’s mud-caked boots: \"Stay out of the Timberline, all of you. I’m filing this as a runaway until Monday.\"" },
        { speaker: "Narrator", text: "He turns back down the porch steps, leaving the six of you standing alone in the cold morning air." }
      ],
      choiceId: "ilid_ch2_scene10",
      prompt: "The sheriff’s department has officially written Toby off as a runaway. How do you rally the group?",
      timed: false,
      options: [
        { id: "ilid_2_10a", rel: { Caleb: 1, Devon: 1, Maya: 1 }, text: "Remind everyone that if the police won’t search the woods, we are Toby’s only chance", trait: "Bold", globalPct: 59, relDelta: 3, nextScene: 14 },
        { id: "ilid_2_10b", flags: ["exposed_deputy"], rel: { Hannah: 1, Lucas: 1 }, recap: "You exposed Deputy Miller’s lie about the Friday bus.", text: "Point out that Deputy Miller lied—Alder Creek has no evening bus on Fridays", trait: "Analytical", globalPct: 41, relDelta: 3, nextScene: 14 }
      ]
    },
    {
      bg: "linear-gradient(180deg, #161d29 0%, #090c12 100%)",
      lines: [
        { speaker: "Lucas", text: "Wait a second... think about what {name} just said. Why would Deputy Miller make up a fake bus ticket story?" },
        { speaker: "Hannah", text: "Because the town council doesn’t want state troopers swarming Hollowbrook before the autumn timber festival." },
        { speaker: "Caleb", text: "Or because the older deputies know damn well what’s up on that ridge, and they’d rather sweep one missing kid under the rug than stir it up." },
        { speaker: "Maya", text: "Either way, we’re completely on our own. If we don’t go into the marsh today, nobody will." },
        { speaker: "Devon", text: "Hold on—before we charge blind into Blackwater Sawmill, what did you actually see in that dream, {name}?" },
        { speaker: "{name}", text: "The old waterwheel, rusted iron floor grates, and black marsh water rising around Toby. Plus one more thing." },
        { speaker: "Narrator", text: "You pull the faded Polaroid from your jacket pocket—the one you grabbed off your refrigerator counter last night." },
        { speaker: "Hannah", text: "Oh my god... look at the corner of the photo. That shadow behind the Hollow Oak wasn’t there when we took it!" },
        { speaker: "Caleb", text: "It’s not just a shadow anymore. Look at the shape of the branches above its head—those are antlers." },
        { speaker: "Narrator", text: "Across the dining table, six pairs of hands instinctively curl into fists around the old pocketknives you recovered from the oak." }
      ],
      choiceId: "ilid_ch2_scene11",
      prompt: "Before heading toward the marsh, you need information and supplies. How do you split the morning?",
      timed: false,
      options: [
        { id: "ilid_2_11a", rel: { Hannah: 1, Lucas: 1 }, text: "Hit the Hollowbrook Library basement first to check the 1978 sawmill records", trait: "Analytical", globalPct: 52, relDelta: 2, nextScene: 15 },
        { id: "ilid_2_11b", rel: { Caleb: 1 }, text: "Stop by your house first to grab heavy flashlights, rope, and your dad’s forestry map", globalPct: 48, relDelta: 2, nextScene: 15 }
      ]
    },
    {
      bg: "linear-gradient(180deg, #1a212e 0%, #0a0d14 100%)",
      lines: [
        { speaker: "Narrator", text: "At 7:30 AM, Caleb pulls his pickup along the curb outside your house while mist still clings low to the front lawns of Main Street." },
        { speaker: "Caleb", text: "Devon and I will wait right here with the engine running. Five minutes tops—don’t linger inside." },
        { speaker: "{name}", text: "I’ll be right back. My mom left for her morning shift at the bakery twenty minutes ago, so the house is empty." },
        { speaker: "Narrator", text: "You unlock the front door and step into the quiet hallway, the familiar smell of cinnamon toast still hanging faintly in the kitchen." },
        { speaker: "Narrator", text: "From the hall closet, you pull down a canvas duffel bag, two high-beam LED lanterns, fifty feet of climbing cord, and a folded U.S. Forest Service map of the Hollowbrook basin." },
        { speaker: "Narrator", text: "As you zip the bag shut, a soft thud echoes from upstairs—directly above your bedroom ceiling." },
        { speaker: "{name}", text: "Dad? Did you come back from the depot early?" },
        { speaker: "Narrator", text: "No answer. Only the slow, deliberate creak of floorboards shifting across your upstairs hallway." },
        { speaker: "Narrator", text: "Heart hammering against your ribs, you glance up the staircase—and spot three damp, ash-gray fingerprints smeared along the wooden banister rail." },
        { speaker: "Narrator", text: "Outside, Caleb taps his horn twice—a sharp reminder that you’ve been inside for nearly six minutes." }
      ],
      choiceId: "ilid_ch2_scene12",
      prompt: "Fresh ash prints stain your stair banister, and something just moved upstairs:",
      timed: true,
      options: [
        { id: "ilid_2_12a", rel: { Caleb: 1 }, text: "Don’t risk going up alone—grab the duffel bag and get straight back to Caleb’s truck", globalPct: 67, relDelta: 2, nextScene: 16 },
        { id: "ilid_2_12b", rel: { Caleb: -1 }, text: "Shine your high-beam lantern up the stairwell for two seconds before backing out the door", trait: "Bold", globalPct: 33, relDelta: 3, nextScene: 16 }
      ]
    },
    {
      bg: "linear-gradient(180deg, #181a24 0%, #08090e 100%)",
      lines: [
        { speaker: "Narrator", text: "Ten minutes later, all six of you slip down the narrow concrete stairs into the basement archive room of the Hollowbrook Public Library." },
        { speaker: "Hannah", text: "Mrs. Gable never comes down to the microfiche room before ten. Lock the fire door behind you, Lucas." },
        { speaker: "Lucas", text: "Here—this is the exact shelf where I found that rhyme when we were twelve. Local folklore and county land deeds from the 1890s." },
        { speaker: "Narrator", text: "Lucas pulls down a brittle, leather-bound ledger stamped with the faded crest of the Hollowbrook Timber Company." },
        { speaker: "Maya", text: "Look at the date on the last handwritten entry: October 31, 1978. That’s the year Blackwater Sawmill burned down." },
        { speaker: "{name}", text: "Read what the foreman wrote at the bottom of the page, Maya." },
        { speaker: "Maya", text: "\"The mill wheel stopped at midnight. Six loggers went into the marsh to clear the sluice gate; only five walked out. Evelyn Thorne sealed the cellar grate with consecrated iron, swearing the Pale Whisperer would sleep until another six broke their vow.\"" },
        { speaker: "Devon", text: "Evelyn Thorne? Wait—isn’t that the old woman who lives in that stilted cabin out past Briar Bog?!" },
        { speaker: "Caleb", text: "Everyone in town calls her crazy because she nails horseshoes over every window frame." },
        { speaker: "Hannah", text: "She wasn’t crazy. She’s the one who bound it in 1978!" }
      ],
      choiceId: "ilid_ch2_scene13",
      prompt: "You just uncovered the 1978 connection between Blackwater Sawmill and Evelyn Thorne:",
      timed: false,
      options: [
        { id: "ilid_2_13a", rel: { Hannah: 1 }, text: "Photograph the ledger page on your phone and fold the 1978 sawmill blueprint into your pack", trait: "Analytical", globalPct: 58, relDelta: 3, nextScene: 17 },
        { id: "ilid_2_13b", remember: "Hannah", flags: ["stole_ledger"], rel: { Hannah: -1 }, recap: "You took Evelyn Thorne’s 1978 sawmill ledger instead of leaving it behind.", major: true, text: "Take the ledger itself—nobody else in Hollowbrook is going to look for it anyway", trait: "Bold", globalPct: 42, relDelta: 2, nextScene: 17 }
      ]
    },
    {
      bg: "linear-gradient(180deg, #1c1b22 0%, #090b10 100%)",
      lines: [
        { speaker: "Narrator", text: "Before leaving town, you make one crucial stop at Holloway’s Hardware & Feed on the south end of Main Street." },
        { speaker: "Devon", text: "If consecrated iron and bright light slowed that thing down in 1978, we’re not walking into Blackwater Sawmill with nothing but pocketknives." },
        { speaker: "Caleb", text: "Grabbing two steel pry-bars, heavy bolt cutters, and four packs of road flares from aisle three." },
        { speaker: "Lucas", text: "I’ve got sixty bucks from my weekend landscaping shift—put the flares and the heavy-duty spotlights on my tab." },
        { speaker: "Maya", text: "Thanks, Lucas. Really." },
        { speaker: "Hannah", text: "Wait... look at the cork bulletin board by the cash register. Why are there three new missing-pet flyers from this week?" },
        { speaker: "{name}", text: "Not just pets. Look at the bottom corner—someone pinned a charcoal sketch of the Hollow Oak with six tally marks beneath it." },
        { speaker: "Narrator", text: "One of the six tally marks has been crossed out with a thick streak of dried red wax." },
        { speaker: "Caleb", text: "First tally’s crossed out. It thinks Toby counts as the first payment—or it’s using him to lure the rest of us into the mill." },
        { speaker: "Narrator", text: "With your backpacks loaded with iron tools and flares, the six of you climb back into Caleb’s pickup and head north toward the marsh." }
      ],
      choiceId: "ilid_ch2_scene14",
      prompt: "As you drive north out of Hollowbrook toward the marsh, what gear do you keep within arm’s reach?",
      timed: false,
      options: [
        { id: "ilid_2_14a", rel: { Devon: 1 }, flags: ["trust_miller"], text: "Strap a steel pry-bar to your pack and keep two road flares in your jacket pocket", trait: "Bold", globalPct: 55, relDelta: 2, nextScene: 18 },
        { id: "ilid_2_14b", rel: { Hannah: 1 }, flags: ["distrust_miller"], text: "💎 Tune the shortwave emergency scanner and test the high-lumen UV spotlight (10 Gems)", gemCost: 10, globalPct: 45, relDelta: 4, nextScene: 18 }
      ]
    },
    {
      bg: "linear-gradient(180deg, #0f1918 0%, #07090d 100%)",
      lines: [
        { speaker: "Narrator", text: "Two miles north of town, the paved road narrows into a rutted logging track bordered by stagnant black water and skeletal alder trees." },
        { speaker: "Narrator", text: "Even at mid-morning, thick gray mist hangs waist-high over the reeds, swallowing the sound of the truck’s tires." },
        { speaker: "Caleb", text: "This is as far as the pickup goes. The bridge timber ahead washed out three winters ago." },
        { speaker: "Devon", text: "Look through the trees to the northeast—that’s the roof of Blackwater Sawmill." },
        { speaker: "Narrator", text: "Half-sunken into the peat marsh rises a rotting three-story timber structure, its rusted corrugated siding draped in wet moss and dead vines." },
        { speaker: "Maya", text: "Toby... he has to be in there. Look at the muddy bank beside the old loading dock!" },
        { speaker: "Narrator", text: "Pressed into the dark silt beside a collapsed wooden skiff is a single sneaker print—matching the exact tread Toby wore at Miller’s Diner yesterday afternoon." },
        { speaker: "Hannah", text: "He was here. He didn’t walk here on his own—the stride marks are dragged from the tree line." },
        { speaker: "Lucas", text: "Okay, six of us go in together, stick to the main catwalk, and nobody splits up. Agreed?" },
        { speaker: "{name}", text: "Agreed. Flashlights on low until we get inside the mill walls." }
      ],
      choiceId: "ilid_ch2_scene15",
      prompt: "You stand at the edge of the marsh outside Blackwater Sawmill. How do you enter?",
      timed: false,
      options: [
        { id: "ilid_2_15a", rel: { Caleb: 1 }, text: "Take point across the sunken plank walkway with Caleb right behind you", trait: "Bold", globalPct: 57, relDelta: 3, nextScene: 19 },
        { id: "ilid_2_15b", rel: { Lucas: 1 }, text: "Test every rotted plank with the steel pry-bar first so nobody falls through into the bog", trait: "Analytical", globalPct: 43, relDelta: 3, nextScene: 19 }
      ]
    },
    {
      bg: "linear-gradient(180deg, #0d1716 0%, #06080b 100%)",
      lines: [
        { speaker: "Narrator", text: "Each step across the half-submerged wooden walkway sends dark ripples spreading outward through the duckweed and sunken reeds." },
        { speaker: "Narrator", text: "Beneath the murky surface, rusted saw blades and snapped iron chains gleam faintly like submerged ribs." },
        { speaker: "Hannah", text: "Watch the gap on the left—three boards are completely missing there." },
        { speaker: "Devon", text: "Got you, Hannah. Step where I step." },
        { speaker: "Narrator", text: "Halfway across the boardwalk, a sharp metallic snap echoes beneath Lucas’s boot as a waterlogged plank gives way!" },
        { speaker: "Lucas", text: "Whoa—!" },
        { speaker: "Narrator", text: "Lucas plunges knee-deep into the freezing black marsh water, his flashlight slipping from his hand and sinking into the silt." },
        { speaker: "Caleb", text: "Grab his arm, {name}! The drop-off next to the piling is ten feet deep!" },
        { speaker: "Narrator", text: "Beneath the dark water five yards away, something long and pale glides silently past the wooden pilings without making a single ripple." },
        { speaker: "Maya", text: "Hurry—pull him up right now!" }
      ],
      choiceId: "ilid_ch2_scene16",
      prompt: "Lucas is stuck in the sunken boardwalk as something moves beneath the marsh water!",
      timed: true,
      options: [
        { id: "ilid_2_16a", flags: ["hauled_lucas"], rel: { Lucas: 2 }, recap: "You and Caleb hauled Lucas out of the sinking boardwalk.", text: "Brace your boots against the crossbeam and haul Lucas onto solid planks with Caleb", globalPct: 65, relDelta: 3, nextScene: 20 },
        { id: "ilid_2_16b", rel: { Lucas: 1 }, text: "Hook the steel pry-bar under his backpack strap to lever him free in one fast pull", trait: "Analytical", globalPct: 35, relDelta: 3, nextScene: 20 }
      ]
    },
    {
      bg: "linear-gradient(180deg, #10141a 0%, #06070a 100%)",
      lines: [
        { speaker: "Narrator", text: "You haul Lucas onto the dry timber threshold of the sawmill loading bay just as something heavy thuds against the pilings beneath the walkway." },
        { speaker: "Lucas", text: "Thanks, {name}... seriously. My boot caught on an iron cable down there—it felt like something was pulling it down." },
        { speaker: "Narrator", text: "Inside the cavernous mill, shafts of pale gray daylight pierce through holes in the collapsed roof, illuminating dust motes and towering, rusted band-saws." },
        { speaker: "Narrator", text: "The air smells strongly of wet cedar rot, stagnant river water, and cold fireplace ash." },
        { speaker: "Devon", text: "Look at the floor in the center of the bay. Someone cleared away all the fallen debris in a wide circle." },
        { speaker: "{name}", text: "Not just cleared away—look at the symbols scratched into the concrete around the iron floor grate." },
        { speaker: "Hannah", text: "Those are the exact same binding marks from Evelyn Thorne’s 1978 ledger! Only half of them have been scraped away with claws!" },
        { speaker: "Caleb", text: "Guys... listen. Do you hear that?" },
        { speaker: "Narrator", text: "From somewhere directly beneath the rusted iron floor grate comes the faint, rhythmic chattering of teeth—and a muffled, desperate gasp." },
        { speaker: "Maya", text: "Toby! He’s down in the flooded wheel cellar!" }
      ],
      choiceId: "ilid_ch2_scene17",
      prompt: "You’ve found Toby trapped beneath the iron grate in the center of the mill:",
      timed: false,
      options: [
        { id: "ilid_2_17a", rel: { Toby: 1 }, text: "Call down softly first to make sure it’s really Toby and not another mimic trap", trait: "Analytical", globalPct: 56, relDelta: 3, nextScene: 21 },
        { id: "ilid_2_17b", rel: { Maya: 1, Caleb: 1 }, text: "Rush straight to the grate with Maya and Caleb to inspect the rusted padlock", globalPct: 44, relDelta: 2, nextScene: 21 }
      ]
    },
    {
      bg: "linear-gradient(180deg, #0e1319 0%, #050609 100%)",
      lines: [
        { speaker: "{name}", text: "Toby! If that’s really you down there—tell me what song you were practicing at Miller’s Diner yesterday!" },
        { speaker: "Narrator", text: "For three agonizing seconds, only the drip of cold marsh water echoes from the darkness beneath the bars." },
        { speaker: "Toby", text: "{name}?! Maya?! Take Five—Dave Brubeck! Please hurry, the water’s up to my chest and something’s upstairs in the rafters!" },
        { speaker: "Maya", text: "It’s him! Thank god, it’s really him!" },
        { speaker: "Narrator", text: "Aiming your flashlight through the bars, you see Toby shivering violently on a narrow stone ledge above black cellar water, his ankle pinned beneath a fallen timber beam." },
        { speaker: "Devon", text: "The grate hinges are rusted solid, and there’s a heavy iron chain wrapped through the latch." },
        { speaker: "Caleb", text: "Bolt cutters won’t touch chain that thick—we need to wedge both pry-bars under the frame and pop the anchor bolts out of the concrete." },
        { speaker: "Lucas", text: "I’ll watch the upper catwalk stairs with the flare gun. If anything moves up there, you’ll know before it gets close." },
        { speaker: "Hannah", text: "Look up at the rafters above the saw carriage... why are there red ribbons hanging from every beam?" },
        { speaker: "Narrator", text: "High above the mill floor, dozens of crimson burial strips sway gently in air that isn’t moving." }
      ],
      choiceId: "ilid_ch2_scene18",
      prompt: "Before prying open the cellar grate, how do you prepare the room?",
      timed: false,
      options: [
        { id: "ilid_2_18a", rel: { Hannah: 1, Lucas: 1 }, text: "Have Hannah and Lucas set up cross-beams with the high-lumen spotlights aimed at the rafters", trait: "Analytical", globalPct: 54, relDelta: 3, nextScene: 22 },
        { id: "ilid_2_18b", rel: { Devon: 1, Caleb: 1 }, text: "Get straight to work on the grate with Caleb and Devon before the cellar water rises higher", trait: "Bold", globalPct: 46, relDelta: 3, nextScene: 22 }
      ]
    },
    {
      bg: "linear-gradient(180deg, #1d0c11 0%, #050609 100%)",
      lines: [
        { speaker: "Narrator", text: "Metal screeches against damp concrete as you, Caleb, and Devon throw your full weight onto the steel pry-bars wedged beneath the iron grate." },
        { speaker: "Devon", text: "First anchor bolt just snapped! One more hard push on three—one, two, THREE!" },
        { speaker: "Narrator", text: "With a loud crack of crumbling mortar, the rusted grate wrenches upward just wide enough for a person to slip through." },
        { speaker: "Lucas", text: "GUYS, LOOK UP! EAST CATWALK!" },
        { speaker: "Narrator", text: "Thirty feet above the floor, a towering silhouette unfolds from the shadows behind the rusted sawdust hopper." },
        { speaker: "Narrator", text: "Crooked bone antlers scrape against the tin roof as the Pale Whisperer drops silently onto the wooden catwalk, tattered crimson cloth billowing around its gaunt limbs." },
        { speaker: "Maya", text: "I’m going down for Toby right now—cover me!" },
        { speaker: "Caleb", text: "Go, Maya! We’ve got the grate!" },
        { speaker: "Narrator", text: "The creature’s hollow white eyes lock onto Maya dropping into the cellar—and it leaps effortlessly from the upper catwalk toward the main floor!" },
        { speaker: "{name}", text: "LIGHT THE FLARES NOW!" }
      ],
      choiceId: "ilid_ch2_scene19",
      prompt: "The Pale Whisperer drops toward the mill floor while Maya is down in the cellar rescuing Toby!",
      timed: true,
      options: [
        { id: "ilid_2_19a", rel: { Maya: 1 }, text: "Crack a magnesium road flare and hurl it straight across the concrete floor into its path", globalPct: 62, relDelta: 3, nextScene: 23 },
        { id: "ilid_2_19b", rel: { Maya: 1 }, text: "💎 Blast the high-lumen UV spotlight directly into its hollow white eyes (12 Gems)", gemCost: 12, globalPct: 38, relDelta: 4, nextScene: 23 }
      ]
    },
    {
      bg: "linear-gradient(180deg, #2b1015 0%, #07080c 100%)",
      lines: [
        { speaker: "Narrator", text: "Blinding crimson-white fire erupts across the concrete mill floor, casting harsh, jittering shadows up into the rusted rafters." },
        { speaker: "Narrator", text: "The Pale Whisperer recoils with a sound like splintering dry timber—not a roar, not a scream, but a hollow, resonant shriek that vibrates inside your teeth." },
        { speaker: "Lucas", text: "It hates the light! Keep the beams on it—don’t let it get near the grate!" },
        { speaker: "Hannah", text: "Maya, hurry! That flare won’t burn for more than forty seconds!" },
        { speaker: "Narrator", text: "Down in the flooded wheel cellar, Maya splashes waist-deep through the freezing black water to reach the stone ledge." },
        { speaker: "Maya", text: "I’ve got you, Toby! Put your arm over my shoulder—Devon, grab the pry-bar and lift that beam off his boot!" },
        { speaker: "Devon", text: "Dropping down now! Hold the grate open, Caleb!" },
        { speaker: "Narrator", text: "Across the bay, the entity shields its hollow white eyes behind bark-pale forearms, circling the edge of the flare’s glare like a starved wolf around a campfire." },
        { speaker: "Caleb", text: "It’s flanking left behind the band-saw carriage! {name}, watch that blind spot!" },
        { speaker: "{name}", text: "I see it! Get Toby up through the grate—NOW!" }
      ],
      choiceId: "ilid_ch2_scene20",
      prompt: "The Pale Whisperer is circling the flare’s light as Devon and Maya lift Toby out of the cellar:",
      timed: true,
      options: [
        { id: "ilid_2_20a", rel: { Devon: 1 }, text: "Strike your second flare and sweep the beam across the saw carriage to pin it back", trait: "Bold", globalPct: 58, relDelta: 3, nextScene: 24 },
        { id: "ilid_2_20b", flags: ["hauled_toby"], rel: { Toby: 1, Caleb: 1 }, recap: "You helped haul Toby out of the cellar yourself.", text: "Help Caleb haul Toby clear of the iron grate the second his shoulders break the floor", globalPct: 42, relDelta: 3, nextScene: 24 }
      ]
    },
    {
      bg: "linear-gradient(180deg, #161822 0%, #07080c 100%)",
      lines: [
        { speaker: "Narrator", text: "With one final heave, you, Caleb, and Devon drag Toby out of the flooded cellar onto the concrete bay floor, Maya scrambling up right behind him." },
        { speaker: "Toby", text: "{name}... Caleb... it wasn’t an animal. It talked to me in Dad’s voice to get me down by the creek..." },
        { speaker: "Maya", text: "Don’t talk, just lean on me and Devon. We’re getting you out of here right now." },
        { speaker: "Narrator", text: "Behind you, the first magnesium flare sputters and dies—plunging the east half of Blackwater Sawmill back into pitch darkness." },
        { speaker: "Lucas", text: "Loading bay doors! Everyone sprint for the boardwalk!" },
        { speaker: "Narrator", text: "Overhead, corrugated sheet-metal tears loose from the rafters as the Pale Whisperer lunges out of the dark—missing Caleb’s backpack by inches." },
        { speaker: "Hannah", text: "Keep moving! Don’t stop until we hit solid ground!" },
        { speaker: "Narrator", text: "Supporting Toby between Devon and Maya, all six of you burst out of the mill doors onto the sunken marsh boardwalk." },
        { speaker: "Caleb", text: "Watch the missing planks on the right—jump the gap!" },
        { speaker: "Narrator", text: "Behind you, the sawmill doorway fills with swirling silver mist, the entity’s gaunt silhouette framed motionless inside the threshold as you clear the marsh." }
      ],
      choiceId: "ilid_ch2_scene21",
      prompt: "You’ve cleared the marsh boardwalk with Toby alive. How do you cover the retreat to Caleb’s truck?",
      timed: false,
      options: [
        { id: "ilid_2_21a", rel: { Caleb: 1, Lucas: 1 }, text: "Keep the rear guard with Caleb and Lucas until Toby and Maya are safely inside the cab", trait: "Bold", globalPct: 61, relDelta: 3, nextScene: 25 },
        { id: "ilid_2_21b", rel: { Hannah: 1 }, text: "Toss your last lit flare onto the dry timber entrance of the boardwalk to blind its line of sight", trait: "Analytical", globalPct: 39, relDelta: 3, nextScene: 25 }
      ]
    },
    {
      bg: "linear-gradient(180deg, #131b26 0%, #080a0f 100%)",
      lines: [
        { speaker: "Narrator", text: "Caleb slams the pickup into gear, tires throwing wet peat and gravel as you roar back down the logging track toward County Road 9." },
        { speaker: "Narrator", text: "Inside the cab, Maya wraps her windbreaker tightly around Toby’s shivering shoulders while Hannah cranks the dashboard heater to full blast." },
        { speaker: "Toby", text: "I’m sorry, Maya... I heard you and Dad arguing on the phone last week about money, and when I heard your voice calling from the creek trail, I thought something happened to you." },
        { speaker: "Maya", text: "Never apologize, Toby. Just promise me you will never go near the Timberline again." },
        { speaker: "Devon", text: "Look at his ankle—it’s bruised and swollen, not broken, thank god. Still, his hands are like ice." },
        { speaker: "Lucas", text: "We can’t take him to St. Jude’s. If we walk into the ER covered in marsh mud, Deputy Miller will have us in handcuffs before we reach the desk." },
        { speaker: "{name}", text: "Lucas is right. If we tell the cops a forest monster kept him under a sawmill grate, they’ll lock us in psych eval while that thing picks us off one by one." },
        { speaker: "Caleb", text: "Back to Maya’s house. Hot shower, dry blankets, and we figure out our next move before sundown." },
        { speaker: "Hannah", text: "Wait... look at the dashboard clock. It’s only 11:40 AM, yet look at the sky over the valley." },
        { speaker: "Narrator", text: "Heavy slate-gray storm clouds have swallowed the midday sun over Hollowbrook, turning late morning into premature twilight." }
      ],
      choiceId: "ilid_ch2_scene22",
      prompt: "As you drive back into Hollowbrook, what do you tell Toby about what happened?",
      timed: false,
      options: [
        { id: "ilid_2_22a", remember: "Toby", flags: ["told_toby_truth"], rel: { Toby: 1 }, recap: "You told Toby the whole truth on the drive back.", major: true, text: "Be honest with him—he’s old enough to know the danger and needs to stay alert", trait: "Bold", globalPct: 53, relDelta: 2, nextScene: 26 },
        { id: "ilid_2_22b", rel: { Toby: 1, Maya: 1 }, text: "Keep things calm for now so he can warm up and rest before answering hard questions", trait: "Diplomatic", globalPct: 47, relDelta: 3, nextScene: 26 }
      ]
    },
    {
      bg: "linear-gradient(180deg, #171d2b 0%, #090c12 100%)",
      lines: [
        { speaker: "Narrator", text: "Back at Maya’s house on Elm Street, Toby is finally tucked under three wool blankets on the living room sofa with a mug of hot tea." },
        { when: "flag:has_toby_recorder", speaker: "Toby", text: "You found my recorder in the weeds? It has everything I heard down there." },
        { speaker: "Maya", text: "Mom’s phone goes straight to voicemail—she’s still stuck covering the ICU shift at St. Jude’s until seven tonight." },
        { speaker: "Devon", text: "Good. That gives us seven hours to figure out how to end this before she gets home." },
        { speaker: "Lucas", text: "Okay, we got Toby back. That means the debt’s canceled, right? Nobody died." },
        { speaker: "Narrator", text: "Before anyone can answer, every phone on the coffee table buzzes in unison—including Toby’s cracked screen." },
        { speaker: "Caleb", text: "Tell me that’s just a weather alert." },
        { speaker: "{name}", text: "It’s not. Look at the sender: unknown. \"STOLEN PREY DOES NOT SETTLE THE OATH. SIX NAMES REMAIN.\"" },
        { speaker: "Hannah", text: "Six names... it added Toby to the count because we pulled him out of the mill." },
        { speaker: "Toby", text: "While I was down in that cellar... before you guys showed up... it knelt beside the iron grate and whispered something over and over." },
        { speaker: "Maya", text: "What did it say, Toby?" }
      ],
      choiceId: "ilid_ch2_scene23",
      prompt: "Toby heard the Pale Whisperer speaking beneath Blackwater Sawmill. How do you encourage him to share it?",
      timed: false,
      options: [
        { id: "ilid_2_23a", rel: { Toby: 2 }, text: "Sit calmly across from him and let him take his time recalling the exact words", trait: "Diplomatic", globalPct: 62, relDelta: 3, nextScene: 27 },
        { id: "ilid_2_23b", rel: { Hannah: 1 }, text: "Pull out the 1978 sawmill ledger so you can compare his words with Evelyn Thorne’s notes", trait: "Analytical", globalPct: 38, relDelta: 3, nextScene: 27 }
      ]
    },
    {
      bg: "linear-gradient(180deg, #181522 0%, #08090e 100%)",
      lines: [
        { speaker: "Toby", text: "It didn’t sound like Dad’s voice anymore when it knelt by the grate. It sounded like dry leaves grinding together." },
        { speaker: "Toby", text: "It kept saying: \"The Thorne witch stole my marrow in seventy-eight. Bring me the six who broke the oak, or Hollowbrook bleeds.\"" },
        { speaker: "Lucas", text: "\"The Thorne witch\"... Evelyn Thorne! From the library ledger!" },
        { speaker: "Hannah", text: "Look at the wording—\"stole my marrow in seventy-eight.\" She didn’t just lock it in the sawmill cellar; she took something from it to bind it!" },
        { speaker: "Devon", text: "Wait—if Evelyn Thorne is still alive out in Briar Bog, she’s the only person in this valley who knows how to trap it again!" },
        { speaker: "Caleb", text: "Nobody’s been out to the Briar Bog cabin since my dad hauled gravel there ten years ago. The road’s half swallowed by swamp." },
        { speaker: "{name}", text: "Swamp or not, we’re going out there. We can’t keep running from house to house lighting road flares every time the fog rolls in." },
        { speaker: "Maya", text: "I’m not leaving Toby alone here while we drive out to Briar Bog." },
        { speaker: "Hannah", text: "I’ll stay with Toby and Maya—or better yet, we lock down the house with iron salt and stay in one room until you get back." },
        { speaker: "Narrator", text: "Suddenly, a loud metallic rattle echoes from the kitchen—followed by the sharp snap of the rear screen door latch." }
      ],
      choiceId: "ilid_ch2_scene24",
      prompt: "Something just tripped the back porch latch in broad daylight!",
      timed: true,
      options: [
        { id: "ilid_2_24a", rel: { Caleb: 1 }, text: "Grab the steel pry-bar from the hallway and check the kitchen doorway with Caleb", trait: "Bold", globalPct: 59, relDelta: 2, nextScene: 28 },
        { id: "ilid_2_24b", rel: { Devon: 1 }, text: "Tell everyone to stay in the living room while you check the kitchen window angle first", trait: "Analytical", globalPct: 41, relDelta: 2, nextScene: 28 }
      ]
    },
    {
      bg: "linear-gradient(180deg, #141923 0%, #07090d 100%)",
      lines: [
        { speaker: "Narrator", text: "You and Caleb step cautiously into the kitchen, pry-bar raised—only to find the back porch empty save for the screen door swinging loosely in the wind." },
        { speaker: "Caleb", text: "Look at the latch plate. The screws weren’t rusted—they were sheared clean out of the wood frame." },
        { speaker: "{name}", text: "And look at the kitchen windowpane above the sink." },
        { speaker: "Narrator", text: "Pressed into the condensation on the outside of the glass are three long, parallel claw marks—and beneath them, a single smudge of black marsh silt." },
        { speaker: "Devon", text: "It followed the truck straight back from Blackwater Sawmill. Even in daylight." },
        { speaker: "Lucas", text: "Guys... look out toward the street in front of the house. Every dog on Elm Street is barking at the tree line." },
        { speaker: "Maya", text: "We can’t stay split up. If it’s already testing the doors here, leaving half of us behind is a death sentence." },
        { speaker: "Toby", text: "I can walk, Maya. My ankle’s just bruised—I’m not staying behind by myself." },
        { speaker: "{name}", text: "Maya’s right. All seven of us stick together. We fortify this house for nightfall first, and at first light—or sooner—we find Evelyn Thorne." },
        { speaker: "Narrator", text: "Across the street, low-hanging storm clouds roll down from the Timberline, swallowing the upper pine ridge in gray mist." }
      ],
      choiceId: "ilid_ch2_scene25",
      prompt: "How do you organize the group to secure Maya’s house before dusk?",
      timed: false,
      options: [
        { id: "ilid_2_25a", rel: { Devon: 1, Lucas: 1 }, text: "Have Devon and Lucas nail plywood and heavy furniture across the ground-floor windows", trait: "Bold", globalPct: 55, relDelta: 3, nextScene: 29 },
        { id: "ilid_2_25b", flags: ["salt_lines"], rel: { Hannah: 1 }, text: "Use rock salt from the garage and iron tools from Caleb’s truck to line every doorway threshold", trait: "Analytical", globalPct: 45, relDelta: 3, nextScene: 29 }
      ]
    },
    {
      bg: "linear-gradient(180deg, #161b26 0%, #080a0f 100%)",
      lines: [
        { speaker: "Narrator", text: "By 4:30 PM, every downstairs window at Maya’s house is reinforced, and your father’s U.S. Forest Service map lies spread across the dining room table." },
        { speaker: "Hannah", text: "Look here—three miles southwest of Blackwater Sawmill, past the old cranberry bogs. There’s an unmarked timber road leading to a single structure." },
        { speaker: "Caleb", text: "That’s Evelyn Thorne’s place. My dad said she hasn’t driven into Hollowbrook since the winter of ninety-nine." },
        { speaker: "Lucas", text: "What if she won’t even open the door? Everyone says she shoots rock salt at trespassers." },
        { speaker: "{name}", text: "She won’t turn us away once she sees the pocketknives from the Hollow Oak—and the 1978 ledger entry with her name on it." },
        { speaker: "Maya", text: "Mom just texted—she’s stuck at St. Jude’s overnight because a storm knocked out power on the mountain highway. She’s sleeping in the nurse lounge." },
        { speaker: "Devon", text: "At least she’s safe inside a crowded hospital with backup generators." },
        { speaker: "Toby", text: "Wait... why is the porch light flickering?" },
        { speaker: "Narrator", text: "In the living room, the overhead lamp dims to a dull amber glow—and outside the boarded windows, an unnatural hush falls over Elm Street." },
        { speaker: "Caleb", text: "Sunset isn’t for another forty minutes... why is it already pitch black outside?" }
      ],
      choiceId: "ilid_ch2_scene26",
      prompt: "Darkness has fallen prematurely around the house. What is your immediate command?",
      timed: false,
      options: [
        { id: "ilid_2_26a", rel: { Hannah: 1 }, text: "Gather everyone into the center hallway away from the exterior windows with lanterns ready", trait: "Analytical", globalPct: 61, relDelta: 3, nextScene: 30 },
        { id: "ilid_2_26b", rel: { Caleb: 1 }, text: "Check the front peephole quickly to see if the fog has reached the front porch", trait: "Bold", globalPct: 39, relDelta: 2, nextScene: 30 }
      ]
    },
    {
      bg: "linear-gradient(180deg, #1b0e14 0%, #06070a 100%)",
      lines: [
        { speaker: "Narrator", text: "Heavy, slow footsteps circle the wooden wrap-around porch outside—each tread groaning under immense weight." },
        { speaker: "Narrator", text: "Then, from three different sides of the house at once, familiar voices call softly through the boarded glass." },
        { speaker: "Narrator", text: "Maya’s mother’s voice at the front door. Your father’s voice by the kitchen. Sheriff Miller’s voice at the side porch." },
        { speaker: "Toby", text: "Cover your ears! That’s what it did to me in the woods—it copies anyone it’s ever heard!" },
        { speaker: "Lucas", text: "How can it be on three sides of the house at the exact same time?!" },
        { speaker: "{name}", text: "It’s not—it’s throwing its voice through the fog to panic us into opening a door! Nobody touch a single lock!" },
        { speaker: "Hannah", text: "Look at the iron salt line Caleb poured across the front threshold—it’s turning black!" },
        { speaker: "Narrator", text: "The line of coarse salt sizzles faintly as freezing mist seeps beneath the door sweep, curling across the floorboards toward your boots." },
        { speaker: "Devon", text: "The salt’s holding it back, but it’s burning through fast!" },
        { speaker: "Caleb", text: "{name}, we’ve got one shot to drive it off the porch before that salt line breaks!" }
      ],
      choiceId: "ilid_ch2_scene27",
      prompt: "The Pale Whisperer is testing the front threshold as the salt line blackens!",
      timed: true,
      options: [
        { id: "ilid_2_27a", rel: { Maya: 1 }, text: "Crack a magnesium flare and slide it under the gap of the front door onto the porch", globalPct: 64, relDelta: 3, nextScene: 31 },
        { id: "ilid_2_27b", rel: { Hannah: 1 }, text: "💎 Shine the high-lumen UV spotlight through the mail slot straight onto the porch (15 Gems)", gemCost: 15, globalPct: 36, relDelta: 4, nextScene: 31 }
      ]
    },
    {
      bg: "linear-gradient(180deg, #18131d 0%, #07080c 100%)",
      lines: [
        { speaker: "Narrator", text: "A blinding flash of white-crimson light erupts across the front porch, accompanied by a sharp, wood-splintering shriek from beyond the door." },
        { speaker: "Narrator", text: "Heavy footsteps bound backward off the porch steps—crashing through the front hedges before vanishing into the rain-swept street." },
        { speaker: "Lucas", text: "It worked! It actually backed off!" },
        { speaker: "Maya", text: "Only for tonight. Look how fast it burned through that salt line—tomorrow night, plywood and flares won’t stop it." },
        { speaker: "Devon", text: "Then we don’t give it tomorrow night. At first light, we take both trucks straight out to Briar Bog." },
        { speaker: "Hannah", text: "If Evelyn Thorne bound it in 1978, she knows what we need to finish it for good." },
        { speaker: "Toby", text: "And this time, nobody gets left behind." },
        { speaker: "Caleb", text: "All seven of us in. No secrets, no splitting up." },
        { speaker: "{name}", text: "Get whatever rest you can in shifts tonight. Tomorrow morning, we take the fight to Briar Bog." },
        { speaker: "Narrator", text: "Outside in the dark, the streetlamps along Elm Street flicker back on—revealing a single crooked antler-scratch carved deep into the porch railing." }
      ],
      choiceId: "ilid_ch2_scene28",
      prompt: "The immediate attack is over, and your group is united for tomorrow’s trip to Briar Bog. How do you spend the first watch?",
      timed: false,
      options: [
        { id: "ilid_2_28a", rel: { Hannah: 1, Lucas: 1 }, text: "Study the 1978 ledger symbols with Hannah and Lucas so you’re ready when you meet Evelyn Thorne", trait: "Analytical", globalPct: 56, relDelta: 3, nextScene: 32 },
        { id: "ilid_2_28b", rel: { Caleb: 1, Devon: 1 }, text: "Stand watch by the front hall with Caleb and Devon, keeping the remaining flares within reach", trait: "Bold", globalPct: 44, relDelta: 3, nextScene: 32 }
      ]
    },
    {
      bg: "linear-gradient(180deg, #1b2234 0%, #090b10 100%)",
      lines: [
        { speaker: "Narrator", text: "Hours later, the first pale silver of dawn begins to bleed over the eastern pine ridge of Hollowbrook." },
        { when: "rel:Caleb>=6", speaker: "Caleb", text: "Wherever you lead, {name}, I’m right behind you. All the way." },
        { when: "rel:Caleb<=2", speaker: "Caleb", text: "I’ll drive. Doesn’t mean I’m not watching you." },
        { when: "rel:Maya>=5", speaker: "Maya", text: "{name}... thank you. Not just for Toby. For all of it." },
        { when: "rel:Maya<=1", speaker: "Maya", text: "Don’t make me regret trusting you again." },
        { when: "rel:Devon>=3", speaker: "Devon", text: "For what it’s worth, I’d follow you into the bog." },
        { when: "rel:Hannah>=4", speaker: "Hannah", text: "I trust your call, {name}. Just keep us together." },
        { when: "rel:Hannah<=0", speaker: "Hannah", text: "Just remember you took what wasn’t yours back there." },
        { when: "rel:Lucas>=4", speaker: "Lucas", text: "You pulled me out of that marsh. I won’t forget it." },
        { when: "rel:Toby>=3", speaker: "Toby", text: "You listened when nobody else did. I’m with you." },
        { speaker: "Narrator", text: "Inside Maya’s living room, the six childhood friends—and Toby—stand gathered around the dining table, backpacks packed with lanterns, iron tools, and the 1978 sawmill ledger." },
        { speaker: "Maya", text: "Twenty-four hours ago, we barely spoke to each other in the hallways at school." },
        { speaker: "Lucas", text: "Yeah, well... nothing brings old friends back together quite like an eight-foot forest nightmare." },
        { speaker: "Devon", text: "Trucks are fueled up and parked nose-out in the driveway. Whenever you give the word, {name}, we roll." },
        { speaker: "Hannah", text: "Briar Bog won’t be easy—the old logging road floods every autumn, and Evelyn Thorne doesn’t exactly welcome visitors." },
        { speaker: "Caleb", text: "Doesn’t matter. We survived the Hollow Oak, we pulled Toby out of Blackwater Sawmill, and we’re still standing." },
        { speaker: "Toby", text: "Let’s go get whatever that thing is afraid of." },
        { speaker: "{name}", text: "Six of us started this pact ten years ago. Together, we’re going to end it." },
        { speaker: "Narrator", text: "As the front deadbolt clicks open and cold morning air rushes into the hall, the road to Briar Bog—and the truth behind the Pale Whisperer—awaits." }
      ],
      choiceId: "ilid_ch2_scene29",
      prompt: "Dawn has broken over Hollowbrook, and the road to Briar Bog lies ahead:",
      timed: false,
      options: [
        { id: "ilid_2_29a", rel: { Caleb: 1 }, text: "Lead the convoy out toward Briar Bog to confront Evelyn Thorne", trait: "Bold", globalPct: 64, relDelta: 4, endingTitle: "United Against the Dark", endingType: "Chapter 2 Complete", endingDesc: "You rescued Toby from Blackwater Sawmill, survived the night siege on Elm Street, and united all six friends for the journey into Briar Bog." },
        { id: "ilid_2_29b", rel: { Hannah: 1 }, text: "Take point with the 1978 ledger and pocketknives ready as proof of the broken pact", trait: "Analytical", globalPct: 36, relDelta: 4, endingTitle: "Ashes Rekindled", endingType: "Chapter 2 Complete", endingDesc: "Armed with the truth of the 1978 binding and unbreakable loyalty, your group set out at dawn to uncover the entity’s weakness." }
      ]
    }
  ]
};
