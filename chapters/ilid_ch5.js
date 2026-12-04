window.ILID_CHAPTER_5 = {
  id: "ilid_ch5",
  number: 5,
  title: "Chapter 5: The Assessor's Ledger",
  summary: "Following Toby's discovery linking Arthur Vance's annex files to the 1978 timber boundary, the group infiltrates the county assessor's office to uncover what he found at Evelyn Thorne's cabin—and why the 1978 relic was preserved instead of destroyed.",
  recap: "Previously on It Lives in Darkness: The six ribbons burned at the Hollow Oak, but the mark beneath the roots shifted instead of closing. Toby uncovered a connection between Arthur Vance's county annex files and the original 1978 timber lease boundary—suggesting Vance didn't just survey the land; he knew exactly where to find Evelyn's strongbox.",
  entryScenes: { A: 0, B: 1, C: 2 },
  scenes: [
    // ENTRY SCENES (0, 1, 2)
    {
      choiceId: "ilid_ch5_entry_A",
      prompt: "You head back to town with Toby's map notes and the scorched-ring pattern fresh in mind. The annex awaits.",
      nextScene: 3,
      options: [
        { id: "ilid_ch5_entry_a1", flags: ["ch4_outcome_A"], text: "Drive straight to the town hall annex with Hannah and Toby's research", nextScene: 3 }
      ]
    },
    {
      choiceId: "ilid_ch5_entry_B",
      prompt: "You return to the group with your guard up, every promise accounted for. The paper trail is your next move.",
      nextScene: 3,
      options: [
        { id: "ilid_ch5_entry_b1", flags: ["ch4_outcome_B"], text: "Meet at the library basement to cross-reference the annex files", nextScene: 3 }
      ]
    },
    {
      choiceId: "ilid_ch5_entry_C",
      prompt: "The ward holds, but the oath's terms have changed. You need answers before the woods rewrite them again.",
      nextScene: 3,
      options: [
        { id: "ilid_ch5_entry_c1", flags: ["ch4_outcome_C"], text: "Split up—Caleb and Devon to the annex, the rest to Evelyn's cabin for the ledger", nextScene: 3 }
      ]
    },
    // SCENE 3: Morning at the Town Hall Annex
    {
      bg: "linear-gradient(180deg, #181e2c 0%, #080a12 100%)",
      lines: [
        { speaker: "Narrator", text: "Tuesday dawn breaks cold and clear over Hollowbrook. The town hall annex—a squat brick building behind the courthouse—sits quiet in the early light, its flag limp on the pole." },
        { when: "flag:ch4_outcome_A", speaker: "Hannah", text: "Toby's map overlay is precise. The 1978 timber boundary Vance cited matches the Briar Bog parcel lines within three meters." },
        { when: "flag:ch4_outcome_B", speaker: "Lucas", text: "The library's microfiche reels for '78 are scratched but readable. I got photos of the lease maps before we left." },
        { when: "flag:ch4_outcome_C", speaker: "Caleb", text: "Devon and I took the annex. The rest of you hit Evelyn's place—we'll compare notes by noon." },
        { speaker: "Devon", text: "County assessor's office opens at eight. Vance's public terminal is in the back corner—no login required for parcel queries." },
        { speaker: "{name}", text: "We're not here for parcel data. We need his private field notes. The ones he didn't file." },
        { speaker: "Maya", text: "And if he catches us? He's a county official, not some backwoods hermit." },
        { speaker: "Narrator", text: "The automatic doors slide open as you enter the climate-controlled lobby, the hum of fluorescent lights replacing the forest's silence." }
      ],
      choiceId: "ilid_ch5_scene0",
      prompt: "You're inside the town hall annex. How do you access Vance's restricted files?",
      timed: false,
      options: [
        { id: "ilid_5_0a", flags: ["annex_badge_bluff"], rel: { Lucas: 1 }, text: "Flash a confident smile at the front clerk and claim you're here for a student land-use project", trait: "Diplomatic", globalPct: 54, relDelta: 3, nextScene: 4 },
        { id: "ilid_5_0b", flags: ["annex_back_way"], rel: { Hannah: 1 }, text: "Slip down the unmarked hallway to the records vault while the clerk's on a coffee break", trait: "Analytical", globalPct: 46, relDelta: 3, nextScene: 5 }
      ]
    },
    // SCENE 4: The Clerk's Counter (Diplomatic Route)
    {
      bg: "linear-gradient(180deg, #1a2230 0%, #090b14 100%)",
      lines: [
        { speaker: "Narrator", text: "The middle-aged clerk—nameplate reads MARGE—peers over bifocals, unimpressed by your student project story but too tired to care." },
        { speaker: "Marge", text: "Assessor Vance is in a budget meeting until ten. Public terminals are down the hall, second door on the left. Don't touch the filing cabinets." },
        { speaker: "Lucas", text: "She bought it. Barely. Vance's office is past the public terminals—private door, coded lock." },
        { speaker: "{name}", text: "We need that code. Or we need to be gone before his meeting ends." },
        { speaker: "Hannah", text: "Marge's keyboard has a sticky note tucked under the F7 key. Four digits, smudged pencil." },
        { speaker: "Narrator", text: "The code reads 3-7-1-9. Vance's birth year, maybe. Or the year the timber lease was signed." }
      ],
      choiceId: "ilid_ch5_scene1",
      prompt: "You have Vance's office code. How do you proceed?",
      timed: false,
      options: [
        { id: "ilid_5_1a", flags: ["vance_office_direct"], rel: { Caleb: 1 }, text: "Walk straight to Vance's private office and try the code on the inner door", trait: "Bold", globalPct: 58, relDelta: 3, nextScene: 6 },
        { id: "ilid_5_1b", flags: ["vance_office_wait"], rel: { Maya: 1 }, text: "Wait in the public terminal area and watch for Vance to return—see what he carries", trait: "Analytical", globalPct: 42, relDelta: 2, nextScene: 7 }
      ]
    },
    // SCENE 5: The Records Vault (Analytical Route)
    {
      bg: "linear-gradient(180deg, #161d2a 0%, #07090e 100%)",
      lines: [
        { speaker: "Narrator", text: "The unmarked hallway smells of dry paper and old toner. At the end, a heavy fire door bears a handwritten sign: AUTHORIZED PERSONNEL ONLY." },
        { speaker: "Hannah", text: "The latch is magnetic—same model as the sheriff's evidence vault. Lucas, you're up." },
        { speaker: "Lucas", text: "Already on it. Two minutes, tops." },
        { speaker: "Narrator", text: "The door sighs open. Inside, floor-to-ceiling shelves hold decades of parcel maps, timber cruises, and assessor's field logs in banker's boxes." },
        { speaker: "Devon", text: "Look for '78. Briar Bog. Vance's handwriting." },
        { speaker: "Narrator", text: "A single box in the far corner bears a red sticker: RESTRICTED — LEGAL HOLD. The label reads: VANCE, A. — FIELD NOTES 1978-2024." },
        { speaker: "Maya", text: "Legal hold? That means someone official flagged his notes. Could be the sheriff. Could be the state." }
      ],
      choiceId: "ilid_ch5_scene2",
      prompt: "You found Vance's restricted field notes box. What do you do?",
      timed: false,
      options: [
        { id: "ilid_5_2a", flags: ["took_vance_notes"], rel: { Hannah: 2 }, text: "Photograph every page of the 1978 section and pocket the original binder", trait: "Bold", globalPct: 56, relDelta: 3, nextScene: 8 },
        { id: "ilid_5_2b", flags: ["copied_vance_notes"], rel: { Lucas: 1 }, text: "Copy only the Briar Bog entries and leave the box exactly as you found it", trait: "Analytical", globalPct: 44, relDelta: 3, nextScene: 8 }
      ]
    },
    // SCENE 6: Vance's Private Office (Direct Approach)
    {
      bg: "linear-gradient(180deg, #1c1824 0%, #080a10 100%)",
      lines: [
        { speaker: "Narrator", text: "The coded lock clicks on the first try. Vance's office is sparse—metal desk, two filing cabinets, a corkboard pinned with aerial photos of the Timberline." },
        { speaker: "Caleb", text: "Check the cabinets. Bottom drawer, left side—that's where assessors keep the unofficial stuff." },
        { speaker: "Narrator", text: "The drawer slides open on silent runners. Inside: a leather-bound field journal, a digital voice recorder, and a ziplock bag containing a single crimson ribbon—fresh, not decades old." },
        { speaker: "{name}", text: "He took a ribbon. Recently. From the Hollow Oak." },
        { speaker: "Devon", text: "Play the recorder. Fast." }
      ],
      choiceId: "ilid_ch5_scene3",
      prompt: "Vance's office holds a fresh crimson ribbon and a voice recorder. How do you handle it?",
      timed: true,
      options: [
        { id: "ilid_5_3a", flags: ["played_recorder"], rel: { Evelyn: 1 }, text: "Play the voice recorder immediately—Vance's own words might explain everything", trait: "Analytical", globalPct: 62, relDelta: 3, nextScene: 8 },
        { id: "ilid_5_3b", flags: ["pocketed_ribbon"], rel: { Caleb: 1 }, text: "Pocket the ribbon and journal, erase your presence, and get out before the meeting ends", trait: "Bold", globalPct: 38, relDelta: 3, nextScene: 8 }
      ]
    },
    // SCENE 7: Waiting at the Terminal (Watch Approach)
    {
      bg: "linear-gradient(180deg, #19202e 0%, #080a12 100%)",
      lines: [
        { speaker: "Narrator", text: "From the public terminal cubicle, you watch the annex's glass-fronted hallway. Twenty minutes later, Arthur Vance strides in—tall, forestry jacket, waffle-tread boots caked with dried bog mud." },
        { speaker: "Maya", text: "He's carrying a banker's box. Same red RESTRICTED sticker." },
        { speaker: "{name}", text: "He's not returning files. He's moving them." },
        { speaker: "Lucas", text: "His office door is closed. Blinds drawn. He knows someone was here." },
        { speaker: "Narrator", text: "Through the frosted glass, you see Vance pull a landline handset from his desk and dial a number—pause—then speak three words: \"Package is secure.\"" }
      ],
      choiceId: "ilid_ch5_scene4",
      prompt: "Vance knows. He's securing the package. What's your move?",
      timed: false,
      options: [
        { id: "ilid_5_4a", flags: ["confronted_vance"], rel: { Caleb: 2 }, text: "Burst into his office and demand answers about the ribbon and the 1978 lease", trait: "Bold", globalPct: 51, relDelta: 4, nextScene: 9 },
        { id: "ilid_5_4b", flags: ["tracked_vance_call"], rel: { Hannah: 2 }, text: "Have Toby trace the landline number from Maya's house while you shadow Vance's exit", trait: "Analytical", globalPct: 49, relDelta: 3, nextScene: 10 }
      ]
    },
    // SCENE 8: Regrouping With Vance's Notes (Convergence)
    {
      bg: "linear-gradient(180deg, #151c28 0%, #07090e 100%)",
      lines: [
        { speaker: "Narrator", text: "Back at the library basement, the two teams compare findings. The 1978 pages from Vance's field notes are damning." },
        { speaker: "Hannah", text: "October 14, 1978. 'Evelyn Thorne reported anomalous magnetic readings at Briar Bog stake line. Advised her to seal the strongbox. She refused state assistance.'"},
        { speaker: "Lucas", text: "October 28. 'Strongbox breached. Antler-marrow recovered from cellar grate. Evelyn unconscious. Relic secured in county evidence—Case #26-104.'"},
        { speaker: "Maya", text: "He didn't just find it. He took it from her while she was down. And he filed it as county property." },
        { speaker: "Devon", text: "Then the Pale Whisperer woke up because Vance moved the relic into town. The sheriff's vault didn't have Evelyn's wards." },
        { speaker: "Caleb", text: "And Evelyn never told us Vance was there in '78. She said she bound it alone." },
        { speaker: "{name}", text: "Either she forgot... or she lied." }
      ],
      choiceId: "ilid_ch5_scene5",
      prompt: "Vance's 1978 notes reveal he took the relic from an unconscious Evelyn. How do you confront this?",
      timed: false,
      options: [
        { id: "ilid_5_5a", flags: ["deepened_trust_evelyn"], rel: { Evelyn: 1 }, text: "Defend Evelyn—she was injured, Vance stole the relic, she couldn't stop him", trait: "Diplomatic", globalPct: 57, relDelta: 3, nextScene: 11 },
        { id: "ilid_5_5b", flags: ["broke_trust_evelyn"], rel: { Evelyn: -1 }, text: "Demand the full truth from Evelyn—she concealed Vance's role for forty-six years", trait: "Analytical", globalPct: 43, relDelta: 3, nextScene: 11 }
      ]
    },
    // SCENE 9: The Recorder's Testimony
    {
      bg: "linear-gradient(180deg, #1d141c 0%, #06080a 100%)",
      lines: [
        { speaker: "Narrator", text: "The recorder crackles to life. Vance's voice, younger but unmistakable, dictated on October 31, 1978." },
        { speaker: "Vance (Recording)", text: "The Thorne woman was right about the binding. The marrow resonates with the timber boundary stakes—every twelfth tree along the lease line carries a trace. I've marked them all." },
        { speaker: "Vance (Recording)", text: "The state archaeologists would dissect this. The sheriff would lock it away. Neither understands what it *is*. I'm keeping it where the boundary holds it." },
        { speaker: "Narrator", text: "A second entry, dated three days ago. Same voice, older." },
        { speaker: "Vance (Recording)", text: "The six broke the oath. The resonance woke. I retrieved the marrow from the sheriff's vault and returned it to the stake line at milepost four. The entity followed it back to the bog." },
        { speaker: "Caleb", text: "He *put it back* at the bog. He didn't steal it for himself—he tried to rebind it at the source." },
        { speaker: "Hannah", text: "And he used a fresh ribbon from the Hollow Oak to mark the stake. That's why our ribbon was missing." }
      ],
      choiceId: "ilid_ch5_scene6",
      prompt: "Vance wasn't the thief—he was trying to restore the binding. How does this change your view?",
      timed: false,
      options: [
        { id: "ilid_5_6a", flags: ["vance_was_right"], rel: { Evelyn: 1 }, text: "Vance understood the boundary magic better than Evelyn admitted. He was trying to help.", trait: "Analytical", globalPct: 53, relDelta: 3, nextScene: 12 },
        { id: "ilid_5_6b", flags: ["vance_gambled_all"], rel: { Caleb: 1 }, text: "He gambled with all our lives moving that relic. Good intentions don't undo the consequences.", trait: "Bold", globalPct: 47, relDelta: 3, nextScene: 12 }
      ]
    },
    // SCENE 10: Tracing Vance's Call
    {
      bg: "linear-gradient(180deg, #171e2c 0%, #07090e 100%)",
      lines: [
        { speaker: "Narrator", text: "Toby's voice comes through the walkie-talkie, tight with focus." },
        { speaker: "Toby", text: "Got it. The number Vance dialed goes to a burner phone registered to... a shell company. 'Northwest Timber Holdings LLC.' Filed 1978. Same year as the lease." },
        { speaker: "Lucas", text: "Vance doesn't own that company. He's an employee. Or a pawn." },
        { speaker: "Hannah", text: "The articles of incorporation list a registered agent. Name's redacted on the public copy, but the filing attorney was... Deputy Miller's father." },
        { speaker: "{name}", text: "Miller's family has been managing the entity's containment for generations. Vance is just the current field hand." },
        { speaker: "Devon", text: "Then the sheriff's department *knew*. They've always known." }
      ],
      choiceId: "ilid_ch5_scene7",
      prompt: "The shell company ties back to the Miller family. The sheriff's line has managed this for decades.",
      timed: false,
      options: [
        { id: "ilid_5_7a", flags: ["exposed_miller_line"], rel: { Hannah: 2 }, text: "Document the lineage and prepare to confront Deputy Miller with the proof", trait: "Analytical", globalPct: 59, relDelta: 3, nextScene: 12 },
        { id: "ilid_5_7b", flags: ["warned_miller_quietly"], rel: { Maya: 1 }, text: "Send an anonymous tip to the state police—let the system handle the Millers", trait: "Diplomatic", globalPct: 41, relDelta: 3, nextScene: 12 }
      ]
    },
    // SCENE 11: Confronting Evelyn at Her Cabin
    {
      bg: "linear-gradient(180deg, #0f161a 0%, #05070a 100%)",
      lines: [
        { speaker: "Narrator", text: "The drive to Briar Bog is tense. Evelyn stands on her porch, shotgun across her knees, as if she knew you were coming." },
        { speaker: "Evelyn", text: "You read Vance's notes. All of them." },
        { when: "flag:deepened_trust_evelyn", speaker: "{name}", text: "He stole the relic while you were unconscious. You couldn't have stopped him." },
        { when: "flag:broke_trust_evelyn", speaker: "{name}", text: "You let us believe you bound it alone. Vance was there. You knew the boundary stakes were marked." },
        { speaker: "Evelyn", text: "Arthur Vance was a boy of nineteen with a surveyor's transit and a father's legacy. He *found* the breach. I *sealed* it. The difference matters." },
        { speaker: "Maya", text: "Then why didn't you tell us about the ribbons on the stakes? About the milepost markers?" },
        { speaker: "Evelyn", text: "Because knowing makes you a target. The entity hunts those who *know* the boundary. I gave you a chance to live without that weight." }
      ],
      choiceId: "ilid_ch5_scene8",
      prompt: "Evelyn admits she withheld the stake-ribbon truth to protect you. Do you accept her reasoning?",
      timed: false,
      options: [
        { id: "ilid_5_8a", flags: ["forgave_evelyn", "trust_evelyn"], rel: { Evelyn: 2 }, text: "Accept her protection—she carried this alone for forty-six years so you wouldn't have to", trait: "Diplomatic", globalPct: 60, relDelta: 4, nextScene: 13 },
        { id: "ilid_5_8b", flags: ["rejected_evelyn", "broke_trust_evelyn"], rel: { Evelyn: -2 }, text: "Reject the lie—survival requires the full truth, not a guardian's mercy", trait: "Analytical", globalPct: 40, relDelta: 3, nextScene: 13 }
      ]
    },
    // SCENE 12: Re-evaluating Vance's Role / Convergence
    {
      bg: "linear-gradient(180deg, #141b26 0%, #07090e 100%)",
      lines: [
        { speaker: "Narrator", text: "Back at the library, the group digests the recorder's revelation. Vance tried to rebind at the source." },
        { when: "flag:vance_was_right", speaker: "Hannah", text: "He understood the resonance. The marrow *pulls* toward the stake line. Moving it to the sheriff's vault broke the circuit." },
        { when: "flag:vance_gambled_all", speaker: "Caleb", text: "He drove the entity straight to the bog. Toby was bait. Maya nearly died. 'Trying to help' doesn't cover that bill." },
        { speaker: "Lucas", text: "Either way, the stakes are still marked. The ribbons from the Hollow Oak are tied to the boundary now." },
        { speaker: "{name}", text: "Then the final unbinding isn't just at the oak. It's at every stake. Every ribbon." },
        { speaker: "Devon", text: "Twelve stakes. Twelve ribbons. We only have six." }
      ],
      choiceId: "ilid_ch5_scene9",
      prompt: "The binding requires twelve ribbons at twelve stakes. You have six. What's the plan?",
      timed: false,
      options: [
        { id: "ilid_5_9a", flags: ["crafted_new_ribbons"], rel: { Hannah: 1 }, text: "Craft six new ribbons from consecrated cloth—Evelyn's notes describe the weave", trait: "Analytical", globalPct: 56, relDelta: 3, nextScene: 13 },
        { id: "ilid_5_9b", flags: ["reclaimed_old_ribbons"], rel: { Caleb: 1 }, text: "Retrieve the six ribbons Vance placed at the stake line—each one is a key", trait: "Bold", globalPct: 44, relDelta: 3, nextScene: 13 }
      ]
    },
    // SCENE 13: Vance as Ally / Miller Confrontation (Convergence)
    {
      bg: "linear-gradient(180deg, #131a24 0%, #06080c 100%)",
      lines: [
        { speaker: "Narrator", text: "Dawn breaks over the cabin porch. The group prepares for the final push." },
        { when: "flag:crafted_new_ribbons", speaker: "Hannah", text: "Rowan-thread, consecrated ash dye, blood of the oath-taker. Six new ribbons by midday." },
        { when: "flag:reclaimed_old_ribbons", speaker: "Caleb", text: "Vance's map shows the six stake positions. We move at noon—reclaim what's ours." },
        { speaker: "Devon", text: "Either way, the entity will feel the ribbons moving. It'll come for the anchor stake first." },
        { speaker: "Lucas", text: "Milepost four. Your great-grandmother's ribbon. The one the entity *can't* mimic." },
        { speaker: "{name}", text: "Then that's where we make our stand. All twelve stakes. One way or another." }
      ],
      choiceId: "ilid_ch5_scene10",
      prompt: "The final confrontation will be at the anchor stake. How do you prepare the group?",
      timed: false,
      options: [
        { id: "ilid_5_10a", flags: ["told_toby_truth_vance"], rel: { Toby: 1 }, text: "Tell Toby the full truth—his family history, the 1922 ribbon, the entity's generational hunt", trait: "Diplomatic", globalPct: 57, relDelta: 3, nextScene: 14 },
        { id: "ilid_5_10b", flags: ["told_toby_vance"], rel: { Toby: 1 }, text: "Tell Toby only what he needs: Vance's map, the stake locations, his role as lookout", trait: "Analytical", globalPct: 43, relDelta: 3, nextScene: 14 }
      ]
    },
    // SCENE 14: The Drive to the Stake Line
    {
      bg: "linear-gradient(180deg, #1b121a 0%, #06070a 100%)",
      lines: [
        { speaker: "Narrator", text: "The convoy rolls north on County Road 9, then east onto the abandoned logging spur toward milepost four." },
        { speaker: "Vance", text: "Six stakes on the north ridge. Six on the bog edge. The ribbon at milepost four is the anchor—it's the only one the entity can't mimic." },
        { speaker: "Maya", text: "Why that one?" },
        { speaker: "Vance", text: "Because it was tied by the *first* oath-taker. Your great-grandmother, {name}. October 1922." },
        { speaker: "{name}", text: "My family? I never—" },
        { speaker: "Vance", text: "The Millers know. The Thornes know. The assessor's office has tracked the bloodline since the first lease. You didn't stumble into this. You were *born* to it." }
      ],
      choiceId: "ilid_ch5_scene11",
      prompt: "Vance reveals your great-grandmother tied the anchor ribbon in 1922. The oath is generational.",
      timed: false,
      options: [
        { id: "ilid_5_11a", flags: ["accepted_bloodline"], rel: { Evelyn: 1 }, text: "Accept the lineage—it explains why the entity targets your group specifically", trait: "Diplomatic", globalPct: 58, relDelta: 3, nextScene: 15 },
        { id: "ilid_5_11b", flags: ["rejected_bloodline"], rel: { Caleb: 2 }, text: "Reject destiny—your choices matter more than a ribbon tied a century ago", trait: "Bold", globalPct: 42, relDelta: 3, nextScene: 15 }
      ]
    },
    // SCENE 15: Exposing the Miller Line / Convergence
    {
      bg: "linear-gradient(180deg, #1c1620 0%, #06080a 100%)",
      lines: [
        { speaker: "Narrator", text: "At the logging spur turnout, Toby spreads the shell company documents across the hood." },
        { speaker: "Toby", text: "Deputy Miller's great-grandfather was the first to sign a 'containment protocol' with the assessor's office. 1898." },
        { speaker: "Maya", text: "My mom works at St. Jude's. She's not part of this." },
        { speaker: "Devon", text: "Miller came to your porch at dawn. He *lied* about the bus ticket. He knew Toby wasn't a runaway." },
        { speaker: "{name}", text: "The protocol isn't protection. It's management. They let the entity hunt to keep the timber lease valid." },
        { speaker: "Lucas", text: "Then burning the ribbons at the oak wasn't enough. We have to break the *lease*." }
      ],
      choiceId: "ilid_ch5_scene12",
      prompt: "The Miller family has managed the entity to protect the timber lease. The lease itself is the binding contract.",
      timed: false,
      options: [
        { id: "ilid_5_12a", flags: ["targeted_lease"], rel: { Hannah: 2 }, text: "Focus the final ritual on voiding the 1898 timber lease—the true source of the binding", trait: "Analytical", globalPct: 54, relDelta: 4, nextScene: 16 },
        { id: "ilid_5_12b", flags: ["confronted_miller"], rel: { Maya: 1 }, text: "Confront Deputy Miller publicly with the documents—force the sheriff's line to break protocol", trait: "Bold", globalPct: 46, relDelta: 3, nextScene: 16 }
      ]
    },
    // SCENE 16: Preparing the Final Ritual at the Logging Spur
    {
      bg: "linear-gradient(180deg, #181f2c 0%, #07090e 100%)",
      lines: [
        { speaker: "Narrator", text: "Trucks idle at the logging spur turnout. The sky bruises purple-gray as storm clouds gather over the ridge." },
        { when: "flag:crafted_new_ribbons", speaker: "Hannah", text: "Six new ribbons. Rowan-thread, ash dye, blood from each oath-taker. They're warm in my hands." },
        { when: "flag:reclaimed_old_ribbons", speaker: "Caleb", text: "Vance's map is clear. Six stakes on the ridge, six on the bog edge. We move as one unit." },
        { speaker: "Devon", text: "Flares, UV spotlights, the iron strongbox, Evelyn's ash. Everything packed and ready." },
        { speaker: "Maya", text: "Toby stays with the radio at the spur. If the entity breaks the line, he calls it in." },
        { speaker: "Toby", text: "I'm not staying behind. But I'll keep the channel open. Promise." },
        { speaker: "{name}", text: "Then we move. North ridge first, then the bog edge. Milepost four last." }
      ],
      choiceId: "ilid_ch5_scene13",
      prompt: "The convoy is loaded. The storm is coming. How do you deploy the team?",
      timed: false,
      options: [
        { id: "ilid_5_13a", rel: { Caleb: 1, Lucas: 1 }, text: "Caleb and Lucas take point on the north ridge stakes; you, Maya, and Hannah take the bog edge", trait: "Bold", globalPct: 55, relDelta: 3, nextScene: 17 },
        { id: "ilid_5_13b", rel: { Hannah: 1, Devon: 1 }, text: "Hannah navigates with Vance's map; Devon and Maya flank the ridge path for rear security", trait: "Analytical", globalPct: 45, relDelta: 3, nextScene: 17 }
      ]
    },
    // SCENE 17: Searching for Lost Companions (Dedicated Search Sequence)
    {
      bg: "linear-gradient(180deg, #151d28 0%, #07090e 100%)",
      lines: [
        { speaker: "Narrator", text: "Evelyn's brass compass spins once—then locks hard toward the north ridge. Not the oak. The stake line." },
        { when: "flag:state_caleb_lost", speaker: "Maya", text: "Caleb's still out there. The Pale Whisperer took him at the Hollow Oak. We *have* to find him." },
        { when: "flag:state_maya_lost", speaker: "Caleb", text: "Maya didn't make it out of the freezer. The mimic had her voice. She's in the bog." },
        { when: "flag:state_devon_lost", speaker: "Hannah", text: "Devon's shoulder gave out at the ritual. He fell behind on the ridge path. We didn't go back." },
        { speaker: "{name}", text: "We're not leaving anyone. Not this time." }
      ],
      choiceId: "ilid_ch5_scene14",
      prompt: "The compass points to the stake line. Lost companions may be held at the boundary markers. Where do you search?",
      timed: false,
      options: [
        { id: "ilid_5_14a", flags: ["search_lost_caleb"], rel: { Caleb: 2 }, text: "Follow the compass to the north ridge stakes—find Caleb at the boundary", nextScene: 18 },
        { id: "ilid_5_14b", flags: ["search_lost_maya"], rel: { Maya: 2 }, text: "Follow the compass to the bog edge stakes—find Maya where the mimic took her", nextScene: 18 },
        { id: "ilid_5_14c", flags: ["search_lost_devon"], rel: { Devon: 2 }, text: "Follow the compass to the ridge path—find Devon where he fell behind", nextScene: 18 },
        { id: "ilid_5_14d", flags: ["pressed_onward"], rel: { Evelyn: 1 }, text: "Trust the compass to the final stake—lost companions will be freed when the binding breaks", nextScene: 18 }
      ]
    },
    // SCENE 18: Search Resolution & Anchor Approach
    {
      bg: "linear-gradient(180deg, #121924 0%, #06080c 100%)",
      lines: [
        { speaker: "Narrator", text: "The search party moves fast through the mist-draped stakes." },
        { when: "flag:search_lost_caleb", speaker: "Hannah", text: "Found him. Stake three, north ridge. Alive—cold, but alive. The ribbon on his wrist never broke." },
        { when: "flag:search_lost_maya", speaker: "Caleb", text: "She was at stake seven, bog edge. The mimic couldn't hold her voice once the real ribbon pulled." },
        { when: "flag:search_lost_devon", speaker: "Lucas", text: "Stake eleven, ridge path. Shoulder's bad, but he walked out on his own. The entity doesn't own this ground." },
        { when: "flag:pressed_onward", speaker: "Vance", text: "They're at the stakes. The entity holds them as anchors. Breaking the lease will release them all." },
        { speaker: "Narrator", text: "At milepost four, a single crimson ribbon flutters on a rusted iron stake—older than the others, its knot tied in 1922." },
        { speaker: "Vance", text: "The anchor. Pull this one, and the whole stake line releases. But the entity *lives* at the anchor." },
        { speaker: "{name}", text: "Then we don't just pull it. We replace it. All twelve. Right now." }
      ],
      choiceId: "ilid_ch5_scene15",
      prompt: "The group converges at the anchor stake. The entity rises from the mist. Final choices.",
      timed: true,
      options: [
        { id: "ilid_5_15a", flags: ["anchor_unity", "state_caleb_loyal", "state_maya_loyal", "state_devon_loyal"], rel: { Evelyn: 1, Caleb: 1, Maya: 1 }, text: "All twelve stake the new ribbons together—unified bloodline and chosen family as one", trait: "Diplomatic", globalPct: 60, relDelta: 4, nextScene: 19 },
        { id: "ilid_5_15b", flags: ["anchor_sacrifice", "state_caleb_loyal", "state_maya_loyal", "state_devon_loyal"], rel: { Caleb: 2 }, text: "You and Caleb hold the entity at the anchor while the others stake the remaining eleven", trait: "Bold", globalPct: 40, relDelta: 3, nextScene: 19 }
      ]
    },
    // SCENE 19: The Anchor Stake Standoff
    {
      bg: "linear-gradient(180deg, #1b0e16 0%, #05060a 100%)",
      lines: [
        { speaker: "Narrator", text: "The Pale Whisperer materializes from the swirling fog—taller here, at the source, its antlers scraping the low clouds." },
        { speaker: "Evelyn", text: "Now! Drive the stakes! Speak the unbinding words!" },
        { speaker: "Narrator", text: "One by one, the group hammers consecrated ribbons into the frozen earth at each marker. The entity shrieks—not in rage, but in *release*." },
        { when: "flag:anchor_unity", speaker: "Caleb", text: "Together! Hold the line together!" },
        { when: "flag:anchor_sacrifice", speaker: "Caleb", text: "Go! I've got its attention! Stake the rest!" },
        { speaker: "Vance", text: "Forty-six years I walked that line. Finally... I can stop." },
        { when: "flag:forgave_evelyn", speaker: "Evelyn", text: "{name}. You chose mercy. The old magic respects that." },
        { when: "flag:rejected_evelyn", speaker: "Evelyn", text: "You chose truth. The old magic respects *that* too." },
        { speaker: "Toby", text: "It's over. The fog... it's lifting. Real dawn, not the false kind." },
        { speaker: "{name}", text: "Not over. The lease is broken. But the *entity* was bound to the lease. What happens to it now?" },
        { speaker: "Narrator", text: "The antler-marrow dissolves into golden dust, seeping into the stake line roots. The Pale Whisperer's form unravels—bark, bone, and crimson cloth returning to the forest floor." },
        { speaker: "Narrator", text: "Yet in the settling dust, a single sentence etches itself into the iron of the anchor stake, visible for a heartbeat before fading: *THE DEBT IS PAID. THE WATCH BEGINS.*" }
      ],
      choiceId: "ilid_ch5_scene16",
      prompt: "The lease is void. The entity has dissolved. But the watch has begun. What comes next?",
      timed: false,
      options: [
        { id: "ilid_5_16a", flags: ["ch5_outcome_A"], rel: { Evelyn: 1, Caleb: 1, Maya: 1 }, text: "Return to Hollowbrook as guardians of the freed boundary—watchers, not victims", endingTitle: "Guardians of the Line", endingType: "Chapter 5 Complete", endingDesc: "You voided the 1898 lease, freed the entity from its forced binding, and claimed the watch over the timberline boundary." },
        { id: "ilid_5_16b", flags: ["ch5_outcome_B"], rel: { Hannah: 1, Toby: 1 }, text: "Take Vance's maps and Evelyn's notes to the state—expose the Miller protocol, end the secrecy", endingTitle: "The Ledger Exposed", endingType: "Chapter 5 Complete", endingDesc: "You broke the generational secrecy, handed the evidence to authorities, and forced the truth into daylight." },
        { id: "ilid_5_16c", flags: ["ch5_outcome_C"], rel: { Devon: 1, Lucas: 1 }, text: "Walk away. The oath is broken. The boundary is free. Let the forest keep its own secrets", endingTitle: "Ashes to Ash", endingType: "Chapter 5 Complete", endingDesc: "You refused the guardian's burden, chose freedom over duty, and left the watch to whoever comes next." }
      ]
    }
  ]
};