window.ILID_CHAPTER_8 = {
  id: "ilid_ch8",
  number: 8,
  title: "Chapter 8: Into the Hollow",
  summary: "The point of no return deep inside the timberline where old resentments boil over, friendships hit their breaking point, Toby steps up with a decisive role rather than staying on the sidelines, and past trust or abandonment shapes who backs your plan before the finale.",
  recap: "Previously on It Lives in Darkness: The entity was unbound at the anchor stake. The ward holds. But the ridge still hums. Now the group pushes deeper into the Hollow—where the original oath was made, where the Pale Whisperer was born, and where the timber lease's rotten heart still beats.",
  entryScenes: { A: 0, B: 1, C: 2 },
  scenes: [
    {
      choiceId: "ilid_ch8_entry_A",
      prompt: "You chose the Eternal Ward. The ridge is yours to guard forever. The Hollow awaits.",
      nextScene: 3,
      options: [
        { id: "ilid_ch8_entry_a1", flags: ["ch7_outcome_A"], text: "Lead the guardians into the Hollow—ward in hand, blades ready", nextScene: 3 }
      ]
    },
    {
      choiceId: "ilid_ch8_entry_B",
      prompt: "The state holds the watch. Protocol is documented. But the Hollow doesn't recognize jurisdiction.",
      nextScene: 3,
      options: [
        { id: "ilid_ch8_entry_b1", flags: ["ch7_outcome_B"], text: "Coordinate with state liaisons at the Hollow's edge—official oversight", nextScene: 3 }
      ]
    },
    {
      choiceId: "ilid_ch8_entry_C",
      prompt: "You walked away. No watch. No ward. But the Hollow calls anyway—and it remembers who broke the oath.",
      nextScene: 3,
      options: [
        { id: "ilid_ch8_entry_c1", flags: ["ch7_outcome_C"], text: "Meet the group at the trailhead—friends, not guardians", nextScene: 3 }
      ]
    },
    {
      bg: "linear-gradient(180deg, #181e2c 0%, #080a12 100%)",
      lines: [
        { speaker: "Narrator", text: "The Hollow opens before you—a bowl of ancient pines where sunlight never fully reaches the forest floor. The air is thicker here, scented with damp earth and something older. Iron. Blood." },
        { when: "flag:ch7_outcome_A", speaker: "Evelyn", text: "The ward hums at my hip. The Hollow *knows* we're coming. It's been waiting." },
        { when: "flag:ch7_outcome_B", speaker: "Miller", text: "State police perimeter at the ridge line. Drones can't penetrate the canopy. We're on our own in there." },
        { when: "flag:ch7_outcome_C", speaker: "Lucas", text: "No ward. No state. Just us and the trees. Feels like sixth grade all over again." },
        { when: "!flag:state_caleb_lost", speaker: "Caleb", text: "Seven blades. Six if you count the one Caleb left behind." },
        { when: "flag:sacrificed_caleb", speaker: "Maya", text: "Caleb's knife is in my pack. He's *with* us. Even now." },
        { when: "!flag:state_toby_lost", speaker: "Toby", text: "I'm not staying behind. This is where it started. This is where I make it right." },
        { when: "flag:state_toby_hostile", speaker: "Toby", text: "You all act like I'm a kid. I've paid more than any of you. *I'll decide what I do*." },
        { speaker: "{name}", text: "We move at dawn. The Hollow doesn't wait." }
      ],
      choiceId: "ilid_ch8_scene0",
      prompt: "Dawn breaks over the Hollow. The group stands at the threshold. How do you enter?",
      timed: false,
      options: [
        { id: "ilid_8_0a", flags: ["enter_united"], rel: { Evelyn: 1 }, text: "Move as one unit. Ward forward. Blades ready. No stragglers.", nextScene: 4 },
        { id: "ilid_8_0b", flags: ["enter_scout"], rel: { Lucas: 1 }, text: "Send Lucas and Hannah ahead to scout the old oath site. Main group follows.", nextScene: 5 }
      ]
    },
    {
      bg: "linear-gradient(180deg, #1c1824 0%, #080a10 100%)",
      lines: [
        { speaker: "Narrator", text: "Lucas and Hannah slip ahead—silent, UV lamps dimmed. The main group holds at the treeline." },
        { speaker: "Lucas", text: "Oath site's clear. But the ribbons... they're *new*. Someone's been here recently." },
        { speaker: "Hannah", text: "Fresh crimson. Tied in the old knots. Not our knots. Different hands." },
        { speaker: "Narrator", text: "A figure stands at the fissure's edge—motionless, watching. County forestry jacket. Waffle-tread boots." },
        { speaker: "Lucas", text: "Vance. He beat us here." },
        { when: "!flag:state_devon_lost", speaker: "Devon", text: "Radio check. Vance is at the oath site. He's *waiting*." },
        { when: "flag:state_devon_hostile", speaker: "Devon", text: "Vance. The man who put the marrow in the sheriff's vault. I should put a round in him." },
        { when: "flag:state_devon_loyal", speaker: "Devon", text: "Vance knows the Hollow. We need what he knows. Even if I don't trust him." }
      ],
      choiceId: "ilid_ch8_scene1",
      prompt: "Vance waits at the oath site. Fresh ribbons mark the fissure. He's been expecting you.",
      timed: false,
      options: [
        { id: "ilid_8_1a", rel: { Hannah: 1 }, text: "Approach Vance calmly. He has answers we need.", nextScene: 6 },
        { id: "ilid_8_1b", rel: { Caleb: 1 }, text: "Confront Vance. Force him to explain the fresh ribbons.", nextScene: 6 }
      ]
    },
    {
      bg: "linear-gradient(180deg, #1a2230 0%, #090b14 100%)",
      lines: [
        { speaker: "Narrator", text: "The group moves in a tight wedge. Evelyn's ward glows faintly at the point. The pines close overhead like cathedral ribs." },
        { when: "!flag:state_caleb_lost", speaker: "Caleb", text: "Left flank secure. The ward's pushing back the gloom. Good." },
        { when: "flag:state_caleb_hostile", speaker: "Caleb", text: "I'm not here to hold hands. I'm here to kill whatever's at the center." },
        { when: "flag:state_caleb_loyal", speaker: "Caleb", text: "We protect each other. That's the only formation that matters." },
        { when: "!flag:state_maya_lost", speaker: "Maya", text: "Toby's at my right shoulder. He's not a liability. He's *sharp*." },
        { when: "flag:state_maya_hostile", speaker: "Maya", text: "If Toby gets hurt, I'm not coming back for the rest of you." },
        { when: "flag:state_maya_loyal", speaker: "Maya", text: "We're a circle. No gaps. No weak links." },
        { speaker: "Narrator", text: "The ground slopes downward. Ahead, the earth splits—a fissure venting cold mist. The original oath site." }
      ],
      choiceId: "ilid_ch8_scene2",
      prompt: "The fissure yawns before you—the birthplace of the oath. The ward pulses. How do you proceed?",
      timed: false,
      options: [
        { id: "ilid_8_2a", rel: { Evelyn: 1 }, text: "Evelyn leads the ward into the fissure. Everyone follows the light.", nextScene: 6 },
        { id: "ilid_8_2b", rel: { Caleb: 1 }, text: "Caleb takes point into the dark. Ward holds the rear.", nextScene: 6 }
      ]
    },
    {
      bg: "linear-gradient(180deg, #1b121a 0%, #06070a 100%)",
      lines: [
        { speaker: "Narrator", text: "The ward's light pushes into the fissure. Cold mist clings to skin. The walls show ancient tool marks—pickaxes, not machinery." },
        { speaker: "Evelyn", text: "1922. Your great-grandmother's crew. They dug this by hand. Following the vein." },
        { when: "!flag:state_toby_lost", speaker: "Toby", text: "The vein. The entity's *root*." },
        { when: "flag:state_toby_hostile", speaker: "Toby", text: "Great-grandmother. Bloodline. Destiny. *Spare me the fairy tale*." },
        { when: "flag:state_toby_loyal", speaker: "Toby", text: "My family started this. My family *ends* it." },
        { speaker: "Narrator", text: "The fissure opens into a cavern. At its center: a stone altar. Six rusted pocketknives driven into the rock. A seventh slot—empty." }
      ],
      choiceId: "ilid_ch8_scene3",
      prompt: "The cavern reveals the original altar. Six knives. One empty slot. The oath waits to be completed.",
      timed: false,
      options: [
        { id: "ilid_8_3a", rel: { Evelyn: 1 }, text: "Place the seventh knife. Complete the circle. Seal the Hollow.", nextScene: 7 },
        { id: "ilid_8_3b", rel: { Lucas: 1 }, text: "Study the altar first. The knife slots have inscriptions. Read them.", nextScene: 8 }
      ]
    },
    {
      bg: "linear-gradient(180deg, #1e1826 0%, #080a10 100%)",
      lines: [
        { speaker: "Narrator", text: "Vance doesn't flinch as the group approaches. His weathered hands rest on a fresh ribbon—tying it to a fissure vent." },
        { speaker: "Vance", text: "You're late. The lease expired forty years ago. The entity *woke up* because you kids broke the seal." },
        { when: "!flag:state_caleb_lost", speaker: "Caleb", text: "The lease was a lie. You knew. You *fed* it the marrow." },
        { when: "flag:state_caleb_hostile", speaker: "Caleb", text: "Forty-six years you walked that line. *How many died* while you 'managed' it?" },
        { when: "flag:state_caleb_loyal", speaker: "Caleb", text: "You tried to rebind it. You failed. Now *we're* here to finish it." },
        { speaker: "Vance", text: "I didn't fail. I *delayed*. The timber lease bound the entity to the *land*. You unbound it from the land. Now it's bound to *blood*." },
        { when: "!flag:state_toby_lost", speaker: "Toby", text: "Bound to blood. *My* blood. The youngest. The unbound." },
        { when: "flag:state_toby_hostile", speaker: "Toby", text: "So that's the game. I'm the sacrifice. *Thanks for the heads up*." },
        { when: "flag:state_toby_loyal", speaker: "Toby", text: "Then we bleed *together*. Seven stand. Seven pay. That's the math." }
      ],
      choiceId: "ilid_ch8_scene4",
      prompt: "Vance reveals the truth: the entity is now bound to blood. Toby is the key.",
      timed: false,
      options: [
        { id: "ilid_8_4a", rel: { Evelyn: 1 }, text: "Work with Vance. He knows the Hollow's geometry. We need his map.", nextScene: 9 },
        { id: "ilid_8_4b", rel: { Hannah: 1 }, text: "Vance is the problem. Arrest him. Take his notes. We'll navigate alone.", nextScene: 9 }
      ]
    },
    {
      bg: "linear-gradient(180deg, #1b0e16 0%, #05060a 100%)",
      lines: [
        { speaker: "Narrator", text: "The seventh knife slides into the empty slot. The altar *drinks* it. Iron meets stone with a sound like a heartbeat." },
        { speaker: "Evelyn", text: "The circle closes. The ward flares—gold light racing through the fissure veins." },
        { when: "!flag:state_toby_lost", speaker: "Toby", text: "The empty slot... it wasn't for a knife. It was for *me*." },
        { when: "flag:state_toby_hostile", speaker: "Toby", text: "You *knew*. All of you. The seventh slot was always for the youngest." },
        { when: "flag:state_toby_loyal", speaker: "Toby", text: "Then I'll be the seventh. *Gladly*." },
        { speaker: "Narrator", text: "The cavern shakes. Dust falls. The entity's roar echoes from deeper—*not anger. Summons*." }
      ],
      choiceId: "ilid_ch8_scene5",
      prompt: "The circle closes. The entity is summoned. The Hollow awakens.",
      timed: true,
      options: [
        { id: "ilid_8_5a", flags: ["toby_accepted"], rel: { Toby: 2 }, text: "Toby steps to the altar center. He *is* the seventh. The ward anchors on him.", nextScene: 10 },
        { id: "ilid_8_5b", flags: ["ward_reinforced"], rel: { Evelyn: 1 }, text: "Evelyn pours ash on the blades. Reinforce the ward. Hold the line without sacrifice.", nextScene: 11 }
      ]
    },
    {
      bg: "linear-gradient(180deg, #1f0e16 0%, #05060a 100%)",
      lines: [
        { speaker: "Narrator", text: "Hannah traces her fingers over the knife slots. Each bears a name. A date. A promise." },
        { speaker: "Hannah", text: "1922. Eleanor Varela. 'I will hold the line.' 1954. Thomas Miller. 'I will watch.' 1978. Evelyn Thorne. 'I will bind.' 2020. Six names. Six promises." },
        { speaker: "Lucas", text: "The seventh slot... no name carved. Just a date. *October 2024*." },
        { when: "!flag:state_toby_lost", speaker: "Toby", text: "My birth month. They carved the date before I was born." },
        { when: "flag:state_toby_hostile", speaker: "Toby", text: "Predestined. *Planned*. You all knew." },
        { when: "flag:state_toby_loyal", speaker: "Toby", text: "Then my name goes there. *Now*." },
        { speaker: "Narrator", text: "A faint glow pulses from the seventh slot. The altar *waits* for the knife." }
      ],
      choiceId: "ilid_ch8_scene6",
      prompt: "The altar reveals the prophecy. The seventh slot was carved for Toby in 2024.",
      timed: false,
      options: [
        { id: "ilid_8_6a", rel: { Evelyn: 1 }, text: "Place Toby's knife. Complete the prophecy. He accepts his role.", nextScene: 10 },
        { id: "ilid_8_6b", rel: { Caleb: 1 }, text: "Refuse the prophecy. Toby doesn't die for a carved date. We find another way.", nextScene: 12 }
      ]
    },
    {
      bg: "linear-gradient(180deg, #1b2234 0%, #090b10 100%)",
      lines: [
        { speaker: "Narrator", text: "Toby's knife slides home. The altar *sings*. Gold light erupts—not from the blades. From *Toby*." },
        { when: "!flag:state_toby_lost", speaker: "Toby", text: "I feel it. The entity. It's not *out there*. It's *in here*. In the blood. In the oath." },
        { when: "flag:state_toby_hostile", speaker: "Toby", text: "So this is it. I become the ward. The jailer. *Forever*." },
        { when: "flag:state_toby_loyal", speaker: "Toby", text: "Seven stood. Seven *stand*. I'm the anchor. *Proudly*." },
        { when: "!flag:state_caleb_lost", speaker: "Caleb", text: "Toby... you don't have to—" },
        { when: "flag:state_caleb_hostile", speaker: "Caleb", text: "The kid's got more spine than all of us combined." },
        { when: "flag:state_caleb_loyal", speaker: "Caleb", text: "We stand *with* you, Toby. Not behind you. *Beside* you." },
        { speaker: "Narrator", text: "The entity materializes—taller than ever, antlers scraping the cavern roof. But it *kneels*." }
      ],
      choiceId: "ilid_ch8_scene7",
      prompt: "Toby becomes the living anchor. The entity kneels. The ward takes hold.",
      timed: false,
      options: [
        { id: "ilid_8_7a", rel: { Evelyn: 1 }, text: "Bind it to Toby. The ward becomes *alive*. Permanent. Chosen.", nextScene: 13 },
        { id: "ilid_8_7b", rel: { Hannah: 1 }, text: "Bind it to the *group*. Toby anchors. We share the burden. No single sacrifice.", nextScene: 14 }
      ]
    },
    {
      bg: "linear-gradient(180deg, #220e14 0%, #050609 100%)",
      lines: [
        { speaker: "Narrator", text: "Evelyn pours consecrated ash over the blades. The ward flares—white-gold, blinding, *solid*." },
        { speaker: "Evelyn", text: "The circle holds. The entity is *pushed back*—not destroyed, *contained*." },
        { when: "!flag:state_toby_lost", speaker: "Toby", text: "It's screaming. But it's *contained*. The ward... it's a cage now." },
        { when: "flag:state_toby_hostile", speaker: "Toby", text: "A cage I helped build. *Great*." },
        { when: "flag:state_toby_loyal", speaker: "Toby", text: "We did it. Together. No one died. *No one*." },
        { when: "!flag:state_caleb_lost", speaker: "Caleb", text: "The ward's solid. But it needs *maintenance*. Someone has to tend it." },
        { when: "flag:state_caleb_hostile", speaker: "Caleb", text: "I'll tend it. *My* way. No protocols. No leases. Just *me*." },
        { when: "flag:state_caleb_loyal", speaker: "Caleb", text: "We tend it. *Together*. That's the only way it lasts." }
      ],
      choiceId: "ilid_ch8_scene8",
      prompt: "The ward is reinforced. The entity is caged. But the ward needs tending.",
      timed: false,
      options: [
        { id: "ilid_8_8a", rel: { Evelyn: 1 }, text: "Evelyn stays as permanent warden. The group rotates guard duty.", nextScene: 15 },
        { id: "ilid_8_8b", rel: { Hannah: 1 }, text: "The state takes over. Official rotation. Documented. Accountable.", nextScene: 15 }
      ]
    },
    {
      bg: "linear-gradient(180deg, #1b2234 0%, #090b10 100%)",
      lines: [
        { speaker: "Narrator", text: "The seventh knife drives home. Toby stands at the altar center. Light *becomes* him." },
        { speaker: "Evelyn", text: "The ward is *alive*. Anchored on a living soul. It will never fail while he breathes." },
        { when: "!flag:state_toby_lost", speaker: "Toby", text: "I'm not dying. I'm *becoming*. The ward. The watch. The wall." },
        { when: "flag:state_toby_hostile", speaker: "Toby", text: "You made me a *tool*. A *weapon*. I'll use it. *My way*." },
        { when: "flag:state_toby_loyal", speaker: "Toby", text: "I'm the seventh. The anchor. *Proudly*." },
        { when: "!flag:state_caleb_lost", speaker: "Caleb", text: "Toby... you're fourteen. You have a *life*." },
        { when: "flag:state_caleb_hostile", speaker: "Caleb", text: "The kid's the ward now. *Good*. Let him carry it." },
        { when: "flag:state_caleb_loyal", speaker: "Caleb", text: "We'll visit. Every week. Every month. You're not *alone* in this." },
        { speaker: "Narrator", text: "The entity dissolves into the ward. Toby's eyes glow faint gold. The Hollow falls silent." }
      ],
      choiceId: "ilid_ch8_scene9",
      prompt: "Toby becomes the living ward. The entity is absorbed. The Hollow is sealed.",
      timed: false,
      options: [
        { id: "ilid_8_9a", rel: { Evelyn: 1 }, text: "Toby is the Warden. The ward holds. The final choice awaits at the ridge.", nextScene: 16 },
        { id: "ilid_8_9b", rel: { Hannah: 1 }, text: "The state monitors the Warden. The final protocol awaits at the ridge.", nextScene: 16 }
      ]
    },
    {
      bg: "linear-gradient(180deg, #1f0e16 0%, #05060a 100%)",
      lines: [
        { speaker: "Vance", text: "The Hollow's geometry... three convergence points. The altar, the fissure heart, the surface vent. Control two, you control the entity." },
        { when: "!flag:state_caleb_lost", speaker: "Caleb", text: "You're giving us the map. *Now*. After forty-six years." },
        { when: "flag:state_caleb_hostile", speaker: "Caleb", text: "Keep your map. I'll burn the Hollow down before I trust *you*." },
        { when: "flag:state_caleb_loyal", speaker: "Caleb", text: "We'll use it. But you're *coming with us*. Insurance." },
        { when: "flag:state_devon_hostile", speaker: "Devon", text: "Vance in custody. Where he belongs." },
        { when: "flag:state_devon_loyal", speaker: "Devon", text: "Vance as guide. Reluctant, but useful." },
        { speaker: "Narrator", text: "Vance's map shows the fissure heart—the entity's *true* body. The altar was just the anchor." }
      ],
      choiceId: "ilid_ch8_scene10",
      prompt: "Vance provides the Hollow's map. The fissure heart is the true target.",
      timed: false,
      options: [
        { id: "ilid_8_10a", rel: { Evelyn: 1 }, text: "Move to the fissure heart. Strike the entity at its source.", nextScene: 13 },
        { id: "ilid_8_10b", rel: { Caleb: 1 }, text: "Split up. Vance and Hannah to the vent. Rest to the heart.", nextScene: 13 }
      ]
    },
    {
      bg: "linear-gradient(180deg, #220e14 0%, #050609 100%)",
      lines: [
        { speaker: "Narrator", text: "Deputies snap cuffs on Vance. His map is seized. His notes—decades of observations—are evidence." },
        { speaker: "Hannah", text: "He knew. Every ribbons placement. Every stake shift. He *documented* the entity's migration." },
        { when: "!flag:state_devon_lost", speaker: "Devon", text: "Vance in custody. The sheriff's line is *broken*. Miller's protocol dies today." },
        { when: "flag:state_devon_hostile", speaker: "Devon", text: "Cuffs aren't enough. This man *fed* the entity for decades." },
        { when: "flag:state_devon_loyal", speaker: "Devon", text: "Vance faces justice. The protocol dies. We move forward." },
        { speaker: "Narrator", text: "The group moves to the fissure heart. Vance's map is in Hannah's hands." }
      ],
      choiceId: "ilid_ch8_scene11",
      prompt: "Vance is arrested. His map is seized. The group moves to the fissure heart.",
      timed: false,
      options: [
        { id: "ilid_8_11a", rel: { Evelyn: 1 }, text: "Move to the fissure heart. Strike the entity at its source.", nextScene: 13 },
        { id: "ilid_8_11b", rel: { Caleb: 1 }, text: "Split up. Hannah and Vance to the vent. Rest to the heart.", nextScene: 13 }
      ]
    },
    {
      bg: "linear-gradient(180deg, #1b0e16 0%, #05060a 100%)",
      lines: [
        { speaker: "Narrator", text: "The fissure heart—a cavern of living root and pulsing vein. The entity's *body*. It recoils from the ward's light." },
        { speaker: "Evelyn", text: "The ward *burns* it. The entity's true form... it's not a monster. It's the *land itself*." },
        { when: "!flag:state_toby_lost", speaker: "Toby", text: "The land. The lease. The entity *is* the timber. The ridge. The Hollow." },
        { when: "flag:state_toby_hostile", speaker: "Toby", text: "So we kill the *land* to kill the monster. *Great plan*." },
        { when: "flag:state_toby_loyal", speaker: "Toby", text: "Then we heal the land. The ward *heals*. We *heal*." },
        { speaker: "Narrator", text: "The entity surges—roots lashing, veins spraying ichor. The final battle is *here*." }
      ],
      choiceId: "ilid_ch8_scene12",
      prompt: "The fissure heart revealed. The entity's true form is the land itself. The final battle begins.",
      timed: true,
      options: [
        { id: "ilid_8_12a", flags: ["heal_land"], rel: { Evelyn: 1, Toby: 1 }, text: "Channel the ward into the roots. Heal the land. Heal the entity.", nextScene: 14 },
        { id: "ilid_8_12b", flags: ["sever_root"], rel: { Caleb: 2 }, text: "Sever the main root. Kill the entity. Accept the land's wound.", nextScene: 14 }
      ]
    },
    {
      bg: "linear-gradient(180deg, #1f0e16 0%, #05060a 100%)",
      lines: [
        { speaker: "Narrator", text: "Hannah and Vance take the surface vent. The main group descends to the fissure heart." },
        { speaker: "Hannah", text: "Vent's clear. Vance is... cooperative. Scared, but cooperative." },
        { when: "flag:state_devon_hostile", speaker: "Devon", text: "Keep him close. If he runs, he *dies*." },
        { when: "flag:state_devon_loyal", speaker: "Devon", text: "Radio check every five. We synchronize the strike." },
        { speaker: "Narrator", text: "The main group reaches the fissure heart. The entity waits—massive, rooted, *waiting*." }
      ],
      choiceId: "ilid_ch8_scene13",
      prompt: "Groups split. Vent team positioned. Heart team engaged. Synchronized strike imminent.",
      timed: false,
      options: [
        { id: "ilid_8_13a", rel: { Evelyn: 1 }, text: "Signal the vent. Strike as one. Ward and vent together.", nextScene: 14 },
        { id: "ilid_8_13b", rel: { Caleb: 1 }, text: "Heart team strikes first. Vent follows the entity's retreat.", nextScene: 14 }
      ]
    },
    {
      bg: "linear-gradient(180deg, #241018 0%, #05060a 100%)",
      lines: [
        { speaker: "Narrator", text: "The entity crashes through the altar chamber. Roots. Antlers. Hollow eyes. *Seven* targets." },
        { speaker: "Caleb", text: "RING FORMATION! TOBY CENTER! BLADES OUT!" },
        { when: "flag:state_caleb_hostile", speaker: "Caleb", text: "You want a piece of us?! *COME TAKE IT*!" },
        { when: "flag:state_caleb_loyal", speaker: "Caleb", text: "Protect Toby! Protect each other! *WE HOLD*!" },
        { when: "!flag:state_toby_lost", speaker: "Toby", text: "I'm not hiding. I'm the *center*. The entity *wants* me." },
        { when: "flag:state_toby_hostile", speaker: "Toby", text: "Circle me. I'll *draw it in*. You strike when it commits." },
        { when: "flag:state_toby_loyal", speaker: "Toby", text: "Seven stand. Seven *strike*. *Together*." },
        { speaker: "Narrator", text: "The entity lunges. Seven blades rise. The ring holds—or breaks." }
      ],
      choiceId: "ilid_ch8_scene14",
      prompt: "The entity attacks the altar chamber. The ring forms around Toby. Blades meet roots.",
      timed: true,
      options: [
        { id: "ilid_8_14a", rel: { Evelyn: 1 }, text: "Channel the ward through the ring. Purge the entity with unified light.", nextScene: 15 },
        { id: "ilid_8_14b", rel: { Caleb: 1 }, text: "Seven blades. Seven strikes. *Dismember* the entity. No mercy.", nextScene: 15 }
      ]
    },
    {
      bg: "linear-gradient(180deg, #1b2234 0%, #090b10 100%)",
      lines: [
        { speaker: "Narrator", text: "The ward flares—channeled through seven blades, seven souls, one will." },
        { when: "flag:defend_together", speaker: "Caleb", text: "TOGETHER! *NOW*!" },
        { when: "flag:toby_counters", speaker: "Toby", text: "I *AM* THE SEVENTH! *TAKE ME*!" },
        { speaker: "Narrator", text: "The entity *screams*—not pain, *release*. Light explodes from the ring, racing down the fissure veins." },
        { when: "!flag:state_caleb_lost", speaker: "Caleb", text: "It's breaking. The entity's *unraveling*." },
        { when: "flag:state_caleb_hostile", speaker: "Caleb", text: "Good. Let it burn. Let it *all* burn." },
        { when: "flag:state_caleb_loyal", speaker: "Caleb", text: "Hold the line! Don't let go! *WE ARE THE WARD*!" },
        { speaker: "Narrator", text: "The entity dissolves. Roots wither. The cavern falls silent. The ward *sings*." }
      ],
      choiceId: "ilid_ch8_scene15",
      prompt: "The entity unravels. The ward sings. The Hollow falls silent. The cost is revealed.",
      timed: false,
      options: [
        { id: "ilid_8_15a", rel: { Evelyn: 1 }, text: "The ward holds. The entity is gone. But the Hollow *breathes*—alive, healing.", nextScene: 16 },
        { id: "ilid_8_15b", rel: { Hannah: 1 }, text: "The entity is dead. The ward is *spent*. The Hollow is just... a forest now.", nextScene: 16 }
      ]
    },
    {
      bg: "linear-gradient(180deg, #1b0e16 0%, #05060a 100%)",
      lines: [
        { speaker: "Narrator", text: "The fissure heart and surface vent strike as one. Ward light meets vent fire. The entity *shriek*s." },
        { when: "flag:heal_land", speaker: "Evelyn", text: "The ward *flows* into the roots. The land *drinks*. The entity... it *changes*." },
        { when: "flag:sever_root", speaker: "Caleb", text: "The root *snaps*. Ichor floods the cavern. The entity *dies*." },
        { when: "!flag:state_toby_lost", speaker: "Toby", text: "I feel it. The land... it's *breathing*. The ward *is* the land now." },
        { when: "flag:state_toby_hostile", speaker: "Toby", text: "We killed a god. Or we healed one. *Same difference*." },
        { when: "flag:state_toby_loyal", speaker: "Toby", text: "The ward *lives*. In the roots. In us. *Forever*." }
      ],
      choiceId: "ilid_ch8_scene16",
      prompt: "The synchronized strike lands. The entity falls. The land breathes. The outcome divides.",
      timed: false,
      options: [
        { id: "ilid_8_16a", rel: { Evelyn: 1 }, text: "The ward healed the land. The entity is *part of it now*. Guardian spirit.", nextScene: 17 },
        { id: "ilid_8_16b", rel: { Caleb: 1 }, text: "The entity is dead. The land is *scarred*. But free. No more ward.", nextScene: 17 }
      ]
    },
    {
      bg: "linear-gradient(180deg, #1b2234 0%, #090b10 100%)",
      lines: [
        { when: "flag:heal_land", speaker: "Evelyn", text: "The ward *is* the land now. A living shield. We tend it. It tends us." },
        { when: "flag:sever_root", speaker: "Caleb", text: "The root is severed. The entity is *gone*. The land bleeds, but it *lives*." },
        { when: "flag:toby_accepted", speaker: "Toby", text: "I'm the Warden. The living anchor. *Proudly*." },
        { when: "flag:ward_reinforced", speaker: "Evelyn", text: "The ward holds. Solid. *Mortal*. But it holds." },
        { when: "!flag:state_caleb_lost", speaker: "Caleb", text: "Friday. Miller's. Same booth. *Always*." },
        { when: "flag:sacrificed_caleb", speaker: "Maya", text: "Caleb's knife is here. He's *with* us. Even now." },
        { when: "flag:state_caleb_hostile", speaker: "Caleb", text: "The Hollow's sealed. Or dead. *Either way, I'm done*." },
        { when: "flag:state_caleb_loyal", speaker: "Caleb", text: "We did it. Together. No secrets. No lies. *Just us*." },
        { when: "!flag:state_toby_lost", speaker: "Toby", text: "State band auditions next month. You're *all* coming. Front row." },
        { when: "flag:state_toby_hostile", speaker: "Toby", text: "The Hollow's done. *I'm* done. Don't follow me." },
        { when: "flag:state_toby_loyal", speaker: "Toby", text: "See you at Miller's. *Family*." },
        { speaker: "{name}", text: "Friday. Miller's. Same booth. I'll be there." }
      ],
      choiceId: "ilid_ch8_scene17",
      prompt: "The Hollow is quiet. The entity is gone. The ward holds—or the land is free. Friday awaits.",
      timed: false,
      options: [
        { id: "ilid_8_17a", flags: ["ch8_outcome_A"], rel: { Evelyn: 1, Caleb: 1, Maya: 1 }, text: "The Ward Endures. We tend the living shield. The Hollow is our charge.", endingTitle: "The Enduring Ward", endingType: "Chapter 8 Complete", endingDesc: "The entity is healed into the land. The ward lives. The group tends the living shield forever." },
        { id: "ilid_8_17b", flags: ["ch8_outcome_B"], rel: { Hannah: 1, Toby: 1 }, text: "The Protocol Stands. State oversight. Documented rotation. The Hollow is secured.", endingTitle: "The Secured Hollow", endingType: "Chapter 8 Complete", endingDesc: "The entity is contained. The state manages the ward. The Hollow is documented and secure." },
        { id: "ilid_8_17c", flags: ["ch8_outcome_C"], rel: { Devon: 1, Lucas: 1 }, text: "The Hollow Is Free. No ward. No watch. Just a forest. We walk away.", endingTitle: "The Free Hollow", endingType: "Chapter 8 Complete", endingDesc: "The entity is dead. The ward is spent. The Hollow is just a forest. The group walks away." }
      ]
    }
  ]
};