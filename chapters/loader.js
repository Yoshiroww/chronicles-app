/**
 * It Lives in Darkness - Chapter Loader
 * Handles routing, when condition evaluation, and state management
 */

import {
  CHARACTERS,
  STATES,
  DEAD_STATES,
  PROTECTED,
  INITIAL_STATE,
  getCharacterState
} from './state_machine.js';

/**
 * Evaluate a when condition against save state
 * Supports: flag:, !flag:, rel:Char>=N, &&, ||
 * @param {string} expr - The condition expression
 * @param {Object} saveState - The current save state
 * @returns {boolean} Whether condition passes
 */
export function evaluateWhenCondition(expr, saveState) {
  if (!expr) return true;

  // Handle empty expression
  if (expr.trim() === '') return true;

  // Split by || (OR) - check if any pass
  const orParts = expr.split('||');
  const finalResult = orParts.some(part => {
    // Split by && (AND) - all must pass
    const andParts = part.trim().split('&&');
    return andParts.every(subExpr => {
      return evaluateSingleCondition(subExpr.trim(), saveState);
    });
  });

  return finalResult;
}

/**
 * Evaluate a single condition (no &&/||)
 * @param {string} expr - Single condition expression
 * @param {Object} saveState - The current save state
 * @returns {boolean}
 */
function evaluateSingleCondition(expr, saveState) {
  if (!expr) return true;

  // Handle negation
  if (expr.startsWith('!')) {
    return !evaluateSingleCondition(expr.slice(1).trim(), saveState);
  }

  // Handle flag: checks
  if (expr.startsWith('flag:')) {
    const flagName = expr.slice(5).trim();
    if (saveState.flags && saveState.flags[flagName] === true) {
      return true;
    }
    if (saveState.flags && saveState.flags[flagName] !== undefined) {
      return !!saveState.flags[flagName];
    }
    return false;
  }

  // Handle rel:Char>=N checks
  const relMatch = expr.match(/^rel:([a-z]+)>=([0-9.]+)$/);
  if (relMatch) {
    const [, char, threshold] = relMatch;
    const currentValue = saveState.relationships && saveState.relationships[char];
    if (currentValue === undefined) return false;
    return currentValue >= parseFloat(threshold);
  }

  // Handle rel:Char<=N checks
  const relMatchLeq = expr.match(/^rel:([a-z]+)<=([0-9.]+)$/);
  if (relMatchLeq) {
    const [, char, threshold] = relMatchLeq;
    const currentValue = saveState.relationships && saveState.relationships[char];
    if (currentValue === undefined) return false;
    return currentValue <= parseFloat(threshold);
  }

  // Handle rel:Char>N checks
  const relMatchGt = expr.match(/^rel:([a-z]+)>([0-9.]+)$/);
  if (relMatchGt) {
    const [, char, threshold] = relMatchGt;
    const currentValue = saveState.relationships && saveState.relationships[char];
    if (currentValue === undefined) return false;
    return currentValue > parseFloat(threshold);
  }

  // Handle rel:Char<N checks
  const relMatchLt = expr.match(/^rel:([a-z]+)<([0-9.]+)$/);
  if (relMatchLt) {
    const [, char, threshold] = relMatchLt;
    const currentValue = saveState.relationships && saveState.relationships[char];
    if (currentValue === undefined) return false;
    return currentValue < parseFloat(threshold);
  }

  // Unknown condition - fail safe
  return false;
}

/**
 * Filter options array by when: conditions
 * @param {Array} options - Array of option objects
 * @param {Object} saveState - Current save state
 * @returns {Array} Filtered options that pass when conditions
 */
export function filterOptions(options, saveState) {
  if (!options || !Array.isArray(options)) return [];

  return options.filter(option => {
    // Check if option has a when condition on the option itself
    if (option.when) {
      return evaluateWhenCondition(option.when, saveState);
    }
    return true; // No condition means always available
  });
}

