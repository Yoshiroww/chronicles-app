window.ILID_CHAPTER_4 = {
  id: "ilid_ch4",
  number: 4,
  title: "Chapter 4: Roots of the Oath",
  summary: "After resealing the 1978 relic, the six friends approach the Hollow Oak to unmake their sixth-grade oath—only to discover the crimson ribbons have been moved and each ribbon ties to a personal promise being altered by the woods.",
  recap: "Previously on It Lives in Darkness: After recovering the stolen 1978 antler-marrow relic from the Hollowbrook Sheriff's Station evidence vault, escaping the Pale Whisperer in Cedar Alley, and laying all six blood-bound pocketknives across Evelyn Thorne's iron strongbox, the immediate hunt eased—but the unfinished sixth-grade oath at the Hollow Oak still pulls on all six of you.",
  entryScenes: { A: 0, B: 1, C: 2 },
  scenes: [
    // Entry Scenes (0, 1, 2)
    {
      choiceId: "ilid_ch4_entry_A",
      prompt: "You prepared the ritual with your reunited friends. The Hollow Oak awaits.",
      nextScene: 3,
      options: [
        { id: "ilid_ch4_entry_a1", flags: ["ch3_outcome_A"], text: "Head to the Hollow Oak with the group, ready for the unbinding", nextScene: 3 }
      ]
    },
    {
      choiceId: "ilid_ch4_entry_B",
      prompt: "You reviewed Evelyn's unbinding notes. The ritual terms are clear.",
      nextScene: 3,
      options: [
        { id: "ilid_ch4_entry_b1", flags: ["ch3_outcome_B"], text: "Lead with the notes in hand toward the Hollow Oak", nextScene: 3 }
      ]
    },
    {
      choiceId: "ilid_ch4_entry_C",
      prompt: "The ward holds, but the oath remains unfinished. Time to finish it.",
      nextScene: 3,
      options: [
        { id: "ilid_ch4_entry_c1", flags: ["ch3_outcome_C"], text: "Approach the Hollow Oak with the consecrated ash", nextScene: 3 }
      ]
    },
    // Original Scene 0 -> New Scene 3: Monday After School at the Hollow Oak
    {
      bg: "linear-gradient(180deg, #161f29 0%, #07090e 100%)",
      lines: [
        { speaker: "Narrator", text: "Late Monday afternoon, amber light filters through the tall pines along the north ridge above Miller's Creek as the six of you hike toward the lightning-split Hollow Oak." },
        { when: "flag:promised_unity", speaker: "Maya", text: "You promised Evelyn we'd stay together through this, {name}. Let's make sure we mean it." },
        { when: "flag:asked_for_ash", speaker: "Hannah", text: "Evelyn's consecrated ash is sealed in this jar—and her notes say the ribbons have to burn where we tied them." },
        { speaker: "Caleb", text: "I've got two magnesium flares and my lock tools packed just in case, though honestly it feels weird walking up here without the fog breathing down our necks." },
        { speaker: "Devon", text: "Keep your eyes on the roots, Caleb. Easy does not last long in Hollowbrook." },
        { speaker: "Lucas", text: "I still say once we burn those red ribbons, we get out of here and let the adults figure out the rest." },
        { speaker: "{name}", text: "First we actually see what's left in the hollow trunk. If the oath's still active, we finish it right." },
        { speaker: "Narrator", text: "When you reach the blackened, split trunk of the Hollow Oak, the wind dies down abruptly—and the inside of the hollow sits eerily empty." }
      ],
      choiceId: "ilid_ch4_scene0",
      prompt: "All six crimson ribbons are gone from the Hollow Oak's inner trunk. How do you react first?",
      timed: false,
      options: [
        { id: "ilid_4_0a", flags: ["checked_hollow_ash", "ribbon_trail_maya"], rel: { Hannah: 1 }, text: "Inspect the bark and ash inside the hollow trunk before jumping to conclusions", trait: "Analytical", globalPct: 57, relDelta: 3, nextScene: 4 },
        { id: "ilid_4_0b", flags: ["called_out_missing_ribbons", "ribbon_trail_caleb"], rel: { Caleb: 1 }, text: "Demand right away who came up the ridge and touched the ribbons", trait: "Bold", globalPct: 43, relDelta: 3, nextScene: 4 }
      ]
    },
    // Original Scene 1 -> New Scene 4: The Altered Promises
    {
      bg: "linear-gradient(180deg, #1b1724 0%, #07080d 100%)",
      lines: [
        { speaker: "Narrator", text: "Kneeling beside the split root flare, Hannah spots a faint, thread-thin crimson fiber snagged on a thorny briar pointing west toward the ridge." },
        { speaker: "Hannah", text: "Look—this isn't just one bundle. Each of the six ribbons had a knot tied in sixth grade for a specific promise we made that day." },
        { speaker: "Maya", text: "Wait... mine was tied to never leaving anyone behind when things got bad. Why would it be pulled toward the old quarry?" },
        { speaker: "Caleb", text: "Mine was about always standing in front when a fight started. The knot's pulled tight like someone tried to wrench it straight." },
        { speaker: "Lucas", text: "My ribbon's frayed almost in half—like something's been sawing at it for days." },
        { speaker: "Devon", text: "The woods aren't just holding an old dare anymore, {name}. They're twisting what each of those six promises meant." },
        { speaker: "{name}", text: "If each ribbon belongs to one of our promises, then the ritual isn't a simple switch we flip anymore. It's tied to what each of us actually holds onto." },
        { speaker: "Narrator", text: "A low, hollow vibration hums through the oak's roots—not loud, yet unmistakable beneath your boots." }
      ],
      choiceId: "ilid_ch4_scene1",
      prompt: "Each crimson ribbon represents one of the six childhood promises—and they've been scattered and altered:",
      timed: false,
      options: [
        { id: "ilid_4_1a", flags: ["mapped_ribbon_trails", "ribbon_trail_devon"], rel: { Hannah: 1, Maya: 1 }, text: "Trace the direction each ribbon was pulled so nobody charges off blindly", trait: "Analytical", globalPct: 61, relDelta: 3, nextScene: 5 },
        { id: "ilid_4_1b", flags: ["split_to_find_ribbons", "ribbon_trail_lucas"], rel: { Caleb: 1, Lucas: 1 }, text: "Split into pairs along the closest trails to recover the moved ribbons before dusk", trait: "Bold", globalPct: 39, relDelta: 3, nextScene: 6 }
      ]
    },
    // Original Scene 2 -> New Scene 5: Tracing the Threads (Analytical Trail Branch)
    {
      bg: "linear-gradient(180deg, #18212c 0%, #07090e 100%)",
      lines: [
        { speaker: "Narrator", text: "Following faint crimson snags along the moss and pine needles, you map out where the six promises lead: two toward the old slate quarry, two along the creek wall, and two deeper toward the bog edge." },
        { speaker: "Hannah", text: "Whoever—or whatever—moved them didn't scatter them randomly. Every path matches the fault line in what that person promised back in October 2020." },
        { speaker: "Lucas", text: "Oh, great. Now the trees are grading our sixth-grade character." },
        { speaker: "Devon", text: "He's not entirely wrong, {name}. Look at how quiet the ridge gets the farther you step from the oak." },
        { speaker: "{name}", text: "We stay in two tight pairs and meet back at the split rock before full dark. No lone wandering." }
      ],
      choiceId: "ilid_ch4_scene2",
      prompt: "Which pair do you take first as you follow the altered ribbon trails?",
      timed: false,
      options: [
        { id: "ilid_4_2a", flags: ["ribbon_trail_maya"], rel: { Maya: 2 }, text: "Walk with Maya toward the slate quarry where her ribbon of loyalty was pulled", trait: "Diplomatic", globalPct: 54, relDelta: 3, nextScene: 7 },
        { id: "ilid_4_2b", flags: ["ribbon_trail_caleb", "state_caleb_loyal"], rel: { Caleb: 2 }, text: "Walk with Caleb along the creek wall where his ribbon of protection was wrenched", trait: "Bold", globalPct: 46, relDelta: 3, nextScene: 8 }
      ]
    },
    // Original Scene 3 -> New Scene 6: Splitting the Search (Bold Search Branch)
    {
      bg: "linear-gradient(180deg, #1a1c28 0%, #07080d 100%)",
      lines: [
        { speaker: "Narrator", text: "Before the sun dips below the western pines, you set out along the closest ridge trail while Caleb pushes hard for speed and Lucas grumbles two paces behind." },
        { speaker: "Caleb", text: "If we move fast, we can grab two or three ribbons before the light drops." },
        { speaker: "Lucas", text: "Yeah, or we walk straight into whatever pulled them out of the tree." },
        { speaker: "Hannah", text: "Keep your voices down—the woods sound hollow tonight." },
        { speaker: "{name}", text: "Eyes open and stay within shouting distance. If a ribbon's changed, we look closely before touching it." }
      ],
      choiceId: "ilid_ch4_scene3",
      prompt: "Which trail do you push down first as dusk begins to gather?",
      timed: false,
      options: [
        { id: "ilid_4_2a", flags: ["ribbon_trail_maya"], rel: { Maya: 2 }, text: "Head toward the slate quarry with Maya to check her altered ribbon", trait: "Diplomatic", globalPct: 54, relDelta: 3, nextScene: 7 },
        { id: "ilid_4_2b", flags: ["ribbon_trail_caleb", "state_caleb_loyal"], rel: { Caleb: 2 }, text: "Push along the creek wall with Caleb to check his wrenched ribbon", trait: "Bold", globalPct: 46, relDelta: 3, nextScene: 8 }
      ]
    },
    // Original Scene 4 -> New Scene 7: Maya's Ribbon at the Slate Quarry
    {
      bg: "linear-gradient(180deg, #151c26 0%, #06080c 100%)",
      lines: [
        { speaker: "Narrator", text: "At the edge of the abandoned slate quarry, Maya's crimson ribbon hangs tied around a rusted iron survey stake—pulled taut as if straining against a heavy weight." },
        { speaker: "Maya", text: "I swore in sixth grade I'd always hold the line for my people. Lately I feel like I'm holding onto Toby with one hand and barely keeping myself from slipping with the other." },
        { speaker: "{name}", text: "You don't have to carry every weight by yourself, Maya. We're right here." },
        { speaker: "Maya", text: "I know. It's just hard to let go of that armor when everyone we care about keeps getting pulled into this." },
        { speaker: "Narrator", text: "As you untie the ribbon from the iron stake, cold frost beads across the red cloth—leaving a faint mark on your fingertips." }
      ],
      choiceId: "ilid_ch4_scene4",
      prompt: "Maya hesitates with her hand on the frost-rimed ribbon tied to the stake:",
      timed: false,
      options: [
        { id: "ilid_4_3a", flags: ["shared_maya_burden", "ribbon_maya_recovered"], rel: { Maya: 2 }, text: "Tell Maya she can lean on the group instead of carrying everything alone", trait: "Diplomatic", globalPct: 62, relDelta: 4, nextScene: 9 },
        { id: "ilid_4_3b", flags: ["urged_maya_focus", "ribbon_maya_recovered"], rel: { Maya: 1 }, text: "Remind Maya to stay sharp and keep her guard up until the ritual is done", trait: "Analytical", globalPct: 38, relDelta: 2, nextScene: 9 }
      ]
    },
    // Original Scene 5 -> New Scene 8: Caleb's Ribbon Along the Creek Wall
    {
      bg: "linear-gradient(180deg, #151b24 0%, #06080c 100%)",
      lines: [
        { speaker: "Narrator", text: "Along the mossy shale wall above Miller's Creek, Caleb's crimson ribbon is knotted tightly around a snapped sapling—its fibers stretched thin from sudden force." },
        { speaker: "Caleb", text: "My promise was simple: if something comes for us, I step in front. Problem is, stepping in front doesn't stop the fog or keep people from getting hurt." },
        { speaker: "{name}", text: "Your gut has saved us more than once, Caleb. Just don't charge in blind when there's another way." },
        { speaker: "Caleb", text: "Yeah... easy to say when you're not the one watching someone take a hit." },
        { speaker: "Narrator", text: "You slip the knot loose from the sapling, feeling a sharp static sting across your palm as the ribbon comes free." }
      ],
      choiceId: "ilid_ch4_scene5",
      prompt: "Caleb stares down at the stretched ribbon and the dark water below the shale ledge:",
      timed: false,
      options: [
        { id: "ilid_4_4a", flags: ["checked_caleb_recklessness", "ribbon_caleb_recovered"], rel: { Caleb: 2 }, text: "Push Caleb to think before throwing himself into danger first", trait: "Analytical", globalPct: 55, relDelta: 3, nextScene: 9 },
        { id: "ilid_4_4b", flags: ["backed_caleb_instinct", "ribbon_caleb_recovered"], rel: { Caleb: 1 }, text: "Back Caleb's instinct to protect the group while keeping his flare ready", trait: "Bold", globalPct: 45, relDelta: 3, nextScene: 9 }
      ]
    },
    // Original Scene 6 -> New Scene 9: Regrouping With Uneasy Clues
    {
      bg: "linear-gradient(180deg, #171b27 0%, #07080e 100%)",
      lines: [
        { speaker: "Narrator", text: "By the time you regroup near the split rock, Hannah and Devon have gathered two more altered ribbons—one knotted with dark bramble, the other scorched at the tip—while Lucas still holds his frayed strip." },
        { when: "flag:checked_hollow_ash", speaker: "Hannah", text: "What you noticed in the hollow trunk matches what we found: old ash mixed with fresh sap, like the tree is feeding on the changes." },
        { speaker: "Lucas", text: "Four ribbons back, two still missing, and the light's already turning gray. Remind me why we didn't bring backup?" },
        { speaker: "Devon", text: "Because nobody in town would believe a word of it, Lucas. Keep moving." },
        { speaker: "{name}", text: "We're not leaving the last two ribbons behind. Let's find them before night settles." }
      ],
      choiceId: "ilid_ch4_scene6",
      prompt: "With four ribbons recovered and dusk closing in, how do you push for the final two?",
      timed: false,
      options: [
        { id: "ilid_4_5a", flags: ["read_woods_signs", "ribbon_trail_hannah"], rel: { Hannah: 2 }, text: "Follow Hannah's careful reading of broken twigs and bark marks toward the final two ribbons", trait: "Analytical", globalPct: 59, relDelta: 3, nextScene: 10 },
        { id: "ilid_4_5b", flags: ["pressed_pace_dusk", "ribbon_trail_devon"], rel: { Devon: 1 }, text: "Keep a steady, disciplined pace with Devon at the rear so nobody falls behind", trait: "Diplomatic", globalPct: 41, relDelta: 3, nextScene: 10 }
      ]
    },
    // Original Scene 7 -> New Scene 10: The Final Two Ribbons
    {
      bg: "linear-gradient(180deg, #141923 0%, #06070c 100%)",
      lines: [
        { speaker: "Narrator", text: "Deep in a hollow of silver birches near the bog edge, the last two crimson ribbons hang twisted together around a split branch—one bound tight, the other loosely unraveled." },
        { speaker: "Hannah", text: "One's mine—promising I'd always find the truth behind what happened here. And the unbound one... that's the sixth promise from the circle." },
        { speaker: "Lucas", text: "Yeah. The one where I swore I wouldn't bail when things got real. Funny how that knot came loose on its own." },
        { speaker: "{name}", text: "You're still here, Lucas. That counts for something." },
        { speaker: "Narrator", text: "All six ribbons are gathered again—cold, stiff, and humming faintly as twilight settles over the ridge." }
      ],
      choiceId: "ilid_ch4_scene7",
      prompt: "All six ribbons are in hand as nightfall approaches the Hollow Oak:",
      timed: false,
      options: [
        { id: "ilid_4_6a", flags: ["eased_lucas_guard", "ribbon_lucas_recovered"], rel: { Lucas: 2 }, text: "Give Lucas space to speak honestly without mocking his doubts", trait: "Diplomatic", globalPct: 52, relDelta: 4, nextScene: 11 },
        { id: "ilid_4_6b", flags: ["kept_strict_order", "ribbon_hannah_recovered"], rel: { Hannah: 1 }, text: "Keep everyone focused on preparing the circle at the Hollow Oak", trait: "Analytical", globalPct: 48, relDelta: 2, nextScene: 11 }
      ]
    },
    // Original Scene 8 -> New Scene 11: Preparing the Altered Circle
    {
      bg: "linear-gradient(180deg, #191624 0%, #06070c 100%)",
      lines: [
        { speaker: "Narrator", text: "Back at the Hollow Oak, lantern light catches the six crimson ribbons laid out around the base of the trunk beside Evelyn's jar of consecrated ash." },
        { speaker: "Hannah", text: "Evelyn's instructions assumed the ribbons hadn't been tampered with. If each one carries a shifted promise, burning them all the exact same way might backfire." },
        { speaker: "Caleb", text: "So how do we light them—one by one, or all together?" },
        { speaker: "Devon", text: "Whatever we do, we decide before the fog rolls in." },
        { speaker: "{name}", text: "Listen to the bark. We aren't unmaking a simple dare—we're answering what each promise turned into." }
      ],
      choiceId: "ilid_ch4_scene8",
      prompt: "How do you prepare to burn the six altered ribbons in the consecrated ash?",
      timed: false,
      options: [
        { id: "ilid_4_7a", flags: ["spoke_personal_oaths", "hannah_ritual_spoke"], rel: { Maya: 1, Lucas: 1 }, text: "Have each person name what their promise means now before lighting the ash", trait: "Diplomatic", globalPct: 60, relDelta: 4, nextScene: 12 },
        { id: "ilid_4_7b", flags: ["measured_ash_ritual", "hannah_ritual_measured", "state_hannah_loyal"], rel: { Hannah: 2 }, text: "Measure the ash carefully and feed the ribbons in a controlled ring first", trait: "Analytical", globalPct: 40, relDelta: 3, nextScene: 12 }
      ]
    },
    // Original Scene 9 -> New Scene 12: The Ritual Shifts
    {
      bg: "linear-gradient(180deg, #21121d 0%, #06070c 100%)",
      lines: [
        { speaker: "Narrator", text: "As the consecrated ash catches fire inside the iron bowl, the flames flare pale silver instead of warm gold—and the six ribbons twist upward like living roots." },
        { speaker: "Maya", text: "Why is the fire cold?!" },
        { speaker: "Narrator", text: "A dry, rattling breath rustles through the dead leaves inside the oak's hollow, echoing six voices overlapping in a single rasping chorus." },
        { speaker: "Lucas", text: "That's not Evelyn's ritual! Something's hijacking the smoke!" },
        { speaker: "Devon", text: "Hold the bowl steady, {name}! Don't let the ash scatter!" },
        { speaker: "{name}", text: "Stay in the ring! Nobody steps back unless I call it!" }
      ],
      choiceId: "ilid_ch4_scene9",
      prompt: "The ritual fire turns pale silver and pulls at the circle—how do you hold it?",
      timed: true,
      options: [
        { id: "ilid_4_8a", flags: ["anchored_circle_calmly"], rel: { Devon: 2, Maya: 1 }, text: "Anchor the center of the circle and keep everyone steady through the pull", trait: "Diplomatic", globalPct: 57, relDelta: 4, nextScene: 13 },
        { id: "ilid_4_8b", flags: ["used_flare_against_rift"], rel: { Caleb: 2 }, text: "Strike a flare near the edge of the silver flame to push back the creeping chill", trait: "Bold", globalPct: 43, relDelta: 3, nextScene: 13 }
      ]
    },
    // Original Scene 10 -> New Scene 13: The Cost of the Unmaking (Devon injury)
    {
      bg: "linear-gradient(180deg, #241018 0%, #05060a 100%)",
      lines: [
        { speaker: "Narrator", text: "With a sharp, wooden crack, a root beneath the oak snaps upward—clipping Devon's shoulder as he shoves Hannah clear of a whipping branch." },
        { when: "flag:used_flare_against_rift", speaker: "Caleb", text: "The flare bought us seconds—move while the silver smoke's breaking!" },
        { speaker: "Devon", text: "Ugh—damn it... left shoulder took a hard knock. I'm fine, keep going!" },
        { speaker: "Hannah", text: "The ribbons are turning to black ash—the old oath's cracking, {name}, but it's leaving a scar in the ground!" },
        { speaker: "{name}", text: "Finish the last of the ash! Don't stop until the flame dies down!" }
      ],
      choiceId: "ilid_ch4_scene10",
      prompt: "Devon takes a hard hit to his shoulder as the ritual strains against the roots:",
      timed: true,
      options: [
        { id: "ilid_4_9a", flags: ["devon_shoulder_strain", "devon_injured", "state_devon_lost"], rel: { Devon: 2 }, text: "Let Devon pull back slightly while you steady his arm and finish the seal", trait: "Diplomatic", globalPct: 53, relDelta: 3, nextScene: 14 },
        { id: "ilid_4_9b", flags: ["pushed_through_ritual"], rel: { Hannah: 1, Caleb: 1 }, text: "Push straight through to complete the ash burn before the rift widens", trait: "Bold", globalPct: 47, relDelta: 3, nextScene: 14 }
      ]
    },
    // Original Scene 11 -> New Scene 14: When the Smoke Clears
    {
      bg: "linear-gradient(180deg, #161b26 0%, #07080e 100%)",
      lines: [
        { speaker: "Narrator", text: "Slowly, the silver fire sinks into cold gray ash. The snapping roots settle back into the earth, leaving a faint, scorched ring around the Hollow Oak." },
        { speaker: "Lucas", text: "Did it work? Is the oath broken?" },
        { speaker: "Hannah", text: "Half-broken. The six ribbons burned, but the mark under the roots didn't close—it shifted." },
        { speaker: "Maya", text: "Like the woods didn't reject the ritual... they rewrote the terms." },
        { speaker: "{name}", text: "Then we didn't end it. We just changed the ground rules." }
      ],
      choiceId: "ilid_ch4_scene11",
      prompt: "The ribbons are ash, yet the mark beneath the Hollow Oak remains active:",
      timed: false,
      options: [
        { id: "ilid_4_10a", flags: ["noted_rewritten_terms"], rel: { Hannah: 1 }, text: "Examine the scorched ring carefully to see how the pattern changed", trait: "Analytical", globalPct: 58, relDelta: 3, nextScene: 15 },
        { id: "ilid_4_10b", flags: ["checked_everyone_after_ritual"], rel: { Maya: 1, Devon: 1 }, text: "Check on everyone's breathing and injuries before moving a step", trait: "Diplomatic", globalPct: 42, relDelta: 3, nextScene: 15 }
      ]
    },
    // Original Scene 12 -> New Scene 15: Toby's Call From Town
    {
      bg: "linear-gradient(180deg, #141c28 0%, #07090e 100%)",
      lines: [
        { speaker: "Narrator", text: "As you head back toward the ridge trail, your phone buzzes with an incoming call from Maya's house—it's Toby, his voice sharp and wide awake rather than panicked." },
        { speaker: "Toby", text: "{name}, listen—I've been going through the town folders on the desk while you were out. Arthur Vance wasn't just at the Sheriff's Station for nothing." },
        { speaker: "Maya", text: "Toby? Why are you awake reading county files?" },
        { speaker: "Toby", text: "Because my ankle hurts too much to sleep, and I noticed something weird on the old parcel map—the 1978 timber boundary lines up with Vance's annex files." },
        { speaker: "{name}", text: "Hold onto that, Toby. Don't go anywhere by yourself—we're heading back down now." }
      ],
      choiceId: "ilid_ch4_scene12",
      prompt: "Toby spotted a link between Arthur Vance's annex files and the 1978 timber boundary:",
      timed: false,
      options: [
        { id: "ilid_4_11a", flags: ["toby_trusted_lead"], rel: { Toby: 2 }, text: "Thank Toby and tell him to keep notes ready for when you get back", trait: "Diplomatic", globalPct: 66, relDelta: 4, nextScene: 16 },
        { id: "ilid_4_11b", flags: ["toby_cautious_check"], rel: { Toby: 1, Devon: 1 }, text: "Tell Toby to lock the doors and wait until the whole group arrives", trait: "Analytical", globalPct: 34, relDelta: 2, nextScene: 16 }
      ]
    },
    // Original Scene 13 -> New Scene 16: Descending Into the Mist
    {
      bg: "linear-gradient(180deg, #121722 0%, #06070c 100%)",
      lines: [
        { speaker: "Narrator", text: "Night settles fully over the timberline as you hike down toward the trucks, lanterns swaying through patches of low mist." },
        { speaker: "Caleb", text: "We walked up here thinking burning the ribbons would put a lid on everything. Instead we're walking down with more questions." },
        { speaker: "Lucas", text: "Yeah. Turns out the woods don't care much about our sixth-grade rules." },
        { speaker: "{name}", text: "Then we stop guessing and start checking the paper trail." }
      ],
      choiceId: "ilid_ch4_scene13",
      prompt: "Heading back toward the trucks in the dark, how do you set the tone for the group?",
      timed: false,
      options: [
        { id: "ilid_4_12a", rel: { Caleb: 1, Lucas: 1 }, text: "Own the fact that the ritual didn't finish the job and keep everyone together", trait: "Diplomatic", globalPct: 55, relDelta: 3, nextScene: 17 },
        { id: "ilid_4_12b", rel: { Hannah: 1 }, text: "Focus on what the altered ribbons revealed about each person's promise", trait: "Analytical", globalPct: 45, relDelta: 3, nextScene: 17 }
      ]
    },
    // Original Scene 14 -> New Scene 17: Chapter 4 Finale — Roots of the Oath
    {
      bg: "linear-gradient(180deg, #171e2e 0%, #080a10 100%)",
      lines: [
        { speaker: "Narrator", text: "Back at the edge of the ridge, the lights of Hollowbrook glow faintly through the trees—closer than they looked at dusk, yet harder to read than before." },
        { when: "rel:Maya>=16", speaker: "Maya", text: "Whatever's in those annex files, {name}, we're facing it together." },
        { when: "rel:Caleb>=20", speaker: "Caleb", text: "Next time we swing, we'll know what we're swinging at." },
        { when: "rel:Devon>=11", speaker: "Devon", text: "Shoulder's stiff, {name}, not broken. I've got the wheel." },
        { when: "rel:Hannah>=13", speaker: "Hannah", text: "The ribbons showed how the pact twists around us. Now we find out who pulled the strings in 1978." },
        { when: "rel:Lucas>=9", speaker: "Lucas", text: "Fine. Let's go see what Arthur Vance is hiding." },
        { when: "rel:Toby>=7", speaker: "Toby", text: "I've got the map spread out on the table, {name}. Hurry back." },
        { speaker: "{name}", text: "We recovered the relic, but the woods changed the terms. Tomorrow we dig into Arthur Vance's ledger." },
        { speaker: "Narrator", text: "The six ribbons have turned to ash, yet the promises tied to them now pull deeper into Hollowbrook's past—setting the stage for Chapter 5." }
      ],
      choiceId: "ilid_ch4_scene14",
      prompt: "The ritual at the Hollow Oak altered the stakes and pointed toward Arthur Vance's records:",
      timed: false,
      options: [
        { id: "ilid_4_13a", flags: ["ch4_outcome_A"], rel: { Hannah: 1, Toby: 1 }, text: "Head back to town to examine Toby's map notes and track Arthur Vance's records", trait: "Analytical", globalPct: 60, relDelta: 4, endingTitle: "Roots of the Oath", endingType: "Chapter 4 Complete", endingDesc: "You discovered that the six moved ribbons mirrored personal promises, survived the altered ash ritual, and set out to trace Arthur Vance's records." },
        { id: "ilid_4_13b", flags: ["ch4_outcome_B"], rel: { Maya: 1, Caleb: 1 }, text: "Return to the group in town with your guard up and every promise accounted for", trait: "Diplomatic", globalPct: 40, relDelta: 4, endingTitle: "Tangled Threads", endingType: "Chapter 4 Complete", endingDesc: "You recovered all six altered ribbons, steadied the group through the shifting ritual, and carried your hard-won unity into the next stage." }
      ]
    }
  ]
};
