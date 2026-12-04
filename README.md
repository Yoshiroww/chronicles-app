# Chronicles Engine

**Chronicles** is a lightweight, modular, and deeply branching interactive fiction engine built entirely in Vanilla JavaScript. It is designed to handle massive narrative structures where every choice has permanent, compounding consequences.

Unlike standard visual novel engines that rely on simple "if/else" pathing, Chronicles uses a robust **Character State Machine** and a **Dynamic Routing System** to create a truly tailored experience for every player.

## 🧠 The Engine Architecture

The core of the repository is the `state_machine.js` and `loader.js` files, which handle the complex logic required for reactive storytelling:

- **Character State Machine:** Every character in a story can exist in one of six mutually exclusive states: `Neutral`, `Loyal`, `Hostile`, `Lost`, `Dead`, or `Sacrificed`.
- **Dynamic Dialogue Filtering:** Scenes are built as arrays of objects. The engine evaluates `when` conditions on the fly to hide or show dialogue. If a character is dead, their lines are completely erased from the scene. 
- **Relationship Tracking:** Hidden `rel` variables track the player's standing with each character. These variables accumulate across chapters and determine which characters back the player's plans during the climax.
- **Consequence Routing:** The ending of each chapter sets an `outcome` flag (e.g., `ch4_outcome_A`). The loader reads this flag to determine which of the 3 entry scenes the player starts in for the next chapter.

## 📚 Current Chronicles

### *It Lives in Darkness* (Chapters 1–9)
The flagship story currently running on the engine.
- **Genre:** Supernatural Horror / Drama
- **Scale:** 197 distinct scenes across 9 chapters.
- **Premise:** A group of estranged friends reunite when a younger brother vanishes in the woods, forcing them to confront an ancient pact they broke ten years ago.
- **Endings:** Features multiple epilogues driven by the survival state and relationship level of each character.

## ⚙️ How It Works

The engine parses massive JavaScript files (like `ilid_ch1.js`). Each scene looks like this:

```javascript
{
  choiceId: "ilid_ch1_scene4",
  prompt: "The bridge spans the dark water.",
  options: [
    { 
      id: "opt_1", 
      flags: ["crossed_bridge"], 
      rel: { Caleb: 1 }, 
      text: "Cross the bridge.", 
      nextScene: 5 
    },
    { 
      id: "opt_2", 
      when: "flag:caleb_hostile", 
      text: "Leave Caleb behind and cross alone.", 
      nextScene: 6 
    }
  ]
}