/**
 * Determine which entry scene to use based on prior chapter outcome
 * @param {number} chapterNum - Current chapter number (1-9)
 * @param {Object} saveState - Current save state
 * @returns {number} Entry scene index (0, 1, or 2 for A, B, C)
 */
export function resolveChapterStart(chapterNum, saveState) {
  // Chapter 1 has no prior chapter, so always start at scene 0
  if (chapterNum === 1) return 0;

  // Get the outcome flag from the previous chapter
  const flags = saveState.flags || {};

  // Check for outcome flags based on chapter
  switch (chapterNum) {
    case 2:
      // Ch 1 outcomes
      if (flags.ch1_outcome_A) return 0;
      if (flags.ch1_outcome_B) return 1;
      return 2; // ch1_outcome_C or default
    case 3:
      // Ch 2 outcomes
      if (flags.ch2_outcome_A) return 0;
      if (flags.ch2_outcome_B) return 1;
      return 2; // ch2_outcome_C or default
    case 4:
      // Ch 3 outcomes
      if (flags.ch3_outcome_A) return 0;
      if (flags.ch3_outcome_B) return 1;
      return 2; // ch3_outcome_C or default
    case 5:
      // Ch 4 outcomes
      if (flags.ch4_outcome_A) return 0;
      if (flags.ch4_outcome_B) return 1;
      return 2; // ch4_outcome_C or default
    case 6:
      // Ch 5 outcomes
      if (flags.ch5_outcome_A) return 0;
      if (flags.ch5_outcome_B) return 1;
      return 2; // ch5_outcome_C or default
    case 7:
      // Ch 6 outcomes
      if (flags.ch6_outcome_A) return 0;
      if (flags.ch6_outcome_B) return 1;
      return 2; // ch6_outcome_C or default
    case 8:
      // Ch 7 outcomes
      if (flags.ch7_outcome_A) return 0;
      if (flags.ch7_outcome_B) return 1;
      return 2; // ch7_outcome_C or default
    case 9:
      // Ch 8 outcomes
      if (flags.ch8_outcome_A) return 0;
      if (flags.ch8_outcome_B) return 1;
      return 2; // ch8_outcome_C or default
    default:
      return 0; // Default to first scene
  }
}

/**
 * Apply state change using the state machine
 * @param {Object} saveState - Current save state (modified in place)
 * @param {string} char - Character name
 * @param {string} newState - New state value
 * @returns {Object} Modified saveState
 */
export function applyStateChange(saveState, char, newState) {
  // Initialize saveState if needed
  if (!saveState) {
    saveState = {};
  }

  // Initialize flags if needed
  if (!saveState.flags) {
    saveState.flags = {};
  }

  // Clear all existing state flags for this character
  const allPossibleStates = Object.values(STATES).concat(DEAD_STATES);

  allPossibleStates.forEach(state => {
    const stateKey = `state_${char}_${state}`;
    delete saveState.flags[stateKey];
  });

  // Remove guilt and saved/injury flags for this character
  Object.keys(saveState.flags).forEach(key => {
    if (key.includes(`_${char}_`) &&
        (key.startsWith('guilt_') ||
         key.startsWith('saved_by_') ||
         key.startsWith('injured_by_'))) {
      delete saveState.flags[key];
    }
  });

  // Apply new state
  saveState.flags[`state_${char}_${newState}`] = true;

  return saveState;
}

/**
 * Get current state for a character
 * @param {Object} saveState - Current save state
 * @param {string} char - Character name
 * @returns {string|null} Current state or null if neutral
 */
export function getCharacterStateFromSave(saveState, char) {
  if (!saveState || !saveState.flags) return null;

  const allStates = Object.values(STATES).concat(DEAD_STATES);

  for (const state of allStates) {
    if (saveState.flags[`state_${char}_${state}`]) {
      return state;
    }
  }
  return null; // Neutral state
}

/**
 * Check if an ending can be reached from current save state
 * @param {string} endingId - Ending identifier
 * @param {Object} saveState - Current save state
 * @returns {boolean} Whether ending is reachable
 */
