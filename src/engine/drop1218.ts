// 18 Dec 2026 design drop (docs/design-drop-dec18.md). Batch 1: harams + necklaces.
// Each section: 6 popular, 5 rare, 4 regular — all different from the styles the studio already had.
import type { Template } from './templates';

export const HARAM_TEMPLATES: Template[] = [
  // ---------- popular
  {
    id: 'hm-nemali-haram', category: 'necklaces', name: 'Nemali (peacock) haram', blurb: 'Long haram of small peacocks with kemp eyes, pearl drops and a peacock pendant.', metal: '22k-yellow', finish: 'antique',
    parts: [
      { key: 'base', type: 'necklaceBase', params: { length: 26, shape: 'U', stations: 22, coverage: 64, gap: 6, style: 'rope', wire: 0.9 } },
      { key: 'pk', type: 'motif-peacock', parent: 'base', anchor: 'station', all: true, params: { size: 12, thickness: 1.3 } },
      { key: 'pks', type: 'stone', parent: 'pk', anchor: 'socket', all: true, params: { shape: 'cabochon', size: 2.6 }, gem: 'kemp-red', altGem: 'kemp-green' },
      { key: 'pkd', type: 'dropBead', parent: 'pk', anchor: 'drop', all: true, params: { size: 2.8, mat: 'stone' }, gem: 'pearl' },
      { key: 'pend', type: 'pendantBody', parent: 'base', anchor: 'center', params: { shape: 'peacock', height: 40, thickness: 1.8, ring: 7, drops: 7 } },
      { key: 'pc', type: 'stone', parent: 'pend', anchor: 'socket', params: { shape: 'cabochon', size: 5, ratio: 1.3 }, gem: 'kemp-green' },
      { key: 'pr', type: 'stone', parent: 'pend', anchor: 'socket-ring', all: true, params: { shape: 'cabochon', size: 2.4 }, gem: 'kemp-red' },
      { key: 'pd', type: 'dropBead', parent: 'pend', anchor: 'drop', all: true, params: { size: 3.4, mat: 'stone' }, gem: 'pearl' },
    ],
  },
  {
    id: 'hm-guttapusalu', category: 'necklaces', name: 'Guttapusalu haram', blurb: 'Andhra classic: flower stations with clusters of hanging pearls and a ruby centre.', metal: '22k-yellow',
    parts: [
      { key: 'base', type: 'necklaceBase', params: { length: 24, shape: 'U', stations: 15, coverage: 60, gap: 5, style: 'box', wire: 0.9 } },
      { key: 'f', type: 'motif-floral', parent: 'base', anchor: 'station', all: true, params: { size: 11, petals: 6, thickness: 1.4 } },
      { key: 'fs', type: 'stone', parent: 'f', anchor: 'socket', all: true, params: { shape: 'cabochon', size: 3.4 }, gem: 'ruby' },
      { key: 'fp', type: 'stone', parent: 'f', anchor: 'socket-ring', all: true, params: { shape: 'bead', size: 1.6 }, gem: 'pearl' },
      { key: 'fd', type: 'dropBead', parent: 'f', anchor: 'drop', all: true, params: { size: 4.6, mat: 'stone' }, gem: 'pearl' },
      { key: 'pend', type: 'pendantBody', parent: 'base', anchor: 'center', params: { shape: 'floral', height: 30, thickness: 1.8, ring: 8, drops: 9 } },
      { key: 'pc', type: 'stone', parent: 'pend', anchor: 'socket', params: { shape: 'cabochon', size: 6 }, gem: 'ruby' },
      { key: 'pr', type: 'stone', parent: 'pend', anchor: 'socket-ring', all: true, params: { shape: 'cabochon', size: 2.4 }, gem: 'emerald' },
      { key: 'pd', type: 'dropBead', parent: 'pend', anchor: 'drop', all: true, params: { size: 4, mat: 'stone' }, gem: 'pearl' },
    ],
  },
  {
    id: 'hm-nakshi-temple', category: 'necklaces', name: 'Nakshi temple haram', blurb: 'Carved antique plates with kemp centres and a big temple coin pendant with bells.', metal: '22k-yellow', finish: 'antique',
    parts: [
      { key: 'base', type: 'necklaceBase', params: { length: 26, shape: 'U', stations: 19, coverage: 62, gap: 5, style: 'rope', wire: 1 } },
      { key: 'pl', type: 'motif-lozenge', parent: 'base', anchor: 'station', all: true, params: { size: 12, thickness: 1.2, openwork: false } },
      { key: 'pls', type: 'stone', parent: 'pl', anchor: 'socket', all: true, params: { shape: 'cabochon', size: 3 }, gem: 'kemp-red', altGem: 'kemp-green' },
      { key: 'plb', type: 'ghungroo', parent: 'pl', anchor: 'drop', all: true, params: { size: 2.2 } },
      { key: 'pend', type: 'pendantBody', parent: 'base', anchor: 'center', params: { shape: 'temple-coin', height: 36, thickness: 2, ring: 10, drops: 11 } },
      { key: 'pc', type: 'setting-kundan', parent: 'pend', anchor: 'socket', params: { shape: 'cabochon', size: 6, height: 1.4 } },
      { key: 'pcs', type: 'stone', parent: 'pc', anchor: 'stone', params: { shape: 'cabochon', size: 6 }, gem: 'kemp-red' },
      { key: 'pr', type: 'stone', parent: 'pend', anchor: 'socket-ring', all: true, params: { shape: 'cabochon', size: 2 }, gem: 'kemp-green' },
      { key: 'pb', type: 'ghungroo', parent: 'pend', anchor: 'drop', all: true, params: { size: 2.8 } },
    ],
  },
  {
    id: 'hm-lakshmi-leaf', category: 'necklaces', name: 'Lakshmi pendant haram with kemp leaves', blurb: 'Line of kemp-set leaves with a large Lakshmi coin pendant, kemp ring and pearl drops.', metal: '22k-yellow',
    parts: [
      { key: 'base', type: 'necklaceBase', params: { length: 28, shape: 'U', stations: 30, coverage: 66, gap: 6, style: 'singapore', wire: 0.9 } },
      { key: 'lf', type: 'motif-leaf', parent: 'base', anchor: 'station', all: true, params: { size: 10, thickness: 1.2 } },
      { key: 'lfs', type: 'stone', parent: 'lf', anchor: 'socket', all: true, params: { shape: 'cabochon', size: 2.6, ratio: 1.4 }, gem: 'kemp-green' },
      { key: 'pend', type: 'pendantBody', parent: 'base', anchor: 'center', params: { shape: 'temple-coin', height: 42, thickness: 2, ring: 12, drops: 9 } },
      { key: 'pc', type: 'stone', parent: 'pend', anchor: 'socket', params: { shape: 'cabochon', size: 7 }, gem: 'kemp-red' },
      { key: 'pr', type: 'stone', parent: 'pend', anchor: 'socket-ring', all: true, params: { shape: 'cabochon', size: 2.2 }, gem: 'kemp-red', altGem: 'kemp-green' },
      { key: 'pd', type: 'dropBead', parent: 'pend', anchor: 'drop', all: true, params: { size: 4.2, mat: 'stone' }, gem: 'pearl' },
    ],
  },
  {
    id: 'hm-cz-diamond-haram', category: 'necklaces', name: 'Diamond (CZ) haram', blurb: 'Modern bridal haram of diamond flower clusters with a pear-drop diamond pendant.', metal: '18k-white',
    parts: [
      { key: 'base', type: 'necklaceBase', params: { length: 24, shape: 'U', stations: 17, coverage: 60, gap: 4, style: 'box', wire: 0.8 } },
      { key: 'f', type: 'motif-floral', parent: 'base', anchor: 'station', all: true, params: { size: 9, petals: 6, thickness: 1.2 } },
      { key: 'fc', type: 'setting-prong', parent: 'f', anchor: 'socket', all: true, params: { shape: 'round', size: 3.2, height: 1.6, prongs: 4 } },
      { key: 'fcs', type: 'stone', parent: 'fc', anchor: 'stone', all: true, params: { shape: 'round', size: 3.2 }, gem: 'diamond' },
      { key: 'fr', type: 'stone', parent: 'f', anchor: 'socket-ring', all: true, params: { shape: 'round', size: 1.4 }, gem: 'diamond' },
      { key: 'pend', type: 'pendantBody', parent: 'base', anchor: 'center', params: { shape: 'teardrop', height: 30, thickness: 1.6, ring: 12, drops: 1 } },
      { key: 'ph', type: 'setting-halo', parent: 'pend', anchor: 'socket', params: { shape: 'pear', size: 8, ratio: 1.4, height: 2.4 } },
      { key: 'phs', type: 'stone', parent: 'ph', anchor: 'stone', params: { shape: 'pear', size: 8, ratio: 1.4 }, gem: 'diamond' },
      { key: 'phr', type: 'stone', parent: 'ph', anchor: 'socket-ring', all: true, params: { shape: 'round', size: 1.3 }, gem: 'diamond' },
      { key: 'pr', type: 'stone', parent: 'pend', anchor: 'socket-ring', all: true, params: { shape: 'round', size: 1.4 }, gem: 'diamond' },
      { key: 'pd', type: 'dropBead', parent: 'pend', anchor: 'drop', all: true, params: { size: 4, mat: 'stone' }, gem: 'diamond' },
    ],
  },
  {
    id: 'hm-polki-long', category: 'necklaces', name: 'Long polki haram', blurb: 'Polki flowers down a long line with emerald drops and a polki medallion.', metal: '22k-yellow',
    parts: [
      { key: 'base', type: 'necklaceBase', params: { length: 26, shape: 'U', stations: 19, coverage: 62, gap: 5, style: 'box', wire: 0.9 } },
      { key: 'f', type: 'motif-floral', parent: 'base', anchor: 'station', all: true, params: { size: 10, petals: 8, thickness: 1.3 } },
      { key: 'k', type: 'setting-kundan', parent: 'f', anchor: 'socket', all: true, params: { shape: 'polki', size: 4, height: 1.1 } },
      { key: 'ks', type: 'stone', parent: 'k', anchor: 'stone', all: true, params: { shape: 'polki', size: 4 }, gem: 'polki' },
      { key: 'fd', type: 'dropBead', parent: 'f', anchor: 'drop', all: true, params: { size: 3.2, mat: 'stone' }, gem: 'emerald' },
      { key: 'pend', type: 'pendantBody', parent: 'base', anchor: 'center', params: { shape: 'medallion', height: 30, thickness: 1.8, ring: 10, drops: 7 } },
      { key: 'pk', type: 'setting-kundan', parent: 'pend', anchor: 'socket', params: { shape: 'polki', size: 8, height: 1.4 } },
      { key: 'pks', type: 'stone', parent: 'pk', anchor: 'stone', params: { shape: 'polki', size: 8 }, gem: 'polki' },
      { key: 'pr', type: 'stone', parent: 'pend', anchor: 'socket-ring', all: true, params: { shape: 'polki', size: 2.6 }, gem: 'polki' },
      { key: 'pd', type: 'dropBead', parent: 'pend', anchor: 'drop', all: true, params: { size: 4.2, mat: 'stone' }, gem: 'emerald' },
    ],
  },
  // ---------- rare
  {
    id: 'hm-chandra-haar', category: 'necklaces', name: 'Chandra haar (crescent haram)', blurb: 'Rare: a line of crescent-moon plates with tiny rubies and a moon-and-star pendant.', metal: '22k-yellow',
    parts: [
      { key: 'base', type: 'necklaceBase', params: { length: 26, shape: 'U', stations: 21, coverage: 64, gap: 5, style: 'cable', wire: 0.9 } },
      { key: 'm', type: 'pendantArt', parent: 'base', anchor: 'station', all: true, params: { design: 'moon-star', height: 12, thickness: 0.9 } },
      { key: 'ms', type: 'stone', parent: 'm', anchor: 'socket', all: true, params: { shape: 'round', size: 1.6 }, gem: 'ruby' },
      { key: 'pend', type: 'pendantBody', parent: 'base', anchor: 'center', params: { shape: 'crescent', height: 34, thickness: 1.8, ring: 9, drops: 9 } },
      { key: 'pr', type: 'stone', parent: 'pend', anchor: 'socket-ring', all: true, params: { shape: 'cabochon', size: 2.4 }, gem: 'ruby' },
      { key: 'pd', type: 'dropBead', parent: 'pend', anchor: 'drop', all: true, params: { size: 3.2, mat: 'stone' }, gem: 'pearl' },
    ],
  },
  {
    id: 'hm-kasulaperu-bells', category: 'necklaces', name: 'Kasulaperu with bells (2 lines)', blurb: 'Rare double kasulaperu: an inner coin line and an outer line of coins, each with a bell.', metal: '22k-yellow', finish: 'antique',
    parts: [
      { key: 'in', type: 'necklaceBase', params: { length: 22, shape: 'U', stations: 30, coverage: 66, gap: 0, style: 'rope', wire: 0.7 } },
      { key: 'ic', type: 'motif-kasu', parent: 'in', anchor: 'station', all: true, params: { size: 9, thickness: 0.7 } },
      { key: 'base', type: 'necklaceBase', params: { length: 28, shape: 'U', stations: 30, coverage: 68, gap: 0, style: 'rope', wire: 0.8 } },
      { key: 'oc', type: 'motif-kasu', parent: 'base', anchor: 'station', all: true, params: { size: 11, thickness: 0.8 } },
      { key: 'ob', type: 'ghungroo', parent: 'oc', anchor: 'drop', all: true, params: { size: 2.4 } },
    ],
  },
  {
    id: 'hm-mesh-broad', category: 'necklaces', name: 'Broad mesh haram', blurb: 'Rare vaddanam-style band of close gold plates with a lozenge ruby pendant.', metal: '22k-yellow',
    parts: [
      { key: 'base', type: 'necklaceBase', params: { length: 24, shape: 'U', stations: 46, coverage: 70, gap: 4, style: 'box', wire: 1 } },
      { key: 't', type: 'motif-tablet', parent: 'base', anchor: 'station', all: true, params: { size: 8, thickness: 1.2 } },
      { key: 'pend', type: 'pendantBody', parent: 'base', anchor: 'center', params: { shape: 'lozenge', height: 30, thickness: 1.8, ring: 8, drops: 5 } },
      { key: 'pc', type: 'setting-bezel', parent: 'pend', anchor: 'socket', params: { shape: 'oval', size: 6, ratio: 1.3, height: 1.4 } },
      { key: 'pcs', type: 'stone', parent: 'pc', anchor: 'stone', params: { shape: 'oval', size: 6, ratio: 1.3 }, gem: 'ruby' },
      { key: 'pr', type: 'stone', parent: 'pend', anchor: 'socket-ring', all: true, params: { shape: 'round', size: 1.8 }, gem: 'diamond' },
      { key: 'pd', type: 'dropBead', parent: 'pend', anchor: 'drop', all: true, params: { size: 3.4, mat: 'metal' } },
    ],
  },
  {
    id: 'hm-navratna-haram', category: 'necklaces', name: 'Navratna haram', blurb: 'Rare: nine-stone flowers along the haram with a navratna medallion.', metal: '22k-yellow',
    parts: [
      { key: 'base', type: 'necklaceBase', params: { length: 26, shape: 'U', stations: 17, coverage: 62, gap: 5, style: 'singapore', wire: 0.9 } },
      { key: 'f', type: 'motif-floral', parent: 'base', anchor: 'station', all: true, params: { size: 10, petals: 8, thickness: 1.3 } },
      { key: 'fs', type: 'stone', parent: 'f', anchor: 'socket', all: true, params: { shape: 'round', size: 3.2 }, gem: 'ruby' },
      { key: 'fr', type: 'stone', parent: 'f', anchor: 'socket-ring', all: true, params: { shape: 'round', size: 1.9 }, gem: 'navratna' },
      { key: 'pend', type: 'pendantBody', parent: 'base', anchor: 'center', params: { shape: 'medallion', height: 28, thickness: 1.8, ring: 9, drops: 5 } },
      { key: 'pc', type: 'setting-bezel', parent: 'pend', anchor: 'socket', params: { shape: 'round', size: 6, height: 1.4 } },
      { key: 'pcs', type: 'stone', parent: 'pc', anchor: 'stone', params: { shape: 'round', size: 6 }, gem: 'ruby' },
      { key: 'pr', type: 'stone', parent: 'pend', anchor: 'socket-ring', all: true, params: { shape: 'cabochon', size: 2.6 }, gem: 'navratna' },
      { key: 'pd', type: 'dropBead', parent: 'pend', anchor: 'drop', all: true, params: { size: 3.2, mat: 'metal' } },
    ],
  },
  {
    id: 'hm-rani-haar-3', category: 'necklaces', name: 'Polki rani haar (3 lines)', blurb: 'Rare three-line rani haar of pearls and polki with a large polki pendant.', metal: '22k-yellow',
    parts: [
      { key: 'l1', type: 'necklaceBase', params: { length: 20, shape: 'U', stations: 70, coverage: 90, gap: 0, style: 'wire', wire: 0.5 } },
      { key: 'l1p', type: 'motif-bead', parent: 'l1', anchor: 'station', all: true, params: { size: 3.6, beadMat: 'pearl' }, gem: 'pearl' },
      { key: 'l2', type: 'necklaceBase', params: { length: 23, shape: 'U', stations: 23, coverage: 70, gap: 0, style: 'box', wire: 0.8 } },
      { key: 'l2k', type: 'setting-kundan', parent: 'l2', anchor: 'station', all: true, params: { shape: 'polki', size: 5.6, height: 1.2 } },
      { key: 'l2s', type: 'stone', parent: 'l2k', anchor: 'stone', all: true, params: { shape: 'polki', size: 5.6 }, gem: 'polki' },
      { key: 'base', type: 'necklaceBase', params: { length: 26, shape: 'U', stations: 80, coverage: 92, gap: 6, style: 'wire', wire: 0.5 } },
      { key: 'l3p', type: 'motif-bead', parent: 'base', anchor: 'station', all: true, params: { size: 4, beadMat: 'pearl' }, gem: 'pearl' },
      { key: 'pend', type: 'pendantBody', parent: 'base', anchor: 'center', params: { shape: 'floral', height: 34, thickness: 1.8, ring: 8, drops: 7 } },
      { key: 'pk', type: 'setting-kundan', parent: 'pend', anchor: 'socket', params: { shape: 'polki', size: 9, height: 1.4 } },
      { key: 'pks', type: 'stone', parent: 'pk', anchor: 'stone', params: { shape: 'polki', size: 9 }, gem: 'polki' },
      { key: 'pr', type: 'stone', parent: 'pend', anchor: 'socket-ring', all: true, params: { shape: 'cabochon', size: 2.6 }, gem: 'ruby' },
      { key: 'pd', type: 'dropBead', parent: 'pend', anchor: 'drop', all: true, params: { size: 4.4, mat: 'stone' }, gem: 'pearl' },
    ],
  },
  // ---------- regular
  {
    id: 'hm-gundla-2line', category: 'necklaces', name: 'Two-line gold bead mala', blurb: 'Two rows of round gold beads, the everyday gundla mala in two lines.', metal: '22k-yellow',
    parts: [
      { key: 'in', type: 'necklaceBase', params: { length: 20, shape: 'U', stations: 104, coverage: 96, gap: 0, style: 'wire', wire: 0.5 } },
      { key: 'ib', type: 'motif-bead', parent: 'in', anchor: 'station', all: true, params: { size: 2.8, beadMat: 'metal' } },
      { key: 'base', type: 'necklaceBase', params: { length: 24, shape: 'U', stations: 124, coverage: 96, gap: 0, style: 'wire', wire: 0.5 } },
      { key: 'ob', type: 'motif-bead', parent: 'base', anchor: 'station', all: true, params: { size: 3.3, beadMat: 'metal' } },
    ],
  },
  {
    id: 'hm-rope-medallion', category: 'necklaces', name: 'Rope haram with gold balls and medallion', blurb: 'Thick rope chain with gold ball spacers and a plain medallion pendant.', metal: '22k-yellow',
    parts: [
      { key: 'base', type: 'necklaceBase', params: { length: 26, shape: 'U', stations: 11, coverage: 60, gap: 5, style: 'rope', wire: 1 } },
      { key: 'b', type: 'motif-bead', parent: 'base', anchor: 'station', all: true, params: { size: 5, beadMat: 'metal' } },
      { key: 'pend', type: 'pendantBody', parent: 'base', anchor: 'center', params: { shape: 'medallion', height: 26, thickness: 1.8, ring: 0, drops: 0 } },
      { key: 'pc', type: 'stone', parent: 'pend', anchor: 'socket', params: { shape: 'cabochon', size: 4 }, gem: 'ruby' },
    ],
  },
  {
    id: 'hm-kemp-temple-mala', category: 'necklaces', name: 'Kemp temple long mala', blurb: 'Kemp stones in kundan cups along a rope chain, with a small temple coin and bells.', metal: '22k-yellow', finish: 'antique',
    parts: [
      { key: 'base', type: 'necklaceBase', params: { length: 26, shape: 'U', stations: 36, coverage: 66, gap: 4, style: 'rope', wire: 0.9 } },
      { key: 'k', type: 'setting-kundan', parent: 'base', anchor: 'station', all: true, params: { shape: 'cabochon', size: 4, height: 1.2 } },
      { key: 'ks', type: 'stone', parent: 'k', anchor: 'stone', all: true, params: { shape: 'cabochon', size: 4 }, gem: 'kemp-red', altGem: 'kemp-green' },
      { key: 'pend', type: 'pendantBody', parent: 'base', anchor: 'center', params: { shape: 'temple-coin', height: 26, thickness: 1.8, ring: 6, drops: 5 } },
      { key: 'pr', type: 'stone', parent: 'pend', anchor: 'socket-ring', all: true, params: { shape: 'cabochon', size: 2.2 }, gem: 'kemp-red' },
      { key: 'pb', type: 'ghungroo', parent: 'pend', anchor: 'drop', all: true, params: { size: 2.6 } },
    ],
  },
  {
    id: 'hm-daily-leaf', category: 'necklaces', name: 'Light daily leaf haram', blurb: 'Light 22" haram of small leaves with tiny diamonds — easy for daily wear.', metal: '22k-yellow',
    parts: [
      { key: 'base', type: 'necklaceBase', params: { length: 22, shape: 'U', stations: 24, coverage: 54, gap: 4, style: 'cable', wire: 0.6 } },
      { key: 'lf', type: 'motif-leaf', parent: 'base', anchor: 'station', all: true, params: { size: 7, thickness: 0.8 } },
      { key: 'lfs', type: 'stone', parent: 'lf', anchor: 'socket', all: true, params: { shape: 'round', size: 1.5 }, gem: 'diamond' },
      { key: 'pend', type: 'pendantBody', parent: 'base', anchor: 'center', params: { shape: 'leaf', height: 16, thickness: 1, ring: 6, drops: 0 } },
      { key: 'pr', type: 'stone', parent: 'pend', anchor: 'socket-ring', all: true, params: { shape: 'round', size: 1.3 }, gem: 'diamond' },
    ],
  },
];

