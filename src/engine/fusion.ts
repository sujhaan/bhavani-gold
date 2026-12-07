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

// Day 3: bead jewellery, rose gold pieces, small everyday items and three more fusion designs.
// Every piece carries at least one real stone part so the studio's stone picker changes it.
export const DAILY_TEMPLATES: Template[] = [
  // ---------------- bead jewellery
  {
    id: 'bd-gold-bead-chain', category: 'necklaces', name: 'Gold bead chain', blurb: 'A fine chain strung with round gold beads and a small stone medallion.', metal: '22k-yellow',
    parts: [
      { key: 'base', type: 'necklaceBase', params: { length: 18, shape: 'round', stations: 58, coverage: 84, gap: 4, style: 'cable', wire: 0.6 } },
      { key: 'bead', type: 'motif-bead', parent: 'base', anchor: 'station', all: true, params: { size: 3.6, beadMat: 'metal' } },
      { key: 'pend', type: 'pendantBody', parent: 'base', anchor: 'center', params: { shape: 'medallion', height: 13, thickness: 1.4, ring: 8, drops: 0, bail: true } },
      { key: 'pb', type: 'setting-bezel', parent: 'pend', anchor: 'socket', params: { shape: 'round', size: 4, height: 1.2 } },
      { key: 'ps', type: 'stone', parent: 'pb', anchor: 'stone', params: { shape: 'round', size: 4 }, gem: 'ruby' },
      { key: 'pr', type: 'stone', parent: 'pend', anchor: 'socket-ring', all: true, params: { shape: 'round', size: 1.3 }, gem: 'diamond' },
    ],
  },
  {
    id: 'bd-bead-bracelet', category: 'bracelets', name: 'Round bead bracelet', blurb: 'Big round gold beads with one flower charm and a stone at the front.', metal: '22k-yellow',
    parts: [
      { key: 'b', type: 'braceletChain', params: { wrist: 17, style: 'cable', wire: 0.8, stations: 15 } },
      { key: 'bead', type: 'motif-bead', parent: 'b', anchor: 'station', all: true, params: { size: 5, beadMat: 'metal' } },
      { key: 'f', type: 'pendantArt', parent: 'b', anchor: 'station', index: 7, params: { design: 'flower', height: 12, thickness: 0.9 } },
      { key: 'fs', type: 'stone', parent: 'f', anchor: 'socket', params: { shape: 'round', size: 3.2 }, gem: 'emerald' },
      { key: 'cl', type: 'clasp', parent: 'b', anchor: 'clasp' },
    ],
  },
  {
    id: 'bd-nallapusalu-gold-beads', category: 'necklaces', name: 'Black beads with gold bead clusters', blurb: 'Nallapusalu chain with gold beads all along the front and a flower pendant.', metal: '22k-yellow',
    parts: [
      { key: 'base', type: 'necklaceBase', params: { length: 24, shape: 'V', stations: 17, coverage: 70, gap: 6, style: 'blackbeads', wire: 1.1 } },
      { key: 'bead', type: 'motif-bead', parent: 'base', anchor: 'station', all: true, params: { size: 4.6, beadMat: 'metal' } },
      { key: 'pend', type: 'pendantBody', parent: 'base', anchor: 'center', params: { shape: 'floral', height: 18, thickness: 1.5, ring: 6, drops: 3, bail: true } },
      { key: 'pc', type: 'setting-prong', parent: 'pend', anchor: 'socket', params: { shape: 'round', size: 4, height: 1.8, prongs: 6 } },
      { key: 'ps', type: 'stone', parent: 'pc', anchor: 'stone', params: { shape: 'round', size: 4 }, gem: 'diamond' },
      { key: 'pr', type: 'stone', parent: 'pend', anchor: 'socket-ring', all: true, params: { shape: 'round', size: 1.6 }, gem: 'diamond' },
      { key: 'pd', type: 'dropBead', parent: 'pend', anchor: 'drop', all: true, params: { size: 2.8, mat: 'metal' } },
    ],
  },
  {
    id: 'bd-pearl-gold-mala', category: 'necklaces', name: 'Pearl and gold bead mala', blurb: 'Round gold beads, each with a pearl drop, and a stone medallion with pearls.', metal: '22k-yellow',
    parts: [
      { key: 'base', type: 'necklaceBase', params: { length: 24, shape: 'U', stations: 40, coverage: 80, gap: 5, style: 'wire', wire: 0.6 } },
      { key: 'bead', type: 'motif-bead', parent: 'base', anchor: 'station', all: true, params: { size: 4.4, beadMat: 'metal' } },
      { key: 'pearl', type: 'dropBead', parent: 'bead', anchor: 'drop', all: true, params: { size: 3, mat: 'stone' }, gem: 'pearl' },
      { key: 'pend', type: 'pendantBody', parent: 'base', anchor: 'center', params: { shape: 'medallion', height: 22, thickness: 1.8, ring: 8, drops: 5, bail: true } },
      { key: 'pk', type: 'setting-kundan', parent: 'pend', anchor: 'socket', params: { shape: 'cabochon', size: 6, height: 1.3 } },
      { key: 'ps', type: 'stone', parent: 'pk', anchor: 'stone', params: { shape: 'cabochon', size: 6 }, gem: 'ruby' },
      { key: 'pr', type: 'stone', parent: 'pend', anchor: 'socket-ring', all: true, params: { shape: 'cabochon', size: 1.8 }, gem: 'emerald' },
      { key: 'pd', type: 'dropBead', parent: 'pend', anchor: 'drop', all: true, params: { size: 3.4, mat: 'stone' }, gem: 'pearl' },
    ],
  },
  // ---------------- rose gold
  {
    id: 'rg-stacking-ring', category: 'rings', name: 'Rose gold stacking ring', blurb: 'Slim rose gold band with a row of small stones and a raised centre stone.', metal: '18k-rose',
    parts: [
      { key: 'band', type: 'ringBand', params: { size: 14, width: 1.8, thickness: 1.4, profile: 'court', stations: 6, arc: 64 } },
      { key: 'bz', type: 'setting-bezel', parent: 'band', anchor: 'station', all: true, params: { shape: 'round', size: 1.7, height: 0.8 } },
      { key: 'bs', type: 'stone', parent: 'bz', anchor: 'stone', all: true, params: { shape: 'round', size: 1.7 }, gem: 'diamond' },
      { key: 'pr', type: 'setting-prong', parent: 'band', anchor: 'top', params: { shape: 'round', size: 3.2, height: 1.8, prongs: 4 } },
      { key: 'c', type: 'stone', parent: 'pr', anchor: 'stone', params: { shape: 'round', size: 3.2 }, gem: 'diamond' },
    ],
  },
  {
    id: 'rg-heart-pendant', category: 'pendants', name: 'Rose gold heart pendant', blurb: 'Rose gold heart with a halo-set centre stone and a pearl drop.', metal: '18k-rose',
    parts: [
      { key: 'p', type: 'pendantBody', params: { shape: 'heart', height: 16, thickness: 1.4, ring: 10, drops: 1 } },
      { key: 'h', type: 'setting-halo', parent: 'p', anchor: 'socket', params: { shape: 'round', size: 4.4, height: 2 } },
      { key: 'c', type: 'stone', parent: 'h', anchor: 'stone', params: { shape: 'round', size: 4.4 }, gem: 'morganite' },
      { key: 'hs', type: 'stone', parent: 'h', anchor: 'socket-ring', all: true, params: { shape: 'round', size: 1.1 }, gem: 'diamond' },
      { key: 'r', type: 'stone', parent: 'p', anchor: 'socket-ring', all: true, params: { shape: 'round', size: 1.2 }, gem: 'diamond' },
      { key: 'd', type: 'dropBead', parent: 'p', anchor: 'drop', all: true, params: { size: 3, mat: 'stone' }, gem: 'pearl' },
    ],
  },
  {
    id: 'rg-flower-stud', category: 'earrings', name: 'Rose gold flower studs', blurb: 'Rose gold flower with a pink centre stone and small stones on the petals.', pair: true, metal: '18k-rose',
    parts: [
      { key: 'top', type: 'earStud', params: { shape: 'floral', size: 9, thickness: 1.2, ring: 6 } },
      { key: 'post', type: 'earPost', parent: 'top', anchor: 'post' },
      { key: 'pr', type: 'setting-prong', parent: 'top', anchor: 'socket', params: { shape: 'round', size: 3.4, height: 1.6, prongs: 6 } },
      { key: 'c', type: 'stone', parent: 'pr', anchor: 'stone', params: { shape: 'round', size: 3.4 }, gem: 'pink-sapphire' },
      { key: 'r', type: 'stone', parent: 'top', anchor: 'socket-ring', all: true, params: { shape: 'round', size: 1.4 }, gem: 'diamond' },
    ],
  },
  {
    id: 'rg-stone-bangle', category: 'bangles', name: 'Rose gold bangle with small stones', blurb: 'Slim rose gold bangle with small bezel stones all round and a flower at the front.', metal: '18k-rose',
    parts: [
      { key: 'b', type: 'bangle', params: { size: '2-6', width: 3.2, thickness: 2, profile: 'court', stations: 26 } },
      { key: 'bz', type: 'setting-bezel', parent: 'b', anchor: 'station', all: true, params: { shape: 'round', size: 2.2, height: 0.9 } },
      { key: 'bs', type: 'stone', parent: 'bz', anchor: 'stone', all: true, params: { shape: 'round', size: 2.2 }, gem: 'diamond' },
      { key: 'f', type: 'motif-floral', parent: 'b', anchor: 'top', params: { size: 10, petals: 6, thickness: 1.3 } },
      { key: 'fc', type: 'stone', parent: 'f', anchor: 'socket', params: { shape: 'round', size: 3.4 }, gem: 'diamond' },
      { key: 'fp', type: 'stone', parent: 'f', anchor: 'socket-ring', all: true, params: { shape: 'round', size: 1.6 }, gem: 'diamond' },
    ],
  },
  // ---------------- small everyday pieces
  {
    id: 'dl-tiny-studs', category: 'earrings', name: 'Tiny daily studs', blurb: 'Very small round studs with one bezel-set stone, for every day.', pair: true, metal: '22k-yellow',
    parts: [
      { key: 'top', type: 'earStud', params: { shape: 'medallion', size: 5, thickness: 1 } },
      { key: 'post', type: 'earPost', parent: 'top', anchor: 'post', params: { length: 8 } },
      { key: 'bz', type: 'setting-bezel', parent: 'top', anchor: 'socket', params: { shape: 'round', size: 3.4, height: 1.1 } },
      { key: 'g', type: 'stone', parent: 'bz', anchor: 'stone', params: { shape: 'round', size: 3.4 }, gem: 'ruby' },
    ],
  },
  {
    id: 'dl-nose-pin', category: 'earrings', name: 'Nose pin', blurb: 'A single small flower nose pin with a stone. Made one at a time.', metal: '22k-yellow',
    parts: [
      { key: 'top', type: 'earStud', params: { shape: 'floral', size: 5, thickness: 0.9, ring: 6 } },
      { key: 'post', type: 'earPost', parent: 'top', anchor: 'post', params: { length: 6, back: false } },
      { key: 'pr', type: 'setting-prong', parent: 'top', anchor: 'socket', params: { shape: 'round', size: 2.4, height: 1.3, prongs: 4 } },
      { key: 'g', type: 'stone', parent: 'pr', anchor: 'stone', params: { shape: 'round', size: 2.4 }, gem: 'diamond' },
      { key: 'r', type: 'stone', parent: 'top', anchor: 'socket-ring', all: true, params: { shape: 'round', size: 0.9 }, gem: 'diamond' },
    ],
  },
  {
    id: 'dl-toe-ring', category: 'rings', name: 'Toe ring (mettelu)', blurb: 'Small wave-pattern toe ring with a flower and a centre stone.', metal: '22k-yellow',
    parts: [
      { key: 'band', type: 'ringBand', params: { size: 3, width: 2.4, thickness: 1.3, profile: 'half-round', pattern: 'wave', stations: 2, arc: 60 } },
      { key: 'bd', type: 'motif-bead', parent: 'band', anchor: 'station', all: true, params: { size: 2, beadMat: 'metal' } },
      { key: 'f', type: 'motif-floral', parent: 'band', anchor: 'top', params: { size: 7.5, petals: 6, thickness: 1.2 } },
      { key: 'c', type: 'stone', parent: 'f', anchor: 'socket', params: { shape: 'cabochon', size: 2.8 }, gem: 'ruby' },
    ],
  },
  {
    id: 'dl-baby-bangle', category: 'bangles', name: 'Baby bangle', blurb: 'Small smooth bangle for a baby, with tiny bells, a flower and a black bead.', metal: '22k-yellow',
    parts: [
      { key: 'b', type: 'bangle', params: { size: '1-8', width: 3, thickness: 1.8, profile: 'half-round', stations: 6 } },
      { key: 'bells', type: 'ghungroo', parent: 'b', anchor: 'station', all: true, params: { size: 2.2 } },
      { key: 'f', type: 'motif-floral', parent: 'b', anchor: 'top', params: { size: 8.5, petals: 5, thickness: 1.2 } },
      { key: 'c', type: 'stone', parent: 'f', anchor: 'socket', params: { shape: 'cabochon', size: 3.2 }, gem: 'ruby' },
      { key: 'nazar', type: 'dropBead', parent: 'f', anchor: 'drop', params: { size: 3, mat: 'stone' }, gem: 'onyx' },
    ],
  },
  {
    id: 'dl-charm-pendant', category: 'pendants', name: 'Small charm pendant', blurb: 'A light clover charm with a centre stone, to hang on any chain.', metal: '22k-yellow',
    parts: [
      { key: 'p', type: 'pendantArt', params: { design: 'clover', height: 11, thickness: 0.9 } },
      { key: 'c', type: 'stone', parent: 'p', anchor: 'socket', params: { shape: 'round', size: 2.6 }, gem: 'emerald' },
    ],
  },
  {
    id: 'dl-daily-chain', category: 'chains', name: 'Thin daily-wear chain', blurb: 'Light Singapore chain with one small solitaire slider at the front.', metal: '22k-yellow',
    parts: [
      { key: 'c', type: 'chainBase', params: { length: 18, style: 'singapore', wire: 0.6 } },
      { key: 'bz', type: 'setting-prong', parent: 'c', anchor: 'center', params: { shape: 'round', size: 5, height: 2, prongs: 4 } },
      { key: 'g', type: 'stone', parent: 'bz', anchor: 'stone', params: { shape: 'round', size: 5 }, gem: 'diamond' },
      { key: 'cl', type: 'clasp', parent: 'c', anchor: 'clasp', params: { size: 6 } },
    ],
  },
  // ---------------- fusion (new combinations)
  {
    id: 'fx-bead-charm-bracelet', category: 'bracelets', name: 'Gold bead bracelet with charms', blurb: 'Round gold beads with a heart, a clover and an evil-eye charm hanging at the front.', metal: '22k-yellow',
    parts: [
      { key: 'b', type: 'braceletChain', params: { wrist: 17, style: 'cable', wire: 0.8, stations: 15 } },
      { key: 'bead', type: 'motif-bead', parent: 'b', anchor: 'station', all: true, params: { size: 4.4, beadMat: 'metal' } },
      { key: 'c1', type: 'pendantArt', parent: 'b', anchor: 'station', index: 4, params: { design: 'heart', height: 10, thickness: 0.8 } },
      { key: 'c1s', type: 'stone', parent: 'c1', anchor: 'socket', params: { shape: 'round', size: 2 }, gem: 'ruby' },
      { key: 'c2', type: 'pendantArt', parent: 'b', anchor: 'station', index: 7, params: { design: 'clover', height: 10, thickness: 0.8 } },
      { key: 'c2s', type: 'stone', parent: 'c2', anchor: 'socket', params: { shape: 'round', size: 2.2 }, gem: 'ruby' },
      { key: 'c3', type: 'pendantArt', parent: 'b', anchor: 'station', index: 10, params: { design: 'evil-eye', height: 10, thickness: 0.8 } },
      { key: 'c3s', type: 'stone', parent: 'c3', anchor: 'socket', params: { shape: 'cabochon', size: 3.6 }, gem: 'ruby' },
      { key: 'cl', type: 'clasp', parent: 'b', anchor: 'clasp' },
    ],
  },
  {
    id: 'fx-blackbead-kasu-mango', category: 'necklaces', name: 'Black beads with kasu coins and a mango pendant', blurb: 'Nallapusalu chain carrying temple coins, with a big mango motif pendant and bells.', metal: '22k-yellow', finish: 'antique',
    parts: [
      { key: 'base', type: 'necklaceBase', params: { length: 24, shape: 'V', stations: 10, coverage: 62, gap: 8, style: 'blackbeads', wire: 1.1 } },
      { key: 'coin', type: 'motif-kasu', parent: 'base', anchor: 'station', all: true, params: { size: 8, thickness: 1 } },
      { key: 'cs', type: 'stone', parent: 'coin', anchor: 'socket', all: true, params: { shape: 'cabochon', size: 1.8 }, gem: 'kemp-red', altGem: 'kemp-green' },
      { key: 'mango', type: 'motif-mango', parent: 'base', anchor: 'center', params: { size: 22, thickness: 1.8 } },
      { key: 'ms', type: 'stone', parent: 'mango', anchor: 'socket', params: { shape: 'cabochon', size: 5, ratio: 1.25 }, gem: 'kemp-green' },
      { key: 'mr', type: 'stone', parent: 'mango', anchor: 'socket-ring', params: { shape: 'cabochon', size: 2.4 }, gem: 'kemp-red' },
      { key: 'mb', type: 'ghungroo', parent: 'mango', anchor: 'drop', params: { size: 3 } },
    ],
  },
  {
    id: 'fx-rose-heart-bangle', category: 'bangles', name: 'Rose gold stone bangle with heart charms', blurb: 'Slim rose gold bangle set with small stones, three heart charms hanging at the front.', metal: '18k-rose',
    parts: [
      { key: 'b', type: 'bangle', params: { size: '2-6', width: 3, thickness: 2, profile: 'court', stations: 18 } },
      { key: 'bz', type: 'setting-bezel', parent: 'b', anchor: 'station', all: true, params: { shape: 'round', size: 2, height: 0.9 } },
      { key: 'bs', type: 'stone', parent: 'bz', anchor: 'stone', all: true, params: { shape: 'round', size: 2 }, gem: 'diamond' },
      { key: 'h1', type: 'pendantArt', parent: 'b', anchor: 'station', index: 17, params: { design: 'heart', height: 10, thickness: 0.8 } },
      { key: 'h1s', type: 'stone', parent: 'h1', anchor: 'socket', params: { shape: 'round', size: 2 }, gem: 'diamond' },
      { key: 'h2', type: 'pendantArt', parent: 'b', anchor: 'station', index: 0, params: { design: 'heart', height: 10, thickness: 0.8 } },
      { key: 'h2s', type: 'stone', parent: 'h2', anchor: 'socket', params: { shape: 'round', size: 2 }, gem: 'diamond' },
      { key: 'h3', type: 'pendantArt', parent: 'b', anchor: 'station', index: 1, params: { design: 'heart', height: 10, thickness: 0.8 } },
      { key: 'h3s', type: 'stone', parent: 'h3', anchor: 'socket', params: { shape: 'round', size: 2 }, gem: 'diamond' },
    ],
  },
];