export function canReachEnding(endingId, saveState) {
  const lossCount = calculateLossCount(saveState);
  const avgRel = calculateAverageRelationship(saveState);
  const hasGuilt = hasGuiltFlags(saveState);

  switch (endingId) {
    case 'freedom':
      // Breaking the Oath (Freedom)
      // Available if loss_count <= 1 and no guilt_* flag is set
      return lossCount <= 1 && !hasGuilt;
    case 'unity':
      // Fulfilling the Oath (Unity)
      // Available if average rel >= 12 and loss_count <= 1
      return avgRel >= 12 && lossCount <= 1;
    case 'hollow_claims':
      // The Hollow Claims Its Due (Failure)
      // Always available
      return true;
    default:
      return false;
  }
}

/**
 * Calculate loss count (lost + dead + sacrificed)
 * @param {Object} saveState - Current save state
 * @returns {number} Count of permanently lost characters
 */
function calculateLossCount(saveState) {
  let count = 0;

  CHARACTERS.forEach(char => {
    const state = getCharacterStateFromSave(saveState, char);
    if (state === 'lost' || state === 'dead' || state === 'sacrificed') {
      count++;
    }
  });

  return count;
}

/**
 * Calculate average relationship with living characters
 * @param {Object} saveState - Current save state
 * @returns {number} Average relationship score
 */
function calculateAverageRelationship(saveState) {
  let total = 0;
  let count = 0;

  CHARACTERS.forEach(char => {
    const state = getCharacterStateFromSave(saveState, char);
    if (state !== 'dead' && state !== 'sacrificed') {
      if (saveState.relationships && saveState.relationships[char] !== undefined) {
        total += saveState.relationships[char];
        count++;
      }
    }
  });

  return count > 0 ? total / count : 0;
}

/**
 * Check if any guilt flags are set
 * @param {Object} saveState - Current save state
 * @returns {boolean} True if any guilt flag exists
 */
function hasGuiltFlags(saveState) {
  if (!saveState || !saveState.flags) return false;

  return CHARACTERS.some(char =>
    saveState.flags[`guilt_${char}`] === true
  );
}

/**
 * Get all characters who are alive (not dead or sacrificed)
 * @param {Object} saveState - Current save state
 * @returns {string[]} Array of alive character names
 */
export function getAliveCharacters(saveState) {
  return CHARACTERS.filter(char => {
    const state = getCharacterStateFromSave(saveState, char);
    return state !== 'dead' && state !== 'sacrificed';
  });
}

/**
 * Check if a character is in a specific state
 * @param {Object} saveState - Current save state
 * @param {string} char - Character name
 * @param {string} state - State to check for
 * @returns {boolean}
 */
export function isInState(saveState, char, state) {
  const currentState = getCharacterStateFromSave(saveState, char);
  return currentState === state;
}

/**
 * Validate save state integrity
 * @param {Object} saveState - Save state to validate
 * @returns {boolean} True if valid
 */
export function validateSaveState(saveState) {
  if (!saveState) return false;

  // Check for character states
  CHARACTERS.forEach(char => {
    const state = getCharacterStateFromSave(saveState, char);
    if (state && !STATES[state] && !DEAD_STATES.includes(state)) {
      return false;
    }
  });

  // Check for invalid flags
  if (saveState.flags) {
    Object.keys(saveState.flags).forEach(flag => {
      if (typeof flag !== 'string') return false;
    });
  }

  return true;
}

/**
 * Get scene variants available for a character based on their state
 * @param {Object} saveState - Current save state
 * @param {string} char - Character name
 * @returns {string|null} State variant suffix (loyal, hostile, lost) or null for neutral
 */
export function getVariantSuffix(saveState, char) {
  const state = getCharacterStateFromSave(saveState, char);
  if (state === 'neutral') return null;
  if (state === 'lost') return 'lost';
  if (state === 'hostile') return 'hostile';
  if (state === 'loyal') return 'loyal';
  if (state === 'dead' || state === 'sacrificed') return null;
  return null;
}