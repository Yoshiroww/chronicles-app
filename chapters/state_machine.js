/**
 * It Lives in Darkness - State Machine
 * Single source of truth for character states and transitions
 */

// Core characters who can have states
export const CHARACTERS = ['caleb', 'maya', 'devon', 'hannah', 'lucas', 'toby'];

// All possible states for each character
export const STATES = {
  loyal: 'loyal',    // Helped you; will take a hit for you
  neutral: 'neutral', // With the group, no strong feelings (starting state)
  hostile: 'hostile', // With the group, will betray or injure you
  lost: 'lost'      // Disappeared; may return in Ch 5-8 if searched for
};

// Extended states (not on all characters)
export const DEAD_STATES = ['dead', 'sacrificed']; // Only for caleb, devon, hannah, lucas

// Protected characters - never dead/sacrificed (Maya and Toby)
export const PROTECTED = ['maya', 'toby'];

// Initial state for all characters
export const INITIAL_STATE = 'neutral';

// State transitions table - 27 total entries
// Maps choice flags to character state changes
export const STATE_TRANSITIONS = {
  // Chapter 1 - Saving Caleb, Maya's loyalty
  'saved_caleb': { char: 'caleb', newState: 'loyal' },
  'betrayed_caleb': { char: 'caleb', newState: 'hostile' },
  'loyal_maya': { char: 'maya', newState: 'loyal' },
  'pragmatic_maya': { char: 'maya', newState: 'neutral' },

  // Chapter 2 - Cedar Alley choices, Caleb's loyalty
  'sent_into_alley_caleb': { char: 'caleb', newState: 'hostile' },
  'sent_into_alley_maya': { char: 'maya', newState: 'lost' },
  'sent_into_alley_devon': { char: 'devon', newState: 'lost' },
  'loyal_caleb_knife': { char: 'caleb', newState: 'loyal' },
  // Note: trust_miller/distrust_miller are relationship flags, not state changes

  // Chapter 3 - Hatch duty, trust Evelyn (relationship flag, not state), Toby
  'held_hatch_caleb': { char: 'caleb', newState: 'loyal' },
  'held_hatch_maya': { char: 'maya', newState: 'neutral' },
  'held_hatch_devon': { char: 'devon', newState: 'sacrificed' },
  'held_hatch_hannah': { char: 'hannah', newState: 'loyal' },
  'held_hatch_lucas': { char: 'lucas', newState: 'lost' },
  'held_hatch_toby': { char: 'toby', newState: 'loyal' },
  // Note: trust_evelyn is a relationship flag, not a state change
  'abandoned_toby': { char: 'toby', newState: 'lost' },
  'saved_toby': { char: 'toby', newState: 'loyal' },

  // Chapter 4 - Ribbon trails, Hannah's ritual, Devon
  'paired_caleb_maya': { char: 'caleb', newState: 'loyal' },
  'paired_devon_hannah': { char: 'devon', newState: 'loyal' },
  'paired_lucas_toby': { char: 'lucas', newState: 'loyal' },
  'trust_hannah': { char: 'hannah', newState: 'loyal' },
  'trust_ritual': { char: 'hannah', newState: 'hostile' },
  'saved_devon': { char: 'devon', newState: 'loyal' },
  'used_devon': { char: 'devon', newState: 'lost' },

  // Chapter 5 - Search for lost, Toby
  'search_lost_caleb': { char: 'caleb', newState: 'loyal' },
  'search_lost_maya': { char: 'maya', newState: 'loyal' },
  'search_lost_devon': { char: 'devon', newState: 'loyal' },
  'search_lost_hannah': { char: 'hannah', newState: 'loyal' },
  'search_lost_lucas': { char: 'lucas', newState: 'loyal' },
  'search_lost_toby': { char: 'toby', newState: 'loyal' },
  // Note: believe_evelyn/press_evelyn are relationship flags, not state changes
  'told_toby_truth': { char: 'toby', newState: 'loyal' },
  'told_toby_vance': { char: 'toby', newState: 'neutral' },

  // Chapter 6 - Return scenes (hostile returns injure)
  'caleb_return_hostile': { char: 'caleb', newState: 'hostile' },
  'caleb_return_loyal': { char: 'caleb', newState: 'loyal' },
  'maya_return_hostile': { char: 'maya', newState: 'hostile' },
  'maya_return_loyal': { char: 'maya', newState: 'loyal' },
  'devon_return_hostile': { char: 'devon', newState: 'hostile' },
  'devon_return_loyal': { char: 'devon', newState: 'loyal' },
  'hannah_return_hostile': { char: 'hannah', newState: 'hostile' },
  'hannah_return_loyal': { char: 'hannah', newState: 'loyal' },
  'lucas_return_hostile': { char: 'lucas', newState: 'hostile' },
  'lucas_return_loyal': { char: 'lucas', newState: 'loyal' },
  'toby_return_hostile': { char: 'toby', newState: 'hostile' },
  'toby_return_loyal': { char: 'toby', newState: 'loyal' },

  // Chapter 7 - Festival decisions
  'sacrificed_caleb': { char: 'caleb', newState: 'sacrificed' },
  'sacrificed_devon': { char: 'devon', newState: 'sacrificed' },
  'sacrificed_hannah': { char: 'hannah', newState: 'sacrificed' },
  'sacrificed_lucas': { char: 'lucas', newState: 'sacrificed' },
  'forgave_caleb': { char: 'caleb', newState: 'loyal' },
  'forgave_maya': { char: 'maya', newState: 'loyal' },
  'forgave_devon': { char: 'devon', newState: 'loyal' },
  'forgave_hannah': { char: 'hannah', newState: 'loyal' },
  'forgave_lucas': { char: 'lucas', newState: 'loyal' },

  // Chapter 8 - Final confrontation decisions
  'caleb_final_loyal': { char: 'caleb', newState: 'loyal' },
  'caleb_final_hostile': { char: 'caleb', newState: 'hostile' },
  'caleb_final_lost': { char: 'caleb', newState: 'lost' },
  'maya_final_loyal': { char: 'maya', newState: 'loyal' },
  'maya_final_hostile': { char: 'maya', newState: 'hostile' },
  'maya_final_lost': { char: 'maya', newState: 'lost' },
  'hannah_final_loyal': { char: 'hannah', newState: 'loyal' },
  'hannah_final_hostile': { char: 'hannah', newState: 'hostile' },
  'hannah_final_lost': { char: 'hannah', newState: 'lost' },
  'lucas_final_loyal': { char: 'lucas', newState: 'loyal' },
  'lucas_final_hostile': { char: 'lucas', newState: 'hostile' },
  'lucas_final_lost': { char: 'lucas', newState: 'lost' },

  // Injury flags from hostile returns
  'injured_by_caleb': { injury: 'caleb' },
  'injured_by_maya': { injury: 'maya' },
  'injured_by_devon': { injury: 'devon' },
  'injured_by_hannah': { injury: 'hannah' },
  'injured_by_lucas': { injury: 'lucas' },
  'injured_by_toby': { injury: 'toby' },

  // Save flags
  'saved_by_caleb': { saved: 'caleb' },
  'saved_by_maya': { saved: 'maya' },
  'saved_by_devon': { saved: 'devon' },
  'saved_by_hannah': { saved: 'hannah' },
  'saved_by_lucas': { saved: 'lucas' },
  'saved_by_toby': { saved: 'toby' },

  // Guilt flags for sacrifices
  'guilt_caleb': { guilt: 'caleb' },
  'guilt_devon': { guilt: 'devon' },
  'guilt_hannah': { guilt: 'hannah' },
  'guilt_lucas': { guilt: 'lucas' }
};

