window.ILID_CHAPTER_3 = {
  id: "ilid_ch3",
  number: 3,
  title: "Chapter 3: Lanterns in the Fog",
  summary: "Armed with Evelyn Thorne's ash-tuned brass compass, your group infiltrates the Hollowbrook Sheriff's Station to recover the stolen 1978 antler-marrow relic before the Pale Whisperer closes in.",
  recap: "Previously on It Lives in Darkness: After rescuing Toby from Blackwater Sawmill and surviving an attack on Evelyn Thorne's stilted cabin in Briar Bog, you learned that someone forced open Evelyn's iron strongbox three days ago and stole the 1978 antler-marrow relic—waking the Pale Whisperer two years before the fiftieth anniversary of its binding. Evelyn's ash-tuned brass compass responds to the cold resonance of the marrow, pointing north-northeast straight into downtown Hollowbrook: the Hollowbrook Sheriff's Station evidence vault.",
  entryScenes: { A: 0, B: 1, C: 2 },
  scenes: [
    // Entry Scenes (0, 1, 2)
    {
      choiceId: "ilid_ch3_entry_A",
      prompt: "You led the convoy to Briar Bog united. The path forward is clear.",
      timed: false,
      options: [
        { id: "ilid_ch3_entry_A1", flags: ["ch2_outcome_A"], text: "Continue.", nextScene: 3 }
      ]
    },
    {
      choiceId: "ilid_ch3_entry_B",
      prompt: "You survived the night, but the group is tense.",
      timed: false,
      options: [
        { id: "ilid_ch3_entry_B1", flags: ["ch2_outcome_B"], text: "Continue.", nextScene: 3 }
      ]
    },
    {
      choiceId: "ilid_ch3_entry_C",
      prompt: "You press on toward the bog, the weight of your losses heavy.",
      timed: false,
      options: [
        { id: "ilid_ch3_entry_C1", flags: ["ch2_outcome_C"], text: "Continue.", nextScene: 3 }
      ]
    },
    // Original Scene 0 -> New Scene 3: Returning From Briar Bog
    {
      bg: "linear-gradient(180deg, #161e2b 0%, #080a0f 100%)",
      lines: [
        { speaker: "Narrator", text: "Pale morning sunlight filters through the pine canopy as your group hikes back along the raised timber ridge out of Briar Bog, the damp marsh mist finally burning off the reeds behind you." },
        { when: "flag:told_toby_truth", speaker: "Toby", text: "You told me everything on the drive back, {name}. I'd rather know than be handled." },
        { when: "flag:comforted_maya", speaker: "Maya", text: "You stayed with me that night, {name}. I haven't forgotten it." },
        { speaker: "Devon", text: "Easy on the slick boards, Toby. Keep your weight on my shoulder until we hit the gravel shoulder." },
        { speaker: "Toby", text: "The splint's holding fine. Honestly, I'm just glad we're walking away from that bog in daylight." },
        { speaker: "{name}", text: "Don't celebrate yet. Look at the needle inside Evelyn's ash-tuned brass compass—it hasn't wavered a single millimeter since we left her porch." },
        { speaker: "Hannah", text: "Twenty-four degrees north-northeast. Straight past County Road 9 and dead-center on the Hollowbrook Sheriff's Station." },
        { speaker: "Lucas", text: "Okay, let's actually think about this before we drive into town. We're six seventeen-year-olds and a fourteen-year-old on a walking staff talking about breaking into a police evidence vault." },
        { speaker: "Caleb", text: "Nobody said anything about kicking down the front doors at noon, Lucas. We need a real plan." },
        { speaker: "Maya", text: "Wait... why would the stolen antler-marrow even be in the Sheriff's Station? Deputy Miller looked annoyed when he came to my porch at dawn, not like some occult mastermind." },
        { speaker: "{name}", text: "Because whoever took it from Evelyn's strongbox in those waffle-tread work boots might not be Deputy Miller—or the sheriff's vault was just the safest place in town to lock something away." },
        { speaker: "Narrator", text: "Reaching high ground above the flooded causeway, both Caleb's pickup and Devon's Bronco sit untouched in the morning sun, ready for the drive back to Main Street." }
      ],
      choiceId: "ilid_ch3_scene0",
      prompt: "You're heading back into downtown Hollowbrook to watch the Sheriff's Station from Miller's Diner. How do you approach town?",
      timed: false,
      options: [
        { id: "ilid_3_0a", flags: ["back_roads"], rel: { Caleb: 1 }, text: "Take the back logging roads into town so nobody spots two mud-caked trucks coming out of Briar Bog", trait: "Analytical", globalPct: 61, relDelta: 3, nextScene: 4 },
        { id: "ilid_3_0b", remember: "Toby", flags: ["bought_wraps"], rel: { Toby: 2 }, recap: "You stopped at the pharmacy for compression wraps for Toby's ankle.", text: "Stop briefly at the Main Street pharmacy on the way to grab fresh compression wraps for Toby's ankle", trait: "Diplomatic", globalPct: 39, relDelta: 3, nextScene: 5 }
      ]
    },
    // Original Scene 1 -> New Scene 4: Stakeout Across From the Station (Back-Road Approach)
    {
      bg: "linear-gradient(180deg, #1b2230 0%, #090c12 100%)",
      lines: [
        { speaker: "Narrator", text: "Slipping into town via the old cedar mill backroads, your trucks park cleanly behind Miller's Diner without passing a single patrol cruiser on Main Street." },
        { speaker: "Caleb", text: "Good call taking the back route, {name}. Nobody in town even saw us come down from the north ridge." },
        { speaker: "Narrator", text: "Inside Miller's Diner, plywood covers the shattered front plate-glass window while old man Henderson grumbles behind the counter about \"vandals and storm wind.\"" },
        { speaker: "Devon", text: "Corner booth gives us a clear line of sight straight across Main Street to the Sheriff's Station steps." },
        { speaker: "Hannah", text: "My uncle installed the fire-alarm panel at the Sheriff's Station two summers ago. The evidence vault isn't on the main floor—it's down in the concrete basement next to the boiler room." },
        { speaker: "Lucas", text: "And how are we supposed to get down there without walking past the dispatch desk?" },
        { speaker: "Toby", text: "Hold on... look who's walking out the side door of the Sheriff's Station right now." },
        { speaker: "Narrator", text: "Across the street, a tall man in a county forestry jacket and heavy waffle-tread work boots steps down the concrete stairs—carrying a dented steel crowbar toward a white municipal utility truck." },
        { speaker: "{name}", text: "Look at his boots, Caleb. Same deep lugged waffle sole Toby spotted at milepost four." },
        { speaker: "Maya", text: "That's Arthur Vance—the county land assessor. His office is in the town hall annex." }
      ],
      choiceId: "ilid_ch3_scene1",
      prompt: "Arthur Vance, the county land assessor, just exited the Sheriff's Station wearing the exact boot tread from Briar Bog:",
      timed: false,
      options: [
        { id: "ilid_3_1a", flags: ["watched_compass_needle"], rel: { Lucas: 1 }, text: "Watch where Vance drives and verify whether Evelyn's ash-tuned brass compass shifts as his truck passes", trait: "Analytical", globalPct: 64, relDelta: 3, nextScene: 6 },
        { id: "ilid_3_1b", flags: ["memorized_plate"], rel: { Devon: 1 }, text: "Memorize his truck's county plate number and note the fresh bog mud caked on his rear tires", trait: "Bold", globalPct: 36, relDelta: 2, nextScene: 7 }
      ]
    },
    // Original Scene 2 -> New Scene 5: Stakeout Across From the Station (Pharmacy Stop Approach)
    {
      bg: "linear-gradient(180deg, #1b2230 0%, #090c12 100%)",
      lines: [
        { speaker: "Narrator", text: "After a five-minute stop at the corner pharmacy for fresh elastic wraps and an instant cold pack, your group settles into the corner booth of Miller's Diner while old man Henderson grumbles behind the counter about the broken front glass." },
        { speaker: "Toby", text: "Thanks for grabbing those fresh wraps, {name}. My ankle already feels twice as steady as it did in the bog." },
        { speaker: "Maya", text: "Seriously, {name}—half of us were so focused on the compass we forgot Toby was still hobbling on wet bandages." },
        { speaker: "Devon", text: "Corner booth gives us a clear line of sight straight across Main Street to the Sheriff's Station steps." },
        { speaker: "Hannah", text: "My uncle installed the fire-alarm panel at the Sheriff's Station two summers ago. The evidence vault isn't on the main floor—it's down in the concrete basement next to the boiler room." },
        { speaker: "Lucas", text: "And how are we supposed to get down there without walking past the dispatch desk?" },
        { speaker: "Toby", text: "Hold on... look who's walking out the side door of the Sheriff's Station right now." },
        { speaker: "Narrator", text: "Across the street, a tall man in a county forestry jacket and heavy waffle-tread work boots steps down the concrete stairs—carrying a dented steel crowbar toward a white municipal utility truck." },
        { speaker: "{name}", text: "Look at his boots, Caleb. Same deep lugged waffle sole Toby spotted at milepost four." },
        { speaker: "Maya", text: "That's Arthur Vance—the county land assessor. His office is in the town hall annex." }
      ],
      choiceId: "ilid_ch3_scene2",
      prompt: "Arthur Vance, the county land assessor, just exited the Sheriff's Station wearing the exact boot tread from Briar Bog:",
      timed: false,
      options: [
        { id: "ilid_3_1a", flags: ["watched_compass_needle"], rel: { Lucas: 1 }, text: "Watch where Vance drives and verify whether Evelyn's ash-tuned brass compass shifts as his truck passes", trait: "Analytical", globalPct: 64, relDelta: 3, nextScene: 6 },
        { id: "ilid_3_1b", flags: ["memorized_plate"], rel: { Devon: 1 }, text: "Memorize his truck's county plate number and note the fresh bog mud caked on his rear tires", trait: "Bold", globalPct: 36, relDelta: 2, nextScene: 7 }
      ]
    },
    // Original Scene 3 -> New Scene 6: Testing the Compass Needle (Compass Observation Branch)
    {
      bg: "linear-gradient(180deg, #181f2c 0%, #080b10 100%)",
      lines: [
        { speaker: "Narrator", text: "As Arthur Vance's white utility truck rumbles past the diner window toward the highway, all seven of you lean over Evelyn's ash-tuned brass compass resting on the Formica table." },
        { speaker: "Lucas", text: "The needle didn't budge! It's still locked onto the cold resonance inside the Sheriff's Station basement!" },
        { speaker: "{name}", text: "Vance was at Evelyn's cabin. Now he's leaving the Sheriff's Station—and the compass points straight back inside. Whatever happened, he's connected to this." },
        { speaker: "Hannah", text: "Think about the county timber lease map we saw in the library basement. Briar Bog and Blackwater Marsh sit right on top of the proposed state highway bypass." },
        { speaker: "Caleb", text: "Good thing you checked the needle instead of chasing his truck—we would've wasted all afternoon following an empty cab." },
        { speaker: "Devon", text: "If Vance was surveying boundary stakes out in Briar Bog three days ago, he could have found Evelyn's strongbox—or turned something over to the sheriff's office." },
        { speaker: "Maya", text: "We won't know who took it or why until we see the evidence log inside that vault." },
        { speaker: "Toby", text: "Which means we have to get down into that basement after shift change and pull the relic out before sundown." },
        { speaker: "{name}", text: "Agreed. No confronting Vance in broad daylight, and no tipping off the sheriff's office." },
        { speaker: "Narrator", text: "Across the street, the afternoon sky already begins to bruise into heavy slate-gray storm clouds." }
      ],
      choiceId: "ilid_ch3_scene3",
      prompt: "You have a solid lead pointing into the Sheriff's Station basement. How do you prepare the infiltration?",
      timed: false,
      options: [
        { id: "ilid_3_2a", flags: ["hannah_sketch"], rel: { Hannah: 2 }, text: "Have Hannah sketch the basement layout from her uncle's inspection while Caleb scouts the rear alley", trait: "Analytical", globalPct: 58, relDelta: 3, nextScene: 8 },
        { id: "ilid_3_2b", flags: ["timed_shift_change"], rel: { Maya: 1 }, text: "Time the entry for the 6:00 PM shift change when only one night dispatcher remains on duty", trait: "Diplomatic", globalPct: 42, relDelta: 3, nextScene: 8 }
      ]
    },
    // Original Scene 4 -> New Scene 7: Testing the Compass Needle (License Plate & Tire Mud Branch)
    {
      bg: "linear-gradient(180deg, #181f2c 0%, #080b10 100%)",
      lines: [
        { speaker: "Narrator", text: "As Arthur Vance's white utility truck rumbles past the diner window, you jot down his municipal plate number—#418-CO—while watching Evelyn's ash-tuned brass compass remain locked on the Sheriff's Station." },
        { speaker: "Caleb", text: "Smart move logging that plate number, {name}. And look at his wheel wells—that's black Briar Bog peat dried onto the fenders." },
        { speaker: "{name}", text: "Vance was at Evelyn's cabin. Now he's leaving the Sheriff's Station—and the compass points straight back inside. Whatever happened, he's connected to this." },
        { speaker: "Hannah", text: "Think about the county timber lease map we saw in the library basement. Briar Bog and Blackwater Marsh sit right on top of the proposed state highway bypass." },
        { speaker: "Lucas", text: "And the compass needle didn't move an inch when he drove past, so whatever he brought out of the bog is still inside that basement." },
        { speaker: "Devon", text: "If Vance was surveying boundary stakes out in Briar Bog three days ago, he could have found Evelyn's strongbox—or turned something over to the sheriff's office." },
        { speaker: "Maya", text: "We won't know who took it or why until we see the evidence log inside that vault." },
        { speaker: "Toby", text: "Which means we have to get down into that basement after shift change and pull the relic out before sundown." },
        { speaker: "{name}", text: "Agreed. No confronting Vance in broad daylight, and no tipping off the sheriff's office." },
        { speaker: "Narrator", text: "Across the street, the afternoon sky already begins to bruise into heavy slate-gray storm clouds." }
      ],
      choiceId: "ilid_ch3_scene4",
      prompt: "You have a solid lead pointing into the Sheriff's Station basement. How do you prepare the infiltration?",
      timed: false,
      options: [
        { id: "ilid_3_2a", flags: ["hannah_sketch"], rel: { Hannah: 2 }, text: "Have Hannah sketch the basement layout from her uncle's inspection while Caleb scouts the rear alley", trait: "Analytical", globalPct: 58, relDelta: 3, nextScene: 8 },
        { id: "ilid_3_2b", flags: ["timed_shift_change"], rel: { Maya: 1 }, text: "Time the entry for the 6:00 PM shift change when only one night dispatcher remains on duty", trait: "Diplomatic", globalPct: 42, relDelta: 3, nextScene: 8 }
      ]
    },
    // Original Scene 5 -> New Scene 8: Blueprints & Roles
    {
      bg: "linear-gradient(180deg, #151b26 0%, #07090e 100%)",
      lines: [
        { speaker: "Narrator", text: "Using the back of a paper placemat, Hannah draws out the layout of the Hollowbrook Sheriff's Station basement from her uncle's 2024 fire-alarm inspection." },
        { when: "flag:stole_ledger", speaker: "Hannah", text: "You still have the ledger you took from the sawmill, don't you, {name}? Evelyn will want it back." },
        { when: "flag:confronted_lucas", speaker: "Lucas", text: "Still not over you calling me out at the diner. But I'm in." },
        { speaker: "Hannah", text: "There's a steel service-access hatch behind the dumpster in Cedar Alley that opens onto a concrete stairwell leading straight down to the boiler room—no cameras inside the stairs." },
        { speaker: "Devon", text: "Once you're in the boiler room, the evidence room door is ten feet down the concrete corridor." },
        { speaker: "Caleb", text: "I'll pack my lock-shim kit, a pair of magnesium flares, and the high-lumen UV spotlight—Evelyn warned us those hollow white eyes recoil hard from high-spectrum light." },
        { speaker: "Hannah", text: "Two years ago the evidence door ran off the basement breaker panel in the boiler room, though my uncle mentioned the county was planning a security upgrade." },
        { speaker: "Lucas", text: "Then I'll bring a pocket screwdriver and test leads just in case they added an alarm relay." },
        { speaker: "{name}", text: "Here's the split: Caleb, Hannah, Lucas, and I descend the stairwell into the basement. Devon guards the alley service hatch so nobody traps us underground." },
        { speaker: "Devon", text: "Works for me. If anyone steps into Cedar Alley, you'll hear two taps on the steel hatch." },
        { speaker: "Toby", text: "I can't navigate steep concrete stairs with this splint, so I'll run lookout from Devon's Bronco with the two-way radio." },
        { speaker: "Maya", text: "And I'll stay behind the wheel of the Bronco with Toby—engine warm, headlights dark until you clear the alley." }
      ],
      choiceId: "ilid_ch3_scene5",
      prompt: "Your roles are locked in—four in the basement, Devon on the hatch, Maya and Toby in the Bronco:",
      timed: false,
      options: [
        { id: "ilid_3_3a", rel: { Caleb: 1 }, text: "Run a quick radio check and review the fallback signal before dusk hits Main Street", trait: "Analytical", globalPct: 55, relDelta: 3, nextScene: 9 },
        { id: "ilid_3_3b", flags: ["packed_uv_kit"], rel: { Devon: 1 }, text: "Pack the insulated duffel bag, red-filtered flashlights, and UV spotlight for fast extraction", trait: "Bold", globalPct: 45, relDelta: 3, nextScene: 9 }
      ]
    },
    // Original Scene 6 -> New Scene 9: Dusk Falls Over Hollowbrook (Cedar Alley - Hatch Duty state logic)
    {
      bg: "linear-gradient(180deg, #131622 0%, #06080c 100%)",
      lines: [
        { speaker: "Narrator", text: "At 5:50 PM, thick autumn dusk settles prematurely over Hollowbrook, streetlights flickering on through a fine, cold drizzle." },
        { when: "flag:caleb_confided", speaker: "Caleb", text: "Stay close, {name}. After the Hollow Oak, I trust you to watch my back down here." },
        { when: "flag:hauled_lucas", speaker: "Lucas", text: "You hauled me out of that marsh. Down here, I've got your back." },
        { speaker: "Narrator", text: "Parked half a block down Cedar Alley behind the Sheriff's Station, Maya cuts the Bronco's headlights while Toby tunes the handheld walkie-talkie." },
        { speaker: "Toby", text: "Radio check. Whisper twice if a cruiser turns onto Main Street." },
        { speaker: "{name}", text: "Loud and clear, Toby. Keep the doors locked and stay off the main road." },
        { speaker: "Maya", text: "Be fast, {name}. Look toward the north end of Main Street—mist is already pooling around the bridge." },
        { speaker: "Narrator", text: "Slipping silently along the wet brick wall behind the station, you, Caleb, Hannah, and Lucas reach the rusted steel service-access hatch beside the dumpsters while Devon takes up watch at the alley corner." },
        { speaker: "Caleb", text: "Padlock's just a cheap brass master lock. Give me ten seconds with the shim." },
        { speaker: "Narrator", text: "With a soft metallic click, the shackle pops free. Devon holds position beside the brick corner to guard the hatch while you, Caleb, Hannah, and Lucas slip down the concrete stairs." },
        { speaker: "Hannah", text: "Watch your footing on the bottom step—the boiler room floor is damp." },
        { speaker: "{name}", text: "Red-filtered flashlights on. Single file, no talking once we reach the corridor." }
      ],
      choiceId: "ilid_ch3_scene6",
      prompt: "You, Caleb, Hannah, and Lucas reach the bottom of the concrete stairwell:",
      timed: false,
      options: [
        { id: "ilid_3_4a", rel: { Caleb: 1 }, text: "Step quietly into the boiler room first to verify the corridor to the evidence door is clear", trait: "Bold", globalPct: 58, relDelta: 3, nextScene: 10 },
        { id: "ilid_3_4b", rel: { Hannah: 1 }, text: "Pause at the stairwell threshold to listen for footsteps from the dispatch floor overhead", trait: "Analytical", globalPct: 42, relDelta: 3, nextScene: 10 },
      ]
    },
    // Original Scene 7 -> New Scene 10: Inside the Sheriff's Basement
    {
      bg: "linear-gradient(180deg, #11151e 0%, #05070a 100%)",
      lines: [
        { speaker: "Narrator", text: "Down in the low-ceilinged basement, the rhythmic hiss of the old oil furnace masks the soft tread of your sneakers across the concrete floor." },
        { when: "flag:memorized_plate", speaker: "Hannah", text: "The plate you memorized matches the county vehicle log taped to this desk. It's Vance." },
        { speaker: "Hannah", text: "Wait—look at the evidence door down the corridor. They upgraded the lock to an electronic keypad." },
        { speaker: "Lucas", text: "There's an old service connection right below the housing. If Hannah's uncle was right about the original wiring, I might be able to interrupt the lock's backup signal." },
        { speaker: "Hannah", text: "Might?" },
        { speaker: "Caleb", text: "Fantastic. Love that word." },
        { speaker: "Narrator", text: "A tiny spark flashes beneath Lucas's screwdriver. The keypad goes dark. For one terrible second, nothing happens." },
        { speaker: "Narrator", text: "Then—with a muted, heavy thud—the magnetic lock clicks open." },
        { speaker: "Caleb", text: "Mag-lock's released. Nice work, Lucas. We're in—move!" },
        { speaker: "{name}", text: "Stay sharp—we don't know if that trip logged anything upstairs. Sweep the shelves fast." },
        { speaker: "Narrator", text: "You ease the heavy steel door inward, stepping into the cold, windowless evidence vault." }
      ],
      choiceId: "ilid_ch3_scene7",
      prompt: "Bypassing the upgraded keypad worked, and the evidence vault door swings open:",
      timed: false,
      options: [
        { id: "ilid_3_5a", flags: ["followed_compass"], rel: { Evelyn: 1 }, text: "Follow Evelyn's ash-tuned brass compass directly to the shelf holding the stolen relic", trait: "Analytical", globalPct: 63, relDelta: 3, nextScene: 11 },
        { id: "ilid_3_5b", flags: ["checked_clipboard"], rel: { Lucas: 1 }, text: "Have Lucas check the intake clipboard on the desk while you sweep the metal shelves", trait: "Bold", globalPct: 37, relDelta: 3, nextScene: 11 }
      ]
    },
    // Original Scene 8 -> New Scene 11: The Evidence Locker (Caleb's Knife - state_caleb_loyal)
    {
      bg: "linear-gradient(180deg, #171622 0%, #06070b 100%)",
      lines: [
        { speaker: "Narrator", text: "Inside the windowless evidence vault, rows of cardboard bankers' boxes and clear plastic evidence bags sit stacked on steel shelving." },
        { when: "flag:exposed_deputy", speaker: "Lucas", text: "Miller is the one who lied about the Friday bus. Of course he's upstairs." },
        { speaker: "Narrator", text: "Following the steady pull of Evelyn's ash-tuned brass compass, you stop at a bottom locker tagged: \"COUNTY LAND DISPUTE — CASE #26-104 — CONFISCATED BY A. VANCE.\"" },
        { speaker: "{name}", text: "There it is. Vance brought the relic here himself. He's the connection between Evelyn's cabin and the Sheriff's Station." },
        { speaker: "Lucas", text: "Look at the intake notes underneath: Deputy Miller logged it at midnight, wrote \"DO NOT OPEN — HOLD FOR STATE ARCHAEOLOGY,\" and flagged the Timberline ridge as restricted." },
        { speaker: "Hannah", text: "Maybe that's why Miller lied about Toby's bus ticket. He knew something had been recovered from Briar Bog and wanted everyone away from the area until the state investigators arrived Monday." },
        { speaker: "{name}", text: "Whatever he knew, he was clearly trying to keep people away. But he clearly underestimated what was out there." },
        { speaker: "Caleb", text: "Inside that bag is the lead-lined tin wrapped in rusted iron wire—and inside that, the 1978 antler-marrow." },
        { speaker: "Narrator", text: "The moment your fingers close around the ice-cold lead tin, every flashlight in the vault flickers violently—and the walkie-talkie on Caleb's belt crackles to life." },
        { speaker: "Toby", text: "{name}! Come in! Fog just swallowed the end of Cedar Alley—and Deputy Miller's cruiser just pulled up out front!" },
        { speaker: "Maya", text: "Guys, hurry! Something huge just dropped onto the roof of the town hall across the street!" }
      ],
      choiceId: "ilid_ch3_scene8",
      prompt: "You have the 1978 antler-marrow relic, Deputy Miller is upstairs, and the Pale Whisperer is outside in the alley!",
      timed: true,
      options: [
        { id: "ilid_3_6a", flags: ["packed_lead_tin", "state_caleb_loyal"], rel: { Evelyn: 1 }, text: "Pack the lead tin inside your insulated duffel bag and pull the vault door shut behind you", trait: "Analytical", globalPct: 61, relDelta: 3, nextScene: 12 },
        { id: "ilid_3_6b", flags: ["grabbed_relic_fast"], rel: { Caleb: 1 }, text: "Grab the relic and sprint straight back to the boiler room before Miller checks the stairs", trait: "Bold", globalPct: 39, relDelta: 3, nextScene: 12 }
      ]
    },
    // Original Scene 9 -> New Scene 12: Footsteps on the Basement Stairs
    {
      bg: "linear-gradient(180deg, #1b1218 0%, #050609 100%)",
      lines: [
        { speaker: "Narrator", text: "Slipping out of the evidence corridor back into the boiler room, you hear the heavy interior stairwell door click open at the top of the steps." },
        { speaker: "Narrator", text: "A bright Maglite beam sweeps down the concrete stairwell as Deputy Miller's boots thud onto the upper landing." },
        { speaker: "Narrator", text: "\"Dispatch? Evidence corridor keypad just went offline. Checking the basement now.\"" },
        { speaker: "Caleb", text: "Behind the oil furnace—kill your flashlights!" },
        { speaker: "Narrator", text: "All four of you press flat into the narrow shadow behind the cylindrical oil tank just as Deputy Miller steps down into the boiler room." },
        { speaker: "Narrator", text: "Before Miller reaches the corridor, a deafening screech of tearing sheet-metal echoes from Main Street outside—followed by the blare of car alarms up and down the block." },
        { speaker: "Narrator", text: "Deputy Miller freezes, his radio erupting with frantic static from the front desk: \"Miller, get up here! Something just smashed the streetlamps by the bridge!\"" },
        { speaker: "Narrator", text: "Without even checking the evidence door, Deputy Miller pivots and sprints back up the interior stairs, slamming the fire door behind him." },
        { speaker: "Hannah", text: "That's our window! Up the service stairwell to Devon—now!" },
        { speaker: "{name}", text: "Stay tight together! We're running straight for the Bronco!" }
      ],
      choiceId: "ilid_ch3_scene9",
      prompt: "Deputy Miller just ran upstairs, and Devon taps twice on the service hatch from the alley:",
      timed: false,
      options: [
        { id: "ilid_3_7a", rel: { Caleb: 1 }, text: "Have Caleb crack one of his magnesium flares before pushing open the steel service hatch into the fog", trait: "Bold", globalPct: 59, relDelta: 3, nextScene: 13 },
        { id: "ilid_3_7b", flags: ["signaled_devon"], rel: { Devon: 1 }, text: "Signal Devon through the hatch gap first to verify the path to the Bronco is clear", trait: "Analytical", globalPct: 41, relDelta: 3, nextScene: 13 }
      ]
    },
    // Original Scene 10 -> New Scene 13: Ambush in Cedar Alley
    {
      bg: "linear-gradient(180deg, #220e14 0%, #050609 100%)",
      lines: [
        { speaker: "Narrator", text: "Joining Devon outside the steel service hatch, all five of you sprint down Cedar Alley—straight into a wall of swirling, ice-cold silver fog." },
        { when: "flag:flared_whisperer", speaker: "Caleb", text: "It already burned once from your flare, {name}. It remembers." },
        { speaker: "Narrator", text: "Thirty feet down the brick alley, Devon's Bronco idles with its rear passenger door thrown wide open, Maya flashing the high-beams twice to guide you through the mist." },
        { speaker: "Maya", text: "Over here! Run!" },
        { speaker: "Narrator", text: "Halfway to the truck, a towering silhouette drops silently from the brick fire escape above the dumpster—blocking the narrow gap between the walls." },
        { speaker: "Narrator", text: "Crooked bone antlers scrape against the overhead power lines as the Pale Whisperer turns its hollow white eyes directly toward the duffel bag slung across your chest." },
        { speaker: "Lucas", text: "It smells the relic inside the bag!" },
        { speaker: "Caleb", text: "Get around it on the left—I've got the flare!" },
        { speaker: "Narrator", text: "Blinding crimson-white magnesium fire illuminates the wet brick walls, forcing the creature back half a step with a hollow, timber-splintering shriek." },
        { speaker: "Toby", text: "Jump in! Maya's got her foot on the gas!" },
        { speaker: "{name}", text: "Everyone in the Bronco—GO!" }
      ],
      choiceId: "ilid_ch3_scene10",
      prompt: "The Pale Whisperer lunges through the dissipating flare smoke as your group dives for the Bronco!",
      timed: true,
      options: [
        { id: "ilid_3_8a", flags: ["slammed_door"], rel: { Maya: 1 }, recap: "You slammed the steel door on the Pale Whisperer while Maya floored the Bronco.", text: "Slam the heavy steel door shut and brace against the frame as Maya floors the accelerator", trait: "Bold", globalPct: 62, relDelta: 3, nextScene: 14 },
        { id: "ilid_3_8b", flags: ["uv_blinded_whisperer"], rel: { Maya: 1 }, recap: "You blasted the UV spotlight into the Pale Whisperer's eyes and blinded it.", text: "💎 Blast the high-lumen UV spotlight into its hollow white eyes to blind it completely (12 Gems)", gemCost: 12, globalPct: 38, relDelta: 4, nextScene: 15 }
      ]
    },
    // Original Scene 11 -> New Scene 14: Narrow Escape From Cedar Alley (Standard Route)
    {
      bg: "linear-gradient(180deg, #101724 0%, #06080c 100%)",
      lines: [
        { speaker: "Narrator", text: "Tires scream against wet asphalt as Maya fishtails Devon's Bronco out of Cedar Alley onto County Road 9, blackened claws screeching across the rear bumper by fractions of an inch." },
        { speaker: "Devon", text: "That was way too close—it nearly hooked the tailgate! Keep it pinned, Maya, County Road 9 is clear all the way to the bog turnoff!" },
        { speaker: "Maya", text: "Is everyone inside?! Count off!" },
        { speaker: "Caleb", text: "All seven of us! Nobody left behind!" },
        { speaker: "Toby", text: "Look in the side mirror—it's bounding across the rooftops parallel to the road!" },
        { speaker: "Narrator", text: "Through the rain-streaked glass, a gaunt, crimson-draped shadow leaps effortlessly from pine to pine along the ridge above the highway, keeping pace with the speeding truck." },
        { speaker: "Hannah", text: "It knows we're taking the marrow back to Evelyn Thorne to seal it again!" },
        { speaker: "Lucas", text: "Once we park at the flooded causeway, we stay together on the ridge path—nobody gets left behind at the truck." },
        { speaker: "{name}", text: "Agreed. Call Evelyn's landline on speaker—tell her to have the consecrated iron box open and the hearth fire lit!" },
        { speaker: "Narrator", text: "Ahead in the darkness, the wooden milepost marking the turnoff into Briar Bog flashes through the Bronco's high-beams." }
      ],
      choiceId: "ilid_ch3_scene11",
      prompt: "You reach the high-ground turnout at Briar Bog with all seven of you together:",
      timed: false,
      options: [
        { id: "ilid_3_9a", flags: ["flanked_toby"], rel: { Toby: 1 }, text: "Have Caleb and Devon flank Toby's splinted ankle so all seven move fast along the ridge path", trait: "Diplomatic", globalPct: 56, relDelta: 4, nextScene: 16 },
        { id: "ilid_3_9b", rel: { Hannah: 1 }, text: "Take point with your flashlight and pry-bar while keeping the entire group tightly bunched behind you", trait: "Bold", globalPct: 44, relDelta: 3, nextScene: 16 }
      ]
    },
    // Original Scene 12 -> New Scene 15: Clean Getaway With the UV Spotlight (12-Gem Payoff Route)
    {
      bg: "linear-gradient(180deg, #111c2b 0%, #06080c 100%)",
      lines: [
        { speaker: "Narrator", text: "A searing beam of ultraviolet light cuts straight through the silver mist into the Pale Whisperer's hollow white eyes—triggering an ear-splitting, wood-splintering shriek as it staggers blindly into the brick alley wall." },
        { speaker: "Caleb", text: "Evelyn was right—that UV beam completely blinded it! Every single one of us made it aboard cleanly!" },
        { speaker: "Narrator", text: "With a full three-second head start, Maya accelerates smoothly out of Cedar Alley onto County Road 9 without a single scratch on the Bronco." },
        { speaker: "Devon", text: "Clean getaway, {name}! Keep that spotlight charged—it's the best weapon we've got." },
        { speaker: "Toby", text: "Look back toward the ridge—it's finally shaking off the glare and bounding through the pines after us!" },
        { speaker: "Narrator", text: "Through the rear glass, a gaunt, crimson-draped shadow leaps through the upper canopy parallel to the highway, racing to cut you off before you reach Briar Bog." },
        { speaker: "Hannah", text: "It knows we're taking the marrow back to Evelyn Thorne to seal it again!" },
        { speaker: "Lucas", text: "Once we park at the flooded causeway, we stay together on the ridge path—nobody gets left behind at the truck." },
        { speaker: "{name}", text: "Agreed. Call Evelyn's landline on speaker—tell her to have the consecrated iron box open and the hearth fire lit!" },
        { speaker: "Narrator", text: "Ahead in the darkness, the wooden milepost marking the turnoff into Briar Bog flashes through the Bronco's high-beams." }
      ],
      choiceId: "ilid_ch3_scene12",
      prompt: "You reach the high-ground turnout at Briar Bog with all seven of you together:",
      timed: false,
      options: [
        { id: "ilid_3_9a", flags: ["flanked_toby"], rel: { Toby: 1 }, text: "Have Caleb and Devon flank Toby's splinted ankle so all seven move fast along the ridge path", trait: "Diplomatic", globalPct: 56, relDelta: 4, nextScene: 16 },
        { id: "ilid_3_9b", rel: { Hannah: 1 }, text: "Take point with your flashlight and pry-bar while keeping the entire group tightly bunched behind you", trait: "Bold", globalPct: 44, relDelta: 3, nextScene: 16 }
      ]
    },
    // Original Scene 13 -> New Scene 16: Sprint Along the Bog Ridge
    {
      bg: "linear-gradient(180deg, #0d1619 0%, #05070a 100%)",
      lines: [
        { speaker: "Narrator", text: "All seven of you plunge onto the moss-covered timber ridge path into Briar Bog—Caleb and Devon flanking Toby so his splinted ankle never slows your pace." },
        { speaker: "Narrator", text: "Around you, silver fog rolls in off the black peat water, swallowing the driftwood sentry effigies in swirling mist." },
        { speaker: "Lucas", text: "Lanterns ahead through the cattails! Evelyn has every porch lamp burning!" },
        { speaker: "Narrator", text: "Fifty yards ahead, Evelyn Thorne stands on her stilted cabin porch, shotgun slung across her back and a heavy iron brazier blazing beside the open front door." },
        { speaker: "Evelyn", text: "Bring the lead tin! Don't stop at the steps—keep moving straight inside!" },
        { speaker: "Narrator", text: "From the black water beneath the wooden catwalk, gaunt bark-pale arms erupt upward through the planks—snatching at Hannah's jacket!" },
        { speaker: "Hannah", text: "—!" },
        { speaker: "{name}", text: "Caleb, pull Hannah clear! I'm getting the tin up the steps to Evelyn!" },
        { speaker: "Narrator", text: "Tearing the ice-cold lead tin from your duffel bag, you sprint up the wooden porch steps as the Pale Whisperer heaves itself dripping out of the bog water onto the catwalk behind you." },
        { speaker: "Evelyn", text: "Give me the marrow! Now!" }
      ],
      choiceId: "ilid_ch3_scene13",
      prompt: "The Pale Whisperer is charging up the wooden catwalk toward the porch steps!",
      timed: true,
      options: [
        { id: "ilid_3_10a", flags: ["gave_tin_to_evelyn"], rel: { Evelyn: 2 }, recap: "You placed the lead tin straight into Evelyn's hands.", text: "Place the lead tin straight into Evelyn's hands and help herd everyone through the iron-plated door", trait: "Bold", globalPct: 64, relDelta: 3, nextScene: 17 },
        { id: "ilid_3_10b", flags: ["shielded_with_flare"], rel: { Evelyn: 1, Caleb: 1 }, recap: "You held the doorway with your last flare while Evelyn carried the relic inside.", text: "Shield the doorway with your last burning flare while Evelyn carries the relic inside to the strongbox", trait: "Diplomatic", globalPct: 36, relDelta: 4, nextScene: 17 }
      ]
    },
    // Original Scene 14 -> New Scene 17: Sealing the Consecrated Iron
    {
      bg: "linear-gradient(180deg, #1d121a 0%, #06070b 100%)",
      lines: [
        { speaker: "Narrator", text: "All seven of you dive through the cabin doorway just as Evelyn slams the heavy iron-plated door shut and drops the oak crossbar into place." },
        { when: "flag:stole_ledger", speaker: "Evelyn", text: "You carried my ledger out of the sawmill. Careless, but it just saved the relic." },
        { speaker: "Narrator", text: "Outside on the porch, five blackened claws gouge deep splinters out of the cedar planks—shaking dust from the rafters." },
        { speaker: "Narrator", text: "Kneeling beside the riveted iron strongbox, Evelyn rips open the confiscated lead tin, lifts the frost-rimed sliver of antler-marrow with iron tongs, and lowers it back into the rowan-lined velvet." },
        { speaker: "Evelyn", text: "Now—the six of you who swore that sixth-grade oath at the Hollow Oak! Lay your pocketknives across the lid of the box!" },
        { speaker: "Lucas", text: "Why the knives?! How do old pocketknives hold a lid shut?!" },
        { speaker: "Evelyn", text: "Because you cut your palms on those blades inside the anchor tree six years ago! They still carry the trace of your blood—and together, their iron will bridge the crack in my 1978 ward!" },
        { speaker: "{name}", text: "You heard her—everyone lay your knife on the iron lid right now!" },
        { speaker: "Narrator", text: "One by one, you, Caleb, Maya, Devon, Hannah, and Lucas set your six tarnished pocketknives onto the strongbox as Evelyn slams the lid shut and melts fresh consecrated lead over the hasp." },
        { speaker: "Narrator", text: "A deep, resonant chime rings through the cabin—and the violent scratching outside the door stops dead." },
        { speaker: "Toby", text: "Listen... the fog outside the shutters is pulling back." }
      ],
      choiceId: "ilid_ch3_scene14",
      prompt: "The six blood-bound knives bridged the 1978 ward and resealed the relic, driving the entity back:",
      timed: false,
      options: [
        { id: "ilid_3_11a", rel: { Evelyn: 1 }, text: "Ask Evelyn how long this temporary reinforcement holds before the unfinished Hollow Oak oath cracks again", trait: "Analytical", globalPct: 58, relDelta: 3, nextScene: 18 },
        { id: "ilid_3_11b", rel: { Toby: 1, Maya: 1, Hannah: 1 }, text: "Check on Hannah, Toby, and Maya first after the narrow escape across the catwalk", trait: "Diplomatic", globalPct: 42, relDelta: 3, nextScene: 18 }
      ]
    },
    // Original Scene 15 -> New Scene 18: The Warning in the Ashes
    {
      bg: "linear-gradient(180deg, #181a24 0%, #07090e 100%)",
      lines: [
        { speaker: "Narrator", text: "Inside the quiet cabin, the six tarnished pocketknives rest atop the re-sealed iron strongbox, faint wisps of gray ash curling off their blades." },
        { speaker: "Evelyn", text: "Understand what we just did, kids. The antler-marrow is back inside consecrated iron, and your six blades together have temporarily braced the supernatural barrier." },
        { speaker: "Maya", text: "Temporarily? So it's not over?" },
        { speaker: "Evelyn", text: "No. Your sixth-grade blood oath from October 2020 is still unfinished inside the Hollow Oak—and as the fiftieth anniversary of my 1978 binding approaches in 2028, that tree will keep pulling at you." },
        { speaker: "Caleb", text: "So closing the strongbox stops it from hunting us tonight, but it doesn't break our connection to the woods." },
        { speaker: "Evelyn", text: "Exactly. To end it permanently, all six of you have to return to the Hollow Oak together, burn the old crimson cloth ribbons in consecrated ash, and unmake the oath where it started." },
        { speaker: "Lucas", text: "And what about Arthur Vance? Once he realizes Case #26-104 is missing from the Sheriff's Station vault, he's going to come straight back out here." },
        { speaker: "{name}", text: "He'll know the relic is missing. But he won't know who took it—or where we brought it." },
        { speaker: "Devon", text: "Still, we should get Toby home and get washed up before Maya's mom finishes her hospital shift." },
        { speaker: "Narrator", text: "Evelyn unbolts the heavy cabin door—revealing a clear, star-filled sky above the still black water of Briar Bog." }
      ],
      choiceId: "ilid_ch3_scene15",
      prompt: "Before leaving Evelyn Thorne's cabin, what do you promise her?",
      timed: false,
      options: [
        { id: "ilid_3_12a", remember: "Evelyn", flags: ["promised_unity", "trust_evelyn"], rel: { Maya: 1, Evelyn: 1 }, recap: "You promised Evelyn that all six of you would stay united to unbind the Hollow Oak.", major: true, text: "Promise that all six of you will stay united and return to unbind the Hollow Oak properly", trait: "Diplomatic", globalPct: 62, relDelta: 4, nextScene: 19 },
        { id: "ilid_3_12b", remember: "Evelyn", flags: ["asked_for_ash"], rel: { Evelyn: 2 }, recap: "You asked Evelyn to prepare the consecrated ash for the Hollow Oak ritual.", major: true, text: "Ask her to prepare the consecrated ash so you can perform the Hollow Oak unbinding ritual next", trait: "Analytical", globalPct: 38, relDelta: 4, nextScene: 19 }
      ]
    },
    // Original Scene 16 -> New Scene 19: Morning Light on Elm Street
    {
      bg: "linear-gradient(180deg, #1a2333 0%, #090c12 100%)",
      lines: [
        { speaker: "Narrator", text: "By Sunday morning, crisp autumn sunlight floods Elm Street—washing away the last lingering tendrils of fog from the eaves of Hollowbrook." },
        { when: "flag:swore_to_maya", speaker: "Maya", text: "You swore you'd bring Toby home. You kept your word." },
        { when: "flag:hauled_toby", speaker: "Toby", text: "I still remember you hauling me out of that cellar, {name}." },
        { speaker: "Narrator", text: "On Maya's front porch, Toby sits in a wicker chair with his splinted ankle propped on a cushion, practicing soft jazz scales on his brass saxophone." },
        { speaker: "Maya", text: "Mom bought the whole story—that Toby twisted his ankle hiking the creek trail and stayed overnight at Caleb's place during the storm." },
        { speaker: "Caleb", text: "Even Deputy Miller cruised past twenty minutes ago. He slowed down when he saw Toby, stared at him for a second, then just waved and kept driving." },
        { speaker: "Lucas", text: "Honestly? Two days ago I couldn't stand being in the same room with half of you. Now I'm pretty sure we're stuck together for life." },
        { speaker: "Hannah", text: "Good. Because Evelyn's unbinding ritual at the Hollow Oak is going to take all six of us standing shoulder to shoulder." },
        { speaker: "Devon", text: "Whenever you say the word, {name}, we're ready." },
        { speaker: "{name}", text: "Take today to rest and let Toby's ankle heal. Tomorrow after school, we finish what we started in sixth grade." },
        { speaker: "Narrator", text: "For the first time in forty-eight hours, not a single phone buzzes with an untraceable warning." },
        { speaker: "Narrator", text: "Yet far up on the north ridge above Miller's Creek, deep inside the hollow trunk of the lightning-split oak, a single strip of crimson cloth still flutters gently in the wind." }
      ],
      choiceId: "ilid_ch3_scene16",
      prompt: "Peace has returned to Hollowbrook for the moment, though the Hollow Oak still awaits:",
      timed: false,
      options: [
        { id: "ilid_3_13a", flags: ["porch_moment"], rel: { Maya: 1, Toby: 1, Devon: 1 }, text: "Share a quiet moment with your reunited friends on Maya's porch", trait: "Diplomatic", globalPct: 59, relDelta: 3, nextScene: 20 },
        { id: "ilid_3_13b", flags: ["kept_compass"], rel: { Evelyn: 1 }, recap: "You kept Evelyn's brass compass close, knowing the ritual is only the beginning.", major: true, text: "Keep Evelyn's ash-tuned brass compass close—you know the Hollow Oak ritual is only the beginning", trait: "Analytical", globalPct: 41, relDelta: 3, nextScene: 20 }
      ]
    },
    // Original Scene 17 -> New Scene 20: Chapter 3 Finale — Lanterns in the Fog
    {
      bg: "linear-gradient(180deg, #1b2234 0%, #090b10 100%)",
      lines: [
        { speaker: "Narrator", text: "As afternoon shadows lengthen across Elm Street, you walk down the porch steps with Evelyn Thorne's ash-tuned brass compass tucked safely inside your jacket." },
        { when: "rel:Caleb>=20", speaker: "Caleb", text: "Whatever the ritual costs, {name}, I'm not leaving your side." },
        { when: "rel:Maya>=16", speaker: "Maya", text: "You're the reason I still believe we can finish this." },
        { when: "rel:Devon>=11", speaker: "Devon", text: "Tell me where to stand at the oak and I'll be there." },
        { when: "rel:Hannah>=13", speaker: "Hannah", text: "I'll keep reading Evelyn's notes until we get it exactly right." },
        { when: "rel:Lucas>=9", speaker: "Lucas", text: "I thought I'd bolt. I'm not going anywhere now." },
        { when: "rel:Toby>=7", speaker: "Toby", text: "Even with this ankle, I'm coming to the oak." },
        { when: "rel:Evelyn>=6", speaker: "Evelyn", text: "You've earned my trust, {name}. Few ever do." },
        { speaker: "Caleb", text: "Walking home together, {name}? No shortcuts through the creek trail this time." },
        { speaker: "{name}", text: "Straight down Main Street. Pairs only, just like we promised." },
        { speaker: "Toby", text: "Hey, {name}—thanks for coming into that sawmill for me. All of you." },
        { speaker: "Maya", text: "Always, Toby. No matter what." },
        { speaker: "Hannah", text: "See you tomorrow at the Hollow Oak—right before sundown." },
        { speaker: "Lucas", text: "Bring the lanterns. We're burning those red ribbons to ash." },
        { speaker: "Devon", text: "Six stand together in the dark—for real this time." },
        { speaker: "{name}", text: "Six stand together. See you tomorrow." },
        { speaker: "Narrator", text: "The 1978 relic rests sealed once more inside Evelyn Thorne's iron strongbox—but the unfinished blood oath carved into the roots of the Hollow Oak still waits to be broken in Chapter 4." }
      ],
      choiceId: "ilid_ch3_scene17",
      prompt: "You recovered the stolen 1978 relic and braced the barrier before the Pale Whisperer could reclaim it:",
      timed: false,
      options: [
        { id: "ilid_3_14a", rel: { Caleb: 1, Devon: 1 }, text: "Prepare for the Hollow Oak unbinding ritual with your reunited friends", trait: "Bold", globalPct: 63, relDelta: 4, endingTitle: "Keeper of the Seal", endingType: "Chapter 3 Complete", endingDesc: "You bypassed the Sheriff's Station basement security, recovered the stolen 1978 antler-marrow, and united all six blood-bound knives to reseal the Pale Whisperer." },
        { id: "ilid_3_14b", flags: ["studied_unbinding_notes"], rel: { Hannah: 1, Evelyn: 1 }, text: "Review Evelyn's unbinding notes before returning to the anchor tree", trait: "Analytical", globalPct: 37, relDelta: 4, endingTitle: "Lanterns in the Fog", endingType: "Chapter 3 Complete", endingDesc: "Guided by Evelyn's ash-tuned brass compass and unbreakable loyalty, your group outsmarted the entity in Cedar Alley and reinforced the 1978 ward." }
      ]
    }
  ]
};
