window.ILID_CHAPTER_9 = {
  id: "ilid_ch9",
  number: 9,
  title: "Chapter 9: Dawn Over Hollowbrook",
  summary: "The series finale at the Hollow Oak. Every character arc, survival state, and uncovered secret converges. Two endings await: Break the Oath and reclaim freedom at a cost, or Fulfill the Oath and choose unity on your own terms.",
  recap: "Previously on It Lives in Darkness: The entity was confronted in the Hollow's heart. The ward held—or broke. The land healed—or was scarred. Now the six survivors gather at the Hollow Oak where it began, where the first pocketknife was driven into bark, where childhood promises became supernatural bonds. Dawn breaks. The oath waits for its answer.",
  entryScenes: { A: 0, B: 1, C: 2 },
  scenes: [
    {
      choiceId: "ilid_ch9_entry_A",
      prompt: "The Ward Endures. The entity is healed into the land. The living shield breathes. Toby stands as its anchor.",
      nextScene: 3,
      options: [
        { id: "ilid_ch9_entry_a1", flags: ["ch8_outcome_A"], text: "Walk to the Hollow Oak with the Warden at your side. The ward hums beneath your feet.", nextScene: 3 }
      ]
    },
    {
      choiceId: "ilid_ch9_entry_B",
      prompt: "The Protocol Stands. State oversight secures the Hollow. The entity is contained. Rotation is documented.",
      nextScene: 3,
      options: [
        { id: "ilid_ch9_entry_b1", flags: ["ch8_outcome_B"], text: "Meet at the Hollow Oak under official sanction. The file is closed. The watch continues.", nextScene: 3 }
      ]
    },
    {
      choiceId: "ilid_ch9_entry_C",
      prompt: "The Hollow Is Free. No ward. No watch. Just a forest. The entity is dead. You walked away.",
      nextScene: 3,
      options: [
        { id: "ilid_ch9_entry_c1", flags: ["ch8_outcome_C"], text: "Return to the Hollow Oak as civilians. No oath. No duty. Just the trees.", nextScene: 3 }
      ]
    },
    {
      bg: "linear-gradient(180deg, #1a1f2e 0%, #0d1018 100%)",
      lines: [
        { speaker: "Narrator", text: "Dawn breaks over Hollowbrook. Mist clings to the ridge. The Hollow Oak stands at the clearing's center—massive, ancient, its bark scarred by seven pocketknife wounds, six old and one fresh." },
        { when: "flag:ch8_outcome_A", speaker: "Narrator", text: "Gold light pulses faintly in the Oak's roots. The ward is *alive*. Toby's hand rests on the trunk, fingers glowing where they touch bark." },
        { when: "flag:ch8_outcome_B", speaker: "Narrator", text: "State police tape flutters yellow against the Oak. A portable sensor array hums at its base. Miller's protocol, finally official." },
        { when: "flag:ch8_outcome_C", speaker: "Narrator", text: "No ward. No tape. No sensors. Just the Oak, the scars, and the silence of a forest that *remembers*." },
        { when: "!flag:state_evelyn_lost && !flag:state_evelyn_dead", speaker: "Evelyn", text: "Seven knives. Six names carved. One empty slot waiting." },
        { when: "flag:state_evelyn_hostile", speaker: "Evelyn", text: "I did my part. The ward holds. *Don't ask me to stay*." },
        { when: "flag:state_evelyn_loyal", speaker: "Evelyn", text: "We made this promise as children. Today we decide what it means as adults." },
        { when: "!flag:state_caleb_lost && !flag:state_caleb_dead && !flag:sacrificed_caleb", speaker: "Caleb", text: "Friday. Miller's. Same booth. *That's the only promise that matters*." },
        { when: "flag:state_caleb_hostile", speaker: "Caleb", text: "The Hollow's done. The entity's gone. *I'm done*." },
        { when: "flag:sacrificed_caleb", speaker: "Maya", text: "Caleb's knife is at the Oak's base. He's *here*. In the wood. In the ward." },
        { when: "!flag:state_maya_lost && !flag:state_maya_dead", speaker: "Maya", text: "Toby's not a symbol. He's my brother. *Whatever happens, he comes home*." },
        { when: "flag:state_maya_hostile", speaker: "Maya", text: "If you break the oath, you break *us*. Don't pretend otherwise." },
        { when: "!flag:state_lucas_lost && !flag:state_lucas_dead", speaker: "Lucas", text: "The historical society's getting a *hell* of a donation. Assuming any of us live to make it." },
        { when: "flag:state_lucas_hostile", speaker: "Lucas", text: "Document the finale. Publish the truth. *Let the world decide*." },
        { when: "!flag:state_hannah_lost && !flag:state_hannah_dead", speaker: "Hannah", text: "Vance is in custody. The lease is void. The law *finally* caught up." },
        { when: "flag:state_hannah_hostile", speaker: "Hannah", text: "Protocol or not, *someone* answers for forty-six years of silence." },
        { when: "!flag:state_devon_lost && !flag:state_devon_dead", speaker: "Devon", text: "Sheriff's badge feels heavier today. Or maybe *lighter*." },
        { when: "flag:state_devon_hostile", speaker: "Devon", text: "I swore to protect this county. *Not to guard its monsters*." },
        { when: "flag:toby_accepted && !flag:state_toby_lost && !flag:state_toby_dead", speaker: "Toby", text: "The ward *is* me now. But I'm still *me*. Fourteen. Drummer. *Yours*." },
        { when: "flag:state_toby_hostile && !flag:state_toby_lost && !flag:state_toby_dead", speaker: "Toby", text: "You made me the Warden. *Fine*. But I'm not your *prop*." },
        { when: "flag:state_toby_loyal && !flag:state_toby_lost && !flag:state_toby_dead", speaker: "Toby", text: "Seven stood. Seven *choose*. Today." }
      ],
      choiceId: "ilid_ch9_scene0",
      prompt: "The six gather at the Hollow Oak. Dawn light strikes the carved names. The oath awaits its answer.",
      timed: false,
      options: [
        { id: "ilid_9_0a", rel: { Evelyn: 1 }, text: "Trace the carved names. Remember who made this promise. Why.", nextScene: 4 },
        { id: "ilid_9_0b", rel: { Caleb: 1 }, text: "Stand shoulder to shoulder. *Now*. No more history. Just *us*.", nextScene: 4 }
      ]
    },
    {
      bg: "linear-gradient(180deg, #1e1826 0%, #080a10 100%)",
      lines: [
        { speaker: "Narrator", text: "The names on the Oak: Eleanor Varela, 1922. Thomas Miller, 1954. Evelyn Thorne, 1978. {name}, 2010. Lucas, 2010. Caleb, 2010. Maya, 2010. Toby, 2024—fresh, raw." },
        { when: "!flag:state_evelyn_lost && !flag:state_evelyn_dead", speaker: "Evelyn", text: "My mother carved hers at sixteen. *I will hold the line.* She died at thirty-two. The entity took her." },
        { when: "flag:state_evelyn_hostile", speaker: "Evelyn", text: "A *legacy* of sacrifice. That's what the oath *is*." },
        { when: "flag:state_evelyn_loyal", speaker: "Evelyn", text: "She *chose* it. Every day. That's what *we* get to decide." },
        { when: "!flag:state_caleb_lost && !flag:state_caleb_dead && !flag:sacrificed_caleb", speaker: "Caleb", text: "Miller carved *his* name the year I was born. *I will watch.* He watched himself drink instead." },
        { when: "flag:state_caleb_hostile", speaker: "Caleb", text: "Inherited trauma. *Great inheritance*." },
        { when: "flag:sacrificed_caleb", speaker: "Maya", text: "Caleb's name isn't on the Oak. But his *knife* is. At the roots. *Deeper than bark*." },
        { when: "!flag:state_lucas_lost && !flag:state_lucas_dead", speaker: "Lucas", text: "My name's there. Beside yours. Fourteen years old, thinking *promises mean something*." },
        { when: "flag:state_lucas_hostile", speaker: "Lucas", text: "Childhood oaths aren't contracts. *They're traps*." },
        { when: "!flag:state_toby_lost && !flag:state_toby_dead", speaker: "Toby", text: "2024. The year *you* unbound the anchor. The year *I* became the seventh." }
      ],
      choiceId: "ilid_ch9_scene1",
      prompt: "The carved names tell the history. Each generation chose—or was chosen. Now the seventh name is fresh.",
      timed: false,
      options: [
        { id: "ilid_9_1a", rel: { Evelyn: 1 }, text: "The oath was *forced* on children. It's not a choice if there's no alternative.", nextScene: 5 },
        { id: "ilid_9_1b", rel: { Lucas: 1 }, text: "The oath *saved* us. Bound us. Maybe that's what choice *looks like* when you're fourteen.", nextScene: 5 }
      ]
    },
    {
      bg: "linear-gradient(180deg, #1b121a 0%, #06070a 100%)",
      lines: [
        { speaker: "Narrator", text: "The Oak's roots pulse. Where the seventh knife drove home, sap and light intertwine—gold and crimson, ward and blood." },
        { when: "flag:toby_accepted", speaker: "Toby", text: "I feel *everything*. The ridge. The Hollow. Every root. Every heartbeat of the land." },
        { when: "flag:state_toby_hostile", speaker: "Toby", text: "It's *loud*. The ward. The land. *All of it screaming in my head*." },
        { when: "flag:state_toby_loyal", speaker: "Toby", text: "It's a *chorus*. Not screaming. *Singing*. And I'm the conductor." },
        { when: "!flag:state_caleb_lost && !flag:state_caleb_dead && !flag:sacrificed_caleb", speaker: "Caleb", text: "Toby. Your hands. They're *glowing*." },
        { when: "flag:sacrificed_caleb", speaker: "Maya", text: "Caleb's knife *pulses* at the roots. He's *part of it*. Part of *you*." },
        { when: "flag:ch8_outcome_A", speaker: "Evelyn", text: "The ward is *alive*. Anchored on a living soul. It *breathes*." },
        { when: "flag:ch8_outcome_B", speaker: "Hannah", text: "Sensors show stable containment. Ward frequency: *nominal*." },
        { when: "flag:ch8_outcome_C", speaker: "Lucas", text: "No ward. No sensors. Just... *quiet*. The Oak *stands*." }
      ],
      choiceId: "ilid_ch9_scene2",
      prompt: "The ward's nature is revealed—alive, anchored on Toby, or contained, or gone. The Oak responds to the moment.",
      timed: false,
      options: [
        { id: "ilid_9_2a", rel: { Evelyn: 1 }, text: "The ward *requires* a Warden. Always has. Always will.", nextScene: 6 },
        { id: "ilid_9_2b", rel: { Caleb: 1 }, text: "The ward *requires* a sacrifice. That's the trap. *Break it*.", nextScene: 6 }
      ]
    },
    {
      bg: "linear-gradient(180deg, #1f0e16 0%, #05060a 100%)",
      lines: [
        { speaker: "Narrator", text: "A figure emerges from the treeline. County forestry jacket. Waffle-tread boots. Vance—unbound, uncuffed, *waiting*." },
        { when: "flag:ch8_outcome_B", speaker: "Hannah", text: "Vance. You're *not* in custody." },
        { when: "flag:ch8_outcome_A || flag:ch8_outcome_C", speaker: "Hannah", text: "How are you *here*? The warrant—" },
        { speaker: "Vance", text: "The sheriff's line *ended* at the Hollow's edge. I walked the rest. *Someone* had to witness." },
        { when: "!flag:state_caleb_lost && !flag:state_caleb_dead && !flag:sacrificed_caleb", speaker: "Caleb", text: "Witness *what*? The finale? The *sacrifice*?" },
        { when: "flag:state_caleb_hostile", speaker: "Caleb", text: "Forty-six years you *managed* this. Now you want a *front row seat*?" },
        { when: "flag:state_caleb_loyal", speaker: "Caleb", text: "You *know* what's coming. Tell us. *All of it*." },
        { speaker: "Vance", text: "The oath has *two* exits. Always has. The carvings only show *one*." },
        { when: "!flag:state_evelyn_lost && !flag:state_evelyn_dead", speaker: "Evelyn", text: "Two exits. *Breaking* and *fulfilling*." },
        { speaker: "Vance", text: "Breaking: the ward *shatters*. The entity *dies*. The land *bleeds*. But *you go free*. No bond. No duty. *No each other*." },
        { speaker: "Vance", text: "Fulfilling: the ward *holds*. The entity *sleeps*. The land *heals*. But you *stay bound*—by *choice*, not curse. *Together*." },
        { when: "!flag:state_toby_lost && !flag:state_toby_dead", speaker: "Toby", text: "Those are the *same* choice. Either way, *someone pays*." },
        { when: "flag:state_toby_hostile", speaker: "Toby", text: "So *I* pay either way. *Great*." },
        { when: "flag:state_toby_loyal", speaker: "Toby", text: "Then *we* pay. *Together*. That's the *difference*." }
      ],
      choiceId: "ilid_ch9_scene3",
      prompt: "Vance reveals the truth: the oath has two exits. Break it and go free—but alone. Fulfill it and stay bound—but together by choice.",
      timed: false,
      options: [
        { id: "ilid_9_3a", rel: { Evelyn: 1 }, text: "Breaking the oath means *freedom*. Real freedom. No supernatural strings.", nextScene: 7 },
        { id: "ilid_9_3b", rel: { Lucas: 1 }, text: "Fulfilling the oath means *unity*. Real unity. Chosen, not forced.", nextScene: 7 }
      ]
    },
    {
      bg: "linear-gradient(180deg, #220e14 0%, #050609 100%)",
      lines: [
        { speaker: "Narrator", text: "The weight of forty-six years presses down. Six living names. One fresh. One missing. The Oak *waits*." },
        { when: "!flag:state_evelyn_lost && !flag:state_evelyn_dead", speaker: "Evelyn", text: "My mother *died* for this oath. If we break it... her sacrifice *meant nothing*." },
        { when: "flag:state_evelyn_hostile", speaker: "Evelyn", text: "Or it meant *everything*—she bought us the *chance* to choose." },
        { when: "flag:state_evelyn_loyal", speaker: "Evelyn", text: "She *chose* to hold the line. *We* choose what the line *means*." },
        { when: "!flag:state_caleb_lost && !flag:state_caleb_dead && !flag:sacrificed_caleb", speaker: "Caleb", text: "Miller *failed* his oath. Drank himself to death *because* of it. I won't *repeat* that." },
        { when: "flag:state_caleb_hostile", speaker: "Caleb", text: "The oath *killed* him. *Breaks* it. *Ends* it." },
        { when: "flag:state_caleb_loyal", speaker: "Caleb", text: "Miller *chose* the bottle. *We* choose *each other*." },
        { when: "!flag:state_maya_lost && !flag:state_maya_dead", speaker: "Maya", text: "Toby's *fourteen*. He didn't *choose* this. *We* chose *for* him." },
        { when: "flag:state_maya_hostile", speaker: "Maya", text: "Break the oath, you *abandon* him. *Again*." },
        { when: "flag:state_maya_loyal", speaker: "Maya", text: "Fulfill the oath, we *protect* him. *Finally*." },
        { when: "!flag:state_lucas_lost && !flag:state_lucas_dead", speaker: "Lucas", text: "History says the oath *always* demands a Warden. *Always*." },
        { when: "flag:state_lucas_hostile", speaker: "Lucas", text: "History's *written by survivors*. *We write the next page*." },
        { when: "!flag:state_hannah_lost && !flag:state_hannah_dead", speaker: "Hannah", text: "The law *cannot* govern magic. But it *can* govern *us*." },
        { when: "flag:state_hannah_hostile", speaker: "Hannah", text: "Protocol *failed*. The lease *failed*. *We* don't fail." },
        { when: "!flag:state_devon_lost && !flag:state_devon_dead", speaker: "Devon", text: "I swore to *protect*. Not to *serve* a curse." },
        { when: "flag:state_devon_hostile", speaker: "Devon", text: "The badge *means nothing* if the oath *owns* me." },
        { when: "flag:state_devon_loyal", speaker: "Devon", text: "The badge *means everything* if *I choose* what it protects." }
      ],
      choiceId: "ilid_ch9_scene4",
      prompt: "Each survivor weighs the cost. Parents' sacrifices. Miller's failure. Toby's childhood. History's pattern. The badge's meaning.",
      timed: false,
      options: [
        { id: "ilid_9_4a", rel: { Caleb: 1 }, text: "Break the oath. Reclaim your lives. Accept the cost of freedom.", nextScene: 8 },
        { id: "ilid_9_4b", rel: { Evelyn: 1 }, text: "Fulfill the oath. Choose each other. Accept the bond by *will*, not force.", nextScene: 8 }
      ]
    },
    {
      bg: "linear-gradient(180deg, #1b2234 0%, #090b10 100%)",
      lines: [
        { speaker: "Narrator", text: "The moment crystallizes. Dawn light strikes the Oak's highest branches. The ward *thrums*—alive, contained, or silent." },
        { when: "flag:toby_accepted", speaker: "Toby", text: "I *am* the Warden. If you break the oath... *I die*. The ward *is* me." },
        { when: "flag:state_toby_hostile", speaker: "Toby", text: "So *that's* the price. My *life* for your *freedom*." },
        { when: "flag:state_toby_loyal", speaker: "Toby", text: "Then *don't break it*. *Choose me*. Choose *us*." },
        { when: "flag:sacrificed_caleb", speaker: "Maya", text: "Caleb *already paid*. His knife *roots* the ward. *Breaking it kills him twice*." },
        { when: "!flag:state_caleb_lost && !flag:state_caleb_dead && !flag:sacrificed_caleb", speaker: "Caleb", text: "Toby... *kid*... I *can't* ask you to—" },
        { when: "flag:state_caleb_hostile", speaker: "Caleb", text: "The kid's the *anchor*. *Always was*. *Break it*." },
        { when: "flag:state_caleb_loyal", speaker: "Caleb", text: "I *won't* let you die, Toby. *Either way*. *We find a third path*." },
        { when: "!flag:state_evelyn_lost && !flag:state_evelyn_dead", speaker: "Evelyn", text: "There *is* no third path. Vance was *clear*. Break. Or fulfill." },
        { when: "flag:state_evelyn_hostile", speaker: "Evelyn", text: "Unless... *we rewrite the terms*." },
        { when: "flag:state_evelyn_loyal", speaker: "Evelyn", text: "Unless *we become the terms*. *Together*." }
      ],
      choiceId: "ilid_ch9_scene5",
      prompt: "The true cost emerges: breaking the oath kills Toby (and Caleb's echo). Fulfilling it binds them all—forever. Unless they rewrite the terms.",
      timed: false,
      options: [
        { id: "ilid_9_5a", flags: ["choose_break"], rel: { Caleb: 1 }, text: "Break the oath. Toby's life is the price. *We accept it*.", nextScene: 9 },
        { id: "ilid_9_5b", flags: ["choose_fulfill"], rel: { Evelyn: 1 }, text: "Fulfill the oath. The bond holds. *We choose it*.", nextScene: 9 },
        { id: "ilid_9_5c", flags: ["choose_third"], rel: { Evelyn: 1, Caleb: 1 }, text: "Rewrite the terms. Seven blades. Seven souls. *One new promise*.", nextScene: 9 }
      ]
    },
    {
      bg: "linear-gradient(180deg, #1f0e16 0%, #05060a 100%)",
      lines: [
        { speaker: "Narrator", text: "Seven pocketknives. Six living hands. One at the Oak's roots. The entity's essence—ward, land, memory—*converges*." },
        { when: "flag:choose_break", speaker: "Caleb", text: "Seven blades. *One strike*. We *sever* the bond." },
        { when: "flag:choose_fulfill", speaker: "Evelyn", text: "Seven blades. *One circle*. We *renew* the bond." },
        { when: "flag:choose_third", speaker: "{name}", text: "Seven blades. *One vow*. Not to the land. Not to the entity. *To each other*." },
        { when: "!flag:state_evelyn_lost && !flag:state_evelyn_dead", speaker: "Evelyn", text: "My knife. *I will hold the line*—*for you*." },
        { when: "flag:state_evelyn_hostile", speaker: "Evelyn", text: "My knife. *I cut the line*." },
        { when: "!flag:state_caleb_lost && !flag:state_caleb_dead && !flag:sacrificed_caleb", speaker: "Caleb", text: "My knife. *I will watch*—*over you*." },
        { when: "flag:state_caleb_hostile", speaker: "Caleb", text: "My knife. *I burn the line*." },
        { when: "flag:sacrificed_caleb", speaker: "Maya", text: "Caleb's knife *sings* at the roots. *I will watch*—*through him*." },
        { when: "!flag:state_maya_lost && !flag:state_maya_dead", speaker: "Maya", text: "My knife. *I protect*—*the youngest*. *Always*." },
        { when: "!flag:state_lucas_lost && !flag:state_lucas_dead", speaker: "Lucas", text: "My knife. *I remember*—*so you don't have to carry it alone*." },
        { when: "!flag:state_hannah_lost && !flag:state_hannah_dead", speaker: "Hannah", text: "My knife. *I witness*—*the truth, finally spoken*." },
        { when: "!flag:state_devon_lost && !flag:state_devon_dead", speaker: "Devon", text: "My knife. *I serve*—*the living, not the dead*." },
        { when: "!flag:state_toby_lost && !flag:state_toby_dead", speaker: "Toby", text: "My knife. *I stand*—*with you*. *Because I choose to*." }
      ],
      choiceId: "ilid_ch9_scene6",
      prompt: "Seven knives rise. Six living. One rooted. The choice is made in steel and will.",
      timed: true,
      options: [
        { id: "ilid_9_6a", flags: ["oath_broken"], rel: { Caleb: 2 }, text: "The knives *strike as one*—severing the ward, the bond, the oath. *Freedom*.", nextScene: 10 },
        { id: "ilid_9_6b", flags: ["oath_fulfilled"], rel: { Evelyn: 2 }, text: "The knives *circle as one*—renewing the ward, the bond, the oath. *Unity*.", nextScene: 10 },
        { id: "ilid_9_6c", flags: ["oath_rewritten"], rel: { Evelyn: 1, Caleb: 1 }, text: "The knives *cross as one*—forging a *new* bond. No entity. No land. *Just us*.", nextScene: 10 }
      ]
    },
    {
      bg: "linear-gradient(180deg, #241018 0%, #05060a 100%)",
      lines: [
        { when: "flag:oath_broken", speaker: "Narrator", text: "The ward *screams*—a sound like tearing sky. Gold light *explodes* from the Oak, racing down roots, through fissures, *out*." },
        { when: "flag:oath_broken", speaker: "Toby", text: "*AH—*" },
        { when: "flag:oath_broken && flag:state_toby_hostile", speaker: "Toby", text: "*FINALLY*—" },
        { when: "flag:oath_broken && flag:state_toby_loyal", speaker: "Toby", text: "*I CHOSE THIS*—" },
        { when: "flag:oath_broken", speaker: "Narrator", text: "Toby collapses. The glow *vanishes* from his hands. The Oak's fresh scar *bleeds* sap—red, human, *his*." },
        { when: "flag:oath_broken && flag:sacrificed_caleb", speaker: "Maya", text: "Caleb's knife *shatters* at the roots. *Dust*. He's *gone*. *Truly gone*." },
        { when: "flag:oath_broken && !flag:sacrificed_caleb", speaker: "Caleb", text: "The bond... *snaps*. In my chest. *Something breaks*." },
        { when: "flag:oath_broken", speaker: "Narrator", text: "The entity *dissolves*—not banished, *unmade*. The land *shudders*. Trees *fall*. The ridge *cracks*." },
        { when: "flag:oath_fulfilled", speaker: "Narrator", text: "The ward *sings*—a chord of seven voices, seven souls, *one frequency*. Gold light *settles* into the Oak, the roots, the land." },
        { when: "flag:oath_fulfilled && flag:toby_accepted", speaker: "Toby", text: "The ward *breathes*. *With me*. *In me*. *Forever*." },
        { when: "flag:oath_fulfilled && flag:state_toby_hostile", speaker: "Toby", text: "I *chose* this. *My choice*. *Not yours*." },
        { when: "flag:oath_fulfilled && flag:state_toby_loyal", speaker: "Toby", text: "Seven stand. Seven *hold*. *Together*." },
        { when: "flag:oath_fulfilled && flag:sacrificed_caleb", speaker: "Maya", text: "Caleb's knife *glows* at the roots. *He's here*. *Part of the ward*. *Part of us*." },
        { when: "flag:oath_fulfilled", speaker: "Narrator", text: "The entity *sleeps*—bound, contained, *peaceful*. The land *heals*. The ridge *holds*." },
        { when: "flag:oath_rewritten", speaker: "Narrator", text: "The knives *cross*—steel meeting steel in a new geometry. No ward. No entity. *Seven promises, rewritten*." },
        { when: "flag:oath_rewritten", speaker: "{name}", text: "Not to the land. Not to the entity. *To each other*." },
        { when: "flag:oath_rewritten && !flag:state_toby_lost && !flag:state_toby_dead", speaker: "Toby", text: "The ward *releases* me. I'm *fourteen*. *Yours*. *Free*." },
        { when: "flag:oath_rewritten && flag:sacrificed_caleb", speaker: "Maya", text: "Caleb's knife *transforms*—wood to steel, root to blade. *He's free too*." },
        { when: "flag:oath_rewritten", speaker: "Narrator", text: "The entity *fades*—not destroyed, *dismissed*. The land *breathes*. The ridge *stands*." }
      ],
      choiceId: "ilid_ch9_scene7",
      prompt: "The choice takes effect. The ward breaks, holds, or transforms. The entity unmade, sleeps, or fades. The cost is paid.",
      timed: false,
      options: [
        { id: "ilid_9_7a", text: "Dawn fully breaks. The survivors face the aftermath. Epilogues begin.", nextScene: 11 }
      ]
    },
    {
      bg: "linear-gradient(180deg, #1a1f2e 0%, #0d1018 100%)",
      lines: [
        { speaker: "Narrator", text: "Morning light washes over the clearing. The Hollow Oak stands—scarred, standing, *silent*. Six survivors. One absence. The oath is answered." },
        { when: "flag:oath_broken", speaker: "Narrator", text: "The ward is *gone*. The entity *unmade*. The land *wounded*. But *free*." },
        { when: "flag:oath_fulfilled", speaker: "Narrator", text: "The ward *holds*. The entity *sleeps*. The land *heals*. *Bound*—by choice." },
        { when: "flag:oath_rewritten", speaker: "Narrator", text: "The ward is *gone*. The entity *dismissed*. The land *free*. *Bound to each other*—by choice." },
        { when: "!flag:state_evelyn_lost && !flag:state_evelyn_dead", speaker: "Evelyn", text: "Friday. Miller's. *Same booth*." },
        { when: "flag:state_evelyn_hostile", speaker: "Evelyn", text: "I'll be *there*. But *don't expect* anything else." },
        { when: "flag:state_evelyn_loyal", speaker: "Evelyn", text: "I'll *save you a seat*." },
        { when: "!flag:state_caleb_lost && !flag:state_caleb_dead && !flag:sacrificed_caleb", speaker: "Caleb", text: "First round's on me. *Always*." },
        { when: "flag:state_caleb_hostile", speaker: "Caleb", text: "I'll *show up*. *Don't mean I'll stay*." },
        { when: "flag:state_caleb_loyal", speaker: "Caleb", text: "I'm *not going anywhere*." },
        { when: "flag:sacrificed_caleb", speaker: "Maya", text: "Caleb's *here*. In the wood. In the ward. *In us*." },
        { when: "!flag:state_maya_lost && !flag:state_maya_dead", speaker: "Maya", text: "Toby needs *rides* to practice. *All of you*. *Schedule it*." },
        { when: "flag:state_maya_hostile", speaker: "Maya", text: "We're *done* here. *Don't follow*." },
        { when: "flag:state_maya_loyal", speaker: "Maya", text: "Family *meeting*. Sunday. *My house*. *Be there*." },
        { when: "!flag:state_lucas_lost && !flag:state_lucas_dead", speaker: "Lucas", text: "The historical society gets the *real* story. *Annotated*." },
        { when: "flag:state_lucas_hostile", speaker: "Lucas", text: "My book comes out *spring*. *Pre-order*." },
        { when: "flag:state_lucas_loyal", speaker: "Lucas", text: "I'll *write the next chapter*. *With you*." },
        { when: "!flag:state_hannah_lost && !flag:state_hannah_dead", speaker: "Hannah", text: "Case *closed*. File *sealed*. *Finally*." },
        { when: "flag:state_hannah_hostile", speaker: "Hannah", text: "The department *changes*. *I'll see to it*." },
        { when: "flag:state_hannah_loyal", speaker: "Hannah", text: "I'll *keep the watch*. *Official* or not." },
        { when: "!flag:state_devon_lost && !flag:state_devon_dead", speaker: "Devon", text: "Sheriff's *retiring*. *Maybe I run*." },
        { when: "flag:state_devon_hostile", speaker: "Devon", text: "Badge *stays on*. *Line's drawn*." },
        { when: "flag:state_devon_loyal", speaker: "Devon", text: "This county's *mine to protect*. *All of it*." },
        { when: "!flag:state_toby_lost && !flag:state_toby_dead", speaker: "Toby", text: "State band *auditions*. *Front row*. *All of you*." },
        { when: "flag:state_toby_hostile", speaker: "Toby", text: "I'm *fourteen*. *I have a life*. *Live yours*." },
        { when: "flag:state_toby_loyal", speaker: "Toby", text: "See you *Friday*. *Family*." }
      ],
      choiceId: "ilid_ch9_scene8",
      prompt: "The survivors speak their truths. Promises made. Lines drawn. The future waits at Miller's booth.",
      timed: false,
      options: [
        { id: "ilid_9_8a", text: "Walk away from the Oak. The series ends. Epilogues play.", nextScene: 12 }
      ]
    },
    {
      bg: "linear-gradient(180deg, #0d1018 0%, #05060a 100%)",
      lines: [
        { speaker: "Narrator", text: "EPILOGUE — The Oath Broken" },
        { speaker: "Narrator", text: "The ward shattered. The entity unmade. The land bleeds but *lives*. Toby lives—ordinary, fourteen, *free*." },
        { when: "!flag:state_evelyn_lost && !flag:state_evelyn_dead", speaker: "Narrator", text: "Evelyn teaches folklore at the university. No more wards. No more watches. *Just stories*. She visits the ridge sometimes. *Alone*." },
        { when: "flag:state_evelyn_hostile", speaker: "Narrator", text: "Evelyn *left*. Changed her name. *Never looks back*. The ridge is *behind her*." },
        { when: "flag:state_evelyn_loyal", speaker: "Narrator", text: "Evelyn *stays*. Not as Warden. As *friend*. She *chooses* the ridge, not the oath." },
        { when: "!flag:state_caleb_lost && !flag:state_caleb_dead && !flag:sacrificed_caleb", speaker: "Narrator", text: "Caleb runs Miller's. The booth's *always open*. He pours *two fingers* for the empty chair. *Every Friday*." },
        { when: "flag:state_caleb_hostile", speaker: "Narrator", text: "Caleb *sold* Miller's. Moved *west*. *No forwarding address*. The booth *stays empty*." },
        { when: "flag:state_caleb_loyal", speaker: "Narrator", text: "Caleb *keeps* Miller's. The booth *fills*. *Every Friday*. *Always*." },
        { when: "flag:sacrificed_caleb", speaker: "Narrator", text: "Caleb's *gone*. Truly. His knife is *dust*. Maya visits the Oak *alone*. *Talks to the roots*." },
        { when: "!flag:state_maya_lost && !flag:state_maya_dead", speaker: "Narrator", text: "Maya adopts Toby. *Officially*. The paperwork *took months*. She *fought* for it. *Won*." },
        { when: "flag:state_maya_hostile", speaker: "Narrator", text: "Maya *keeps* Toby. *Duty*. Not *love*. He *feels the difference*." },
        { when: "flag:state_maya_loyal", speaker: "Narrator", text: "Maya *adopts* Toby. *Joy*. *Fierce*. *Complete*. The house *echoes with drums*." },
        { when: "!flag:state_lucas_lost && !flag:state_lucas_dead", speaker: "Narrator", text: "Lucas publishes *The Hollowbrook Oath*. *Bestseller*. He *donates* the proceeds. *Scholarships*. *For kids like them*." },
        { when: "flag:state_lucas_hostile", speaker: "Narrator", text: "Lucas publishes *The Hollowbrook Lie*. *Exposé*. *Vindication*. He *never returns*." },
        { when: "flag:state_lucas_loyal", speaker: "Narrator", text: "Lucas publishes *The Hollowbrook Promise*. *Memoir*. *Love letter*. He *dedicates it to them*." },
        { when: "!flag:state_hannah_lost && !flag:state_hannah_dead", speaker: "Narrator", text: "Hannah becomes Sheriff. *First woman*. *Youngest*. She *rewrites* the protocol. *No more leases*." },
        { when: "flag:state_hannah_hostile", speaker: "Narrator", text: "Hannah *resigns*. *Private security*. *High profile*. *High walls*." },
        { when: "flag:state_hannah_loyal", speaker: "Narrator", text: "Hannah becomes Sheriff. *She protects the ridge*. *Officially*. *Quietly*." },
        { when: "!flag:state_devon_lost && !flag:state_devon_dead", speaker: "Narrator", text: "Devon runs for Sheriff. *Wins*. *Landslide*. The county *heals* under his watch." },
        { when: "flag:state_devon_hostile", speaker: "Narrator", text: "Devon *retires*. *Cabin*. *Woods*. *No phone*." },
        { when: "flag:state_devon_loyal", speaker: "Narrator", text: "Devon becomes Sheriff. *The ridge is *his jurisdiction*. *He tends it*." },
        { when: "!flag:state_toby_lost && !flag:state_toby_dead", speaker: "Narrator", text: "Toby makes *State Band*. *First chair*. *Drums*. He *writes his own music*. *No ghosts*." },
        { when: "flag:state_toby_hostile", speaker: "Narrator", text: "Toby *quits* drums. *Picks up guitar*. *Writes angry songs*. *Plays alone*." },
        { when: "flag:state_toby_loyal", speaker: "Narrator", text: "Toby makes *State Band*. *He dedicates every solo* to the empty chair. *To the six*." },
        { speaker: "Narrator", text: "They *meet* at Miller's. *Sometimes*. *Not every Friday*. *Not all six*. *But enough*." },
        { speaker: "Narrator", text: "The oath is *broken*. The bond is *gone*. *But love remains*. *Fragile*. *Chosen*. *Free*." }
      ],
      choiceId: "ilid_ch9_scene9",
      prompt: "The Oath Broken: Freedom won. Lives reclaimed. Bonds frayed but not severed. The question lingers—can they stay close without magic forcing them?",
      timed: false,
      options: [
        { id: "ilid_9_9a", flags: ["ch9_outcome_A"], text: "The Oath Broken — Freedom. The series ends.", endingTitle: "The Oath Broken", endingType: "Series Complete", endingDesc: "The ward shattered. The entity unmade. Toby lives free. The six go their ways—sometimes meeting, sometimes drifting. Love remains, fragile and chosen." }
      ]
    },
    {
      bg: "linear-gradient(180deg, #0d1018 0%, #05060a 100%)",
      lines: [
        { speaker: "Narrator", text: "EPILOGUE — The Oath Fulfilled" },
        { speaker: "Narrator", text: "The ward holds. The entity sleeps. The land heals. Toby lives—Warden, fourteen, *chosen*." },
        { when: "!flag:state_evelyn_lost && !flag:state_evelyn_dead", speaker: "Narrator", text: "Evelyn *teaches* the ward. *Apprentices*. *Rotation*. *Protocol*. She *writes the manual* Miller never did." },
        { when: "flag:state_evelyn_hostile", speaker: "Narrator", text: "Evelyn *tends* the ward. *Alone*. *By choice*. *Not duty*." },
        { when: "flag:state_evelyn_loyal", speaker: "Narrator", text: "Evelyn *leads* the rotation. *Seven stand*. *Seven hold*. *She's first among equals*." },
        { when: "!flag:state_caleb_lost && !flag:state_caleb_dead && !flag:sacrificed_caleb", speaker: "Narrator", text: "Caleb *guards* Miller's *and* the ridge. *Friday booth*. *Saturday patrol*. *Sunday rest*." },
        { when: "flag:state_caleb_hostile", speaker: "Narrator", text: "Caleb *watches*. *Silent*. *Deadly*. *The ridge's shadow*." },
        { when: "flag:state_caleb_loyal", speaker: "Narrator", text: "Caleb *stands* beside Toby. *Every shift*. *Every watch*. *Brother*." },
        { when: "flag:sacrificed_caleb", speaker: "Narrator", text: "Caleb *is* the ward. *Root and blade*. Maya *visits the Oak daily*. *He answers*." },
        { when: "!flag:state_maya_lost && !flag:state_maya_dead", speaker: "Narrator", text: "Maya *adopts* Toby. *Warden's guardian*. *Fierce*. *Official*. *The rotation bends for her*." },
        { when: "flag:state_maya_hostile", speaker: "Narrator", text: "Maya *protects* the Warden. *Professional*. *Ruthless*. *Effective*." },
        { when: "flag:state_maya_loyal", speaker: "Narrator", text: "Maya *mothers* the Warden. *Fierce*. *Tender*. *The rotation *knows her name*." },
        { when: "!flag:state_lucas_lost && !flag:state_lucas_dead", speaker: "Narrator", text: "Lucas *documents* the ward. *Living history*. *Archive*. *The rotation *reads his reports*." },
        { when: "flag:state_lucas_hostile", speaker: "Narrator", text: "Lucas *watches*. *Records*. *Witness*. *Never touches the ward*." },
        { when: "flag:state_lucas_loyal", speaker: "Narrator", text: "Lucas *chronicles* the ward. *Seven voices*. *One archive*. *He's *part of it*." },
        { when: "!flag:state_hannah_lost && !flag:state_hannah_dead", speaker: "Narrator", text: "Hannah *codifies* the ward. *State law*. *Rotation mandate*. *Funding*. *Oversight*." },
        { when: "flag:state_hannah_hostile", speaker: "Narrator", text: "Hannah *enforces* the ward. *Protocol*. *Penalties*. *No exceptions*." },
        { when: "flag:state_hannah_loyal", speaker: "Narrator", text: "Hannah *shields* the ward. *Law*. *Love*. *The rotation *has teeth*." },
        { when: "!flag:state_devon_lost && !flag:state_devon_dead", speaker: "Narrator", text: "Devon *commands* the ward. *Sheriff*. *Rotation*. *The ridge *is safe*." },
        { when: "flag:state_devon_hostile", speaker: "Narrator", text: "Devon *guards* the ward. *Badge*. *Gun*. *Line held*." },
        { when: "flag:state_devon_loyal", speaker: "Narrator", text: "Devon *leads* the ward. *Sheriff*. *Father*. *The ridge *is home*." },
        { when: "!flag:state_toby_lost && !flag:state_toby_dead", speaker: "Narrator", text: "Toby *is* the Warden. *Fourteen*. *Drummer*. *Anchor*. *He *grows* into it*." },
        { when: "flag:state_toby_hostile", speaker: "Narrator", text: "Toby *endures* the Warden. *Fourteen*. *Angry*. *Powerful*. *He *owns* it*." },
        { when: "flag:state_toby_loyal", speaker: "Narrator", text: "Toby *embraces* the Warden. *Fourteen*. *Proud*. *Seven stand with him*." },
        { speaker: "Narrator", text: "They *meet* at Miller's. *Every Friday*. *All seven*. *The booth *expands*." },
        { speaker: "Narrator", text: "The oath is *fulfilled*. The bond is *chosen*. *Unity remains*. *Steady*. *Willing*. *Forever*." }
      ],
      choiceId: "ilid_ch9_scene10",
      prompt: "The Oath Fulfilled: Unity chosen. The ward lives. Toby grows into the Warden. The seven stand together—every Friday, every watch, forever.",
      timed: false,
      options: [
        { id: "ilid_9_10a", flags: ["ch9_outcome_B"], text: "The Oath Fulfilled — Unity. The series ends.", endingTitle: "The Oath Fulfilled", endingType: "Series Complete", endingDesc: "The ward holds. The entity sleeps. Toby grows as Warden. The seven stand together—rotation, booth, bond. Unity chosen, not forced." }
      ]
    },
    {
      bg: "linear-gradient(180deg, #0d1018 0%, #05060a 100%)",
      lines: [
        { speaker: "Narrator", text: "EPILOGUE — The Oath Rewritten" },
        { speaker: "Narrator", text: "The ward gone. The entity dismissed. The land free. Toby lives—fourteen, *free*, *theirs*." },
        { when: "!flag:state_evelyn_lost && !flag:state_evelyn_dead", speaker: "Narrator", text: "Evelyn *teaches* folklore *and* *choice*. *No wards*. *No oaths*. *Just stories we tell ourselves*." },
        { when: "flag:state_evelyn_hostile", speaker: "Narrator", text: "Evelyn *left the ridge*. *But she *calls*. *Every Sunday*." },
        { when: "flag:state_evelyn_loyal", speaker: "Narrator", text: "Evelyn *stays*. *Not for the land*. *For *them*." },
        { when: "!flag:state_caleb_lost && !flag:state_caleb_dead && !flag:sacrificed_caleb", speaker: "Narrator", text: "Caleb *runs* Miller's. *The booth *holds seven*. *Every Friday*. *No oath *required*." },
        { when: "flag:state_caleb_hostile", speaker: "Narrator", text: "Caleb *shows up*. *Grumpy*. *Present*. *That's *the promise*." },
        { when: "flag:state_caleb_loyal", speaker: "Narrator", text: "Caleb *built a bigger booth*. *Seven chairs*. *Always full*." },
        { when: "flag:sacrificed_caleb", speaker: "Narrator", text: "Caleb *freed*. *His knife *steel again*. *Maya *holds it*. *He's *here*." },
        { when: "!flag:state_maya_lost && !flag:state_maya_dead", speaker: "Narrator", text: "Maya *adopts* Toby. *No ward *needed*. *Just *love*. *Fierce*. *Chosen*." },
        { when: "flag:state_maya_hostile", speaker: "Narrator", text: "Maya *keeps* Toby. *Promise *made*. *Promise *kept*." },
        { when: "flag:state_maya_loyal", speaker: "Narrator", text: "Maya *mothers* Toby. *Joy*. *Chaos*. *Complete*." },
        { when: "!flag:state_lucas_lost && !flag:state_lucas_dead", speaker: "Narrator", text: "Lucas *writes* *The Hollowbrook Choice*. *Seven voices*. *One story*. *No magic*." },
        { when: "flag:state_lucas_hostile", speaker: "Narrator", text: "Lucas *writes* *The Hollowbrook Truth*. *No myths*. *Just *us*." },
        { when: "flag:state_lucas_loyal", speaker: "Narrator", text: "Lucas *writes* *The Hollowbrook Promise*. *Dedicated to *six names*." },
        { when: "!flag:state_hannah_lost && !flag:state_hannah_dead", speaker: "Narrator", text: "Hannah *protects* *them*. *Law *serves *people*. *No *leases*." },
        { when: "flag:state_hannah_hostile", speaker: "Narrator", text: "Hannah *enforces* *their peace*. *Quietly*. *Ruthlessly*." },
        { when: "flag:state_hannah_loyal", speaker: "Narrator", text: "Hannah *stands* *beside them*. *Badge *and *heart*." },
        { when: "!flag:state_devon_lost && !flag:state_devon_dead", speaker: "Narrator", text: "Devon *serves* *them*. *Sheriff *for *the living*." },
        { when: "flag:state_devon_hostile", speaker: "Narrator", text: "Devon *watches* *their backs*. *Line *drawn*." },
        { when: "flag:state_devon_loyal", speaker: "Narrator", text: "Devon *leads* *for them*. *County *and *crew*." },
        { when: "!flag:state_toby_lost && !flag:state_toby_dead", speaker: "Narrator", text: "Toby *plays* *drums*. *Writes *songs*. *About *family*. *Chosen*." },
        { when: "flag:state_toby_hostile", speaker: "Narrator", text: "Toby *plays* *loud*. *For *them*. *Because *they listen*." },
        { when: "flag:state_toby_loyal", speaker: "Narrator", text: "Toby *plays* *State Band*. *Seven *in the front row*." },
        { speaker: "Narrator", text: "They *meet* at Miller's. *Every Friday*. *Seven chairs*. *No oath*. *Just *us*." },
        { speaker: "Narrator", text: "The oath is *rewritten*. The bond is *daily*. *Chosen *every morning*. *Forever*." }
      ],
      choiceId: "ilid_ch9_scene11",
      prompt: "The Oath Rewritten: No magic. No ward. Just seven people choosing each other, every day. The truest ending.",
      timed: false,
      options: [
        { id: "ilid_9_11a", flags: ["ch9_outcome_B"], text: "The Oath Rewritten — Chosen Family. The series ends.", endingTitle: "The Oath Rewritten", endingType: "Series Complete", endingDesc: "No ward. No entity. Just seven people choosing each other daily. Miller's booth holds seven. The truest promise: no magic required." }
      ]
    },
    {
      bg: "linear-gradient(180deg, #0a0c10 0%, #030406 100%)",
      lines: [
        { speaker: "Narrator", text: "IT LIVES IN DARKNESS" },
        { speaker: "Narrator", text: "Complete." },
        { speaker: "Narrator", text: "Nine chapters. Forty-six years. Seven names. One oath." },
        { speaker: "Narrator", text: "Thank you for walking the ridge." },
        { speaker: "Narrator", text: "Friday. Miller's. Same booth." },
        { speaker: "Narrator", text: "We'll save you a seat." }
      ],
      choiceId: "ilid_ch9_scene12",
      prompt: "The story concludes. The ridge is quiet. The booth waits.",
      timed: false,
      options: [
        { id: "ilid_9_12a", text: "Return to title", endingTitle: "The Story Ends", endingType: "Series Complete", endingDesc: "Nine chapters. Forty-six years. Seven names. One oath. The ridge is quiet. The booth waits." }
      ]
    }
  ]
};
