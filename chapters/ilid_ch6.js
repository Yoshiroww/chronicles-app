window.ILID_CHAPTER_6 = {
  id: "ilid_ch6",
  number: 6,
  title: "Chapter 6: Shadows on the Ridge",
  summary: "A catastrophic autumn storm traps the group across the ridge and creek trails. Fractured by the Miller protocol revelations and Vance's betrayal, the Pale Whisperer exploits every crack in trust—forcing hard calls on who leads, who protects Toby, and how you use light and iron to survive.",
  recap: "Previously on It Lives in Darkness: The 1898 timber lease was voided at the anchor stake. The Pale Whisperer dissolved into golden dust. But the watch has begun—and a storm unlike any in Hollowbrook's history is rolling down from the Timberline.",
  entryScenes: { A: 0, B: 1, C: 2 },
  scenes: [
    // ENTRY SCENES (0, 1, 2)
    {
      choiceId: "ilid_ch6_entry_A",
      prompt: "You returned as guardians of the freed boundary. The storm tests that oath immediately.",
      nextScene: 3,
      options: [
        { id: "ilid_ch6_entry_a1", flags: ["ch5_outcome_A"], text: "Rally the group at Maya's house—guardians hold the line together", nextScene: 3 }
      ]
    },
    {
      choiceId: "ilid_ch6_entry_B",
      prompt: "You exposed the ledger to the state. Now the authorities are coming—and so is the storm.",
      nextScene: 3,
      options: [
        { id: "ilid_ch6_entry_b1", flags: ["ch5_outcome_B"], text: "Secure the evidence at the library basement while the storm builds", nextScene: 3 }
      ]
    },
    {
      choiceId: "ilid_ch6_entry_C",
      prompt: "You walked away. The oath is broken. But the storm doesn't care about your choices.",
      nextScene: 3,
      options: [
        { id: "ilid_ch6_entry_c1", flags: ["ch5_outcome_C"], text: "Meet at the ridge trailhead—freedom means surviving the night alone", nextScene: 3 }
      ]
    },
    // SCENE 3: Storm Warning at Maya's House
    {
      bg: "linear-gradient(180deg, #181e2c 0%, #080a12 100%)",
      lines: [
        { speaker: "Narrator", text: "The barometer on Maya's kitchen wall has bottomed out. Through the window, the pine ridge vanishes into a wall of gray-green cloud rolling down the valley like a living thing." },
        { when: "flag:ch5_outcome_A", speaker: "Evelyn", text: "The boundary is free. But the entity was bound to the lease, not the land. It walks now without a master." },
        { when: "flag:ch5_outcome_B", speaker: "Hannah", text: "State police are en route from Olympia. ETA four hours—if the mountain pass holds." },
        { when: "flag:ch5_outcome_C", speaker: "Lucas", text: "We broke the lease. We walked away. So why does the air still taste like copper and old blood?" },
        { speaker: "Devon", text: "Emergency broadcast just cut in. 'Catastrophic wind event. Sustained seventy miles per hour. Tree fall, flash flooding, power outages expected county-wide.'"},
        { speaker: "Maya", text: "Toby's at the pharmacy with Mom. She texted—roads are already closing. They can't get back up the hill." },
        { speaker: "{name}", text: "Then Toby's here alone with us. And the ridge trails are about to become death traps." },
        { speaker: "Caleb", text: "We need to move the iron strongbox, the UV spotlights, and the flares to high ground. Now." }
      ],
      choiceId: "ilid_ch6_scene0",
      prompt: "The catastrophic storm hits in minutes. Toby is cut off with you. How do you prepare the house?",
      timed: false,
      options: [
        { id: "ilid_6_0a", flags: ["fortified_house"], rel: { Devon: 1 }, text: "Board every window, sandbag the doors, move all gear to the upstairs hallway", trait: "Analytical", globalPct: 56, relDelta: 3, nextScene: 4 },
        { id: "ilid_6_0b", flags: ["mobile_defense"], rel: { Caleb: 1 }, text: "Load everything into both trucks—we fight mobile, not static", trait: "Bold", globalPct: 44, relDelta: 3, nextScene: 5 }
      ]
    },
    // SCENE 4: Fortifying the House (Analytical Route)
    {
      bg: "linear-gradient(180deg, #1a2230 0%, #090b14 100%)",
      lines: [
        { speaker: "Narrator", text: "Plywood screams over window frames. Sandbags stack three-high at every door. The iron strongbox sits in the upstairs hall, flanked by UV spotlights on full charge." },
        { speaker: "Devon", text: "Generator's wired to the main panel. We've got twelve hours of floodlights if the line holds." },
        { when: "!flag:state_caleb_lost", speaker: "Caleb", text: "Flares distributed. Two per person. If the entity breaches the threshold, light it up and fall back to the stairwell." },
        { when: "flag:state_caleb_hostile", speaker: "Caleb", text: "I'm taking the UV spotlight. You all can huddle by the strongbox—I'll be on the porch where the real fight is." },
        { when: "flag:state_caleb_loyal", speaker: "Caleb", text: "I've got the porch. Nothing crosses this threshold while I'm breathing." },
        { when: "!flag:state_maya_lost", speaker: "Maya", text: "Medical supplies upstairs. Toby's splint is reinforced. I'm not losing him again." },
        { when: "flag:state_maya_hostile", speaker: "Maya", text: "You all think you're so noble. Toby's *my* brother. I decide what risks he takes." },
        { when: "flag:state_maya_loyal", speaker: "Maya", text: "Toby stays with me. Always. We're a package deal now." },
        { when: "!flag:state_devon_lost", speaker: "Devon", text: "Radio check every fifteen minutes. If the state police break through, I'll guide them in." },
        { when: "flag:state_devon_hostile", speaker: "Devon", text: "The state police? After what Hannah exposed? They'll arrest us before they help." },
        { when: "flag:state_devon_loyal", speaker: "Devon", text: "I've got the generator and the radio. We hold this house." }
      ],
      choiceId: "ilid_ch6_scene1",
      prompt: "The house is fortified. The first gust hits—windows bow, the generator coughs to life. Who takes the first watch?",
      timed: false,
      options: [
        { id: "ilid_6_1a", rel: { Caleb: 1 }, text: "Caleb takes the porch with the UV spotlight—he knows the entity's patterns", nextScene: 6 },
        { id: "ilid_6_1b", rel: { Maya: 1 }, text: "Maya takes the upstairs hall—she protects Toby and the strongbox", nextScene: 6 },
        { id: "ilid_6_1c", rel: { Devon: 1 }, text: "Devon takes the radio room—he coordinates the fallback if the house falls", nextScene: 6 }
      ]
    },
    // SCENE 5: Mobile Defense (Bold Route)
    {
      bg: "linear-gradient(180deg, #1c1824 0%, #080a10 100%)",
      lines: [
        { speaker: "Narrator", text: "Both trucks roar to life. The iron strongbox straps into Devon's Bronco. UV spotlights mount on Caleb's roof rack. Flares in every pocket." },
        { speaker: "Caleb", text: "We move to the ridge. High ground. The entity hunts low—we give it the valley." },
        { when: "!flag:state_caleb_lost", speaker: "Caleb", text: "I'm driving. {name}, you navigate. Devon, tail us with the strongbox." },
        { when: "flag:state_caleb_hostile", speaker: "Caleb", text: "I'm taking point. Alone. The rest of you follow or don't—I'm not slowing down for a consensus." },
        { when: "flag:state_caleb_loyal", speaker: "Caleb", text: "We move as one. Nobody gets left behind. Not this time." },
        { when: "!flag:state_maya_lost", speaker: "Maya", text: "Toby rides with me. He's not a lookout—he's my responsibility." },
        { when: "flag:state_maya_hostile", speaker: "Maya", text: "Toby's coming with *me*. You lost the right to decide for him at the anchor stake." },
        { when: "flag:state_maya_loyal", speaker: "Maya", text: "We're together. Toby, {name}, me. That's the unit that matters." },
        { when: "!flag:state_devon_lost", speaker: "Devon", text: "Bronco's heavy. I'll hold the rear. If the entity flanks, it hits me first." },
        { when: "flag:state_devon_hostile", speaker: "Devon", text: "The strongbox stays in *my* truck. You want it? You keep up." },
        { when: "flag:state_devon_loyal", speaker: "Devon", text: "Rear guard's mine. I've got flares, iron, and a clear line of sight." }
      ],
      choiceId: "ilid_ch6_scene2",
      prompt: "The convoy rolls toward the ridge trailhead as the storm breaks. Trees snap like matchsticks behind you.",
      timed: false,
      options: [
        { id: "ilid_6_2a", rel: { Caleb: 1 }, text: "Push for the fire tower—highest point, best visibility, defensible", nextScene: 7 },
        { id: "ilid_6_2b", rel: { Hannah: 1 }, text: "Take the old ranger station—solid stone, iron stove, supplies cached", nextScene: 8 }
      ]
    },
    // SCENE 6: First Watch at the House
    {
      bg: "linear-gradient(180deg, #1d141c 0%, #06080a 100%)",
      lines: [
        { speaker: "Narrator", text: "Wind howls around the eaves. Rain hammers the plywood like fists. The generator's steady hum is the only sound inside." },
        { when: "flag:state_toby_loyal", speaker: "Toby", text: "I'm not sleeping. I can watch the hallway. I know what the mimic sounds like now." },
        { when: "flag:state_toby_hostile", speaker: "Toby", text: "Why should I help any of you? You lied about the lease. You lied about Vance. You'll lie about this too." },
        { speaker: "{name}", text: "First shift's up. Two hours. Wake the next pair." },
        { speaker: "Narrator", text: "A crash splits the night—not thunder. Wood splintering. The sound comes from the back porch." }
      ],
      choiceId: "ilid_ch6_scene3",
      prompt: "Something just hit the back porch hard. The entity is testing the fortifications.",
      timed: true,
      options: [
        { id: "ilid_6_3a", flags: ["uv_porch"], rel: { Caleb: 1 }, text: "Blast the UV spotlight through the back window—sear the porch", nextScene: 9 },
        { id: "ilid_6_3b", flags: ["flare_porch"], rel: { Maya: 1 }, text: "Crack a flare and toss it through the mail slot—light the threshold", nextScene: 9 },
        { id: "ilid_6_3c", flags: ["hold_silent"], rel: { Devon: 1 }, text: "Hold position. Silent. Let it waste energy on the salt line", nextScene: 9 }
      ]
    },
    // SCENE 7: Fire Tower Approach (Mobile - Bold)
    {
      bg: "linear-gradient(180deg, #1f0e16 0%, #05060a 100%)",
      lines: [
        { speaker: "Narrator", text: "The logging spur climbs steep. Wind rocks the trucks. A Douglas fir crashes across the road twenty yards ahead—Caleb swerves, tires screaming on wet gravel." },
        { speaker: "Caleb", text: "Road's blocked. We're hiking the last half-mile. Grab packs, flares, spotlights—move!" },
        { when: "!flag:state_caleb_lost", speaker: "Caleb", text: "I'll clear the path. {name}, watch the rear with the UV." },
        { when: "flag:state_caleb_hostile", speaker: "Caleb", text: "I'm going ahead. Keep up or die." },
        { when: "flag:state_caleb_loyal", speaker: "Caleb", text: "We move as a unit. Slow. Deliberate. Nobody falls." },
        { when: "!flag:state_toby_lost", speaker: "Toby", text: "My ankle's holding. I can do this." },
        { when: "flag:state_toby_hostile", speaker: "Toby", text: "You're all going to get me killed. Just like you got Caleb taken. Just like you let the entity in." },
        { speaker: "Narrator", text: "The fire tower looms above—steel legs, glass cab, lightning rod singing in the wind." }
      ],
      choiceId: "ilid_ch6_scene4",
      prompt: "The fire tower is thirty minutes up the ridge. The storm is peaking. How do you ascend?",
      timed: false,
      options: [
        { id: "ilid_6_4a", rel: { Caleb: 1 }, text: "Caleb leads straight up the service ladder—fast, direct, exposed", nextScene: 10 },
        { id: "ilid_6_4b", rel: { Hannah: 1 }, text: "Spiral the ridge trail—longer, but cover from wind and line of sight", nextScene: 11 }
      ]
    },
    // SCENE 8: Ranger Station Approach (Mobile - Analytical)
    {
      bg: "linear-gradient(180deg, #1b121a 0%, #06070a 100%)",
      lines: [
        { speaker: "Narrator", text: "The old ranger station sits in a wind shadow behind a basalt outcrop. Stone walls, iron shutters, a wood stove that's burned continuously since 1952." },
        { speaker: "Hannah", text: "Supplies cache in the cellar. MREs, water purification, spare batteries, a hand-crank radio." },
        { when: "!flag:state_devon_lost", speaker: "Devon", text: "Bronco's parked in the lee. Strongbox inside. We've got a defensible perimeter." },
        { when: "flag:state_devon_hostile", speaker: "Devon", text: "This station was *my* find. My cache. You all just showed up." },
        { when: "flag:state_devon_loyal", speaker: "Devon", text: "I've got the rear covered. Radio's monitoring emergency bands." },
        { when: "!flag:state_maya_lost", speaker: "Maya", text: "Toby's by the stove. Warming up. Finally safe for a minute." },
        { when: "flag:state_maya_hostile", speaker: "Maya", text: "Don't talk to me about safe. You don't know the word." },
        { when: "flag:state_maya_loyal", speaker: "Maya", text: "We're warm. We're together. That's enough for now." },
        { speaker: "Narrator", text: "The radio crackles. Static. Then a voice—Deputy Miller. 'All units, Code Black. Entity sighted County Road 9 moving north.'"}
      ],
      choiceId: "ilid_ch6_scene5",
      prompt: "Deputy Miller is tracking the entity north—toward you. The radio is live.",
      timed: false,
      options: [
        { id: "ilid_6_5a", flags: ["answered_miller"], rel: { Caleb: 1 }, text: "Key the mic. Tell Miller the entity is *free*—the lease is void", nextScene: 12 },
        { id: "ilid_6_5b", flags: ["silent_miller"], rel: { Hannah: 1 }, text: "Stay silent. Miller's protocol managed the entity—he'll try to rebind it", nextScene: 12 }
      ]
    },
    // SCENE 9: Porch Breach Resolution (House Route)
    {
      bg: "linear-gradient(180deg, #220e14 0%, #050609 100%)",
      lines: [
        { when: "flag:uv_porch", speaker: "Narrator", text: "Ultraviolet light lances through the back window. A scream—wood splintering, not human—tears the night. Something massive recoils from the porch, claw marks scoring the siding as it falls back into the yard." },
        { when: "flag:flare_porch", speaker: "Narrator", text: "Magnesium flare ignites in the mail slot. Blinding white light floods the porch. The entity shrieks—a sound like tearing canvas—and bounds away into the storm, trailing smoke." },
        { when: "flag:hold_silent", speaker: "Narrator", text: "The salt line holds. The entity paces, frustrated, claws clicking on concrete. It cannot cross. But it *waits*." },
        { when: "!flag:state_caleb_lost", speaker: "Caleb", text: "It's testing. Learning. Next time it won't just pace." },
        { when: "flag:state_caleb_hostile", speaker: "Caleb", text: "Your defenses are paper. I told you to fight mobile." },
        { when: "flag:state_caleb_loyal", speaker: "Caleb", text: "We held. But we need a better plan than 'wait for dawn.'" },
        { speaker: "{name}", text: "Dawn is four hours out. The generator has eight hours of fuel. We need a way to end this before either runs out." }
      ],
      choiceId: "ilid_ch6_scene6",
      prompt: "The entity retreated but it's circling. The house holds—for now. What's the long play?",
      timed: false,
      options: [
        { id: "ilid_6_6a", rel: { Hannah: 1 }, text: "Use the strongbox as bait. Lure the entity to the iron stake in the yard—rebind it there", nextScene: 13 },
        { id: "ilid_6_6b", rel: { Lucas: 1 }, text: "Run the trucks at the entity. Ram it into the creek. Iron and momentum", nextScene: 14 }
      ]
    },
    // SCENE 10: Fire Tower Ladder (Direct Ascent)
    {
      bg: "linear-gradient(180deg, #241018 0%, #05060a 100%)",
      lines: [
        { speaker: "Narrator", text: "Steel rungs, slick with rain. Wind gusts hit fifty, sixty miles per hour. The tower sways—imperceptibly, terrifyingly." },
        { when: "!flag:state_caleb_lost", speaker: "Caleb", text: "Don't look down. Three rungs at a time. Rest on the landings." },
        { when: "flag:state_caleb_hostile", speaker: "Caleb", text: "Too slow. I'm passing you. Move or I move *through* you." },
        { when: "flag:state_caleb_loyal", speaker: "Caleb", text: "{name}, you're halfway. Maya's right behind you. I've got the rear." },
        { when: "!flag:state_maya_lost", speaker: "Maya", text: "Toby's on my back. He's light. We're fine." },
        { when: "flag:state_maya_hostile", speaker: "Maya", text: "Get your hands off him. He's *mine* to carry." },
        { when: "flag:state_maya_loyal", speaker: "Maya", text: "We move together. Toby, {name}, me. One unit." },
        { speaker: "Narrator", text: "The glass cab looms above. A single lightning strike illuminates a figure *inside* the cab—silhouetted against the strobe." }
      ],
      choiceId: "ilid_ch6_scene7",
      prompt: "Someone—or something—is already in the fire tower cab. The lightning froze it in place.",
      timed: true,
      options: [
        { id: "ilid_6_7a", flags: ["stormed_cab"], rel: { Caleb: 2 }, text: "Sprint the last twenty rungs. Kick the door. Take the high ground", nextScene: 15 },
        { id: "ilid_6_7b", flags: ["signaled_cab"], rel: { Hannah: 1 }, text: "Flash the UV in a pattern. Three short, three long. Identify before you climb", nextScene: 16 }
      ]
    },
    // SCENE 11: Ridge Trail Spiral (Covered Ascent)
    {
      bg: "linear-gradient(180deg, #181f2c 0%, #080a12 100%)",
      lines: [
        { speaker: "Narrator", text: "The trail winds through wind-blasted hemlock. Fallen trees block the path every fifty yards—duck, climb, repeat." },
        { speaker: "Hannah", text: "Compass reads true. The entity's resonance is *everywhere* now. Not one location. The whole ridge." },
        { when: "!flag:state_devon_lost", speaker: "Devon", text: "Rear guard. UV sweeping the tree line. Nothing closes unseen." },
        { when: "flag:state_devon_hostile", speaker: "Devon", text: "You're leading us in circles. The tower was straight up." },
        { when: "flag:state_devon_loyal", speaker: "Devon", text: "This trail has cover. The tower's a lightning rod. We live longer this way." },
        { when: "!flag:state_toby_lost", speaker: "Toby", text: "I'm keeping pace. Don't slow down for me." },
        { when: "flag:state_toby_hostile", speaker: "Toby", text: "Every step hurts. And you're all arguing about *how* to die." },
        { speaker: "Narrator", text: "Ahead, the ridge splits—one spur to the fire tower, one descending to the old microwave relay bunker." }
      ],
      choiceId: "ilid_ch6_scene8",
      prompt: "The ridge splits. The fire tower is exposed. The bunker is deep underground.",
      timed: false,
      options: [
        { id: "ilid_6_8a", rel: { Caleb: 1 }, text: "Push for the tower. Height is advantage. Lightning is a weapon", nextScene: 15 },
        { id: "ilid_6_8b", rel: { Hannah: 1 }, text: "Descend to the bunker. Earth is shield. Iron door. We wait out the storm", nextScene: 17 }
      ]
    },
    // SCENE 12: Answering Miller (Radio Contact)
    {
      bg: "linear-gradient(180deg, #1c1620 0%, #06080a 100%)",
      lines: [
        { when: "flag:answered_miller", speaker: "Miller (Radio)", text: "—say again. The lease is *void*? Who is this? Identify yourself." },
        { speaker: "{name}", text: "This is {name}. The 1898 lease is broken. The entity is unbound. Your protocol is obsolete." },
        { when: "flag:answered_miller", speaker: "Miller (Radio)", text: "You don't understand. The protocol *contains* it. Without the lease, it's not bound to the boundary. It's bound to *blood*." },
        { when: "!flag:answered_miller", speaker: "Miller (Radio)", text: "—Unit Seven, respond. We have visual on the target moving north on the ridge. Do not engage. Repeat: do not engage." },
        { speaker: "Devon", text: "He's trying to rebind it. He thinks the old words still work." },
        { speaker: "Hannah", text: "The entity feeds on the oath. Miller's protocol *is* the oath—just rewritten in legalese." },
        { speaker: "Narrator", text: "The radio cuts to static. Through the station's iron shutters, a pale light sweeps the tree line—searchlight from a county cruiser." }
      ],
      choiceId: "ilid_ch6_scene9",
      prompt: "Miller's cruiser is approaching. He thinks he can restore the binding. Do you let him?",
      timed: false,
      options: [
        { id: "ilid_6_9a", rel: { Caleb: 1 }, text: "Confront Miller at the door. Stop him before he speaks the rebinding words", nextScene: 18 },
        { id: "ilid_6_9b", rel: { Maya: 1 }, text: "Let him try. Use his attempt as a distraction—strike the entity while it's focused on him", nextScene: 18 }
      ]
    },
    // SCENE 13: Strongbox Bait (House - Tactical)
    {
      bg: "linear-gradient(180deg, #1d121a 0%, #06070b 100%)",
      lines: [
        { speaker: "Narrator", text: "You drag the iron strongbox to the backyard stake—the one Vance marked at milepost four's echo." },
        { speaker: "Hannah", text: "The entity wants the marrow. The strongbox *is* the marrow's cage. We open it, we bait the trap." },
        { when: "!flag:state_caleb_lost", speaker: "Caleb", text: "UV spotlights on the tree line. Flares ready. When it commits, we blind it and seal the box." },
        { when: "flag:state_caleb_hostile", speaker: "Caleb", text: "You're using the strongbox as bait? It's the only thing keeping the entity *here*. Open it and we all die." },
        { when: "flag:state_caleb_loyal", speaker: "Caleb", text: "I've got the flare. You open the box. I'll burn anything that comes through that gate." },
        { speaker: "{name}", text: "Three. Two. One. Open." }
      ],
      choiceId: "ilid_ch6_scene10",
      prompt: "The strongbox opens. The antler-marrow glows cold. The entity charges from the tree line.",
      timed: true,
      options: [
        { id: "ilid_6_10a", flags: ["sealed_bait"], rel: { Evelyn: 1 }, text: "Snap the lid shut the second the entity lunges—trap it in the cage", nextScene: 17 },
        { id: "ilid_6_10b", flags: ["burned_entity"], rel: { Caleb: 2 }, text: "Don't close it. Pour Evelyn's ash on the marrow. Burn the connection", nextScene: 17 }
      ]
    },
    // SCENE 14: Truck Ram (House - Bold)
    {
      bg: "linear-gradient(180deg, #220e14 0%, #050609 100%)",
      lines: [
        { speaker: "Narrator", text: "Devon's Bronco roars. Caleb's pickup follows. Twin headlights spearing the storm, aimed at the entity's silhouette in the yard." },
        { speaker: "Lucas", text: "Hit it at thirty. Iron bumper, two tons of steel. Drive it into the creek bed." },
        { when: "!flag:state_devon_lost", speaker: "Devon", text: "Hold on. This truck wasn't built for this—but it'll do." },
        { when: "flag:state_devon_hostile", speaker: "Devon", text: "My truck. My call. You just brace for impact." },
        { when: "flag:state_devon_loyal", speaker: "Devon", text: "Everyone brace. Caleb, you hit the brakes *after* I make contact." },
        { speaker: "Narrator", text: "The entity turns. Hollow white eyes reflecting twin beams. It doesn't flee—it *waits*." }
      ],
      choiceId: "ilid_ch6_scene11",
      prompt: "The entity stands its ground. It's not afraid of the trucks. It's *waiting* for something.",
      timed: true,
      options: [
        { id: "ilid_6_11a", flags: ["rammed_entity"], rel: { Devon: 2 }, text: "Floor it. Ram through. Momentum breaks bone", nextScene: 17 },
        { id: "ilid_6_11b", flags: ["braked_trucks"], rel: { Hannah: 1 }, text: "Slam brakes. Pivot the trucks into a barricade. Fight from cover", nextScene: 17 }
      ]
    },
    // SCENE 15: Fire Tower Cab (Stormed)
    {
      bg: "linear-gradient(180deg, #1b2234 0%, #090b10 100%)",
      lines: [
        { speaker: "Narrator", text: "The cab door bangs open. Wind screams through the glass. The figure inside turns—Deputy Miller. Radio in hand. Binding words on his lips." },
        { speaker: "Miller", text: "—by the authority of the 1898 lease, I bind thee to the boundary—" },
        { when: "flag:stormed_cab", speaker: "Caleb", text: "The lease is *void*, Miller! You're feeding it!" },
        { speaker: "Narrator", text: "Miller's eyes go wide. The binding words twist in his throat. The glass cracks—not from wind. From *inside*." },
        { speaker: "Miller", text: "No... the words... they don't hold... the resonance is *gone*..." },
        { speaker: "Narrator", text: "Miller's radio erupts. The entity's voice—rasping, layered, coming through the speaker: *THE DEBT IS PAID. THE WATCH BEGINS.*" }
      ],
      choiceId: "ilid_ch6_scene12",
      prompt: "Miller's rebinding failed. The entity speaks through the radio. The tower is the highest point—and the biggest target.",
      timed: false,
      options: [
        { id: "ilid_6_12a", rel: { Caleb: 1 }, text: "Grab Miller's radio. Broadcast the unbinding frequency. Use the tower as an antenna", nextScene: 18 },
        { id: "ilid_6_12b", rel: { Hannah: 1 }, text: "Evacuate the tower. Descend to the bunker. The tower draws lightning—and the entity", nextScene: 18 }
      ]
    },
    // SCENE 16: Fire Tower Cab (Signaled)
    {
      bg: "linear-gradient(180deg, #1b2234 0%, #090b10 100%)",
      lines: [
        { speaker: "Narrator", text: "UV pattern flashes: three short, three long. SOS in ultraviolet." },
        { speaker: "Narrator", text: "The figure in the cab raises a hand—Deputy Miller. He keys his radio. \"Unit Seven. Visual on civilians. Entity at bearing three-two-zero.\"" },
        { speaker: "Miller", text: "You're alive. Good. The protocol requires witnesses." },
        { when: "!flag:state_caleb_lost", speaker: "Caleb", text: "Miller. The lease is broken. Your protocol *is* the binding." },
        { speaker: "Miller", text: "Then we write a new one. Together. Right now." },
        { speaker: "Narrator", text: "Miller extends a hand—weathered, callused. An offer. Or a trap." }
      ],
      choiceId: "ilid_ch6_scene13",
      prompt: "Miller offers a new protocol. A new binding. Do you take his hand?",
      timed: false,
      options: [
        { id: "ilid_6_13a", flags: ["new_protocol"], rel: { Caleb: 1 }, text: "Take his hand. A new binding beats no binding. Write it together", nextScene: 18 },
        { id: "ilid_6_13b", flags: ["rejected_miller"], rel: { Hannah: 1 }, text: "Refuse. Miller's protocols *create* the entity. We end it our way", nextScene: 18 }
      ]
    },
    // SCENE 17: Microwave Bunker (Deep Shelter)
    {
      bg: "linear-gradient(180deg, #141923 0%, #07090d 100%)",
      lines: [
        { speaker: "Narrator", text: "Steel blast door seals behind you. Thirty feet of earth overhead. The storm's roar becomes a muted throb." },
        { speaker: "Hannah", text: "Cold War relic. EMP-hardened. Diesel generator, air filtration, weeks of supplies." },
        { when: "!flag:state_devon_lost", speaker: "Devon", text: "Radio room operational. Monitoring all bands. Miller's frequency, state police, emergency." },
        { when: "flag:state_devon_hostile", speaker: "Devon", text: "This bunker was *my* contingency. You're guests." },
        { when: "flag:state_devon_loyal", speaker: "Devon", text: "We're secure. Nobody gets in without us opening the door." },
        { when: "!flag:state_toby_lost", speaker: "Toby", text: "It's quiet down here. The first quiet in weeks." },
        { when: "flag:state_toby_hostile", speaker: "Toby", text: "Quiet. Until the air runs out. Or the entity digs." },
        { speaker: "Narrator", text: "The bunker's seismograph needle jumps. Something massive is walking *on top of the blast door*." }
      ],
      choiceId: "ilid_ch6_scene14",
      prompt: "The entity is on the blast door. Thirty feet of earth isn't enough. It knows you're here.",
      timed: false,
      options: [
        { id: "ilid_6_14a", rel: { Caleb: 1 }, text: "Open the emergency vent. Vent the entity with diesel exhaust and UV", nextScene: 18 },
        { id: "ilid_6_14b", rel: { Hannah: 1 }, text: "Use the bunker's seismic transmitter. Pulse the ground. Disorient it", nextScene: 18 }
      ]
    },
    // SCENE 18: Confronting Miller (Ranger Station)
    {
      bg: "linear-gradient(180deg, #1c1620 0%, #06080a 100%)",
      lines: [
        { when: "flag:answered_miller", speaker: "Miller", text: "You think you can just *break* a century of containment? The entity doesn't negotiate." },
        { when: "flag:silent_miller", speaker: "Miller", text: "Smart. Stay quiet. Let me do what your friends couldn't—put it back in the box." },
        { speaker: "Narrator", text: "Miller steps into the station. Salt line at the threshold. Iron nails in the doorframe. He knows the wards." },
        { speaker: "Miller", text: "The marrow. Give it to me. I'll speak the binding at the anchor stake myself." },
        { when: "!flag:state_caleb_lost", speaker: "Caleb", text: "You'll just wake it again. Like you did in '78. Like Vance did in 2024." },
        { when: "flag:state_caleb_hostile", speaker: "Caleb", text: "Take it. Use it. Die with it. Just leave us out of your protocol." },
        { when: "flag:state_caleb_loyal", speaker: "Caleb", text: "No. The marrow stays. The entity goes. *We* decide how." }
      ],
      choiceId: "ilid_ch6_scene15",
      prompt: "Miller demands the marrow to rebind the entity. The station wards hold—for now.",
      timed: false,
      options: [
        { id: "ilid_6_15a", flags: ["gave_marrow_miller"], rel: { Caleb: 1 }, text: "Hand over the marrow. Let Miller try. If he fails, we finish it", nextScene: 18 },
        { id: "ilid_6_15b", flags: ["denied_marrow_miller"], rel: { Hannah: 1 }, text: "Refuse. Miller's binding *is* the cage. We break the cycle entirely", nextScene: 18 }
      ]
    },
    // SCENE 19: Dawn Convergence (House Routes Merge)
    {
      bg: "linear-gradient(180deg, #161b26 0%, #07080e 100%)",
      lines: [
        { speaker: "Narrator", text: "First light bleeds through the storm clouds—thin, gray, but *real*. The entity's form flickers at the treeline, weakening." },
        { when: "flag:sealed_bait", speaker: "Evelyn", text: "The marrow is caged. The entity is bound to the box. But the box won't hold forever." },
        { when: "flag:burned_entity", speaker: "Evelyn", text: "The ash severs the connection. The entity has no anchor. It's drifting—desperate." },
        { when: "flag:rammed_entity", speaker: "Devon", text: "We drove it into the creek. The water broke its form. But it's *reforming* downstream." },
        { when: "flag:braked_trucks", speaker: "Hannah", text: "The barricade holds. But the entity is learning. It's circling the trucks." },
        { speaker: "{name}", text: "It's not over. Dawn just makes it visible. We need a final play." }
      ],
      choiceId: "ilid_ch6_scene16",
      prompt: "Dawn breaks. The entity is weakened but reforming. All routes converge on one truth: the cycle must end.",
      timed: false,
      options: [
        { id: "ilid_6_16a", rel: { Evelyn: 1 }, text: "Return to the anchor stake. Use the marrow, the ash, and the twelve ribbons—permanent unbinding", nextScene: 18 },
        { id: "ilid_6_16b", rel: { Caleb: 1 }, text: "Take the entity to the microwave bunker. Seal it thirty feet down. Let the earth hold it", nextScene: 18 }
      ]
    },
    // SCENE 17: Final Confrontation at Anchor Stake / Bunker
    {
      bg: "linear-gradient(180deg, #1b0e16 0%, #05060a 100%)",
      lines: [
        { when: "flag:gave_marrow_miller", speaker: "Miller", text: "The words... they're not holding... the entity *rejects* the lease..." },
        { when: "flag:denied_marrow_miller", speaker: "Narrator", text: "Miller draws his sidearm—not at you. At the entity. 'Then I'll shoot it until it stays down.'" },
        { when: "flag:vented_entity", speaker: "Devon", text: "The entity claws at the vent grating. Burned. Blind. *Angry*." },
        { when: "flag:pulsed_ground", speaker: "Hannah", text: "Seismic aftershocks. The entity's form is destabilizing. Now or never." },
        { speaker: "{name}", text: "All roads led here. The anchor stake. The marrow. The ash. The twelve ribbons. *Now*." }
      ],
      choiceId: "ilid_ch6_scene17",
      prompt: "The final moment. Every choice converges. The entity makes its last stand.",
      timed: true,
      options: [
        { id: "ilid_6_17a", flags: ["final_unbinding"], rel: { Evelyn: 2, Caleb: 1 }, text: "Drive the twelve ribbons. Speak the unbinding. Burn the marrow. End the watch", nextScene: 18 },
        { id: "ilid_6_17b", flags: ["final_containment"], rel: { Hannah: 1, Devon: 1 }, text: "Seal the marrow in the iron strongbox. Bury it at the stake. Let the earth keep it", nextScene: 18 }
      ]
    },
    // SCENE 18: Chapter 6 Finale — Shadows on the Ridge
    {
      bg: "linear-gradient(180deg, #1b2234 0%, #090b10 100%)",
      lines: [
        { when: "flag:final_unbinding", speaker: "Narrator", text: "The marrow burns. The ribbons ignite. The entity's scream becomes a song—then silence. Golden light rises from the stake line, stitching the ridge back together." },
        { when: "flag:final_containment", speaker: "Narrator", text: "The strongbox sinks into the earth. The entity's light fades—not destroyed, *contained*. The ridge goes quiet." },
        { when: "flag:ch6_outcome_A", speaker: "Evelyn", text: "You chose the watch. Not because you had to. Because you *wanted* to. That changes everything." },
        { when: "flag:ch6_outcome_B", speaker: "Hannah", text: "The state has the records. The protocol is public. No more secrets in the sheriff's office." },
        { when: "flag:ch6_outcome_C", speaker: "Lucas", text: "We're done. The ridge is empty. Go home, {name}. Just... go home." },
        { when: "!flag:state_caleb_lost", speaker: "Caleb", text: "See you at Miller's, {name}. Friday. Milkshakes. Same booth." },
        { when: "!flag:state_maya_lost", speaker: "Maya", text: "Toby's saxophone audition is next month. You're coming. All of you." },
        { when: "!flag:state_devon_lost", speaker: "Devon", text: "Truck's running. Whenever you're ready." },
        { speaker: "{name}", text: "Friday. Miller's. Same booth. I'll be there." },
        { speaker: "Narrator", text: "The storm is gone. The entity is gone. The watch—chosen, official, or refused—belongs to the living now." }
      ],
      choiceId: "ilid_ch6_scene18",
      prompt: "The storm broke. The entity is gone. The ridge is quiet. What remains?",
      timed: false,
      options: [
        { id: "ilid_6_18a", flags: ["ch6_outcome_A"], rel: { Evelyn: 1, Caleb: 1, Maya: 1 }, text: "The Voluntary Watch—you guard the boundary by choice, not oath", endingTitle: "The Voluntary Watch", endingType: "Chapter 6 Complete", endingDesc: "You chose to guard the boundary freely. The entity is gone. The watch is yours." },
        { id: "ilid_6_18b", flags: ["ch6_outcome_B"], rel: { Hannah: 1, Toby: 1 }, text: "The Official Record—the state holds the watch, the secrets are public", endingTitle: "The Official Record", endingType: "Chapter 6 Complete", endingDesc: "You ended the secrecy. The entity is contained. The state now holds the watch." },
        { id: "ilid_6_18c", flags: ["ch6_outcome_C"], rel: { Devon: 1, Lucas: 1 }, text: "The Empty Ridge—no watch, no oath, just freedom", endingTitle: "The Empty Ridge", endingType: "Chapter 6 Complete", endingDesc: "You refused the burden. The ridge is empty. The future is unwritten." }
      ]
    }
  ]
};