/**
 * NPC Visual Definitions - It Lives in Darkness & Other Stories
 * Centralized data for all named NPCs with unique appearances and expressions.
 *
 * Each NPC has:
 * - Base physical traits (skin, hair, face shape, build)
 * - Outfit & color palette
 * - Signature feature (glasses, scar, hat, jewelry, tattoo, etc.)
 * - 4 expressions: neutral, happy, angry, scared
 * - Role-appropriate design
 */

window.NPC_LOOKS = {
  // ============================================================
  // IT LIVES IN DARKNESS
  // ============================================================

  // Caleb - Loyal protector, outdoorsy, rugged
  // Signature: jagged scar through left eyebrow, leather cord necklace
  Caleb: {
    name: 'Caleb',
    gender: 'male',
    // Base physical
    skin: '#eab896',
    hairColor: '#18181f',
    hairStyle: 'undercut',
    faceShape: 'square',        // jawline
    build: 'athletic',           // broad shoulders
    eyeColor: '#2d5a3d',         // forest green
    // Outfit
    outfitPrimary: '#1c1917',    // charcoal flannel
    outfitAccent: '#dc2626',     // crimson thermal collar
    outfitType: 'flannel',       // rolled sleeves
    // Signature feature
    signature: 'scar-eyebrow',
    signatureColor: '#8b1a1a',
    signatureDesc: 'Jagged scar through left eyebrow',
    // Expressions
    expressions: {
      neutral: { brow: 'flat', mouth: 'line', eyeOpenness: 1.0, headTilt: 0 },
      happy:   { brow: 'relaxed', mouth: 'smile', eyeOpenness: 0.85, headTilt: 2 },
      angry:   { brow: 'furrowed', mouth: 'grimace', eyeOpenness: 0.7, headTilt: -3 },
      scared:  { brow: 'raised', mouth: 'open', eyeOpenness: 1.15, headTilt: 5 }
    }
  },

  // Maya - Fierce protector, Toby's sister, warm but intense
  // Signature: silver feather earring (left ear), braided side strand
  Maya: {
    name: 'Maya',
    gender: 'female',
    skin: '#c98e63',
    hairColor: '#3b1d14',
    hairStyle: 'waves',
    faceShape: 'heart',
    build: 'lean',
    eyeColor: '#8b4513',         // amber
    outfitPrimary: '#31102f',    // deep plum jacket
    outfitAccent: '#f43f5e',     // rose gold zipper
    outfitType: 'jacket',
    signature: 'feather-earring',
    signatureColor: '#cbd5e1',
    signatureDesc: 'Silver feather earring, left ear',
    expressions: {
      neutral: { brow: 'soft', mouth: 'line', eyeOpenness: 1.0, headTilt: 0 },
      happy:   { brow: 'relaxed', mouth: 'smile', eyeOpenness: 0.9, headTilt: 3 },
      angry:   { brow: 'furrowed', mouth: 'pressed', eyeOpenness: 0.75, headTilt: -2 },
      scared:  { brow: 'raised', mouth: 'open', eyeOpenness: 1.2, headTilt: 4 }
    }
  },

  // Toby - 14yo, musician, youngest, expressive
  // Signature: drumstick tucked behind right ear, chipped front tooth
  Toby: {
    name: 'Toby',
    gender: 'male',
    skin: '#eab896',
    hairColor: '#5a3222',
    hairStyle: 'fringe',
    faceShape: 'round',
    build: 'slight',
    eyeColor: '#4a90d9',         // bright blue
    outfitPrimary: '#1f2937',    // graphite hoodie
    outfitAccent: '#94a3b8',     // slate drawstrings
    outfitType: 'hoodie',
    signature: 'drumstick-ear',
    signatureColor: '#8b7355',
    signatureDesc: 'Drumstick tucked behind right ear',
    expressions: {
      neutral: { brow: 'curious', mouth: 'line', eyeOpenness: 1.05, headTilt: 2 },
      happy:   { brow: 'relaxed', mouth: 'grin', eyeOpenness: 1.0, headTilt: 5 },
      angry:   { brow: 'furrowed', mouth: 'frown', eyeOpenness: 0.8, headTilt: -3 },
      scared:  { brow: 'raised', mouth: 'open', eyeOpenness: 1.25, headTilt: 6 }
    }
  },

  // Devon - Practical, driver, becomes sheriff, steady
  // Signature: sheriff's badge on belt loop, rolled sleeves, watch tan line
  Devon: {
    name: 'Devon',
    gender: 'male',
    skin: '#9c623e',
    hairColor: '#18181f',
    hairStyle: 'quiff',
    faceShape: 'oval',
    build: 'broad',
    eyeColor: '#3d405b',         // steel blue-gray
    outfitPrimary: '#1e293b',    // navy work shirt
    outfitAccent: '#38bdf8',     // sky blue badge
    outfitType: 'workshirt',
    signature: 'badge-loop',
    signatureColor: '#f5c469',
    signatureDesc: 'Sheriff badge on belt loop',
    expressions: {
      neutral: { brow: 'flat', mouth: 'line', eyeOpenness: 1.0, headTilt: 0 },
      happy:   { brow: 'relaxed', mouth: 'smile', eyeOpenness: 0.9, headTilt: 1 },
      angry:   { brow: 'furrowed', mouth: 'pressed', eyeOpenness: 0.7, headTilt: -2 },
      scared:  { brow: 'raised', mouth: 'open', eyeOpenness: 1.15, headTilt: 3 }
    }
  },

  // Hannah - Analytical, researcher, becomes sheriff, precise
  // Signature: thin wire-rim glasses, pen tucked behind left ear
  Hannah: {
    name: 'Hannah',
    gender: 'female',
    skin: '#f8d9c6',
    hairColor: '#d4a24c',
    hairStyle: 'ponytail',
    faceShape: 'diamond',
    build: 'slender',
    eyeColor: '#2d5a3d',         // sage green
    outfitPrimary: '#1e1b4b',    // indigo cardigan
    outfitAccent: '#f5c469',     // gold pen clip
    outfitType: 'cardigan',
    signature: 'glasses',
    signatureColor: '#374151',
    signatureDesc: 'Wire-rim glasses, pen behind ear',
    expressions: {
      neutral: { brow: 'thoughtful', mouth: 'line', eyeOpenness: 1.0, headTilt: 0 },
      happy:   { brow: 'relaxed', mouth: 'smile', eyeOpenness: 0.85, headTilt: 2 },
      angry:   { brow: 'furrowed', mouth: 'pressed', eyeOpenness: 0.7, headTilt: -1 },
      scared:  { brow: 'raised', mouth: 'open', eyeOpenness: 1.2, headTilt: 3 }
    }
  },

  // Lucas - Writer, skeptic, historian, lanky
  // Signature: vintage fountain pen tattoo on forearm, messy bun
  Lucas: {
    name: 'Lucas',
    gender: 'male',
    skin: '#eab896',
    hairColor: '#5a3222',
    hairStyle: 'buzz',
    faceShape: 'long',
    build: 'lanky',
    eyeColor: '#6b7280',         // cool gray
    outfitPrimary: '#14532d',    // olive field jacket
    outfitAccent: '#f5c469',     // brass buttons
    outfitType: 'fieldjacket',
    signature: 'pen-tattoo',
    signatureColor: '#4b5563',
    signatureDesc: 'Fountain pen tattoo on right forearm',
    expressions: {
      neutral: { brow: 'skeptical', mouth: 'smirk', eyeOpenness: 0.95, headTilt: -1 },
      happy:   { brow: 'relaxed', mouth: 'grin', eyeOpenness: 0.9, headTilt: 2 },
      angry:   { brow: 'furrowed', mouth: 'grimace', eyeOpenness: 0.75, headTilt: -4 },
      scared:  { brow: 'raised', mouth: 'open', eyeOpenness: 1.2, headTilt: 5 }
    }
  },

  // Evelyn - Mystic mentor, ward keeper, ageless
  // Signature: silver antler pendant, white streak in hair
  Evelyn: {
    name: 'Evelyn',
    gender: 'female',
    skin: '#f8d9c6',
    hairColor: '#cbd5e1',
    hairStyle: 'bob',
    faceShape: 'oval',
    build: 'graceful',
    eyeColor: '#7c3aed',         // violet
    outfitPrimary: '#18181b',    // black velvet coat
    outfitAccent: '#f5c469',     // gold embroidery
    outfitType: 'coat',
    signature: 'antler-pendant',
    signatureColor: '#f5c469',
    signatureDesc: 'Silver antler pendant, white hair streak',
    expressions: {
      neutral: { brow: 'wise', mouth: 'line', eyeOpenness: 1.0, headTilt: 0 },
      happy:   { brow: 'soft', mouth: 'smile', eyeOpenness: 0.9, headTilt: 2 },
      angry:   { brow: 'stern', mouth: 'pressed', eyeOpenness: 0.8, headTilt: -2 },
      scared:  { brow: 'raised', mouth: 'open', eyeOpenness: 1.1, headTilt: 3 }
    }
  },

  // Vance - County assessor, 46-year secret keeper, weary
  // Signature: waffle-tread boots, forestry jacket, pocket watch chain
  Vance: {
    name: 'Vance',
    gender: 'male',
    skin: '#78716c',
    hairColor: '#3f3f46',
    hairStyle: 'undercut',
    faceShape: 'square',
    build: 'stocky',
    eyeColor: '#1f2937',         // near black
    outfitPrimary: '#3f6212',    // forest green jacket
    outfitAccent: '#a8a29e',     // silver watch chain
    outfitType: 'forestry',
    signature: 'watch-chain',
    signatureColor: '#9ca3af',
    signatureDesc: 'Pocket watch chain on vest',
    expressions: {
      neutral: { brow: 'weary', mouth: 'line', eyeOpenness: 0.9, headTilt: 0 },
      happy:   { brow: 'soft', mouth: 'smile', eyeOpenness: 0.85, headTilt: 1 },
      angry:   { brow: 'furrowed', mouth: 'grimace', eyeOpenness: 0.7, headTilt: -3 },
      scared:  { brow: 'raised', mouth: 'open', eyeOpenness: 1.2, headTilt: 4 }
    }
  },

  // Marge - County clerk, tired but sharp
  // Signature: cat-eye reading glasses on chain, coffee mug
  Marge: {
    name: 'Marge',
    gender: 'female',
    skin: '#a8a29e',
    hairColor: '#4b5563',
    hairStyle: 'bob',
    faceShape: 'round',
    build: 'average',
    eyeColor: '#374151',
    outfitPrimary: '#6b7280',    // gray cardigan
    outfitAccent: '#f5c469',     // gold glasses chain
    outfitType: 'cardigan',
    signature: 'glasses-chain',
    signatureColor: '#f5c469',
    signatureDesc: 'Cat-eye glasses on gold chain',
    expressions: {
      neutral: { brow: 'tired', mouth: 'line', eyeOpenness: 0.85, headTilt: 0 },
      happy:   { brow: 'relaxed', mouth: 'smile', eyeOpenness: 0.8, headTilt: 1 },
      angry:   { brow: 'furrowed', mouth: 'pressed', eyeOpenness: 0.75, headTilt: -2 },
      scared:  { brow: 'raised', mouth: 'open', eyeOpenness: 1.15, headTilt: 3 }
    }
  },

  // Miller - Sheriff/deputy, protocol keeper, authoritative
  // Signature: star badge, mirrored aviators, uniform creases
  Miller: {
    name: 'Miller',
    gender: 'male',
    skin: '#78716c',
    hairColor: '#1f2937',
    hairStyle: 'buzz',
    faceShape: 'square',
    build: 'commanding',
    eyeColor: '#111827',
    outfitPrimary: '#1f2937',    // dark navy uniform
    outfitAccent: '#f5c469',     // gold star badge
    outfitType: 'uniform',
    signature: 'aviators',
    signatureColor: '#111827',
    signatureDesc: 'Mirrored aviator sunglasses',
    expressions: {
      neutral: { brow: 'stern', mouth: 'line', eyeOpenness: 0.9, headTilt: 0 },
      happy:   { brow: 'soft', mouth: 'smile', eyeOpenness: 0.85, headTilt: 1 },
      angry:   { brow: 'furrowed', mouth: 'grimace', eyeOpenness: 0.7, headTilt: -2 },
      scared:  { brow: 'raised', mouth: 'open', eyeOpenness: 1.15, headTilt: 3 }
    }
  },

  // ============================================================
  // NEON REQUIEM
  // ============================================================

  // Kaelen - Rogue hacker, neon-lit, cyberpunk
  // Signature: circuit-tattoo on neck, AR visor
  Kaelen: {
    name: 'Kaelen',
    gender: 'male',
    skin: '#c98e63',
    hairColor: '#18181f',
    hairStyle: 'fringe',
    faceShape: 'angular',
    build: 'lean',
    eyeColor: '#06b6d4',         // cyan
    outfitPrimary: '#0f172a',    // midnight jacket
    outfitAccent: '#38bdf8',     // sky blue circuit lines
    outfitType: 'techjacket',
    signature: 'visor',
    signatureColor: '#06b6d4',
    signatureDesc: 'AR visor with scrolling code',
    expressions: {
      neutral: { brow: 'cool', mouth: 'smirk', eyeOpenness: 0.95, headTilt: -1 },
      happy:   { brow: 'relaxed', mouth: 'grin', eyeOpenness: 0.9, headTilt: 2 },
      angry:   { brow: 'furrowed', mouth: 'grimace', eyeOpenness: 0.75, headTilt: -3 },
      scared:  { brow: 'raised', mouth: 'open', eyeOpenness: 1.2, headTilt: 4 }
    }
  },

  // ============================================================
  // ACADEMY OF THE GIFTED
  // ============================================================

  // Lyra - Starlight mage, ethereal, glowing
  // Signature: star-shaped birthmark on cheek, floating hair strands
  Lyra: {
    name: 'Lyra',
    gender: 'female',
    skin: '#f8d9c6',
    hairColor: '#d4a24c',
    hairStyle: 'waves',
    faceShape: 'heart',
    build: 'petite',
    eyeColor: '#ec4899',         // pink
    outfitPrimary: '#3b0764',    // deep magenta robes
    outfitAccent: '#f5c469',     // gold star trim
    outfitType: 'robes',
    signature: 'star-mark',
    signatureColor: '#f5c469',
    signatureDesc: 'Star birthmark on left cheek',
    expressions: {
      neutral: { brow: 'serene', mouth: 'line', eyeOpenness: 1.0, headTilt: 0 },
      happy:   { brow: 'soft', mouth: 'smile', eyeOpenness: 1.05, headTilt: 3 },
      angry:   { brow: 'stern', mouth: 'pressed', eyeOpenness: 0.85, headTilt: -2 },
      scared:  { brow: 'raised', mouth: 'open', eyeOpenness: 1.25, headTilt: 4 }
    }
  },

  // ============================================================
  // CROWN OF ASHES
  // ============================================================

  // Cassian - Royal advisor, sharp, impeccable
  // Signet ring, perfectly knotted tie
  Cassian: {
    name: 'Cassian',
    gender: 'male',
    skin: '#eab896',
    hairColor: '#5a3222',
    hairStyle: 'quiff',
    faceShape: 'angular',
    build: 'athletic',
    eyeColor: '#991b1b',         // deep crimson
    outfitPrimary: '#450a0a',    // deep crimson coat
    outfitAccent: '#f5c469',     // gold signet ring
    outfitType: 'royalcoat',
    signature: 'signet-ring',
    signatureColor: '#f5c469',
    signatureDesc: 'Gold signet ring on right hand',
    expressions: {
      neutral: { brow: 'composed', mouth: 'line', eyeOpenness: 1.0, headTilt: 0 },
      happy:   { brow: 'soft', mouth: 'smile', eyeOpenness: 0.95, headTilt: 1 },
      angry:   { brow: 'furrowed', mouth: 'pressed', eyeOpenness: 0.8, headTilt: -2 },
      scared:  { brow: 'raised', mouth: 'open', eyeOpenness: 1.15, headTilt: 3 }
    }
  }
};

/**
 * Get NPC look data by name
 * Falls back to generic if not found
 */
window.getNPCLook = function(name) {
  return window.NPC_LOOKS[name] || window.NPC_LOOKS.Caleb;
};

/**
 * Get expression modifiers for an NPC
 */
window.getNPCExpression = function(npcName, expression) {
  const npc = window.getNPCLook(npcName);
  if (!npc.expressions) return window.NPC_LOOKS.Caleb.expressions.neutral;
  return npc.expressions[expression] || npc.expressions.neutral;
};