export const NECKLACE_TEMPLATES: Template[] = [
  // ---------- popular
  {
    id: 'nk-temple-kemp-choker', category: 'necklaces', name: 'Temple kemp choker', blurb: 'Antique choker of carved plates with kemp stones, a Lakshmi coin centre and bells.', metal: '22k-yellow', finish: 'antique',
    parts: [
      { key: 'base', type: 'necklaceBase', params: { length: 14.5, shape: 'choker', stations: 15, coverage: 62, gap: 2, style: 'box', wire: 1.1 } },
      { key: 'pl', type: 'motif-lozenge', parent: 'base', anchor: 'station', all: true, params: { size: 11, thickness: 1.1, openwork: false } },
      { key: 'pls', type: 'stone', parent: 'pl', anchor: 'socket', all: true, params: { shape: 'cabochon', size: 3.4 }, gem: 'kemp-red', altGem: 'kemp-green' },
      { key: 'plb', type: 'ghungroo', parent: 'pl', anchor: 'drop', all: true, params: { size: 2.2 } },
      { key: 'pend', type: 'pendantBody', parent: 'base', anchor: 'center', params: { shape: 'temple-coin', height: 24, thickness: 1.8, ring: 8, drops: 7 } },
      { key: 'pc', type: 'stone', parent: 'pend', anchor: 'socket', params: { shape: 'cabochon', size: 5 }, gem: 'kemp-red' },
      { key: 'pr', type: 'stone', parent: 'pend', anchor: 'socket-ring', all: true, params: { shape: 'cabochon', size: 2 }, gem: 'kemp-green' },
      { key: 'pb', type: 'ghungroo', parent: 'pend', anchor: 'drop', all: true, params: { size: 2.4 } },
    ],
  },
  {
    id: 'nk-cz-tennis-choker', category: 'necklaces', name: 'Diamond tennis choker', blurb: 'A full line of claw-set diamonds sitting close around the neck.', metal: '18k-white',
    parts: [
      { key: 'base', type: 'necklaceBase', params: { length: 15, shape: 'choker', stations: 44, coverage: 72, gap: 0, style: 'box', wire: 0.8 } },
      { key: 'pr', type: 'setting-prong', parent: 'base', anchor: 'station', all: true, params: { shape: 'round', size: 3.4, height: 1.6, prongs: 4 } },
      { key: 'ps', type: 'stone', parent: 'pr', anchor: 'stone', all: true, params: { shape: 'round', size: 3.4 }, gem: 'diamond' },
    ],
  },
  {
    id: 'nk-daily-leaf-vine', category: 'necklaces', name: 'Daily leaf vine necklace', blurb: 'Light 18" necklace with a vine of small leaves at the front and one diamond.', metal: '18k-yellow',
    parts: [
      { key: 'base', type: 'necklaceBase', params: { length: 18, shape: 'round', stations: 15, coverage: 32, gap: 0, style: 'cable', wire: 0.55 } },
      { key: 'lf', type: 'motif-leaf', parent: 'base', anchor: 'station', all: true, params: { size: 6, thickness: 0.7 } },
      { key: 'pend', type: 'setting-bezel', parent: 'base', anchor: 'center', params: { shape: 'round', size: 3.2, height: 1.2 } },
      { key: 'pcs', type: 'stone', parent: 'pend', anchor: 'stone', params: { shape: 'round', size: 3.2 }, gem: 'diamond' },
    ],
  },
  {
    id: 'nk-cz-flower-cluster', category: 'necklaces', name: 'Diamond flower cluster necklace', blurb: 'Nine diamond flower clusters along the front with a pear-drop centre.', metal: '18k-yellow',
    parts: [
      { key: 'base', type: 'necklaceBase', params: { length: 17, shape: 'round', stations: 9, coverage: 46, gap: 3, style: 'box', wire: 0.7 } },
      { key: 'f', type: 'motif-floral', parent: 'base', anchor: 'station', all: true, params: { size: 8, petals: 6, thickness: 1 } },
      { key: 'fc', type: 'stone', parent: 'f', anchor: 'socket', all: true, params: { shape: 'round', size: 2.6 }, gem: 'diamond' },
      { key: 'fr', type: 'stone', parent: 'f', anchor: 'socket-ring', all: true, params: { shape: 'round', size: 1.5 }, gem: 'diamond' },
      { key: 'pend', type: 'pendantBody', parent: 'base', anchor: 'center', params: { shape: 'floral', height: 16, thickness: 1.2, ring: 8, drops: 1 } },
      { key: 'pc', type: 'stone', parent: 'pend', anchor: 'socket', params: { shape: 'round', size: 3.6 }, gem: 'diamond' },
      { key: 'prr', type: 'stone', parent: 'pend', anchor: 'socket-ring', all: true, params: { shape: 'round', size: 1.6 }, gem: 'diamond' },
      { key: 'pd', type: 'dropBead', parent: 'pend', anchor: 'drop', all: true, params: { size: 4, mat: 'stone' }, gem: 'diamond' },
    ],
  },
  {
    id: 'nk-hyderabadi-pearl', category: 'necklaces', name: 'Hyderabadi pearl necklace', blurb: 'Dense pearls with a kundan ruby centrepiece and a pearl fringe — the Hyderabad classic.', metal: '22k-yellow',
    parts: [
      { key: 'base', type: 'necklaceBase', params: { length: 16, shape: 'round', stations: 70, coverage: 94, gap: 5, style: 'wire', wire: 0.5 } },
      { key: 'p', type: 'motif-bead', parent: 'base', anchor: 'station', all: true, params: { size: 4.2, beadMat: 'pearl' }, gem: 'pearl' },
      { key: 'pend', type: 'pendantBody', parent: 'base', anchor: 'center', params: { shape: 'floral', height: 26, thickness: 1.6, ring: 8, drops: 9 } },
      { key: 'pk', type: 'setting-kundan', parent: 'pend', anchor: 'socket', params: { shape: 'cabochon', size: 6, height: 1.4 } },
      { key: 'pks', type: 'stone', parent: 'pk', anchor: 'stone', params: { shape: 'cabochon', size: 6 }, gem: 'ruby' },
      { key: 'pr', type: 'stone', parent: 'pend', anchor: 'socket-ring', all: true, params: { shape: 'polki', size: 2.4 }, gem: 'polki' },
      { key: 'pd', type: 'dropBead', parent: 'pend', anchor: 'drop', all: true, params: { size: 3.8, mat: 'stone' }, gem: 'pearl' },
    ],
  },
  {
    id: 'nk-light-lakshmi-coin', category: 'necklaces', name: 'Light Lakshmi coin necklace', blurb: 'Daily-wear chain with five small Lakshmi coins at the front.', metal: '22k-yellow',
    parts: [
      { key: 'base', type: 'necklaceBase', params: { length: 18, shape: 'round', stations: 5, coverage: 26, gap: 0, style: 'singapore', wire: 0.6 } },
      { key: 'c', type: 'motif-kasu', parent: 'base', anchor: 'station', all: true, params: { size: 9, thickness: 0.8 } },
      { key: 'cs', type: 'stone', parent: 'c', anchor: 'socket', all: true, params: { shape: 'round', size: 1.6 }, gem: 'ruby' },
    ],
  },
  // ---------- rare
  {
    id: 'nk-gold-bib', category: 'necklaces', name: 'Gold bib necklace', blurb: 'Rare statement bib: lozenge plates with long gold drops fanning over the neckline.', metal: '22k-yellow',
    parts: [
      { key: 'base', type: 'necklaceBase', params: { length: 16, shape: 'choker', stations: 13, coverage: 62, gap: 0, style: 'box', wire: 1 } },
      { key: 'pl', type: 'motif-lozenge', parent: 'base', anchor: 'station', all: true, params: { size: 10, thickness: 0.9, openwork: true } },
      { key: 'pd', type: 'dropBead', parent: 'pl', anchor: 'drop', all: true, params: { size: 4.8, mat: 'metal' } },
      { key: 'pend', type: 'pendantBody', parent: 'base', anchor: 'center', params: { shape: 'lozenge', height: 26, thickness: 1.1, ring: 0, drops: 3, openwork: true } },
      { key: 'ppd', type: 'dropBead', parent: 'pend', anchor: 'drop', all: true, params: { size: 4.6, mat: 'metal' } },
    ],
  },
  {
    id: 'nk-quatrefoil-collar', category: 'necklaces', name: 'Quatrefoil collar', blurb: 'Rare collar of four-petal gold plates, each with a small diamond.', metal: '22k-yellow',
    parts: [
      { key: 'base', type: 'necklaceBase', params: { length: 15.5, shape: 'choker', stations: 15, coverage: 64, gap: 0, style: 'box', wire: 0.8 } },
      { key: 'q', type: 'pendantArt', parent: 'base', anchor: 'station', all: true, params: { design: 'quatrefoil', height: 10.5, thickness: 0.6 } },
      { key: 'qs', type: 'stone', parent: 'q', anchor: 'socket', all: true, params: { shape: 'round', size: 1.8 }, gem: 'diamond' },
    ],
  },
  {
    id: 'nk-emerald-drop-choker', category: 'necklaces', name: 'Emerald drop choker', blurb: 'Rare: gold beads with a fringe of pear-shaped emerald drops.', metal: '22k-yellow',
    parts: [
      { key: 'base', type: 'necklaceBase', params: { length: 15, shape: 'choker', stations: 21, coverage: 66, gap: 0, style: 'box', wire: 0.9 } },
      { key: 'b', type: 'motif-bead', parent: 'base', anchor: 'station', all: true, params: { size: 4.6, beadMat: 'metal' } },
      { key: 'd', type: 'dropBead', parent: 'b', anchor: 'drop', all: true, params: { size: 5.6, mat: 'stone' }, gem: 'emerald' },
    ],
  },
  {
    id: 'nk-mango-pearl-choker', category: 'necklaces', name: 'Mango choker with pearl drops', blurb: 'Rare short mango (paisley) choker with emerald heads and pearl drops.', metal: '22k-yellow',
    parts: [
      { key: 'base', type: 'necklaceBase', params: { length: 15, shape: 'choker', stations: 13, coverage: 62, gap: 2, style: 'box', wire: 1 } },
      { key: 'm', type: 'motif-mango', parent: 'base', anchor: 'station', all: true, params: { size: 12, thickness: 1.4 } },
      { key: 'ms', type: 'stone', parent: 'm', anchor: 'socket', all: true, params: { shape: 'cabochon', size: 3, ratio: 1.25 }, gem: 'emerald' },
      { key: 'mr', type: 'stone', parent: 'm', anchor: 'socket-ring', all: true, params: { shape: 'round', size: 1.6 }, gem: 'ruby' },
      { key: 'md', type: 'dropBead', parent: 'm', anchor: 'drop', all: true, params: { size: 3.4, mat: 'stone' }, gem: 'pearl' },
    ],
  },
  {
    id: 'nk-kasu-addigai', category: 'necklaces', name: 'Kasu addigai choker', blurb: 'Rare tight choker of close-set coins with a kundan ruby centre.', metal: '22k-yellow', finish: 'antique',
    parts: [
      { key: 'base', type: 'necklaceBase', params: { length: 14, shape: 'choker', stations: 24, coverage: 68, gap: 3, style: 'box', wire: 1.1 } },
      { key: 'c', type: 'motif-kasu', parent: 'base', anchor: 'station', all: true, params: { size: 9.5, thickness: 0.7 } },
      { key: 'pend', type: 'pendantBody', parent: 'base', anchor: 'center', params: { shape: 'medallion', height: 18, thickness: 1.6, ring: 8, drops: 0 } },
      { key: 'pk', type: 'setting-kundan', parent: 'pend', anchor: 'socket', params: { shape: 'cabochon', size: 5, height: 1.3 } },
      { key: 'pks', type: 'stone', parent: 'pk', anchor: 'stone', params: { shape: 'cabochon', size: 5 }, gem: 'ruby' },
      { key: 'pr', type: 'stone', parent: 'pend', anchor: 'socket-ring', all: true, params: { shape: 'cabochon', size: 1.8 }, gem: 'emerald' },
    ],
  },
  // ---------- regular
  {
    id: 'nk-heart-station', category: 'necklaces', name: 'Heart station necklace', blurb: 'Fine chain with five little open hearts spaced along the front.', metal: '18k-rose',
    parts: [
      { key: 'base', type: 'necklaceBase', params: { length: 17, shape: 'round', stations: 5, coverage: 40, gap: 0, style: 'cable', wire: 0.5 } },
      { key: 'h', type: 'pendantArt', parent: 'base', anchor: 'station', all: true, params: { design: 'heart', height: 8, thickness: 0.7 } },
    ],
  },
  {
    id: 'nk-bar-necklace', category: 'necklaces', name: 'Bar necklace', blurb: 'Simple fine chain with a slim gold bar and one small diamond.', metal: '18k-yellow',
    parts: [
      { key: 'base', type: 'necklaceBase', params: { length: 18, shape: 'round', stations: 0, coverage: 10, gap: 0, style: 'cable', wire: 0.5 } },
      { key: 'pend', type: 'pendantArt', parent: 'base', anchor: 'center', params: { design: 'bar', height: 20, thickness: 1.2 } },
      { key: 'ps', type: 'stone', parent: 'pend', anchor: 'socket', params: { shape: 'round', size: 1.8 }, gem: 'diamond' },
    ],
  },
  {
    id: 'nk-lariat-y', category: 'necklaces', name: 'Y (lariat) necklace', blurb: 'V-drape chain with a small diamond and a long gold drop down the centre.', metal: '18k-yellow',
    parts: [
      { key: 'base', type: 'necklaceBase', params: { length: 18, shape: 'V', stations: 0, coverage: 10, gap: 0, style: 'box', wire: 0.55 } },
      { key: 'pend', type: 'pendantBody', parent: 'base', anchor: 'center', params: { shape: 'teardrop', height: 12, thickness: 1, ring: 0, drops: 1 } },
      { key: 'pc', type: 'stone', parent: 'pend', anchor: 'socket', params: { shape: 'round', size: 2.6 }, gem: 'diamond' },
      { key: 'pd', type: 'dropBead', parent: 'pend', anchor: 'drop', all: true, params: { size: 6, mat: 'metal' } },
    ],
  },
  {
    id: 'nk-butterfly-charm', category: 'necklaces', name: 'Butterfly charm necklace', blurb: 'Light chain with three little butterflies, each with a tiny diamond.', metal: '18k-rose',
    parts: [
      { key: 'base', type: 'necklaceBase', params: { length: 17, shape: 'round', stations: 3, coverage: 30, gap: 0, style: 'cable', wire: 0.5 } },
      { key: 'b', type: 'pendantArt', parent: 'base', anchor: 'station', all: true, params: { design: 'butterfly', height: 9, thickness: 0.7 } },
      { key: 'bs', type: 'stone', parent: 'b', anchor: 'socket', all: true, params: { shape: 'round', size: 1.2 }, gem: 'diamond' },
    ],
  },
];