// Dec 7: new pendant variants for the 3D studio (richer stone work, drops and halos).
export const PENDANT_TEMPLATES: Template[] = [
  {
    id: 'pd-ruby-halo-drop', category: 'pendants', name: 'Ruby halo teardrop', blurb: 'Teardrop with a pear ruby in a diamond halo, diamond edge and a pearl drop.', metal: '22k-yellow',
    parts: [
      { key: 'p', type: 'pendantBody', params: { shape: 'teardrop', height: 24, thickness: 1.6, ring: 12, drops: 1 } },
      { key: 'h', type: 'setting-halo', parent: 'p', anchor: 'socket', params: { shape: 'pear', size: 7, ratio: 1.35, height: 2.4 } },
      { key: 'c', type: 'stone', parent: 'h', anchor: 'stone', params: { shape: 'pear', size: 7, ratio: 1.35 }, gem: 'ruby' },
      { key: 'hs', type: 'stone', parent: 'h', anchor: 'socket-ring', all: true, params: { shape: 'round', size: 1.2 }, gem: 'diamond' },
      { key: 'r', type: 'stone', parent: 'p', anchor: 'socket-ring', all: true, params: { shape: 'round', size: 1.3 }, gem: 'diamond' },
      { key: 'd', type: 'dropBead', parent: 'p', anchor: 'drop', all: true, params: { size: 4, mat: 'stone' }, gem: 'pearl' },
    ],
  },
  {
    id: 'pd-polki-lotus', category: 'pendants', name: 'Polki lotus pendant', blurb: 'Eight-petal lotus with a polki centre, emerald petals and pearl drops.', metal: '22k-yellow',
    parts: [
      { key: 'p', type: 'pendantBody', params: { shape: 'floral', height: 23, thickness: 1.5, ring: 8, drops: 5 } },
      { key: 'k', type: 'setting-kundan', parent: 'p', anchor: 'socket', params: { shape: 'polki', size: 7, height: 1.4 } },
      { key: 'c', type: 'stone', parent: 'k', anchor: 'stone', params: { shape: 'polki', size: 7 }, gem: 'polki' },
      { key: 'pe', type: 'stone', parent: 'p', anchor: 'socket-ring', all: true, params: { shape: 'cabochon', size: 2.2 }, gem: 'emerald' },
      { key: 'd', type: 'dropBead', parent: 'p', anchor: 'drop', all: true, params: { size: 3.2, mat: 'stone' }, gem: 'pearl' },
    ],
  },
  {
    id: 'pd-lakshmi-kemp-coin', category: 'pendants', name: 'Lakshmi kemp coin with bells', blurb: 'Antique temple coin with a ruby kemp centre, green kemp rim and ghungroo bells.', metal: '22k-yellow', finish: 'antique',
    parts: [
      { key: 'p', type: 'pendantBody', params: { shape: 'temple-coin', height: 26, thickness: 1.7, ring: 12, drops: 9 } },
      { key: 'k', type: 'setting-kundan', parent: 'p', anchor: 'socket', params: { shape: 'cabochon', size: 6, height: 1.4 } },
      { key: 'c', type: 'stone', parent: 'k', anchor: 'stone', params: { shape: 'cabochon', size: 6 }, gem: 'kemp-red' },
      { key: 'rim', type: 'stone', parent: 'p', anchor: 'socket-ring', all: true, params: { shape: 'cabochon', size: 1.8 }, gem: 'kemp-green', altGem: 'kemp-red' },
      { key: 'b', type: 'ghungroo', parent: 'p', anchor: 'drop', all: true, params: { size: 2.6 } },
    ],
  },
  {
    id: 'pd-emerald-lozenge', category: 'pendants', name: 'Emerald-cut lozenge', blurb: 'Diamond-shape frame with an emerald-cut emerald in claws and a diamond border.', metal: '18k-yellow',
    parts: [
      { key: 'p', type: 'pendantBody', params: { shape: 'lozenge', height: 24, thickness: 1.5, ring: 12, drops: 1 } },
      { key: 'pr', type: 'setting-prong', parent: 'p', anchor: 'socket', params: { shape: 'emerald', size: 6, ratio: 1.3, height: 2.4, prongs: 4 } },
      { key: 'c', type: 'stone', parent: 'pr', anchor: 'stone', params: { shape: 'emerald', size: 6, ratio: 1.3 }, gem: 'emerald' },
      { key: 'r', type: 'stone', parent: 'p', anchor: 'socket-ring', all: true, params: { shape: 'round', size: 1.4 }, gem: 'diamond' },
      { key: 'd', type: 'dropBead', parent: 'p', anchor: 'drop', all: true, params: { size: 3.2, mat: 'stone' }, gem: 'emerald' },
    ],
  },
  {
    id: 'pd-navratna-medallion', category: 'pendants', name: 'Navratna medallion', blurb: 'Round medallion with nine stones around a ruby centre and gold drops.', metal: '22k-yellow',
    parts: [
      { key: 'p', type: 'pendantBody', params: { shape: 'medallion', height: 24, thickness: 1.8, ring: 9, drops: 5 } },
      { key: 'k', type: 'setting-bezel', parent: 'p', anchor: 'socket', params: { shape: 'round', size: 5.5, height: 1.4 } },
      { key: 'c', type: 'stone', parent: 'k', anchor: 'stone', params: { shape: 'round', size: 5.5 }, gem: 'ruby' },
      { key: 'nr', type: 'stone', parent: 'p', anchor: 'socket-ring', all: true, params: { shape: 'cabochon', size: 2.4 }, gem: 'navratna' },
      { key: 'd', type: 'dropBead', parent: 'p', anchor: 'drop', all: true, params: { size: 3, mat: 'metal' } },
    ],
  },
  {
    id: 'pd-sapphire-oval-halo', category: 'pendants', name: 'Sapphire oval halo', blurb: 'Oval sapphire in a double diamond halo, a modern classic.', metal: '18k-white',
    parts: [
      { key: 'p', type: 'pendantBody', params: { shape: 'medallion', height: 14, thickness: 1.3, ring: 12 } },
      { key: 'h', type: 'setting-halo', parent: 'p', anchor: 'socket', params: { shape: 'oval', size: 6.5, ratio: 1.3, height: 2.6 } },
      { key: 'c', type: 'stone', parent: 'h', anchor: 'stone', params: { shape: 'oval', size: 6.5, ratio: 1.3 }, gem: 'sapphire' },
      { key: 'hs', type: 'stone', parent: 'h', anchor: 'socket-ring', all: true, params: { shape: 'round', size: 1.2 }, gem: 'diamond' },
      { key: 'r', type: 'stone', parent: 'p', anchor: 'socket-ring', all: true, params: { shape: 'round', size: 1.2 }, gem: 'diamond' },
    ],
  },
  {
    id: 'pd-polki-chandbali', category: 'pendants', name: 'Polki chandbali pendant', blurb: 'Crescent with a polki row, ruby centre and a fringe of pearls.', metal: '22k-yellow',
    parts: [
      { key: 'p', type: 'pendantBody', params: { shape: 'crescent', height: 28, thickness: 1.8, ring: 9, drops: 11 } },
      { key: 'ms', type: 'stone', parent: 'p', anchor: 'socket-ring', all: true, params: { shape: 'polki', size: 2.4 }, gem: 'polki' },
      { key: 'k', type: 'setting-kundan', parent: 'p', anchor: 'socket', params: { shape: 'cabochon', size: 4, height: 1.2 } },
      { key: 'c', type: 'stone', parent: 'k', anchor: 'stone', params: { shape: 'cabochon', size: 4 }, gem: 'ruby' },
      { key: 'd', type: 'dropBead', parent: 'p', anchor: 'drop', all: true, params: { size: 2.6, mat: 'stone' }, gem: 'pearl' },
    ],
  },
  {
    id: 'pd-peacock-emerald', category: 'pendants', name: 'Peacock with emerald drop', blurb: 'Peacock pendant with ruby feather eyes, a pear emerald and pearl drops.', metal: '22k-yellow',
    parts: [
      { key: 'p', type: 'pendantBody', params: { shape: 'peacock', height: 28, thickness: 1.6, ring: 7, drops: 5 } },
      { key: 'eyes', type: 'stone', parent: 'p', anchor: 'socket-ring', all: true, params: { shape: 'cabochon', size: 2 }, gem: 'ruby', altGem: 'emerald' },
      { key: 'pr', type: 'setting-prong', parent: 'p', anchor: 'socket', params: { shape: 'pear', size: 6, ratio: 1.4, height: 2.2, prongs: 3 } },
      { key: 'c', type: 'stone', parent: 'pr', anchor: 'stone', params: { shape: 'pear', size: 6, ratio: 1.4 }, gem: 'emerald' },
      { key: 'd', type: 'dropBead', parent: 'p', anchor: 'drop', all: true, params: { size: 3, mat: 'stone' }, gem: 'pearl' },
    ],
  },
  {
    id: 'pd-heart-ruby-halo', category: 'pendants', name: 'Ruby heart halo', blurb: 'Gold heart with a ruby in a diamond halo and a small ruby drop.', metal: '22k-yellow',
    parts: [
      { key: 'p', type: 'pendantBody', params: { shape: 'heart', height: 18, thickness: 1.5, ring: 12, drops: 1 } },
      { key: 'h', type: 'setting-halo', parent: 'p', anchor: 'socket', params: { shape: 'round', size: 5, height: 2.2 } },
      { key: 'c', type: 'stone', parent: 'h', anchor: 'stone', params: { shape: 'round', size: 5 }, gem: 'ruby' },
      { key: 'hs', type: 'stone', parent: 'h', anchor: 'socket-ring', all: true, params: { shape: 'round', size: 1.1 }, gem: 'diamond' },
      { key: 'r', type: 'stone', parent: 'p', anchor: 'socket-ring', all: true, params: { shape: 'round', size: 1.2 }, gem: 'diamond' },
      { key: 'd', type: 'dropBead', parent: 'p', anchor: 'drop', all: true, params: { size: 3, mat: 'stone' }, gem: 'ruby' },
    ],
  },
  {
    id: 'pd-leaf-marquise', category: 'pendants', name: 'Marquise leaf pendant', blurb: 'Leaf with a marquise diamond in claws and a line of small diamonds.', metal: '18k-rose',
    parts: [
      { key: 'p', type: 'pendantBody', params: { shape: 'leaf', height: 22, thickness: 1.4, ring: 10, drops: 1 } },
      { key: 'pr', type: 'setting-prong', parent: 'p', anchor: 'socket', params: { shape: 'marquise', size: 5.5, ratio: 1.9, height: 2.2, prongs: 4 } },
      { key: 'c', type: 'stone', parent: 'pr', anchor: 'stone', params: { shape: 'marquise', size: 5.5, ratio: 1.9 }, gem: 'diamond' },
      { key: 'r', type: 'stone', parent: 'p', anchor: 'socket-ring', all: true, params: { shape: 'round', size: 1.2 }, gem: 'diamond' },
      { key: 'd', type: 'dropBead', parent: 'p', anchor: 'drop', all: true, params: { size: 2.6, mat: 'stone' }, gem: 'morganite' },
    ],
  },
  {
    id: 'pd-mango-ruby', category: 'pendants', name: 'Mango ruby pendant', blurb: 'Teardrop with a raised mango motif, ruby head and pearl drops.', metal: '22k-yellow', finish: 'antique',
    parts: [
      { key: 'p', type: 'pendantBody', params: { shape: 'teardrop', height: 28, thickness: 1.8, ring: 10, drops: 5 } },
      { key: 'm', type: 'motif-mango', parent: 'p', anchor: 'socket', params: { size: 13, thickness: 1.4 } },
      { key: 'mc', type: 'stone', parent: 'm', anchor: 'socket', params: { shape: 'cabochon', size: 3.4 }, gem: 'ruby' },
      { key: 'r', type: 'stone', parent: 'p', anchor: 'socket-ring', all: true, params: { shape: 'cabochon', size: 1.8 }, gem: 'kemp-green' },
      { key: 'd', type: 'dropBead', parent: 'p', anchor: 'drop', all: true, params: { size: 3, mat: 'stone' }, gem: 'pearl' },
    ],
  },
  {
    id: 'pd-tablet-baguette', category: 'pendants', name: 'Modern tablet pendant', blurb: 'Slim tablet with a bezel solitaire and a diamond frame, everyday modern.', metal: '18k-yellow',
    parts: [
      { key: 'p', type: 'pendantBody', params: { shape: 'tablet', height: 18, thickness: 1.3, ring: 12 } },
      { key: 'bz', type: 'setting-bezel', parent: 'p', anchor: 'socket', params: { shape: 'round', size: 4.5, height: 1.4 } },
      { key: 'c', type: 'stone', parent: 'bz', anchor: 'stone', params: { shape: 'round', size: 4.5 }, gem: 'diamond' },
      { key: 'r', type: 'stone', parent: 'p', anchor: 'socket-ring', all: true, params: { shape: 'round', size: 1.2 }, gem: 'diamond' },
    ],
  },
];
