// Every design picture on the page opens as a real, fully editable 3D model:
// the closest style in the studio, set up in the same gold colour, stones and add-ons.
import type { Cfg } from './designer';

type Start = Pick<Cfg, 'audience' | 'piece' | 'style'> & Partial<Cfg>;
const W = 'women' as const;

export const DESIGN_MAP: Record<string, Start> = {
  // diamonds
  'ds-dia-tennis': { audience: W, piece: 'bracelet', style: 'tennis-bracelet', metal: '18k-white', stone: 'diamond' },
  'ds-dia-solitaire': { audience: W, piece: 'ring', style: 'solitaire', metal: '18k-yellow', stone: 'diamond' },
  'ds-dia-jhumka': { audience: W, piece: 'earrings', style: 'temple-jhumka', metal: '18k-yellow', stone: 'diamond' },
  'ds-dia-choker': { audience: W, piece: 'necklace', style: 'polki-choker', metal: '18k-yellow', stone: 'diamond' },
  'ds-dia-bangles': { audience: W, piece: 'bangle', style: 'stone-bangle', metal: '18k-rose', stone: 'diamond', addon: 'flowers' },
  'ds-dia-pendant': { audience: W, piece: 'pendant', style: 'halo-pendant', metal: '18k-white', stone: 'diamond', addon: 'chain:cable' },
  // rose gold
  'ds-rose-velvet': { audience: W, piece: 'bracelet', style: 'charm-bracelet', metal: '18k-rose', stone: 'diamond', addon: 'pearls' },
  'ds-rose-pearl-vine': { audience: W, piece: 'bangle', style: 'stone-bangle', metal: '18k-rose', stone: 'diamond', addon: 'pearls' },
  'ds-rose-pink-flower': { audience: W, piece: 'bangle', style: 'stone-bangle', metal: '18k-rose', stone: 'pink-sapphire', addon: 'flowers' },
  'ds-rose-pink-vine': { audience: W, piece: 'bangle', style: 'twisted-bangle', metal: '18k-rose', stone: 'morganite', addon: 'flowers' },
  'ds-rose-pearl-wave': { audience: W, piece: 'bangle', style: 'twisted-bangle', metal: '18k-rose', stone: 'diamond', addon: 'pearls' },
  'ds-rose-flower-bangle': { audience: W, piece: 'bangle', style: 'open-cuff', metal: '18k-rose', stone: 'diamond', addon: 'flowers' },
  'ds-rose-pearl-weave': { audience: W, piece: 'bracelet', style: 'cable-bracelet', metal: '18k-rose', stone: 'diamond', addon: 'pearls' },
  'ds-rose-pearl-bar': { audience: W, piece: 'necklace', style: 'station-necklace', metal: '18k-rose', stone: 'pearl' },
  // beads and pearls
  'ds-pearl-strand': { audience: W, piece: 'necklace', style: 'pearl-mala', metal: '22k-yellow', stone: 'pearl' },
  'ds-layered-pearl': { audience: W, piece: 'necklace', style: 'layered-set', metal: '18k-yellow', stone: 'pearl' },
  'ds-pearl-bangles': { audience: W, piece: 'bangle', style: 'bead-bangle', metal: '22k-yellow', stone: 'diamond', addon: 'pearls' },
  'ds-wave-bangles': { audience: W, piece: 'bangle', style: 'twisted-bangle', metal: '22k-yellow', stone: 'diamond', addon: 'pearls' },
  'ds-anklet-pearl': { audience: W, piece: 'bracelet', style: 'cable-bracelet', metal: '22k-yellow', stone: 'none', addon: 'pearls', size: 4 },
  'ds-anklet-flower': { audience: W, piece: 'bracelet', style: 'charm-bracelet', metal: '22k-yellow', stone: 'diamond', addon: 'flowers', size: 4 },
  // 22K
  'ds-choker-flower': { audience: W, piece: 'necklace', style: 'floral-choker', metal: '22k-yellow', stone: 'pearl' },
  'ds-choker-leaf': { audience: W, piece: 'necklace', style: 'polki-choker', metal: '22k-yellow', stone: 'pearl' },
  'ds-tikka-round': { audience: W, piece: 'pendant', style: 'halo-pendant', metal: '22k-yellow', stone: 'pearl' },
  'ds-tikka-drop': { audience: W, piece: 'pendant', style: 'solitaire-drop', metal: '22k-yellow', stone: 'pearl' },
  // our work
  'real-chandbali': { audience: W, piece: 'earrings', style: 'chandbali', metal: '22k-yellow', stone: 'kemp' },
  p124: { audience: W, piece: 'necklace', style: 'layered-set', metal: '22k-yellow', stone: 'emerald' },
  p100: { audience: W, piece: 'necklace', style: 'mango-haram', metal: '22k-yellow', stone: 'kemp' },
  p129: { audience: W, piece: 'necklace', style: 'kasu-mala', metal: '22k-yellow', stone: 'kemp' },
  p109: { audience: W, piece: 'earrings', style: 'drop-earring', metal: '22k-yellow', stone: 'kemp' },
  p105: { audience: W, piece: 'earrings', style: 'dubai-chandelier', metal: '22k-yellow', stone: 'none' },
  'px-chandbali': { audience: W, piece: 'earrings', style: 'chandbali', metal: '22k-yellow', stone: 'emerald' },
  p092: { audience: W, piece: 'pendant', style: 'solitaire-drop', metal: '22k-yellow', stone: 'pearl', addon: 'chain:rope' },
  'px-pendant': { audience: W, piece: 'pendant', style: 'art-sunburst', metal: '22k-yellow', stone: 'ruby', addon: 'chain:cable' },
  'px-choker-set': { audience: W, piece: 'necklace', style: 'polki-choker', metal: '22k-yellow', stone: 'kemp' },
  'px-bridal-set': { audience: W, piece: 'necklace', style: 'mango-haram', metal: '22k-yellow', stone: 'kemp', size: 4 },
};