/**
 * Apply a state change to a character in saveState
 * Clears all other state flags for that character (single state per character)
 * @param {Object} saveState - The current save state
 * @param {string} char - Character name
 * @param {string} newState - New state to apply
 * @returns {Object} Modified saveState
 */
export function applyStateChange(saveState, char, newState) {
  // Initialize saveState if needed
  if (!saveState) {
    saveState = {};
  }

  // Clear all existing state flags for this character
  const states = STATES;
  const deadStates = DEAD_STATES;
  const allPossibleStates = [...Object.values(states), ...deadStates];

  allPossibleStates.forEach(state => {
    const stateKey = `state_${char}_${state}`;
    if (saveState.flags) {
      delete saveState.flags[stateKey];
    }
  });

  // Remove guilt and saved/injury flags for this character
  const keysToRemove = [];
  if (saveState.flags) {
    Object.keys(saveState.flags).forEach(key => {
      if (key.startsWith(`guilt_${char}`) ||
          key.startsWith(`saved_by_${char}`) ||
          key.startsWith(`injured_by_${char}`)) {
        keysToRemove.push(key);
      }
    });
    keysToRemove.forEach(key => delete saveState.flags[key]);
  }

  // Apply new state
  if (!saveState.flags) {
    saveState.flags = {};
  }
  saveState.flags[`state_${char}_${newState}`] = true;

  return saveState;
}

