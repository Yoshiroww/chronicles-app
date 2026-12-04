window.ILID_CHAPTER_7 = {
  id: "ilid_ch7",
  number: 7,
  title: "Chapter 7: The Broken Ward",
  summary: "A fault in the barrier turns Hollowbrook's autumn festival night into a high-stakes race to keep the consecrated ash, blood-bound blades, and fractured alliances from coming apart as the entity hunts closer to town.",
  recap: "Previously on It Lives in Darkness: The storm broke. The entity dissolved—or was contained. The watch was chosen, officialized, or refused. But the ward at the anchor stake has a hairline fracture. And the autumn festival brings the whole town to the ridge.",
  entryScenes: { A: 0, B: 1, C: 2 },
  scenes: [
    {
      choiceId: "ilid_ch7_entry_A",
      prompt: "You chose the Voluntary Watch. The ridge is yours to guard. The festival tests that oath tonight.",
      nextScene: 3,
      options: [
        { id: "ilid_ch7_entry_a1", flags: ["ch6_outcome_A"], text: "Patrol the ridge road with Caleb and Evelyn—guardians on duty", nextScene: 3 }
      ]
    },
    {
      choiceId: "ilid_ch7_entry_B",
      prompt: "The state holds the watch. Protocol is public. But bureaucracy moves slow—and the entity doesn't wait.",
      nextScene: 3,
      options: [
        { id: "ilid_ch7_entry_b1", flags: ["ch6_outcome_B"], text: "Coordinate with Deputy Miller at the command post by the festival grounds", nextScene: 3 }
      ]
    },
    {
      choiceId: "ilid_ch7_entry_C",
      prompt: "You walked away. No watch. No oath. But the ridge remembers what you did—and the entity isn't done with you.",
      nextScene: 3,
      options: [
        { id: "ilid_ch7_entry_c1", flags: ["ch6_outcome_C"], text: "Meet the group at Miller's Diner—just friends at a festival, nothing more", nextScene: 3 }
      ]
    },
    {
      bg: "linear-gradient(180deg, #181e2c 0%, #080a12 100%)",
      lines: [
        { speaker: "Narrator", text: "Friday night. The autumn festival burns bright against the ridge—string lights strung between pines, the scent of fried dough and woodsmoke, a thousand townsfolk laughing beneath the same trees that hid a monster two weeks ago." },
        { when: "flag:ch6_outcome_A", speaker: "Evelyn", text: "The ward holds. Barely. A hairline crack at the third stake—where the entity's claws scored the iron. I've packed extra ash." },
        { when: "flag:ch6_outcome_B", speaker: "Miller", text: "State police perimeter at the treeline. Drones overhead. The official protocol says the entity is contained. My gut says otherwise." },
        { when: "flag:ch6_outcome_C", speaker: "Lucas", text: "No ward. No protocol. Just us, the festival, and a ridge that feels wrong tonight. The air tastes like copper again." },
        { speaker: "Maya", text: "Toby's playing the halftime show. Saxophone solo. He's been practicing for months." },
        { speaker: "{name}", text: "Then we make sure nothing interrupts it. Eyes on the treeline. Phones on. Flares ready." },
        { speaker: "Narrator", text: "The first firework blooms over the valley—gold and crimson, reflected in a thousand upturned faces. At the treeline, something reflects it back." }
      ],
      choiceId: "ilid_ch7_scene0",
      prompt: "The festival is in full swing. The ward has a fracture. How do you deploy the group?",
      timed: false,
      options: [
        { id: "ilid_7_0a", flags: ["patrol_ridge"], rel: { Caleb: 1 }, text: "Caleb and Evelyn take the ridge road stakes; you, Maya, and Hannah hold the festival perimeter", trait: "Bold", globalPct: 54, relDelta: 3, nextScene: 4 },
        { id: "ilid_7_0b", flags: ["anchor_festival"], rel: { Hannah: 1 }, text: "Everyone stays at the festival grounds—protect the crowd, let the ward hold", trait: "Analytical", globalPct: 46, relDelta: 3, nextScene: 5 }
      ]
    },
    {
      bg: "linear-gradient(180deg, #1a2230 0%, #090b14 100%)",
      lines: [
        { speaker: "Narrator", text: "The ridge road winds through wind-blasted pines. Festival music drifts up from the valley—muffled, distant, wrong in this context." },
        { when: "!flag:state_caleb_lost", speaker: "Caleb", text: "Third stake. The crack's worse than Evelyn said. Iron's peeling back like a wound." },
        { when: "flag:state_caleb_hostile", speaker: "Caleb", text: "Evelyn's ash isn't enough. We need blood on the iron. Mine. Now." },
        { when: "flag:state_caleb_loyal", speaker: "Caleb", text: "I'll hold the stake. You get the ash. We patch it before the entity feels the gap." },
        { when: "!flag:state_maya_lost", speaker: "Maya", text: "Toby's music carries up here. He's hitting every note. Proud of him." },
        { when: "flag:state_maya_hostile", speaker: "Maya", text: "If anything happens to Toby tonight, I'm burning this whole ridge down." },
        { when: "flag:state_maya_loyal", speaker: "Maya", text: "The festival's loud enough to mask our movement. We patch the ward and vanish back into the crowd." },
        { speaker: "Narrator", text: "A cold wind carries a sound from the valley—not music. A low, resonant hum. The ward is singing." }
      ],
      choiceId: "ilid_ch7_scene1",
      prompt: "The ward sings at the fractured stake. The entity is testing the gap. How do you seal it?",
      timed: true,
      options: [
        { id: "ilid_7_1a", flags: ["ash_patch"], rel: { Evelyn: 1 }, text: "Pour Evelyn's consecrated ash into the crack. Seal it with the old words", nextScene: 6 },
        { id: "ilid_7_1b", flags: ["blood_patch"], rel: { Caleb: 2 }, text: "Cut your palm. Press blood to the iron. The entity knows blood oaths", nextScene: 6 },
        { id: "ilid_7_1c", flags: ["flare_patch"], rel: { Devon: 1 }, text: "Ignite a magnesium flare. Weld the crack shut with pure light", nextScene: 6 }
      ]
    },
    {
      bg: "linear-gradient(180deg, #1c1824 0%, #080a10 100%)",
      lines: [
        { speaker: "Narrator", text: "The festival grounds pulse with life. Ferris wheel lights. Cotton candy stands. Families. Couples. The sheriff's deputies at the gates, radios crackling." },
        { speaker: "Hannah", text: "Perimeter's set. Salt lines at every treeline access point. UV floodlights on the midway corners." },
        { when: "!flag:state_devon_lost", speaker: "Devon", text: "Generator truck's behind the funhouse. Twelve hours of fuel. We're lit up like a stadium." },
        { when: "flag:state_devon_hostile", speaker: "Devon", text: "The sheriff's men don't know what they're guarding. I do. Stay out of my way." },
        { when: "flag:state_devon_loyal", speaker: "Devon", text: "I've got the north gate. Nobody enters the treeline without going through me." },
        { when: "!flag:state_toby_lost", speaker: "Toby", text: "Five minutes to curtain. My reed's good. My ankle's solid. Let's do this." },
        { when: "flag:state_toby_hostile", speaker: "Toby", text: "You're all pretending this is normal. It's not. The entity's here. I can feel it in my splint." },
        { speaker: "Narrator", text: "The PA system crackles. 'Ladies and gentlemen, for our halftime feature—Toby Varela on alto saxophone!'" }
      ],
      choiceId: "ilid_ch7_scene2",
      prompt: "Toby takes the stage. The perimeter holds. But the treeline shadows are moving.",
      timed: false,
      options: [
        { id: "ilid_7_2a", rel: { Maya: 1 }, text: "Watch Toby's solo. Keep the perimeter tight. Trust the ward", nextScene: 7 },
        { id: "ilid_7_2b", rel: { Lucas: 1 }, text: "Pull Lucas off the midway. Sweep the treeline with UV before the entity crosses", nextScene: 8 }
      ]
    },
    {
      bg: "linear-gradient(180deg, #1b121a 0%, #06070a 100%)",
      lines: [
        { when: "flag:ash_patch", speaker: "Evelyn", text: "The ash drinks the crack. The iron knits. The hum drops to a whisper. Good. It holds." },
        { when: "flag:blood_patch", speaker: "Caleb", text: "Blood on iron. The crack seals black and shiny. The hum screams—then dies. It knows me now." },
        { when: "flag:flare_patch", speaker: "Devon", text: "Magnesium white-hot. The crack welds shut. The hum shatters like glass. Clean. Fast. Done." },
        { when: "!flag:state_caleb_lost", speaker: "Caleb", text: "Third stake sealed. Eleven more to check. We move fast." },
        { when: "flag:state_caleb_hostile", speaker: "Caleb", text: "My blood's on that stake. The entity tasted it. It's coming for me specifically." },
        { when: "flag:state_caleb_loyal", speaker: "Caleb", text: "Patch holds. But we're not done. Festival's still going. People are still vulnerable." },
        { speaker: "Narrator", text: "A phone buzzes. Maya's name on the screen. Toby's solo is next. Get down here. Now." }
      ],
      choiceId: "ilid_ch7_scene3",
      prompt: "The stake is sealed. Toby's solo is minutes away. The festival needs you.",
      timed: false,
      options: [
        { id: "ilid_7_3a", rel: { Caleb: 1 }, text: "Sprint down the ridge road. Make the halftime show", nextScene: 9 },
        { id: "ilid_7_3b", rel: { Hannah: 1 }, text: "Split up. Caleb and Evelyn finish the stakes. You and Maya hit the festival", nextScene: 9 }
      ]
    },
    {
      bg: "linear-gradient(180deg, #1d141c 0%, #06080a 100%)",
      lines: [
        { speaker: "Narrator", text: "Toby steps to the mic. Spotlight hits brass. The crowd hushes. He breathes—and plays." },
        { speaker: "Narrator", text: "Take Five. Dave Brubeck. Cool, precise, soulful. Every note a middle finger to the darkness." },
        { when: "!flag:state_maya_lost", speaker: "Maya", text: "That's my brother. That's my brother." },
        { when: "flag:state_maya_hostile", speaker: "Maya", text: "He plays like nothing's wrong. Like we didn't almost die. Like the ridge isn't cracking." },
        { when: "flag:state_maya_loyal", speaker: "Maya", text: "He's brave. We all are. This music is the ward now." },
        { speaker: "Narrator", text: "The final note hangs. Applause erupts—thunderous, genuine. Toby bows, grinning." },
        { speaker: "Narrator", text: "Then the PA system screams. Feedback. Static. A voice underneath: THE DEBT IS PAID. THE WATCH BEGINS." }
      ],
      choiceId: "ilid_ch7_scene4",
      prompt: "The entity's voice cuts through the PA system. The crowd freezes. The ward fractures.",
      timed: true,
      options: [
        { id: "ilid_7_4a", flags: ["cut_power"], rel: { Lucas: 1 }, text: "Kill the PA power. Silence the entity's voice before panic spreads", nextScene: 10 },
        { id: "ilid_7_4b", flags: ["counter_broadcast"], rel: { Hannah: 1 }, text: "Seize the mic. Broadcast the unbinding frequency. Drown it out", nextScene: 10 },
        { id: "ilid_7_4c", flags: ["evacuate_calm"], rel: { Maya: 1 }, text: "Calm the crowd. Guide them to the shelters. Don't let them see fear", nextScene: 10 }
      ]
    },
    {
      bg: "linear-gradient(180deg, #1f0e16 0%, #05060a 100%)",
      lines: [
        { speaker: "Narrator", text: "Lucas falls in beside you. UV spotlights ready. The treeline looms—dense, dark, wrong." },
        { speaker: "Lucas", text: "Three access points. North gate, midway gap, service road. We sweep all three." },
        { when: "!flag:state_devon_lost", speaker: "Devon", text: "North gate's mine. Radio check every two minutes." },
        { when: "flag:state_devon_hostile", speaker: "Devon", text: "You're wasting time sweeping. The entity's at the festival. Inside the perimeter." },
        { when: "flag:state_devon_loyal", speaker: "Devon", text: "I'll hold the gate. You two sweep. Call if you see anything." },
        { speaker: "Narrator", text: "UV beams cut the darkness. At the midway gap—tracks. Fresh. Clawed. Leading into the festival grounds." }
      ],
      choiceId: "ilid_ch7_scene5",
      prompt: "Fresh claw tracks lead from the treeline into the midway. The entity is already inside.",
      timed: false,
      options: [
        { id: "ilid_7_5a", rel: { Lucas: 1 }, text: "Follow the tracks into the crowd. Hunt it before it hunts", nextScene: 11 },
        { id: "ilid_7_5b", rel: { Hannah: 1 }, text: "Radio the perimeter. Lock down the festival. Contain it in the open", nextScene: 11 }
      ]
    },
    {
      bg: "linear-gradient(180deg, #1c1620 0%, #06080a 100%)",
      lines: [
        { speaker: "Narrator", text: "You hit the festival grounds as Toby's final note dies. The crowd roars. Then the PA screams." },
        { speaker: "Narrator", text: "THE DEBT IS PAID. THE WATCH BEGINS." },
        { when: "!flag:state_maya_lost", speaker: "Maya", text: "Toby—get off the stage. Now." },
        { when: "flag:state_maya_hostile", speaker: "Maya", text: "I told you. I told you the ridge wasn't done." },
        { when: "flag:state_maya_loyal", speaker: "Maya", text: "Toby, come to me. We move together." },
        { when: "!flag:state_toby_lost", speaker: "Toby", text: "I heard it. Through my earpiece. It's not in the PA—it's in the ground." },
        { when: "flag:state_toby_hostile", speaker: "Toby", text: "Finally. You all hear it too. The voice in the earth." },
        { speaker: "{name}", text: "Everyone to the ferris wheel base. High ground. Defensible. Move!" }
      ],
      choiceId: "ilid_ch7_scene6",
      prompt: "The entity's voice shakes the festival. The crowd is panicking. You herd them to the ferris wheel.",
      timed: false,
      options: [
        { id: "ilid_7_6a", rel: { Caleb: 1 }, text: "Form a ring around the ferris wheel. Flares out. Hold the high ground", nextScene: 12 },
        { id: "ilid_7_6b", rel: { Devon: 1 }, text: "Load the crowd into the trucks. Mobile defense. Get them off the ridge", nextScene: 13 }
      ]
    },
    {
      bg: "linear-gradient(180deg, #1d121a 0%, #06070b 100%)",
      lines: [
        { when: "flag:cut_power", speaker: "Lucas", text: "Main breaker pulled. PA dies. Silence. The entity's voice cuts out mid-sentence." },
        { when: "flag:counter_broadcast", speaker: "Hannah", text: "Unbinding frequency broadcasting. The entity screams through the speakers—feedback loop tears the amp." },
        { when: "flag:evacuate_calm", speaker: "Maya", text: "Crowd moving. Calm. Ordered. Toward the school gym shelters. No stampede." },
        { when: "!flag:state_toby_lost", speaker: "Toby", text: "The silence is worse. The entity doesn't need the PA. It's in the roots." },
        { when: "flag:state_toby_hostile", speaker: "Toby", text: "Good job. You silenced the speaker. Now listen to the ground." },
        { speaker: "Narrator", text: "The ferris wheel lights flicker. A shadow detaches from the treeline—tall, crimson, antlered." }
      ],
      choiceId: "ilid_ch7_scene7",
      prompt: "The PA is dead. The entity steps from the treeline. The ferris wheel lights flicker.",
      timed: true,
      options: [
        { id: "ilid_7_7a", flags: ["flare_ring"], rel: { Caleb: 2 }, text: "Crack every flare. Form a ring of fire around the ferris wheel base", nextScene: 12 },
        { id: "ilid_7_7b", flags: ["uv_barrage"], rel: { Devon: 1 }, text: "Concentrate all UV spotlights on the entity. Blind it. Drive it back", nextScene: 12 },
        { id: "ilid_7_7c", flags: ["ash_circle"], rel: { Evelyn: 1 }, text: "Evelyn's ash in a circle. Consecrated ground. It cannot cross", nextScene: 12 }
      ]
    },
    {
      bg: "linear-gradient(180deg, #220e14 0%, #050609 100%)",
      lines: [
        { when: "flag:ilid_7_5a", speaker: "Narrator", text: "Tracks weave through the crowd—past the tilt-a-whirl, under the funhouse, toward the ferris wheel." },
        { when: "flag:ilid_7_5b", speaker: "Hannah", text: "Perimeter locked. Deputies at every gate. The entity is inside the fence with us." },
        { speaker: "Narrator", text: "A child screams. The entity rises behind the cotton candy stand—gaunt, crimson, antlers scraping the canopy." },
        { when: "!flag:state_caleb_lost", speaker: "Caleb", text: "FLARE! NOW!" },
        { when: "flag:state_caleb_hostile", speaker: "Caleb", text: "Finally. A straight fight. No wards. No words. Me and it." },
        { when: "flag:state_caleb_loyal", speaker: "Caleb", text: "Protect the civilians! Drive it toward the ferris wheel—we have the high ground!" },
        { speaker: "Narrator", text: "The entity shrieks. The crowd breaks. Panic is a living thing now." }
      ],
      choiceId: "ilid_ch7_scene8",
      prompt: "The entity manifests in the midway. Panic erupts. You have seconds to direct the chaos.",
      timed: true,
      options: [
        { id: "ilid_7_8a", rel: { Evelyn: 1 }, text: "Evelyn's ash—draw a line through the midway. Herd the entity, herd the crowd", nextScene: 12 },
        { id: "ilid_7_8b", rel: { Lucas: 1 }, text: "UV spotlights on the entity. Blind it. Push it toward the treeline", nextScene: 13 }
      ]
    },
    {
      bg: "linear-gradient(180deg, #1b0e16 0%, #05060a 100%)",
      lines: [
        { speaker: "Narrator", text: "The ferris wheel looms—steel ribs against the storm sky. You form a ring at its base. Flares. UV. Ash. Iron." },
        { when: "flag:flare_ring", speaker: "Caleb", text: "Magnesium ring complete. The entity paces the edge. It hates the light." },
        { when: "flag:uv_barrage", speaker: "Devon", text: "Four UV beams locked on target. The entity's skin smokes where the light hits." },
        { when: "flag:ash_circle", speaker: "Evelyn", text: "Consecrated circle closed. The entity cannot cross. But it can wait." },
        { when: "flag:ilid_7_8a", speaker: "Evelyn", text: "Ash line drawn. The entity's trapped in the midway. The crowd funnels to us." },
        { when: "!flag:state_maya_lost", speaker: "Maya", text: "Toby's behind me. The crowd's behind me. Nothing crosses this line." },
        { when: "flag:state_maya_hostile", speaker: "Maya", text: "You want them? Come through me. I've been waiting two weeks for this." },
        { when: "flag:state_maya_loyal", speaker: "Maya", text: "We hold. Together. The way we swore we would." },
        { speaker: "Narrator", text: "The entity rears. Antlers catching festival lights. It doesn't attack—it speaks." }
      ],
      choiceId: "ilid_ch7_scene9",
      prompt: "The entity holds at the flare ring. It speaks: SIX STOOD. SIX FELL. THE SEVENTH CLAIMS THE REST.",
      timed: false,
      options: [
        { id: "ilid_7_9a", flags: ["challenge_entity"], rel: { Caleb: 1 }, text: "Challenge it. Name the six. Deny the seventh. Force it to obey the ward", nextScene: 14 },
        { id: "ilid_7_9b", flags: ["reinforce_ward"], rel: { Hannah: 1 }, text: "Feed the ward. Blood on the stakes. Ash in the cracks. Make the circle absolute", nextScene: 15 }
      ]
    },
    {
      bg: "linear-gradient(180deg, #1c1620 0%, #06080a 100%)",
      lines: [
        { speaker: "Narrator", text: "Devon's Bronco. Caleb's pickup. Engines roaring over panicked screams. Loading civilians—families, deputies, teenagers." },
        { when: "!flag:state_devon_lost", speaker: "Devon", text: "Bronco's full. Twenty souls. Caleb's got fifteen. We move now." },
        { when: "flag:state_devon_hostile", speaker: "Devon", text: "My truck. My rules. You want a seat? Earn it." },
        { when: "flag:state_devon_loyal", speaker: "Devon", text: "Rear guard's mine. You drive. I'll hold the tailgate." },
        { when: "!flag:state_toby_lost", speaker: "Toby", text: "I'm not leaving. I'm bait. Drive me to the anchor stake." },
        { when: "flag:state_toby_hostile", speaker: "Toby", text: "Take the civilians. I'll draw it. I know what I am now." },
        { when: "flag:state_toby_loyal", speaker: "Toby", text: "Put me in the truck bed. UV spotlight. I'll watch the rear." },
        { speaker: "Narrator", text: "The convoy tears down the ridge road. The entity follows—bounding alongside, keeping pace at sixty miles an hour." }
      ],
      choiceId: "ilid_ch7_scene10",
      prompt: "The convoy flees down the ridge road. The entity runs alongside—keeping pace, not attacking.",
      timed: false,
      options: [
        { id: "ilid_7_10a", rel: { Caleb: 1 }, text: "Turn the trucks around. Ram it. Fight on our terms", nextScene: 16 },
        { id: "ilid_7_10b", rel: { Hannah: 1 }, text: "Push for the anchor stake. The ward is the only thing that stops it", nextScene: 17 }
      ]
    },
    {
      bg: "linear-gradient(180deg, #241018 0%, #05060a 100%)",
      lines: [
        { speaker: "{name}", text: "Six stood. Caleb. Maya. Devon. Hannah. Lucas. Me. You count Toby as the seventh?" },
        { speaker: "Narrator", text: "The entity's hollow eyes fix on Toby. THE YOUNGEST. THE UNBOUND. THE KEY." },
        { when: "!flag:state_toby_lost", speaker: "Toby", text: "I'm not unbound. I'm bound to them. All of them. That's the oath." },
        { when: "flag:state_toby_hostile", speaker: "Toby", text: "Maybe I am the seventh. Maybe that's why you've been hunting me." },
        { when: "flag:state_toby_loyal", speaker: "Toby", text: "Six stood. Seven stand now. Count again, monster." },
        { speaker: "Narrator", text: "The entity hesitates. The ward flares—golden light along the stake line, visible even from the festival grounds." }
      ],
      choiceId: "ilid_ch7_scene11",
      prompt: "The entity hesitates. The ward flares. Toby claims his place in the oath.",
      timed: true,
      options: [
        { id: "ilid_7_11a", flags: ["toby_oath"], rel: { Toby: 2 }, text: "Affirm Toby's oath. Seven stand together. Drive the entity back with unified will", nextScene: 18 },
        { id: "ilid_7_11b", flags: ["entity_feints"], rel: { Evelyn: 1 }, text: "Don't trust the hesitation. Strike now—ash, UV, and iron while it wavers", nextScene: 18 }
      ]
    },
    {
      bg: "linear-gradient(180deg, #1d121a 0%, #06070b 100%)",
      lines: [
        { speaker: "Hannah", text: "Blood on the ferris wheel struts. Ash in the grass. The circle becomes absolute." },
        { when: "!flag:state_caleb_lost", speaker: "Caleb", text: "My blood. Maya's. Devon's. Hannah's. Lucas's. Yours. Toby's. Seven drops." },
        { when: "flag:state_caleb_hostile", speaker: "Caleb", text: "Take it. My blood's already on the ridge. What's one more drop?" },
        { when: "flag:state_caleb_loyal", speaker: "Caleb", text: "We bleed together. The ward drinks deep. The entity screams." },
        { speaker: "Narrator", text: "The circle flares—blinding gold. The entity recoils, form destabilizing, edges fraying into light." }
      ],
      choiceId: "ilid_ch7_scene12",
      prompt: "The ward goes absolute. The entity destabilizes. The festival crowd watches from the ferris wheel cars—trapped, witnessing.",
      timed: false,
      options: [
        { id: "ilid_7_12a", rel: { Evelyn: 1 }, text: "Push the advantage. Drive the entity to the anchor stake. End it at the source", nextScene: 19 },
        { id: "ilid_7_12b", rel: { Caleb: 1 }, text: "Hold the circle. Let the ward consume it. No more chasing. No more running", nextScene: 19 }
      ]
    },
    {
      bg: "linear-gradient(180deg, #220e14 0%, #050609 100%)",
      lines: [
        { speaker: "Narrator", text: "Caleb slams the pickup into reverse. The entity matches speed—grinning." },
        { speaker: "Caleb", text: "Hold on! Iron meets bone!" },
        { speaker: "Narrator", text: "Impact. Steel crunches. The entity shatters—light exploding outward, not blood." },
        { when: "!flag:state_caleb_lost", speaker: "Caleb", text: "It's not dead. It's scattered. Reforming behind us." },
        { when: "flag:state_caleb_hostile", speaker: "Caleb", text: "Good. Let it reform. I'll break it again. And again. Forever if I have to." },
        { when: "flag:state_caleb_loyal", speaker: "Caleb", text: "We bought time. The stake line is ahead. Push for the anchor." },
        { speaker: "Narrator", text: "The convoy accelerates. The entity's motes of light stream after them—herding them." }
      ],
      choiceId: "ilid_ch7_scene13",
      prompt: "The entity shattered but reforms. It's herding the convoy toward the anchor stake.",
      timed: false,
      options: [
        { id: "ilid_7_13a", rel: { Evelyn: 1 }, text: "The anchor stake is the trap. Drive into it. Use the ward against the entity", nextScene: 20 },
        { id: "ilid_7_13b", rel: { Hannah: 1 }, text: "Break formation. Scatter the trucks. Deny it a single target", nextScene: 20 }
      ]
    },
    {
      bg: "linear-gradient(180deg, #1b121a 0%, #05060a 100%)",
      lines: [
        { speaker: "Narrator", text: "The anchor stake appears—rusted iron, 1922 ribbon, the ward's heart." },
        { when: "!flag:state_devon_lost", speaker: "Devon", text: "Trucks in a circle around the stake. Civilians in the center. We make our stand here." },
        { when: "flag:state_devon_hostile", speaker: "Devon", text: "This is my stake. My circle. You all just showed up for the finale." },
        { when: "flag:state_devon_loyal", speaker: "Devon", text: "Perimeter set. Flares, UV, ash, iron. Nobody dies tonight." },
        { when: "!flag:state_toby_lost", speaker: "Toby", text: "The entity's stopping. It knows what this place is. It's afraid." },
        { when: "flag:state_toby_hostile", speaker: "Toby", text: "It's not afraid. It's waiting. For me to step into the circle." },
        { when: "flag:state_toby_loyal", speaker: "Toby", text: "We stand together. Seven. The ward holds. We hold." }
      ],
      choiceId: "ilid_ch7_scene14",
      prompt: "The convoy circles the anchor stake. The entity closes in. The final stand begins.",
      timed: true,
      options: [
        { id: "ilid_7_14a", flags: ["final_stand_unity"], rel: { Evelyn: 1, Caleb: 1, Maya: 1 }, text: "All seven step into the circle. Speak the unbinding. Burn the marrow. End it", nextScene: 21 },
        { id: "ilid_7_14b", flags: ["final_stand_sacrifice"], rel: { Caleb: 2 }, text: "You and Caleb hold the entity. The others speak the words. Accept the cost", nextScene: 22 }
      ]
    },
    {
      bg: "linear-gradient(180deg, #1e1826 0%, #080a10 100%)",
      lines: [
        { when: "flag:toby_oath", speaker: "Toby", text: "Six stood. Seven stand. We are the ward." },
        { when: "flag:entity_feints", speaker: "Evelyn", text: "Ash and UV in its face. The entity burns—not light, fire." },
        { speaker: "Narrator", text: "The entity's form collapses inward. Light implodes. The ward sings—a pure tone that shatters glass for miles." },
        { when: "!flag:state_caleb_lost", speaker: "Caleb", text: "It's done. The ridge is quiet. Finally quiet." },
        { when: "flag:state_caleb_hostile", speaker: "Caleb", text: "Don't turn your back. Things that burn always leave embers." },
        { when: "flag:state_caleb_loyal", speaker: "Caleb", text: "We did it. Together. Seven stood. Seven won." },
        { speaker: "Narrator", text: "The festival lights stabilize. The PA hums clean. Toby's saxophone case clicks shut in the distance." }
      ],
      choiceId: "ilid_ch7_scene15",
      prompt: "The entity is destroyed. The ward sings. The festival continues. But the ridge remembers. The entity's essence drifts toward the anchor stake—drawn to the ward's heart.",
      timed: false,
      options: [
        { id: "ilid_7_15a", rel: { Evelyn: 1 }, text: "Race to the anchor stake. The ward pulled it there—finish what the festival started", nextScene: 20 },
        { id: "ilid_7_15b", rel: { Caleb: 1 }, text: "Hold the festival perimeter. The ward sings here too. Guard the crowd", nextScene: 20 }
      ]
    },
    {
      bg: "linear-gradient(180deg, #1b0e16 0%, #05060a 100%)",
      lines: [
        { when: "flag:ilid_7_12a", speaker: "Evelyn", text: "Drive it to the source. The anchor stake. The ward begins there." },
        { when: "flag:ilid_7_12b", speaker: "Caleb", text: "Hold the circle. The ward is the cage. Let it eat the entity whole." },
        { speaker: "Narrator", text: "The entity's form frays. Motes of light peel away, drifting toward the anchor stake—drawn to it." },
        { when: "!flag:state_toby_lost", speaker: "Toby", text: "It's not fleeing. It's going home. The anchor is where it was born." },
        { when: "flag:state_toby_hostile", speaker: "Toby", text: "Good. Let it go home. I'll meet it there." },
        { when: "flag:state_toby_loyal", speaker: "Toby", text: "We move as one. The anchor stake. Now." }
      ],
      choiceId: "ilid_ch7_scene16",
      prompt: "The entity flees toward the anchor stake. The ward pulls it. You follow.",
      timed: false,
      options: [
        { id: "ilid_7_16a", rel: { Evelyn: 1 }, text: "Race the entity to the anchor. Be there when it arrives", nextScene: 20 },
        { id: "ilid_7_16b", rel: { Caleb: 1 }, text: "Let the ward pull it. Meet it at the stake with seven blades ready", nextScene: 20 }
      ]
    },
    {
      bg: "linear-gradient(180deg, #1f0e16 0%, #05060a 100%)",
      lines: [
        { when: "flag:ilid_7_13a", speaker: "Evelyn", text: "The stake is the trap. Drive into the ward. Let the entity hit the absolute circle at full speed." },
        { when: "flag:ilid_7_13b", speaker: "Hannah", text: "Scatter. Deny it a mass. Force it to choose—fragment its attention." },
        { speaker: "Narrator", text: "The convoy hits the anchor stake circle. The entity slams into the ward—light exploding, shockwave flattening grass." },
        { when: "!flag:state_caleb_lost", speaker: "Caleb", text: "It's stuck. The ward has it pinned. Finish it." },
        { when: "flag:state_caleb_hostile", speaker: "Caleb", text: "Pinned. Good. Now I can take it apart." },
        { when: "flag:state_caleb_loyal", speaker: "Caleb", text: "Hold the line. Everyone—speak the words. Now." }
      ],
      choiceId: "ilid_ch7_scene17",
      prompt: "The entity is pinned at the anchor stake by the ward. It thrashes, screaming. The final moment.",
      timed: true,
      options: [
        { id: "ilid_7_17a", flags: ["final_unbinding"], rel: { Evelyn: 2, Caleb: 1 }, text: "Seven blades. Seven voices. Unbind. Burn. End the watch forever", nextScene: 20 },
        { id: "ilid_7_17b", flags: ["final_containment"], rel: { Hannah: 1, Devon: 1 }, text: "Seal it in the strongbox. Bury it deep. Let the earth keep the secret", nextScene: 20 }
      ]
    },
    {
      bg: "linear-gradient(180deg, #1b2234 0%, #090b10 100%)",
      lines: [
        { when: "flag:final_stand_unity", speaker: "{name}", text: "Seven stand. Seven strike. The marrow burns. The ribbons ignite. The entity sings." },
        { speaker: "Narrator", text: "Golden light rises from the stake line. The entity's scream becomes a choir. The ridge stitches itself back together." },
        { when: "!flag:state_caleb_lost", speaker: "Caleb", text: "It's over. The watch is chosen now. Not forced. Chosen." },
        { when: "flag:state_caleb_hostile", speaker: "Caleb", text: "The ward holds. But I'll be watching. Always watching." },
        { when: "flag:state_caleb_loyal", speaker: "Caleb", text: "We did it. Together. No secrets. No lies. Just us." }
      ],
      choiceId: "ilid_ch7_scene18",
      prompt: "The entity is unbound. The marrow burns. The watch transforms from burden to choice.",
      timed: false,
      options: [
        { id: "ilid_7_18a", rel: { Evelyn: 1 }, text: "The ward holds. The entity is gone. But the anchor stake still hums—something remains", nextScene: 20 },
        { id: "ilid_7_18b", rel: { Hannah: 1 }, text: "The protocol is public. The state watches. But the ridge has its own memory", nextScene: 20 }
      ]
    },
    {
      bg: "linear-gradient(180deg, #241018 0%, #05060a 100%)",
      lines: [
        { when: "flag:final_stand_sacrifice", speaker: "Caleb", text: "I'll hold it. You speak the words. Go." },
        { speaker: "Narrator", text: "Caleb steps outside the circle. The entity turns—hollow eyes locking on him." },
        { when: "!flag:state_caleb_lost", speaker: "Caleb", text: "Seven stood. One pays. That's the math." },
        { when: "flag:state_caleb_hostile", speaker: "Caleb", text: "You want a debt paid? Here's the payment." },
        { when: "flag:state_caleb_loyal", speaker: "Caleb", text: "Tell Maya I'm sorry. Tell Toby... tell him I was proud." },
        { speaker: "{name}", text: "NO—" },
        { speaker: "Narrator", text: "The entity takes him. Light consumes them both. The unbinding completes. Caleb is gone." },
        { when: "!flag:state_maya_lost", speaker: "Maya", text: "CALEB! NO—" },
        { speaker: "Narrator", text: "The ward flares. The entity dissolves. Caleb's pocketknife clatters onto the iron stake—the only thing left." }
      ],
      choiceId: "ilid_ch7_scene19",
      prompt: "Caleb sacrificed himself. The entity is unbound. The ward holds. But the cost is unbearable.",
      timed: false,
      options: [
        { id: "ilid_7_19a", flags: ["sacrificed_caleb"], rel: { Evelyn: 1, Maya: 1 }, text: "Honor Caleb's sacrifice. The watch continues—chosen, shared, earned", nextScene: 21 },
        { id: "ilid_7_19b", flags: ["sacrificed_caleb"], rel: { Hannah: 1, Toby: 1 }, text: "Document Caleb's sacrifice. The state records the cost. The ridge remembers", nextScene: 21 },
        { id: "ilid_7_19c", flags: ["sacrificed_caleb"], rel: { Devon: 1, Lucas: 1 }, text: "Caleb's gone. The entity's gone. The ridge is empty. Walk away", nextScene: 21 }
      ]
    },
    {
      bg: "linear-gradient(180deg, #1b0e16 0%, #05060a 100%)",
      lines: [
        { when: "flag:ilid_7_16a", speaker: "Evelyn", text: "We beat it here. The ward is ready. The ash, the blades, the blood—waiting." },
        { when: "flag:ilid_7_16b", speaker: "Caleb", text: "Seven blades in the dirt. Seven voices ready. It walks into our trap." },
        { speaker: "Narrator", text: "The entity crests the ridge. Stops. Sees the circle. The blades. The seven figures." },
        { when: "!flag:state_toby_lost", speaker: "Toby", text: "It knows. It knows we're not prey. We're the ward." },
        { when: "flag:state_toby_hostile", speaker: "Toby", text: "Come on, then. I'm right here." },
        { when: "flag:state_toby_loyal", speaker: "Toby", text: "Together. Seven. Now." }
      ],
      choiceId: "ilid_ch7_scene20",
      prompt: "The entity arrives at the anchor stake. Seven stand ready. The final confrontation.",
      timed: true,
      options: [
        { id: "ilid_7_20a", flags: ["final_unity"], rel: { Evelyn: 1, Caleb: 1, Maya: 1 }, text: "All seven strike as one. Blades, ash, blood, voice. Unbind it completely", nextScene: 21 },
        { id: "ilid_7_20b", flags: ["final_sacrifice_toby"], rel: { Toby: 2 }, text: "Toby steps forward. The youngest. The key. He pays the debt for all of you", nextScene: 21 }
      ]
    },
    {
      bg: "linear-gradient(180deg, #1b2234 0%, #090b10 100%)",
      lines: [
        { when: "flag:final_unbinding", speaker: "Narrator", text: "Seven blades. Seven voices. The marrow burns. The entity's scream becomes a song—then silence. Golden light rises, stitching the ridge." },
        { when: "flag:final_containment", speaker: "Narrator", text: "The strongbox sinks into the earth. The entity's light fades—not destroyed, contained. The ridge goes quiet." },
        { when: "flag:final_unity", speaker: "{name}", text: "Seven stood. Seven struck. Seven won. The ward is absolute." },
        { when: "flag:final_sacrifice_toby", speaker: "Toby", text: "I'm the youngest. The unbound. I pay." },
        { speaker: "Narrator", text: "Toby steps forward. The entity takes him—light consuming light. The unbinding completes. Toby is gone." },
        { when: "!flag:state_maya_lost", speaker: "Maya", text: "TOBY! NO—" },
        { speaker: "Narrator", text: "The ward flares. The entity dissolves. Toby's saxophone case clatters onto the iron stake—the only thing left." },
        { when: "flag:sacrificed_caleb", speaker: "Caleb", text: "Caleb's knife is here. He paid. We all paid." },
        { when: "!flag:state_caleb_lost", speaker: "Caleb", text: "The watch continues. Chosen. Shared. Earned." },
        { when: "flag:state_caleb_hostile", speaker: "Caleb", text: "The ward holds. But the cost... the cost changes everything." },
        { when: "flag:state_caleb_loyal", speaker: "Caleb", text: "We won. Together. But the empty space beside me... it echoes." }
      ],
      choiceId: "ilid_ch7_scene21",
      prompt: "The entity is unbound. The cost is paid. The ridge is quiet. What remains?",
      timed: false,
      options: [
        { id: "ilid_7_21a", flags: ["ch7_outcome_A"], rel: { Evelyn: 1, Caleb: 1, Maya: 1 }, text: "The ward holds. The watch continues—chosen, shared, eternal", endingTitle: "The Eternal Ward", endingType: "Chapter 7 Complete", endingDesc: "You unbound the entity at the anchor stake. The ward is absolute. The watch is yours forever." },
        { id: "ilid_7_21b", flags: ["ch7_outcome_B"], rel: { Hannah: 1, Toby: 1 }, text: "The protocol is public. The state monitors. The ridge is documented", endingTitle: "The Documented Ridge", endingType: "Chapter 7 Complete", endingDesc: "The entity is unbound. The ward holds. The state now watches with open records." },
        { id: "ilid_7_21c", flags: ["ch7_outcome_C"], rel: { Devon: 1, Lucas: 1 }, text: "The entity is gone. The ridge is free. No watch. No ward. Just peace", endingTitle: "The Silent Ridge", endingType: "Chapter 7 Complete", endingDesc: "You destroyed the entity. The ward burned out. The ridge is empty. You walk away." }
      ]
    }
  ]
};