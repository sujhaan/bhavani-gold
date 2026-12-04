// Fusion designs: each one joins 2–3 traditional pieces into a single new design.
// They are ordinary templates, so every part stays editable in the 3D studio.
import type { Template } from './templates';

export const FUSION_TEMPLATES: Template[] = [
  // ---------------- necklaces / harams
  {
    id: 'fx-peacock-kasu-haram', category: 'necklaces', name: 'Peacock kasu haram', blurb: 'Kasu coin mala with a peacock pendant and pearl drops.', metal: '22k-yellow', finish: 'antique',
    parts: [
      { key: 'base', type: 'necklaceBase', params: { length: 26, shape: 'U', stations: 34, coverage: 64, gap: 4, style: 'rope', wire: 0.8 } },
      { key: 'coin', type: 'motif-kasu', parent: 'base', anchor: 'station', all: true, params: { size: 10, thickness: 1.1 } },
      { key: 'pend', type: 'pendantBody', parent: 'base', anchor: 'center', params: { shape: 'peacock', height: 40, thickness: 2, ring: 7, drops: 9, bail: true } },
      { key: 'eyes', type: 'stone', parent: 'pend', anchor: 'socket-ring', all: true, params: { shape: 'cabochon', size: 2.4 }, gem: 'kemp-red', altGem: 'kemp-green' },
      { key: 'belly', type: 'stone', parent: 'pend', anchor: 'socket', params: { shape: 'pear', size: 5, ratio: 1.4 }, gem: 'emerald' },
      { key: 'pearl', type: 'dropBead', parent: 'pend', anchor: 'drop', all: true, params: { size: 3.4, mat: 'stone' }, gem: 'pearl' },
    ],
  },
  {
    id: 'fx-polki-coin-choker', category: 'necklaces', name: 'Polki choker with Lakshmi coin', blurb: 'Polki flower choker with a temple coin at the centre.', metal: '22k-yellow',
    parts: [
      { key: 'base', type: 'necklaceBase', params: { length: 15, shape: 'choker', stations: 13, coverage: 58, gap: 0, style: 'box', wire: 1.1 } },
      { key: 'f', type: 'motif-floral', parent: 'base', anchor: 'station', all: true, params: { size: 13, petals: 8, thickness: 1.6 } },
      { key: 'k', type: 'setting-kundan', parent: 'f', anchor: 'socket', all: true, params: { shape: 'polki', size: 4.6, height: 1.2 } },
      { key: 'p', type: 'stone', parent: 'k', anchor: 'stone', all: true, params: { shape: 'polki', size: 4.6 }, gem: 'polki' },
      { key: 'd', type: 'dropBead', parent: 'f', anchor: 'drop', all: true, params: { size: 3, mat: 'stone' }, gem: 'pearl' },
      { key: 'coin', type: 'pendantBody', parent: 'base', anchor: 'center', params: { shape: 'temple-coin', height: 26, thickness: 2, drops: 7, bail: true } },
      { key: 'cr', type: 'stone', parent: 'coin', anchor: 'socket', params: { shape: 'cabochon', size: 5.5 }, gem: 'kemp-red' },
      { key: 'cd', type: 'dropBead', parent: 'coin', anchor: 'drop', all: true, params: { size: 3.4, mat: 'stone' }, gem: 'emerald' },
    ],
  },
  {
    id: 'fx-mango-diamond-haram', category: 'necklaces', name: 'Mango haram on a diamond line', blurb: 'Mango motifs set with diamonds, a diamond drop pendant and pearls.', metal: '22k-yellow',
    parts: [
      { key: 'base', type: 'necklaceBase', params: { length: 24, shape: 'U', stations: 28, coverage: 60, gap: 5, style: 'box', wire: 0.9 } },
      { key: 'mango', type: 'motif-mango', parent: 'base', anchor: 'station', all: true, params: { size: 10, thickness: 1.3 } },
      { key: 'ms', type: 'stone', parent: 'mango', anchor: 'socket', all: true, params: { shape: 'round', size: 2.8 }, gem: 'diamond' },
      { key: 'pend', type: 'pendantBody', parent: 'base', anchor: 'center', params: { shape: 'teardrop', height: 30, thickness: 1.8, ring: 10, drops: 7, bail: true } },
      { key: 'pc', type: 'setting-prong', parent: 'pend', anchor: 'socket', params: { shape: 'pear', size: 8, ratio: 1.4, height: 2.2, prongs: 3 } },
      { key: 'pg', type: 'stone', parent: 'pc', anchor: 'stone', params: { shape: 'pear', size: 8, ratio: 1.4 }, gem: 'emerald' },
      { key: 'pr', type: 'stone', parent: 'pend', anchor: 'socket-ring', all: true, params: { shape: 'round', size: 1.6 }, gem: 'diamond' },
      { key: 'pd', type: 'dropBead', parent: 'pend', anchor: 'drop', all: true, params: { size: 3.2, mat: 'stone' }, gem: 'pearl' },
    ],
  },
  {
    id: 'fx-leaf-chandbali-necklace', category: 'necklaces', name: 'Emerald leaf necklace with chandbali centre', blurb: 'Emerald leaf line with a crescent chandbali pendant and pearl fringe.', metal: '22k-yellow',
    parts: [
      { key: 'base', type: 'necklaceBase', params: { length: 20, shape: 'round', stations: 22, coverage: 56, gap: 2, style: 'cable', wire: 0.9 } },
      { key: 'leaf', type: 'motif-leaf', parent: 'base', anchor: 'station', all: true, params: { size: 10, thickness: 1.2 } },
      { key: 'ls', type: 'stone', parent: 'leaf', anchor: 'socket', all: true, params: { shape: 'marquise', size: 3, ratio: 1.8 }, gem: 'emerald' },
      { key: 'moon', type: 'pendantBody', parent: 'base', anchor: 'center', params: { shape: 'crescent', height: 34, thickness: 1.8, ring: 9, drops: 11, bail: true } },
      { key: 'mr', type: 'stone', parent: 'moon', anchor: 'socket-ring', all: true, params: { shape: 'cabochon', size: 2.2 }, gem: 'kemp-red', altGem: 'kemp-green' },
      { key: 'mc', type: 'stone', parent: 'moon', anchor: 'socket', params: { shape: 'cabochon', size: 4 }, gem: 'ruby' },
      { key: 'md', type: 'dropBead', parent: 'moon', anchor: 'drop', all: true, params: { size: 3, mat: 'stone' }, gem: 'pearl' },
    ],
  },
  // ---------------- earrings
  {
    id: 'fx-peacock-jhumka-chandbali', category: 'earrings', name: 'Peacock jhumka chandbali', blurb: 'Peacock top, chandbali moon, and a jhumka bell with pearls below.', pair: true, metal: '22k-yellow',
    parts: [
      { key: 'top', type: 'earStud', params: { shape: 'peacock', size: 11, thickness: 1.4, ring: 5 } },
      { key: 'post', type: 'earPost', parent: 'top', anchor: 'post' },
      { key: 'tr', type: 'stone', parent: 'top', anchor: 'socket-ring', all: true, params: { shape: 'cabochon', size: 1.6 }, gem: 'ruby' },
      { key: 'moon', type: 'pendantBody', parent: 'top', anchor: 'drop', params: { shape: 'crescent', height: 26, thickness: 1.5, ring: 7, drops: 1, bail: true } },
      { key: 'ms', type: 'stone', parent: 'moon', anchor: 'socket-ring', all: true, params: { shape: 'cabochon', size: 1.8 }, gem: 'kemp-red', altGem: 'kemp-green' },
      { key: 'mc', type: 'stone', parent: 'moon', anchor: 'socket', params: { shape: 'pear', size: 3.2, ratio: 1.3 }, gem: 'emerald' },
      { key: 'bell', type: 'jhumkaBell', parent: 'moon', anchor: 'drop', params: { diameter: 12, height: 9, rim: 12 } },
      { key: 'bp', type: 'dropBead', parent: 'bell', anchor: 'rim', all: true, params: { size: 2.4, mat: 'stone' }, gem: 'pearl' },
    ],
  },
  {
    id: 'fx-polki-jhumka-emerald', category: 'earrings', name: 'Polki jhumka with emerald drops', blurb: 'Polki flower stud, temple jhumka bell and a rim of emerald drops.', pair: true, metal: '22k-yellow',
    parts: [
      { key: 'top', type: 'earStud', params: { shape: 'floral', size: 12, thickness: 1.5, ring: 8 } },
      { key: 'post', type: 'earPost', parent: 'top', anchor: 'post' },
      { key: 'k', type: 'setting-kundan', parent: 'top', anchor: 'socket', params: { shape: 'polki', size: 5, height: 1.2 } },
      { key: 'p', type: 'stone', parent: 'k', anchor: 'stone', params: { shape: 'polki', size: 5 }, gem: 'polki' },
      { key: 'r', type: 'stone', parent: 'top', anchor: 'socket-ring', all: true, params: { shape: 'cabochon', size: 1.6 }, gem: 'ruby' },
      { key: 'bell', type: 'jhumkaBell', parent: 'top', anchor: 'drop', params: { diameter: 15, height: 12, rim: 14 } },
      { key: 'em', type: 'dropBead', parent: 'bell', anchor: 'rim', all: true, params: { size: 2.8, mat: 'stone' }, gem: 'emerald' },
    ],
  },
  {
    id: 'fx-coin-halo-bell-drop', category: 'earrings', name: 'Kasu coin drops with diamond halo and bells', blurb: 'Hook earrings with a temple coin ringed in diamonds and ghungroo bells.', pair: true, metal: '22k-yellow',
    parts: [
      { key: 'hook', type: 'fishHook', params: { height: 15 } },
      { key: 'coin', type: 'pendantBody', parent: 'hook', anchor: 'drop', params: { shape: 'temple-coin', height: 20, thickness: 1.4, ring: 10, drops: 7, bail: true } },
      { key: 'cr', type: 'stone', parent: 'coin', anchor: 'socket', params: { shape: 'cabochon', size: 4.2 }, gem: 'kemp-red' },
      { key: 'cd', type: 'stone', parent: 'coin', anchor: 'socket-ring', all: true, params: { shape: 'round', size: 1.4 }, gem: 'diamond' },
      { key: 'bells', type: 'ghungroo', parent: 'coin', anchor: 'drop', all: true, params: { size: 2 } },
    ],
  },
  {
    id: 'fx-diamond-chandbali-pearl', category: 'earrings', name: 'Diamond chandbali with pearl fringe', blurb: 'Solitaire stud top, diamond-lined chandbali moon and a long pearl fringe.', pair: true, metal: '18k-yellow',
    parts: [
      { key: 'top', type: 'earStud', params: { shape: 'medallion', size: 6, thickness: 1.2 } },
      { key: 'post', type: 'earPost', parent: 'top', anchor: 'post' },
      { key: 'pr', type: 'setting-prong', parent: 'top', anchor: 'socket', params: { shape: 'round', size: 4.5, height: 2, prongs: 4 } },
      { key: 'g', type: 'stone', parent: 'pr', anchor: 'stone', params: { shape: 'round', size: 4.5 }, gem: 'diamond' },
      { key: 'moon', type: 'pendantBody', parent: 'top', anchor: 'drop', params: { shape: 'crescent', height: 30, thickness: 1.5, ring: 11, drops: 11, bail: true } },
      { key: 'md', type: 'stone', parent: 'moon', anchor: 'socket-ring', all: true, params: { shape: 'round', size: 1.6 }, gem: 'diamond' },
      { key: 'mc', type: 'stone', parent: 'moon', anchor: 'socket', params: { shape: 'pear', size: 4, ratio: 1.4 }, gem: 'diamond' },
      { key: 'pd', type: 'dropBead', parent: 'moon', anchor: 'drop', all: true, params: { size: 3, mat: 'stone' }, gem: 'pearl' },
    ],
  },
  // ---------------- bangles / kadas
  {
    id: 'fx-peacock-polki-kada', category: 'bangles', name: 'Peacock polki kada', blurb: 'Broad polki kada with a peacock face at the front.', metal: '22k-yellow',
    parts: [
      { key: 'b', type: 'bangle', params: { size: '2-6', width: 9, thickness: 2.6, profile: 'flat', stations: 16 } },
      { key: 'k', type: 'setting-kundan', parent: 'b', anchor: 'station', all: true, params: { shape: 'polki', size: 4.6, height: 1.2 } },
      { key: 'p', type: 'stone', parent: 'k', anchor: 'stone', all: true, params: { shape: 'polki', size: 4.6 }, gem: 'polki' },
      { key: 'peacock', type: 'motif-peacock', parent: 'b', anchor: 'top', params: { size: 24, thickness: 2 } },
      { key: 'eyes', type: 'stone', parent: 'peacock', anchor: 'socket-ring', all: true, params: { shape: 'cabochon', size: 2.2 }, gem: 'ruby' },
      { key: 'belly', type: 'stone', parent: 'peacock', anchor: 'socket', params: { shape: 'pear', size: 5, ratio: 1.4 }, gem: 'emerald' },
    ],
  },
  {
    id: 'fx-kasu-twist-kada', category: 'bangles', name: 'Kasu coin twisted kada', blurb: 'Rope-twist kada carrying a ring of temple coins.', metal: '22k-yellow', finish: 'antique',
    parts: [
      { key: 'b', type: 'bangle', params: { size: '2-6', width: 5, thickness: 2.8, profile: 'flat', pattern: 'twist', stations: 12 } },
      { key: 'coin', type: 'motif-kasu', parent: 'b', anchor: 'station', all: true, params: { size: 8, thickness: 1 } },
    ],
  },
  {
    id: 'fx-mango-diamond-bangle', category: 'bangles', name: 'Mango bangle with diamond line', blurb: 'Mango motifs all round, each set with a diamond, on a slim court bangle.', metal: '18k-yellow',
    parts: [
      { key: 'b', type: 'bangle', params: { size: '2-6', width: 5, thickness: 2.4, profile: 'court', stations: 16 } },
      { key: 'mango', type: 'motif-mango', parent: 'b', anchor: 'station', all: true, params: { size: 8, thickness: 1.2 } },
      { key: 'ms', type: 'stone', parent: 'mango', anchor: 'socket', all: true, params: { shape: 'round', size: 2.6 }, gem: 'diamond' },
    ],
  },
  {
    id: 'fx-navratna-flower-kada', category: 'bangles', name: 'Navratna flower kada with polki centre', blurb: 'Flowers of nine stones around a broad kada, polki at the front.', metal: '22k-yellow',
    parts: [
      { key: 'b', type: 'bangle', params: { size: '2-6', width: 8, thickness: 2.6, profile: 'half-round', stations: 10 } },
      { key: 'f', type: 'motif-floral', parent: 'b', anchor: 'station', all: true, params: { size: 9, petals: 8, thickness: 1.3 } },
      { key: 'fs', type: 'stone', parent: 'f', anchor: 'socket-ring', all: true, params: { shape: 'cabochon', size: 1.8 }, gem: 'navratna' },
      { key: 'fc', type: 'stone', parent: 'f', anchor: 'socket', all: true, params: { shape: 'cabochon', size: 2.6 }, gem: 'ruby' },
      { key: 'top', type: 'setting-kundan', parent: 'b', anchor: 'top', params: { shape: 'polki', size: 8, height: 1.4 } },
      { key: 'tp', type: 'stone', parent: 'top', anchor: 'stone', params: { shape: 'polki', size: 8 }, gem: 'polki' },
    ],
  },
  // ---------------- rings
  {
    id: 'fx-peacock-diamond-ring', category: 'rings', name: 'Peacock ring on a diamond band', blurb: 'Peacock with ruby eyes on a band set with diamonds.', metal: '22k-yellow',
    parts: [
      { key: 'band', type: 'ringBand', params: { size: 14, width: 3, thickness: 1.8, profile: 'flat', stations: 8, arc: 70 } },
      { key: 'bz', type: 'setting-bezel', parent: 'band', anchor: 'station', all: true, params: { shape: 'round', size: 1.8, height: 0.8 } },
      { key: 'bd', type: 'stone', parent: 'bz', anchor: 'stone', all: true, params: { shape: 'round', size: 1.8 }, gem: 'diamond' },
      { key: 'peacock', type: 'motif-peacock', parent: 'band', anchor: 'top', params: { size: 15, thickness: 1.5 } },
      { key: 'eyes', type: 'stone', parent: 'peacock', anchor: 'socket-ring', all: true, params: { shape: 'cabochon', size: 1.6 }, gem: 'ruby' },
      { key: 'body', type: 'stone', parent: 'peacock', anchor: 'socket', params: { shape: 'pear', size: 3, ratio: 1.4 }, gem: 'emerald' },
    ],
  },
  {
    id: 'fx-navratna-polki-ring', category: 'rings', name: 'Navratna polki ring on a twisted band', blurb: 'Polki centre in a flower of nine stones, on a rope-twist band.', metal: '22k-yellow',
    parts: [
      { key: 'band', type: 'ringBand', params: { size: 14, width: 3, thickness: 1.8, profile: 'flat', pattern: 'twist' } },
      { key: 'f', type: 'motif-floral', parent: 'band', anchor: 'top', params: { size: 14, petals: 8, thickness: 1.6 } },
      { key: 'k', type: 'setting-kundan', parent: 'f', anchor: 'socket', params: { shape: 'polki', size: 4.4, height: 1.2 } },
      { key: 'c', type: 'stone', parent: 'k', anchor: 'stone', params: { shape: 'polki', size: 4.4 }, gem: 'polki' },
      { key: 'p', type: 'stone', parent: 'f', anchor: 'socket-ring', all: true, params: { shape: 'cabochon', size: 2.4 }, gem: 'navratna' },
    ],
  },
  {
    id: 'fx-lotus-solitaire-ring', category: 'rings', name: 'Lotus solitaire with kemp petals', blurb: 'A diamond solitaire held in a lotus of kemp petals.', metal: '22k-yellow',
    parts: [
      { key: 'band', type: 'ringBand', params: { size: 14, width: 2.6, thickness: 1.7, profile: 'half-round' } },
      { key: 'f', type: 'motif-floral', parent: 'band', anchor: 'top', params: { size: 13, petals: 10, thickness: 1.5 } },
      { key: 'pr', type: 'setting-prong', parent: 'f', anchor: 'socket', params: { shape: 'round', size: 5, height: 2.6, prongs: 6 } },
      { key: 'g', type: 'stone', parent: 'pr', anchor: 'stone', params: { shape: 'round', size: 5 }, gem: 'diamond' },
      { key: 'kp', type: 'stone', parent: 'f', anchor: 'socket-ring', all: true, params: { shape: 'cabochon', size: 1.8 }, gem: 'kemp-red', altGem: 'kemp-green' },
    ],
  },
  {
    id: 'fx-halo-beaded-ring', category: 'rings', name: 'Emerald halo ring with gold bead band', blurb: 'Emerald in a diamond halo, on a band of temple gold beads.', metal: '22k-yellow',
    parts: [
      { key: 'band', type: 'ringBand', params: { size: 14, width: 2.4, thickness: 1.6, profile: 'court', stations: 9, arc: 90 } },
      { key: 'bead', type: 'motif-bead', parent: 'band', anchor: 'station', all: true, params: { size: 2.4, beadMat: 'metal' } },
      { key: 'h', type: 'setting-halo', parent: 'band', anchor: 'top', params: { shape: 'oval', size: 7, ratio: 1.3, height: 2.6 } },
      { key: 'c', type: 'stone', parent: 'h', anchor: 'stone', params: { shape: 'oval', size: 7, ratio: 1.3 }, gem: 'emerald' },
      { key: 'hs', type: 'stone', parent: 'h', anchor: 'socket-ring', all: true, params: { shape: 'round', size: 1.4 }, gem: 'diamond' },
    ],
  },
  // ---------------- pendants
  {
    id: 'fx-peacock-coin-pendant', category: 'pendants', name: 'Peacock on a Lakshmi coin', blurb: 'Temple coin carrying a small peacock, with pearl drops.', metal: '22k-yellow', finish: 'antique',
    parts: [
      { key: 'p', type: 'pendantBody', params: { shape: 'temple-coin', height: 30, thickness: 2, ring: 12, drops: 7 } },
      { key: 'peacock', type: 'motif-peacock', parent: 'p', anchor: 'socket', params: { size: 14, thickness: 1.4 } },
      { key: 'eyes', type: 'stone', parent: 'peacock', anchor: 'socket-ring', all: true, params: { shape: 'cabochon', size: 1.6 }, gem: 'kemp-red' },
      { key: 'rim', type: 'stone', parent: 'p', anchor: 'socket-ring', all: true, params: { shape: 'cabochon', size: 1.6 }, gem: 'kemp-green' },
      { key: 'pr', type: 'dropBead', parent: 'p', anchor: 'drop', all: true, params: { size: 3.2, mat: 'stone' }, gem: 'pearl' },
    ],
  },
  {
    id: 'fx-chandbali-jhumka-pendant', category: 'pendants', name: 'Chandbali pendant with jhumka drop', blurb: 'A crescent chandbali with kemps and a small jhumka bell hanging below.', metal: '22k-yellow',
    parts: [
      { key: 'p', type: 'pendantBody', params: { shape: 'crescent', height: 28, thickness: 1.8, ring: 9, drops: 1 } },
      { key: 'ms', type: 'stone', parent: 'p', anchor: 'socket-ring', all: true, params: { shape: 'cabochon', size: 2 }, gem: 'kemp-red', altGem: 'kemp-green' },
      { key: 'mc', type: 'stone', parent: 'p', anchor: 'socket', params: { shape: 'cabochon', size: 3.6 }, gem: 'kemp-green' },
      { key: 'bell', type: 'jhumkaBell', parent: 'p', anchor: 'drop', params: { diameter: 12, height: 9, rim: 12 } },
      { key: 'bp', type: 'dropBead', parent: 'bell', anchor: 'rim', all: true, params: { size: 2.4, mat: 'stone' }, gem: 'pearl' },
    ],
  },
  {
    id: 'fx-lotus-halo-pendant', category: 'pendants', name: 'Lotus halo pendant with pearl drops', blurb: 'Flower pendant with an emerald in a diamond halo and pearl drops.', metal: '18k-yellow',
    parts: [
      { key: 'p', type: 'pendantBody', params: { shape: 'floral', height: 22, thickness: 1.6, drops: 5 } },
      { key: 'h', type: 'setting-halo', parent: 'p', anchor: 'socket', params: { shape: 'round', size: 6, height: 2.4 } },
      { key: 'c', type: 'stone', parent: 'h', anchor: 'stone', params: { shape: 'round', size: 6 }, gem: 'emerald' },
      { key: 'hs', type: 'stone', parent: 'h', anchor: 'socket-ring', all: true, params: { shape: 'round', size: 1.3 }, gem: 'diamond' },
      { key: 'pd', type: 'dropBead', parent: 'p', anchor: 'drop', all: true, params: { size: 3, mat: 'stone' }, gem: 'pearl' },
    ],
  },
  {
    id: 'fx-leaf-bell-pendant', category: 'pendants', name: 'Emerald leaf pendant with temple bells', blurb: 'Leaf pendant with a pear emerald, a diamond edge and ghungroo bells.', metal: '22k-yellow',
    parts: [
      { key: 'p', type: 'pendantBody', params: { shape: 'leaf', height: 28, thickness: 1.6, ring: 12, drops: 7 } },
      { key: 'pc', type: 'setting-prong', parent: 'p', anchor: 'socket', params: { shape: 'pear', size: 7, ratio: 1.4, height: 2.2, prongs: 3 } },
      { key: 'pg', type: 'stone', parent: 'pc', anchor: 'stone', params: { shape: 'pear', size: 7, ratio: 1.4 }, gem: 'emerald' },
      { key: 'ps', type: 'stone', parent: 'p', anchor: 'socket-ring', all: true, params: { shape: 'round', size: 1.4 }, gem: 'diamond' },
      { key: 'bells', type: 'ghungroo', parent: 'p', anchor: 'drop', all: true, params: { size: 2.4 } },
    ],
  },
];