/**
 * Check if a character is in a specific state
 * @param {Object} saveState - The current save state
 * @param {string} char - Character name
 * @returns {string|null} Current state or null if neutral
 */
export function getCharacterState(saveState, char) {
  if (!saveState.flags) return null;

  const states = [...Object.values(STATES), ...DEAD_STATES];
  for (const state of states) {
    if (saveState.flags[`state_${char}_${state}`]) {
      return state;
    }
  }
  return null; // Neutral state
}

/**
 * Check if a character is alive (not dead or sacrificed)
 * @param {Object} saveState - The current save state
 * @param {string} char - Character name
 * @returns {boolean} True if alive
 */
export function isCharacterAlive(saveState, char) {
  const state = getCharacterState(saveState, char);
  return state !== 'dead' && state !== 'sacrificed';
}

/**
 * Check if a character can be sacrificed
 * @param {string} char - Character name
 * @returns {boolean} True if can be sacrificed
 */
export function canBeSacrificed(char) {
  return !PROTECTED.includes(char);
}

/**
 * Get all state flag keys for a character
 * @param {string} char - Character name
 * @returns {string[]} Array of possible state flag keys
 */
export function getCharacterStateKeys(char) {
  const keys = [];
  const allStates = [...Object.values(STATES), ...DEAD_STATES];
  allStates.forEach(state => {
    keys.push(`state_${char}_${state}`);
  });
  return keys;
}

/**
 * Count characters by state
 * @param {Object} saveState - The current save state
 * @returns {Object} Counts by state
 */
export function countCharactersByState(saveState) {
  const counts = { loyal: 0, neutral: 0, hostile: 0, lost: 0, dead: 0, sacrificed: 0 };

  CHARACTERS.forEach(char => {
    const state = getCharacterState(saveState, char);
    if (state && counts[state] !== undefined) {
      counts[state]++;
    } else if (state === null) {
      counts.neutral++;
    }
  });

  return counts;
}

/**
 * Calculate loss count (lost + dead + sacrificed)
 * @param {Object} saveState - The current save state
 * @returns {number} Count of permanently lost characters
 */
export function getLossCount(saveState) {
  const counts = countCharactersByState(saveState);
  return counts.lost + counts.dead + counts.sacrificed;
}

/**
 * Get average relationship with living characters
 * @param {Object} saveState - The current save state
 * @returns {number} Average relationship score
 */
export function getAverageRelationship(saveState) {
  let total = 0;
  let count = 0;

  CHARACTERS.forEach(char => {
    if (isCharacterAlive(saveState, char)) {
      if (saveState.relationships && saveState.relationships[char] !== undefined) {
        total += saveState.relationships[char];
        count++;
      }
    }
  });

  return count > 0 ? Math.round(total / count * 100) / 100 : 0;
}