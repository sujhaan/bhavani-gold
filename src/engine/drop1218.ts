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

// ---------------------------------------------------------------- batch 2: bangles & kadas, bracelets
const B = (size = '2-6') => ({ size });
export const BANGLE_TEMPLATES: Template[] = [
  // popular
  {
    id: 'bg-slim-stack-3', category: 'bangles', name: 'Slim stackable set (3)', blurb: 'Three slim bangles worn together: plain, twisted and diamond-set.', metal: '22k-yellow',
    parts: [
      { key: 'a', type: 'bangle', params: { ...B(), width: 2.4, thickness: 1.8, profile: 'half-round' }, pos: [0, 0, -3.6] },
      { key: 'b', type: 'bangle', params: { ...B(), width: 2.4, thickness: 1.8, profile: 'flat', pattern: 'twist' } },
      { key: 'c', type: 'bangle', params: { ...B(), width: 2.6, thickness: 1.8, profile: 'court', stations: 30 }, pos: [0, 0, 3.6] },
      { key: 'cz', type: 'setting-bezel', parent: 'c', anchor: 'station', all: true, params: { shape: 'round', size: 1.6, height: 0.7 } },
      { key: 'cs', type: 'stone', parent: 'cz', anchor: 'stone', all: true, params: { shape: 'round', size: 1.6 }, gem: 'diamond' },
    ],
  },
  {
    id: 'bg-openable-kada', category: 'bangles', name: 'Openable kada', blurb: 'Broad flat kada that opens on a hinge, with screw knobs at the sides and a flower at the front.', metal: '22k-yellow',
    parts: [
      { key: 'b', type: 'bangle', params: { ...B(), width: 8, thickness: 1.9, profile: 'flat', stations: 2 } },
      { key: 'knob', type: 'motif-bead', parent: 'b', anchor: 'station', all: true, params: { size: 4.6, beadMat: 'metal' } },
      { key: 'f', type: 'motif-floral', parent: 'b', anchor: 'top', params: { size: 9, petals: 6, thickness: 1.2 } },
      { key: 'fs', type: 'stone', parent: 'f', anchor: 'socket', params: { shape: 'round', size: 2.8 }, gem: 'diamond' },
    ],
  },
  {
    id: 'bg-lakshmi-kadiyam', category: 'bangles', name: 'Kemp temple kada (kadiyam)', blurb: 'Temple kada with a big kemp flower at the front and kemp stones in kundan cups all round.', metal: '22k-yellow', finish: 'antique',
    parts: [
      { key: 'b', type: 'bangle', params: { ...B(), width: 7, thickness: 2.4, profile: 'court', stations: 14 } },
      { key: 'k', type: 'setting-kundan', parent: 'b', anchor: 'station', all: true, params: { shape: 'cabochon', size: 3.4, height: 1.1 } },
      { key: 'ks', type: 'stone', parent: 'k', anchor: 'stone', all: true, params: { shape: 'cabochon', size: 3.4 }, gem: 'kemp-red', altGem: 'kemp-green' },
      { key: 'f', type: 'motif-floral', parent: 'b', anchor: 'top', params: { size: 17, petals: 8, thickness: 1.5 } },
      { key: 'fk', type: 'setting-kundan', parent: 'f', anchor: 'socket', params: { shape: 'cabochon', size: 5, height: 1.2 } },
      { key: 'fks', type: 'stone', parent: 'fk', anchor: 'stone', params: { shape: 'cabochon', size: 5 }, gem: 'kemp-red' },
      { key: 'fr', type: 'stone', parent: 'f', anchor: 'socket-ring', all: true, params: { shape: 'cabochon', size: 1.8 }, gem: 'kemp-green' },
    ],
  },
  {
    id: 'bg-gajjelu', category: 'bangles', name: 'Gajjelu (bells) bangle', blurb: 'Slim bangle ringed with tiny gold bells that chime as you move.', metal: '22k-yellow',
    parts: [
      { key: 'b', type: 'bangle', params: { ...B(), width: 3.4, thickness: 2, profile: 'half-round', stations: 16 } },
      { key: 'g', type: 'ghungroo', parent: 'b', anchor: 'station', all: true, params: { size: 3 } },
    ],
  },
  {
    id: 'bg-diamond-eternity', category: 'bangles', name: 'Diamond eternity bangle', blurb: 'White gold bangle with claw-set diamonds all the way round.', metal: '18k-white',
    parts: [
      { key: 'b', type: 'bangle', params: { ...B(), width: 3.6, thickness: 2.2, profile: 'court', stations: 30 } },
      { key: 'p', type: 'setting-prong', parent: 'b', anchor: 'station', all: true, params: { shape: 'round', size: 2.8, height: 1.4, prongs: 4 } },
      { key: 'ps', type: 'stone', parent: 'p', anchor: 'stone', all: true, params: { shape: 'round', size: 2.8 }, gem: 'diamond' },
    ],
  },
  {
    id: 'bg-antique-nakshi', category: 'bangles', name: 'Antique nakshi bangle', blurb: 'Broad antique bangle with small carved flowers set with rubies all round.', metal: '22k-yellow', finish: 'antique',
    parts: [
      { key: 'b', type: 'bangle', params: { ...B(), width: 7, thickness: 2, profile: 'flat', stations: 8 } },
      { key: 'f', type: 'motif-floral', parent: 'b', anchor: 'station', all: true, params: { size: 7.5, petals: 8, thickness: 1.1 } },
      { key: 'fs', type: 'stone', parent: 'f', anchor: 'socket', all: true, params: { shape: 'cabochon', size: 2.4 }, gem: 'ruby' },
    ],
  },
  // rare
  {
    id: 'bg-lozenge-kada', category: 'bangles', name: 'Lozenge-front kada', blurb: 'Rare ribbed kada with an open diamond-shape plate at the front and a ruby centre.', metal: '22k-yellow',
    parts: [
      { key: 'b', type: 'bangle', params: { ...B(), width: 6.5, thickness: 2.4, profile: 'court', pattern: 'ribbed' } },
      { key: 'l', type: 'motif-lozenge', parent: 'b', anchor: 'top', params: { size: 20, thickness: 1.5, openwork: true } },
      { key: 'ls', type: 'stone', parent: 'l', anchor: 'socket', params: { shape: 'cabochon', size: 4 }, gem: 'ruby' },
    ],
  },
  {
    id: 'bg-lotus-kada', category: 'bangles', name: 'Kamalam (lotus) kada', blurb: 'Rare kada with a big lotus at the front, pink sapphire centre and ribbed sides.', metal: '22k-yellow',
    parts: [
      { key: 'b', type: 'bangle', params: { ...B(), width: 6, thickness: 2.4, profile: 'court', pattern: 'ribbed', stations: 2 } },
      { key: 'l', type: 'motif-floral', parent: 'b', anchor: 'top', params: { size: 20, petals: 10, thickness: 1.6 } },
      { key: 'lk', type: 'setting-kundan', parent: 'l', anchor: 'socket', params: { shape: 'cabochon', size: 5.5, height: 1.3 } },
      { key: 'lks', type: 'stone', parent: 'lk', anchor: 'stone', params: { shape: 'cabochon', size: 5.5 }, gem: 'morganite' },
      { key: 'lr', type: 'stone', parent: 'l', anchor: 'socket-ring', all: true, params: { shape: 'round', size: 1.7 }, gem: 'diamond' },
      { key: 'side', type: 'motif-floral', parent: 'b', anchor: 'station', all: true, params: { size: 7, petals: 6, thickness: 1.1 } },
    ],
  },
  {
    id: 'bg-pearl-latkan', category: 'bangles', name: 'Pearl drop bangle', blurb: 'Rare: bangle ringed with pearl drops and a ruby flower at the front.', metal: '22k-yellow',
    parts: [
      { key: 'b', type: 'bangle', params: { ...B(), width: 4.5, thickness: 2.2, profile: 'court', stations: 18 } },
      { key: 'd', type: 'dropBead', parent: 'b', anchor: 'station', all: true, params: { size: 3.6, mat: 'stone' }, gem: 'pearl' },
      { key: 'f', type: 'motif-floral', parent: 'b', anchor: 'top', params: { size: 9, petals: 6, thickness: 1.2 } },
      { key: 'fs', type: 'stone', parent: 'f', anchor: 'socket', params: { shape: 'cabochon', size: 3 }, gem: 'ruby' },
    ],
  },
  {
    id: 'bg-leaf-vine', category: 'bangles', name: 'Leaf vine bangle', blurb: 'Rare: a vine of gold leaves all round, each with a tiny diamond.', metal: '18k-yellow',
    parts: [
      { key: 'b', type: 'bangle', params: { ...B(), width: 2.6, thickness: 1.8, profile: 'half-round', stations: 24 } },
      { key: 'l', type: 'motif-leaf', parent: 'b', anchor: 'station', all: true, params: { size: 6.5, thickness: 0.8 } },
      { key: 'ls', type: 'stone', parent: 'l', anchor: 'socket', all: true, params: { shape: 'round', size: 1.4 }, gem: 'diamond' },
    ],
  },
  {
    id: 'bg-infinity-rose', category: 'bangles', name: 'Infinity bangle', blurb: 'Rare slim rose gold bangle with an infinity charm at the front.', metal: '18k-rose',
    parts: [
      { key: 'b', type: 'bangle', params: { ...B(), width: 2.6, thickness: 1.9, profile: 'court', stations: 2 } },
      { key: 'i', type: 'pendantArt', parent: 'b', anchor: 'station', index: 1, params: { design: 'infinity', height: 11, thickness: 1 } },
    ],
  },
  // regular
  {
    id: 'bg-machine-cut', category: 'bangles', name: 'Machine-cut bangle', blurb: 'Everyday slim bangle with a sparkling machine-cut ribbed edge.', metal: '22k-yellow',
    parts: [{ key: 'b', type: 'bangle', params: { ...B(), width: 3.2, thickness: 2, profile: 'knife', pattern: 'ribbed' } }],
  },
  {
    id: 'bg-wave-pair', category: 'bangles', name: 'Wave bangle pair', blurb: 'Two slim wave-pattern bangles worn as a pair.', metal: '22k-yellow',
    parts: [
      { key: 'a', type: 'bangle', params: { ...B(), width: 3, thickness: 1.8, profile: 'half-round', pattern: 'wave' }, pos: [0, 0, -2] },
      { key: 'b', type: 'bangle', params: { ...B(), width: 3, thickness: 1.8, profile: 'half-round', pattern: 'wave' }, pos: [0, 0, 2] },
    ],
  },
  {
    id: 'bg-flat-daily', category: 'bangles', name: 'Flat daily bangle', blurb: 'Flat-edge everyday bangle with four small diamonds.', metal: '22k-yellow',
    parts: [
      { key: 'b', type: 'bangle', params: { ...B(), width: 4, thickness: 1.8, profile: 'flat', stations: 4 } },
      { key: 'bz', type: 'setting-bezel', parent: 'b', anchor: 'station', all: true, params: { shape: 'round', size: 1.8, height: 0.8 } },
      { key: 'bs', type: 'stone', parent: 'bz', anchor: 'stone', all: true, params: { shape: 'round', size: 1.8 }, gem: 'diamond' },
    ],
  },
  {
    id: 'bg-bead-edge', category: 'bangles', name: 'Gold dot bangle', blurb: 'Plain court bangle dotted with small gold beads all round.', metal: '22k-yellow',
    parts: [
      { key: 'b', type: 'bangle', params: { ...B(), width: 3.4, thickness: 2, profile: 'court', stations: 11 } },
      { key: 'bd', type: 'motif-bead', parent: 'b', anchor: 'station', all: true, params: { size: 2.6, beadMat: 'metal' } },
    ],
  },
];

export const MEN_BANGLE_TEMPLATES: Template[] = [
  { id: 'mk-knife-heavy', category: 'bangles', name: 'Heavy knife-edge kada', blurb: 'Solid kada with a sharp knife-edge profile.', metal: '22k-yellow', parts: [{ key: 'b', type: 'bangle', params: { size: '2-10', width: 8, thickness: 3.6, profile: 'knife' } }] },
  { id: 'mk-om-kada', category: 'bangles', name: 'Om charm kada', blurb: 'Court kada with a hanging Om charm.', metal: '22k-yellow', parts: [{ key: 'b', type: 'bangle', params: { size: '2-10', width: 7, thickness: 3, profile: 'court', stations: 2 } }, { key: 'o', type: 'pendantArt', parent: 'b', anchor: 'station', index: 1, params: { design: 'om', height: 16, thickness: 1.4 } }] },
  {
    id: 'mk-onyx-kada', category: 'bangles', name: 'Onyx stone kada', blurb: 'Flat kada with black onyx stones set round it.', metal: '22k-yellow',
    parts: [
      { key: 'b', type: 'bangle', params: { size: '2-10', width: 7, thickness: 2.5, profile: 'flat', stations: 10 } },
      { key: 'bz', type: 'setting-bezel', parent: 'b', anchor: 'station', all: true, params: { shape: 'round', size: 3.8, height: 1.2 } },
      { key: 'bs', type: 'stone', parent: 'bz', anchor: 'stone', all: true, params: { shape: 'cabochon', size: 3.8 }, gem: 'onyx' },
    ],
  },
  { id: 'mk-stud-kada', category: 'bangles', name: 'Gold stud kada', blurb: 'Court kada with round gold studs all round.', metal: '22k-yellow', parts: [{ key: 'b', type: 'bangle', params: { size: '2-10', width: 7, thickness: 2.8, profile: 'court', stations: 12 } }, { key: 'st', type: 'motif-bead', parent: 'b', anchor: 'station', all: true, params: { size: 4, beadMat: 'metal' } }] },
];

const BR = (wrist: number, style: string, wire: number, stations = 0) => ({ wrist, style, wire, stations });
export const BRACELET_TEMPLATES: Template[] = [
  // popular
  {
    id: 'br-mangalsutra', category: 'bracelets', name: 'Mangalsutra bracelet', blurb: 'Black beads with three gold flowers and a small diamond in each.', metal: '22k-yellow',
    parts: [
      { key: 'b', type: 'braceletChain', params: BR(17, 'blackbeads', 1.1, 3) },
      { key: 'f', type: 'motif-floral', parent: 'b', anchor: 'station', all: true, params: { size: 7.5, petals: 6, thickness: 1 } },
      { key: 'fs', type: 'stone', parent: 'f', anchor: 'socket', all: true, params: { shape: 'round', size: 2 }, gem: 'diamond' },
      { key: 'cl', type: 'clasp', parent: 'b', anchor: 'clasp' },
    ],
  },
  {
    id: 'br-flower-link-diamond', category: 'bracelets', name: 'Diamond flower link bracelet', blurb: 'Seven diamond flowers linked by a fine box chain.', metal: '18k-yellow',
    parts: [
      { key: 'b', type: 'braceletChain', params: BR(17, 'box', 0.9, 7) },
      { key: 'f', type: 'motif-floral', parent: 'b', anchor: 'station', all: true, params: { size: 7.5, petals: 6, thickness: 1 } },
      { key: 'fs', type: 'stone', parent: 'f', anchor: 'socket', all: true, params: { shape: 'round', size: 2.4 }, gem: 'diamond' },
      { key: 'fr', type: 'stone', parent: 'f', anchor: 'socket-ring', all: true, params: { shape: 'round', size: 1.2 }, gem: 'diamond' },
      { key: 'cl', type: 'clasp', parent: 'b', anchor: 'clasp' },
    ],
  },
  { id: 'br-paperclip', category: 'bracelets', name: 'Paperclip bracelet', blurb: 'Long flat paperclip links — the most-worn trend.', metal: '22k-yellow', parts: [{ key: 'b', type: 'braceletChain', params: BR(17, 'paperclip', 1.2) }, { key: 'cl', type: 'clasp', parent: 'b', anchor: 'clasp' }] },
  {
    id: 'br-heart-link', category: 'bracelets', name: 'Heart charm bracelet', blurb: 'Cable bracelet with five little hearts, each with a diamond.', metal: '18k-rose',
    parts: [
      { key: 'b', type: 'braceletChain', params: BR(17, 'cable', 1, 5) },
      { key: 'h', type: 'pendantArt', parent: 'b', anchor: 'station', all: true, params: { design: 'heart', height: 8, thickness: 0.8 } },
      { key: 'cl', type: 'clasp', parent: 'b', anchor: 'clasp' },
    ],
  },
  {
    id: 'br-ruby-station', category: 'bracelets', name: 'Ruby station bracelet', blurb: 'Fine chain with bezel-set rubies spaced along it.', metal: '22k-yellow',
    parts: [
      { key: 'b', type: 'braceletChain', params: BR(17, 'cable', 0.9, 6) },
      { key: 'bz', type: 'setting-bezel', parent: 'b', anchor: 'station', all: true, params: { shape: 'oval', size: 3.6, ratio: 1.3, height: 1.2 } },
      { key: 'bs', type: 'stone', parent: 'bz', anchor: 'stone', all: true, params: { shape: 'oval', size: 3.6, ratio: 1.3 }, gem: 'ruby' },
      { key: 'cl', type: 'clasp', parent: 'b', anchor: 'clasp' },
    ],
  },
  {
    id: 'br-leaf-link', category: 'bracelets', name: 'Leaf link bracelet', blurb: 'Box chain with gold leaves along the front.', metal: '22k-yellow',
    parts: [
      { key: 'b', type: 'braceletChain', params: BR(17, 'box', 1, 11) },
      { key: 'l', type: 'motif-leaf', parent: 'b', anchor: 'station', all: true, params: { size: 5.6, thickness: 0.8 } },
      { key: 'cl', type: 'clasp', parent: 'b', anchor: 'clasp' },
    ],
  },
  // rare
  {
    id: 'br-pearl-3line', category: 'bracelets', name: 'Three-line pearl bracelet', blurb: 'Rare: three strands of pearls with a gold flower clasp.', metal: '22k-yellow',
    parts: [
      { key: 'a', type: 'braceletChain', params: BR(17, 'cable', 0.6, 20), pos: [0, 0, -5] },
      { key: 'ap', type: 'motif-bead', parent: 'a', anchor: 'station', all: true, params: { size: 3.8, beadMat: 'pearl' }, gem: 'pearl' },
      { key: 'b', type: 'braceletChain', params: BR(17, 'cable', 0.6, 20) },
      { key: 'bp', type: 'motif-bead', parent: 'b', anchor: 'station', all: true, params: { size: 3.8, beadMat: 'pearl' }, gem: 'pearl' },
      { key: 'c', type: 'braceletChain', params: BR(17, 'cable', 0.6, 20), pos: [0, 0, 5] },
      { key: 'cp', type: 'motif-bead', parent: 'c', anchor: 'station', all: true, params: { size: 3.8, beadMat: 'pearl' }, gem: 'pearl' },
      { key: 'cl', type: 'clasp', parent: 'b', anchor: 'clasp' },
    ],
  },
  {
    id: 'br-id-bar', category: 'bracelets', name: 'ID bar bracelet', blurb: 'Rare: curb bracelet with one gold bar at the front for a name or date.', metal: '22k-yellow',
    parts: [
      { key: 'b', type: 'braceletChain', params: BR(17, 'curb', 1, 1) },
      { key: 'bar', type: 'motif-tablet', parent: 'b', anchor: 'station', all: true, params: { size: 16, thickness: 1.2 } },
      { key: 'cl', type: 'clasp', parent: 'b', anchor: 'clasp' },
    ],
  },
  {
    id: 'br-lotus', category: 'bracelets', name: 'Lotus bracelet', blurb: 'Rare: one big gold lotus with a pink stone and diamonds at the front of a box chain.', metal: '22k-yellow',
    parts: [
      { key: 'b', type: 'braceletChain', params: BR(17, 'box', 1.1, 1) },
      { key: 'l', type: 'motif-floral', parent: 'b', anchor: 'station', all: true, params: { size: 15, petals: 10, thickness: 1.4 } },
      { key: 'lc', type: 'stone', parent: 'l', anchor: 'socket', all: true, params: { shape: 'cabochon', size: 4 }, gem: 'morganite' },
      { key: 'lr', type: 'stone', parent: 'l', anchor: 'socket-ring', all: true, params: { shape: 'round', size: 1.5 }, gem: 'diamond' },
      { key: 'cl', type: 'clasp', parent: 'b', anchor: 'clasp' },
    ],
  },
  {
    id: 'br-kemp-temple', category: 'bracelets', name: 'Kemp temple bracelet', blurb: 'Rare antique bracelet with kemp stones in kundan cups and little bells.', metal: '22k-yellow', finish: 'antique',
    parts: [
      { key: 'b', type: 'braceletChain', params: BR(17, 'rope', 1.1, 9) },
      { key: 'k', type: 'setting-kundan', parent: 'b', anchor: 'station', all: true, params: { shape: 'cabochon', size: 3.6, height: 1.1 } },
      { key: 'ks', type: 'stone', parent: 'k', anchor: 'stone', all: true, params: { shape: 'cabochon', size: 3.6 }, gem: 'kemp-red', altGem: 'kemp-green' },
      { key: 'g', type: 'ghungroo', parent: 'k', anchor: 'drop', all: true, params: { size: 1.8 } },
      { key: 'cl', type: 'clasp', parent: 'b', anchor: 'clasp' },
    ],
  },
  {
    id: 'br-mango', category: 'bracelets', name: 'Mango bracelet', blurb: 'Rare: small mango motifs with ruby heads on a box chain.', metal: '22k-yellow',
    parts: [
      { key: 'b', type: 'braceletChain', params: BR(17, 'box', 1, 7) },
      { key: 'm', type: 'motif-mango', parent: 'b', anchor: 'station', all: true, params: { size: 9, thickness: 1.1 } },
      { key: 'ms', type: 'stone', parent: 'm', anchor: 'socket', all: true, params: { shape: 'cabochon', size: 2.2 }, gem: 'ruby' },
      { key: 'cl', type: 'clasp', parent: 'b', anchor: 'clasp' },
    ],
  },
  // regular
  { id: 'br-figaro', category: 'bracelets', name: 'Figaro bracelet', blurb: 'Classic figaro links: three short, one long.', metal: '22k-yellow', parts: [{ key: 'b', type: 'braceletChain', params: BR(17, 'figaro', 1.2) }, { key: 'cl', type: 'clasp', parent: 'b', anchor: 'clasp' }] },
  { id: 'br-rope-slim', category: 'bracelets', name: 'Slim rope bracelet', blurb: 'Fine rope twist for daily wear.', metal: '22k-yellow', parts: [{ key: 'b', type: 'braceletChain', params: BR(17, 'rope', 1.1) }, { key: 'cl', type: 'clasp', parent: 'b', anchor: 'clasp' }] },
  { id: 'br-singapore', category: 'bracelets', name: 'Singapore bracelet', blurb: 'Sparkly Singapore twist links.', metal: '22k-yellow', parts: [{ key: 'b', type: 'braceletChain', params: BR(17, 'singapore', 1.1) }, { key: 'cl', type: 'clasp', parent: 'b', anchor: 'clasp' }] },
  { id: 'br-curb-slim', category: 'bracelets', name: 'Slim curb bracelet', blurb: 'Light curb links for women.', metal: '22k-yellow', parts: [{ key: 'b', type: 'braceletChain', params: BR(17, 'curb', 1.1) }, { key: 'cl', type: 'clasp', parent: 'b', anchor: 'clasp' }] },
];

export const MEN_BRACELET_TEMPLATES: Template[] = [
  { id: 'mb-figaro-heavy', category: 'bracelets', name: 'Heavy Figaro bracelet', blurb: 'Bold figaro links for men.', metal: '22k-yellow', parts: [{ key: 'b', type: 'braceletChain', params: BR(20, 'figaro', 2) }, { key: 'cl', type: 'clasp', parent: 'b', anchor: 'clasp' }] },
  {
    id: 'mb-om-curb', category: 'bracelets', name: 'Om curb bracelet', blurb: 'Curb bracelet with an Om at the front.', metal: '22k-yellow',
    parts: [{ key: 'b', type: 'braceletChain', params: BR(20, 'curb', 1.8, 1) }, { key: 'o', type: 'pendantArt', parent: 'b', anchor: 'station', all: true, params: { design: 'om', height: 14, thickness: 1.3 } }, { key: 'cl', type: 'clasp', parent: 'b', anchor: 'clasp' }],
  },
  {
    id: 'mb-id-plate', category: 'bracelets', name: 'ID plate bracelet', blurb: 'Curb bracelet with a gold plate for a name.', metal: '22k-yellow',
    parts: [{ key: 'b', type: 'braceletChain', params: BR(20, 'curb', 1.8, 1) }, { key: 'p', type: 'motif-tablet', parent: 'b', anchor: 'station', all: true, params: { size: 22, thickness: 1.6 } }, { key: 'cl', type: 'clasp', parent: 'b', anchor: 'clasp' }],
  },
  {
    id: 'mb-onyx-beads', category: 'bracelets', name: 'Onyx bead bracelet', blurb: 'Polished black onyx beads on a gold chain.', metal: '22k-yellow',
    parts: [
      { key: 'b', type: 'braceletChain', params: BR(20, 'cable', 1, 18) },
      { key: 'bd', type: 'motif-bead', parent: 'b', anchor: 'station', all: true, params: { size: 7, beadMat: 'stone' }, gem: 'onyx' },
      { key: 'cl', type: 'clasp', parent: 'b', anchor: 'clasp' },
    ],
  },
];

// ---------------------------------------------------------------- batch 3: chains, rings
const CH = (id: string, name: string, blurb: string, style: string, wire: number, length = 20, metal: Template['metal'] = '22k-yellow', clasp = 'lobster'): Template =>
  ({ id, category: 'chains', name, blurb, metal, parts: [{ key: 'c', type: 'chainBase', params: { length, style, wire } }, { key: 'cl', type: 'clasp', parent: 'c', anchor: 'clasp', params: { style: clasp } }] });
export const CHAIN_TEMPLATES: Template[] = [
  // popular
  CH('ch-herringbone', 'Herringbone chain', 'Flat, liquid-gold herringbone that lies smooth on the neck.', 'herringbone', 1, 18),
  CH('ch-flat-curb', 'Flat curb chain', 'Diamond-cut curb links pressed flat — shines from every side.', 'flatcurb', 1.2, 20),
  CH('ch-franco', 'Franco chain', 'Tight four-sided V links: strong, heavy feel, very popular.', 'franco', 1.3, 22),
  CH('ch-wheat', 'Wheat (koyal) chain', 'Braided foxtail links that look like an ear of wheat.', 'wheat', 1.1, 20),
  CH('ch-mariner', 'Mariner (anchor) chain', 'Oval links with a bar across each one.', 'mariner', 1.1, 20),
  CH('ch-dokiya', 'Machine-cut dokiya chain', 'South Indian machine-cut chain of faceted gold beads.', 'dokiya', 1, 20),
  // rare
  CH('ch-byzantine', 'Byzantine chain', 'Rare: woven pairs of links in a rich, textured rope.', 'byzantine', 1.1, 20),
  CH('ch-popcorn', 'Popcorn chain', 'Rare: bubbly round links like popped corn.', 'popcorn', 1.2, 18),
  CH('ch-rolo', 'Rolo chain', 'Rare: round, even belcher links.', 'rolo', 0.8, 20),
  CH('ch-heart-link', 'Heart-link chain', 'Rare: little open hearts joined by small rings.', 'heart', 1.1, 18, '18k-rose'),
  CH('ch-mesh', 'Mesh chain', 'Rare: wide woven mesh band.', 'mesh', 1, 18),
  // regular
  CH('ch-twist-cable', 'Twisted cable chain', 'Cable links twisted so they catch light.', 'twistcable', 1, 20),
  CH('ch-double-line', 'Double-line chain', 'Two fine cable chains joined into one.', 'double', 0.8, 20),
  CH('ch-ball-station', 'Ball station chain', 'Fine cable with a gold ball every few links.', 'ballstation', 0.8, 18),
  CH('ch-kodi', 'Sutralu (kodi) chain', 'Two gold wires twisted together — the thali-chain style.', 'kodi', 1.2, 24, '22k-yellow', 'screw'),
];
export const MEN_CHAIN_TEMPLATES: Template[] = [
  CH('mc-franco-heavy', 'Heavy Franco chain', 'Bold Franco links for men.', 'franco', 2, 22),
  CH('mc-flat-curb', 'Heavy flat curb chain', 'Wide flat curb, a strong men’s look.', 'flatcurb', 2, 22),
  CH('mc-mariner', 'Men’s mariner chain', 'Anchor links with bars.', 'mariner', 1.8, 22),
  CH('mc-byzantine', 'Men’s Byzantine chain', 'Thick woven Byzantine rope.', 'byzantine', 1.8, 22),
  CH('mc-wheat', 'Men’s wheat chain', 'Heavy braided wheat links.', 'wheat', 1.8, 22),
];

const RB = (extra: Record<string, string | number> = {}) => ({ size: 14, width: 2.2, thickness: 1.6, profile: 'court', ...extra });
export const RING_TEMPLATES: Template[] = [
  // popular
  {
    id: 'rg-three-stone', category: 'rings', name: 'Three-stone ring', blurb: 'Three claw-set diamonds side by side — past, present and future.', metal: '18k-white',
    parts: [
      { key: 'band', type: 'ringBand', params: RB({ stations: 3, arc: 34 }) },
      { key: 'p', type: 'setting-prong', parent: 'band', anchor: 'station', all: true, params: { shape: 'round', size: 4.4, height: 2.2, prongs: 4 } },
      { key: 's', type: 'stone', parent: 'p', anchor: 'stone', all: true, params: { shape: 'round', size: 4.4 }, gem: 'diamond' },
    ],
  },
  {
    id: 'rg-cocktail-ruby', category: 'rings', name: 'Ruby cocktail ring', blurb: 'Big oval ruby on a gold flower, ringed with diamonds.', metal: '22k-yellow',
    parts: [
      { key: 'band', type: 'ringBand', params: RB({ width: 2.6, thickness: 1.8 }) },
      { key: 'f', type: 'motif-floral', parent: 'band', anchor: 'top', params: { size: 17, petals: 10, thickness: 1.6 } },
      { key: 'b', type: 'setting-bezel', parent: 'f', anchor: 'socket', params: { shape: 'oval', size: 8, ratio: 1.3, height: 1.8 } },
      { key: 'bs', type: 'stone', parent: 'b', anchor: 'stone', params: { shape: 'oval', size: 8, ratio: 1.3 }, gem: 'ruby' },
      { key: 'fr', type: 'stone', parent: 'f', anchor: 'socket-ring', all: true, params: { shape: 'round', size: 1.6 }, gem: 'diamond' },
    ],
  },
  {
    id: 'rg-oval-twist', category: 'rings', name: 'Oval solitaire on twisted band', blurb: 'An oval diamond in claws on a twisted band — the trend of the year.', metal: '18k-yellow',
    parts: [
      { key: 'band', type: 'ringBand', params: RB({ width: 2, thickness: 1.6, profile: 'flat', pattern: 'twist' }) },
      { key: 'p', type: 'setting-prong', parent: 'band', anchor: 'top', params: { shape: 'oval', size: 7, ratio: 1.35, height: 3, prongs: 4 } },
      { key: 's', type: 'stone', parent: 'p', anchor: 'stone', params: { shape: 'oval', size: 7, ratio: 1.35 }, gem: 'diamond' },
    ],
  },
  {
    id: 'rg-couple-band', category: 'rings', name: 'Couple band with diamond line', blurb: 'Flat band with a line of five small diamonds — pairs with the men’s plain band.', metal: '18k-yellow',
    parts: [
      { key: 'band', type: 'ringBand', params: RB({ width: 3.6, thickness: 1.7, profile: 'flat', stations: 5, arc: 30 }) },
      { key: 'bz', type: 'setting-bezel', parent: 'band', anchor: 'station', all: true, params: { shape: 'round', size: 1.8, height: 0.8 } },
      { key: 'bs', type: 'stone', parent: 'bz', anchor: 'stone', all: true, params: { shape: 'round', size: 1.8 }, gem: 'diamond' },
    ],
  },
  {
    id: 'rg-vanki-kemp', category: 'rings', name: 'Vanki-style kemp ring', blurb: 'Andhra vanki style: pointed open plate with kemp stones and gold beads.', metal: '22k-yellow', finish: 'antique',
    parts: [
      { key: 'band', type: 'ringBand', params: RB({ width: 2.6, thickness: 1.8, stations: 4, arc: 70 }) },
      { key: 'l', type: 'motif-lozenge', parent: 'band', anchor: 'top', params: { size: 14, thickness: 1.5 } },
      { key: 'ls', type: 'stone', parent: 'l', anchor: 'socket', params: { shape: 'cabochon', size: 4 }, gem: 'kemp-red' },
      { key: 'bd', type: 'motif-bead', parent: 'band', anchor: 'station', all: true, params: { size: 2.2, beadMat: 'metal' } },
    ],
  },
  {
    id: 'rg-pearl-flower', category: 'rings', name: 'Pearl flower ring', blurb: 'A round pearl at the heart of a small diamond flower.', metal: '22k-yellow',
    parts: [
      { key: 'band', type: 'ringBand', params: RB() },
      { key: 'f', type: 'motif-floral', parent: 'band', anchor: 'top', params: { size: 13, petals: 8, thickness: 1.4 } },
      { key: 'p', type: 'motif-bead', parent: 'f', anchor: 'socket', params: { size: 6, beadMat: 'pearl' }, gem: 'pearl' },
      { key: 'fr', type: 'stone', parent: 'f', anchor: 'socket-ring', all: true, params: { shape: 'round', size: 1.5 }, gem: 'diamond' },
    ],
  },
  // rare
  {
    id: 'rg-bypass', category: 'rings', name: 'Bypass (crossover) ring', blurb: 'Rare: two slim bands that cross at the front, each with a stone.', metal: '18k-rose',
    parts: [
      { key: 'a', type: 'ringBand', params: RB({ width: 1.8, thickness: 1.5, stations: 1, arc: 30 }), pos: [0, 0, -1.4], rot: [0, 12, 0] },
      { key: 'ab', type: 'setting-bezel', parent: 'a', anchor: 'station', all: true, params: { shape: 'round', size: 3.6, height: 1.2 } },
      { key: 'as', type: 'stone', parent: 'ab', anchor: 'stone', all: true, params: { shape: 'round', size: 3.6 }, gem: 'diamond' },
      { key: 'b', type: 'ringBand', params: RB({ width: 1.8, thickness: 1.5, stations: 1, arc: 30 }), pos: [0, 0, 1.4], rot: [0, -12, 0] },
      { key: 'bb', type: 'setting-bezel', parent: 'b', anchor: 'station', all: true, params: { shape: 'round', size: 3.6, height: 1.2 } },
      { key: 'bs', type: 'stone', parent: 'bb', anchor: 'stone', all: true, params: { shape: 'round', size: 3.6 }, gem: 'morganite' },
    ],
  },
  {
    id: 'rg-sapphire-shoulders', category: 'rings', name: 'Sapphire with diamond shoulders', blurb: 'Rare: oval blue sapphire with diamonds down both shoulders.', metal: '18k-white',
    parts: [
      { key: 'band', type: 'ringBand', params: RB({ width: 2.4, stations: 8, arc: 110 }) },
      { key: 'bz', type: 'setting-bezel', parent: 'band', anchor: 'station', all: true, params: { shape: 'round', size: 1.6, height: 0.8 } },
      { key: 'bs', type: 'stone', parent: 'bz', anchor: 'stone', all: true, params: { shape: 'round', size: 1.6 }, gem: 'diamond' },
      { key: 'p', type: 'setting-prong', parent: 'band', anchor: 'top', params: { shape: 'oval', size: 7, ratio: 1.2, height: 2.8, prongs: 4 } },
      { key: 's', type: 'stone', parent: 'p', anchor: 'stone', params: { shape: 'oval', size: 7, ratio: 1.2 }, gem: 'sapphire' },
    ],
  },
  {
    id: 'rg-kemp-temple', category: 'rings', name: 'Kemp temple ring', blurb: 'Rare antique flower ring with a kemp centre and green kemp petals.', metal: '22k-yellow', finish: 'antique',
    parts: [
      { key: 'band', type: 'ringBand', params: RB({ width: 2.6, thickness: 1.8 }) },
      { key: 'f', type: 'motif-floral', parent: 'band', anchor: 'top', params: { size: 15, petals: 8, thickness: 1.6 } },
      { key: 'k', type: 'setting-kundan', parent: 'f', anchor: 'socket', params: { shape: 'cabochon', size: 5, height: 1.3 } },
      { key: 'ks', type: 'stone', parent: 'k', anchor: 'stone', params: { shape: 'cabochon', size: 5 }, gem: 'kemp-red' },
      { key: 'fr', type: 'stone', parent: 'f', anchor: 'socket-ring', all: true, params: { shape: 'cabochon', size: 2 }, gem: 'kemp-green' },
    ],
  },
  {
    id: 'rg-mango', category: 'rings', name: 'Mango (paisley) ring', blurb: 'Rare: a gold mango with a ruby head and small emeralds.', metal: '22k-yellow',
    parts: [
      { key: 'band', type: 'ringBand', params: RB({ width: 2.4 }) },
      { key: 'm', type: 'motif-mango', parent: 'band', anchor: 'top', params: { size: 13, thickness: 1.6 } },
      { key: 'ms', type: 'stone', parent: 'm', anchor: 'socket', params: { shape: 'cabochon', size: 4, ratio: 1.2 }, gem: 'ruby' },
      { key: 'mr', type: 'stone', parent: 'm', anchor: 'socket-ring', all: true, params: { shape: 'round', size: 1.8 }, gem: 'emerald' },
    ],
  },
  {
    id: 'rg-two-finger', category: 'rings', name: 'Two-finger ring', blurb: 'Rare statement ring worn across two fingers, a diamond flower on each band.', metal: '18k-yellow',
    parts: [
      { key: 'a', type: 'ringBand', params: RB({ width: 2.2 }), pos: [-9.5, 0, 0] },
      { key: 'af', type: 'motif-floral', parent: 'a', anchor: 'top', params: { size: 11, petals: 6, thickness: 1.3 } },
      { key: 'afs', type: 'stone', parent: 'af', anchor: 'socket', params: { shape: 'round', size: 3 }, gem: 'diamond' },
      { key: 'b', type: 'ringBand', params: RB({ size: 15, width: 2.2 }), pos: [9.5, 0, 0] },
      { key: 'bf', type: 'motif-floral', parent: 'b', anchor: 'top', params: { size: 11, petals: 6, thickness: 1.3 } },
      { key: 'bfs', type: 'stone', parent: 'bf', anchor: 'socket', params: { shape: 'round', size: 3 }, gem: 'diamond' },
    ],
  },
  // regular
  { id: 'rg-dome', category: 'rings', name: 'Dome ring', blurb: 'Wide, rounded dome band in polished gold.', metal: '22k-yellow', parts: [{ key: 'band', type: 'ringBand', params: RB({ width: 6, thickness: 1.8, profile: 'half-round' }) }] },
  { id: 'rg-wave-band', category: 'rings', name: 'Wave band', blurb: 'Everyday band with a soft wave.', metal: '22k-yellow', parts: [{ key: 'band', type: 'ringBand', params: RB({ width: 3, thickness: 1.7, profile: 'half-round', pattern: 'wave' }) }] },
  { id: 'rg-ribbed-band', category: 'rings', name: 'Ribbed band', blurb: 'Band with fine ribs all round.', metal: '22k-yellow', parts: [{ key: 'band', type: 'ringBand', params: RB({ width: 3.4, thickness: 1.8, profile: 'flat', pattern: 'ribbed' }) }] },
  {
    id: 'rg-knife-solitaire', category: 'rings', name: 'Knife-edge band with one diamond', blurb: 'Sharp knife-edge band with one small bezel diamond.', metal: '18k-white',
    parts: [
      { key: 'band', type: 'ringBand', params: RB({ width: 2.2, thickness: 1.8, profile: 'knife' }) },
      { key: 'b', type: 'setting-bezel', parent: 'band', anchor: 'top', params: { shape: 'round', size: 3.2, height: 1.2 } },
      { key: 'bs', type: 'stone', parent: 'b', anchor: 'stone', params: { shape: 'round', size: 3.2 }, gem: 'diamond' },
    ],
  },
];

export const MEN_RING_TEMPLATES: Template[] = [
  {
    id: 'mr-navratna', category: 'rings', name: 'Men’s navratna ring', blurb: 'Square gold face with a ruby centre and eight planet stones.', metal: '22k-yellow',
    parts: [
      { key: 'band', type: 'ringBand', params: { size: 20, width: 4, thickness: 1.9, profile: 'flat' } },
      { key: 'f', type: 'motif-floral', parent: 'band', anchor: 'top', params: { size: 17, petals: 8, thickness: 2 } },
      { key: 'c', type: 'stone', parent: 'f', anchor: 'socket', params: { shape: 'cabochon', size: 4.6 }, gem: 'ruby' },
      { key: 'p', type: 'stone', parent: 'f', anchor: 'socket-ring', all: true, params: { shape: 'cabochon', size: 2.8 }, gem: 'navratna' },
    ],
  },
  {
    id: 'mr-onyx-signet', category: 'rings', name: 'Onyx signet', blurb: 'Square signet with a flat black onyx.', metal: '22k-yellow',
    parts: [
      { key: 'band', type: 'ringBand', params: { size: 20, width: 4, thickness: 1.9, profile: 'flat' } },
      { key: 't', type: 'motif-tablet', parent: 'band', anchor: 'top', params: { size: 14, thickness: 2.2 } },
      { key: 'b', type: 'setting-bezel', parent: 't', anchor: 'socket', params: { shape: 'emerald', size: 8.5, ratio: 1.15, height: 1 } },
      { key: 'bs', type: 'stone', parent: 'b', anchor: 'stone', params: { shape: 'emerald', size: 8.5, ratio: 1.15 }, gem: 'onyx' },
    ],
  },
  { id: 'mr-ribbed-band', category: 'rings', name: 'Men’s ribbed band', blurb: 'Wide band with deep ribs.', metal: '22k-yellow', parts: [{ key: 'band', type: 'ringBand', params: { size: 20, width: 5, thickness: 1.9, profile: 'flat', pattern: 'ribbed' } }] },
  {
    id: 'mr-diamond-row', category: 'rings', name: 'Men’s three-diamond band', blurb: 'Heavy court band with three flush-set diamonds.', metal: '22k-yellow',
    parts: [
      { key: 'band', type: 'ringBand', params: { size: 20, width: 6, thickness: 2.4, profile: 'court', stations: 3, arc: 26 } },
      { key: 'bz', type: 'setting-bezel', parent: 'band', anchor: 'station', all: true, params: { shape: 'round', size: 2.6, height: 0.8 } },
      { key: 'bs', type: 'stone', parent: 'bz', anchor: 'stone', all: true, params: { shape: 'round', size: 2.6 }, gem: 'diamond' },
    ],
  },
];

// ---------------------------------------------------------------- batch 4: pendants, earrings
const PB = (shape: string, height: number, extra: Record<string, unknown> = {}) => ({ shape, height, thickness: 1.5, ...extra });
export const PENDANT_TEMPLATES: Template[] = [
  // popular
  {
    id: 'pn-cz-flower-cluster', category: 'pendants', name: 'Diamond flower cluster pendant', blurb: 'A claw-set centre diamond ringed by eight small diamonds on a gold flower.', metal: '18k-yellow',
    parts: [
      { key: 'p', type: 'pendantBody', params: PB('floral', 15, { ring: 8 }) },
      { key: 'pr', type: 'setting-prong', parent: 'p', anchor: 'socket', params: { shape: 'round', size: 4, height: 2, prongs: 6 } },
      { key: 'c', type: 'stone', parent: 'pr', anchor: 'stone', params: { shape: 'round', size: 4 }, gem: 'diamond' },
      { key: 'r', type: 'stone', parent: 'p', anchor: 'socket-ring', all: true, params: { shape: 'round', size: 1.8 }, gem: 'diamond' },
    ],
  },
  {
    id: 'pn-solitaire-drop', category: 'pendants', name: 'Solitaire diamond drop', blurb: 'One round diamond in claws on a small, clean gold drop — the everyday favourite.', metal: '18k-white',
    parts: [
      { key: 'p', type: 'pendantBody', params: PB('teardrop', 11, { thickness: 1.2 }) },
      { key: 'pr', type: 'setting-prong', parent: 'p', anchor: 'socket', params: { shape: 'round', size: 4.6, height: 2.4, prongs: 4 } },
      { key: 'c', type: 'stone', parent: 'pr', anchor: 'stone', params: { shape: 'round', size: 4.6 }, gem: 'diamond' },
    ],
  },
  {
    id: 'pn-emerald-drop-top', category: 'pendants', name: 'Emerald drop with diamond top', blurb: 'A pear emerald drop hanging from a small diamond flower.', metal: '22k-yellow',
    parts: [
      { key: 'p', type: 'pendantBody', params: PB('floral', 10, { ring: 6, drops: 1 }) },
      { key: 'c', type: 'stone', parent: 'p', anchor: 'socket', params: { shape: 'round', size: 2.6 }, gem: 'diamond' },
      { key: 'r', type: 'stone', parent: 'p', anchor: 'socket-ring', all: true, params: { shape: 'round', size: 1.4 }, gem: 'diamond' },
      { key: 'd', type: 'dropBead', parent: 'p', anchor: 'drop', all: true, params: { size: 8, mat: 'stone' }, gem: 'emerald' },
    ],
  },
  {
    id: 'pn-clover-rose', category: 'pendants', name: 'Four-leaf clover pendant', blurb: 'Rose-gold clover with a diamond centre — a modern gifting favourite.', metal: '18k-rose',
    parts: [
      { key: 'p', type: 'pendantArt', params: { design: 'clover', height: 15, thickness: 1.2 } },
      { key: 'c', type: 'stone', parent: 'p', anchor: 'socket', params: { shape: 'round', size: 2.4 }, gem: 'diamond' },
    ],
  },
  {
    id: 'pn-gutta-pearl', category: 'pendants', name: 'Guttapusalu pearl pendant', blurb: 'Andhra pearl-cluster pendant: ruby centre, pearl ring and a fringe of pearl drops.', metal: '22k-yellow',
    parts: [
      { key: 'p', type: 'pendantBody', params: PB('floral', 22, { ring: 8, drops: 7 }) },
      { key: 'k', type: 'setting-kundan', parent: 'p', anchor: 'socket', params: { shape: 'cabochon', size: 4.6, height: 1.3 } },
      { key: 'c', type: 'stone', parent: 'k', anchor: 'stone', params: { shape: 'cabochon', size: 4.6 }, gem: 'ruby' },
      { key: 'r', type: 'stone', parent: 'p', anchor: 'socket-ring', all: true, params: { shape: 'bead', size: 2.4 }, gem: 'pearl' },
      { key: 'd', type: 'dropBead', parent: 'p', anchor: 'drop', all: true, params: { size: 3, mat: 'stone' }, gem: 'pearl' },
    ],
  },
  {
    id: 'pn-nakshi-flower', category: 'pendants', name: 'Nakshi flower with gold drops', blurb: 'All-gold antique flower with little gold drops — no stones.', metal: '22k-yellow', finish: 'antique',
    parts: [
      { key: 'p', type: 'pendantBody', params: PB('floral', 18, { thickness: 1.6, drops: 5 }) },
      { key: 'b', type: 'motif-bead', parent: 'p', anchor: 'socket', params: { size: 4, beadMat: 'metal' } },
      { key: 'd', type: 'dropBead', parent: 'p', anchor: 'drop', all: true, params: { size: 2.6, mat: 'metal' } },
    ],
  },
  // rare
  {
    id: 'pn-oval-locket', category: 'pendants', name: 'Oval locket', blurb: 'Rare: a domed gold locket with one small diamond, the look of an openable keepsake.', metal: '22k-yellow',
    parts: [
      { key: 'p', type: 'pendantBody', params: PB('medallion', 18, { thickness: 2.2 }) },
      { key: 'b', type: 'setting-bezel', parent: 'p', anchor: 'socket', params: { shape: 'round', size: 2.4, height: 0.8 } },
      { key: 'c', type: 'stone', parent: 'b', anchor: 'stone', params: { shape: 'round', size: 2.4 }, gem: 'diamond' },
    ],
  },
  {
    id: 'pn-temple-flower-bells', category: 'pendants', name: 'Temple flower with bells', blurb: 'Rare big antique flower with a kemp centre, kemp petals and gold bells.', metal: '22k-yellow', finish: 'antique',
    parts: [
      { key: 'p', type: 'pendantBody', params: PB('floral', 26, { thickness: 1.1, ring: 8, drops: 7 }) },
      { key: 'k', type: 'setting-kundan', parent: 'p', anchor: 'socket', params: { shape: 'cabochon', size: 6, height: 1.4 } },
      { key: 'c', type: 'stone', parent: 'k', anchor: 'stone', params: { shape: 'cabochon', size: 6 }, gem: 'kemp-red' },
      { key: 'r', type: 'stone', parent: 'p', anchor: 'socket-ring', all: true, params: { shape: 'cabochon', size: 2.4 }, gem: 'kemp-green' },
      { key: 'b', type: 'ghungroo', parent: 'p', anchor: 'drop', all: true, params: { size: 2.6 } },
    ],
  },
  {
    id: 'pn-open-kite', category: 'pendants', name: 'Open kite with emerald drop', blurb: 'Rare: cut-out lozenge (kite) frame with a pear emerald swinging inside the outline.', metal: '22k-yellow',
    parts: [
      { key: 'p', type: 'pendantBody', params: PB('lozenge', 24, { thickness: 1.3, openwork: true, drops: 1 }) },
      { key: 'd', type: 'dropBead', parent: 'p', anchor: 'drop', all: true, params: { size: 6, mat: 'stone' }, gem: 'emerald' },
    ],
  },
  {
    id: 'pn-openwork-sapphire', category: 'pendants', name: 'Openwork flower with sapphire', blurb: 'Rare: cut-out (jaali) flower in white gold with a blue sapphire.', metal: '18k-white',
    parts: [
      { key: 'p', type: 'pendantBody', params: PB('floral', 20, { openwork: true }) },
      { key: 'pr', type: 'setting-prong', parent: 'p', anchor: 'socket', params: { shape: 'round', size: 5, height: 2.2, prongs: 4 } },
      { key: 'c', type: 'stone', parent: 'pr', anchor: 'stone', params: { shape: 'round', size: 5 }, gem: 'sapphire' },
    ],
  },
  {
    id: 'pn-two-tier-drop', category: 'pendants', name: 'Two-tier ruby drop', blurb: 'Rare: a small ruby teardrop with a second, bigger teardrop hanging below.', metal: '22k-yellow',
    parts: [
      { key: 'p', type: 'pendantBody', params: PB('teardrop', 12, { drops: 1 }) },
      { key: 'c', type: 'stone', parent: 'p', anchor: 'socket', params: { shape: 'pear', size: 4, ratio: 1.3 }, gem: 'ruby' },
      { key: 'q', type: 'pendantBody', parent: 'p', anchor: 'drop', params: PB('teardrop', 18, { ring: 8 }) },
      { key: 'qc', type: 'stone', parent: 'q', anchor: 'socket', params: { shape: 'pear', size: 6, ratio: 1.35 }, gem: 'ruby' },
      { key: 'qr', type: 'stone', parent: 'q', anchor: 'socket-ring', all: true, params: { shape: 'round', size: 1.3 }, gem: 'diamond' },
    ],
  },
  // regular
  { id: 'pn-bar', category: 'pendants', name: 'Bar pendant', blurb: 'Slim vertical gold bar with a small stone.', metal: '18k-yellow', parts: [{ key: 'p', type: 'pendantArt', params: { design: 'bar', height: 20, thickness: 1 } }, { key: 'c', type: 'stone', parent: 'p', anchor: 'socket', params: { shape: 'round', size: 1.8 }, gem: 'diamond' }] },
  {
    id: 'pn-square-tag', category: 'pendants', name: 'Small square tag', blurb: 'Thin square gold tag with one tiny diamond.', metal: '18k-yellow',
    parts: [
      { key: 'p', type: 'pendantBody', params: PB('tablet', 12, { thickness: 0.9 }) },
      { key: 'b', type: 'setting-bezel', parent: 'p', anchor: 'socket', params: { shape: 'round', size: 1.8, height: 0.6 } },
      { key: 'c', type: 'stone', parent: 'b', anchor: 'stone', params: { shape: 'round', size: 1.8 }, gem: 'diamond' },
    ],
  },
  { id: 'pn-pear-drop', category: 'pendants', name: 'Gold pear drop', blurb: 'A simple gold pear with a stone at its heart.', metal: '22k-yellow', parts: [{ key: 'p', type: 'pendantArt', params: { design: 'drop', height: 15, thickness: 1.1 } }, { key: 'c', type: 'stone', parent: 'p', anchor: 'socket', params: { shape: 'round', size: 2.4 }, gem: 'ruby' }] },
  { id: 'pn-gold-flower', category: 'pendants', name: 'Gold flower pendant', blurb: 'Small five-petal gold flower with a centre stone.', metal: '22k-yellow', parts: [{ key: 'p', type: 'pendantArt', params: { design: 'flower', height: 14, thickness: 1.1 } }, { key: 'c', type: 'stone', parent: 'p', anchor: 'socket', params: { shape: 'round', size: 2.6 }, gem: 'diamond' }] },
];
export const MEN_PENDANT_TEMPLATES: Template[] = [
  { id: 'mp-dog-tag', category: 'pendants', name: 'Gold bar tag', blurb: 'Bold vertical bar tag for men.', metal: '22k-yellow', parts: [{ key: 'p', type: 'pendantArt', params: { design: 'bar', height: 28, thickness: 1.6 } }, { key: 'c', type: 'stone', parent: 'p', anchor: 'socket', params: { shape: 'round', size: 2.4 }, gem: 'onyx' }] },
  {
    id: 'mp-onyx-lozenge', category: 'pendants', name: 'Onyx lozenge pendant', blurb: 'Diamond-shaped gold plate with a black onyx.', metal: '22k-yellow',
    parts: [
      { key: 'p', type: 'pendantBody', params: PB('lozenge', 28, { thickness: 2 }) },
      { key: 'b', type: 'setting-bezel', parent: 'p', anchor: 'socket', params: { shape: 'emerald', size: 7, ratio: 1, height: 1.2 } },
      { key: 'c', type: 'stone', parent: 'b', anchor: 'stone', params: { shape: 'emerald', size: 7, ratio: 1 }, gem: 'onyx' },
    ],
  },
  {
    id: 'mp-ruby-medallion', category: 'pendants', name: 'Ruby medallion', blurb: 'Heavy gold coin with an oval ruby and diamond ring.', metal: '22k-yellow',
    parts: [
      { key: 'p', type: 'pendantBody', params: PB('medallion', 24, { thickness: 1.7, ring: 10 }) },
      { key: 'b', type: 'setting-bezel', parent: 'p', anchor: 'socket', params: { shape: 'oval', size: 7, ratio: 1.25, height: 1.4 } },
      { key: 'c', type: 'stone', parent: 'b', anchor: 'stone', params: { shape: 'oval', size: 7, ratio: 1.25 }, gem: 'ruby' },
      { key: 'r', type: 'stone', parent: 'p', anchor: 'socket-ring', all: true, params: { shape: 'round', size: 1.8 }, gem: 'diamond' },
    ],
  },
  {
    id: 'mp-two-coin', category: 'pendants', name: 'Two-tier coin pendant', blurb: 'Small coin with a bigger coin hanging below.', metal: '22k-yellow',
    parts: [
      { key: 'p', type: 'pendantBody', params: PB('medallion', 13, { thickness: 1.8, drops: 1 }) },
      { key: 'q', type: 'pendantBody', parent: 'p', anchor: 'drop', params: PB('temple-coin', 22, { thickness: 1.8 }) },
    ],
  },
];

export const EARRING_TEMPLATES: Template[] = [
  // popular
  {
    id: 'er-leaf-jhumka', category: 'earrings', name: 'Leaf-top jhumka', blurb: 'Antique jhumka with a leaf top, ruby centre and pearl rim.', pair: true, metal: '22k-yellow', finish: 'antique',
    parts: [
      { key: 'top', type: 'earStud', params: { shape: 'leaf', size: 13, thickness: 1.5, ring: 4 } },
      { key: 'post', type: 'earPost', parent: 'top', anchor: 'post' },
      { key: 'ts', type: 'stone', parent: 'top', anchor: 'socket', params: { shape: 'cabochon', size: 3 }, gem: 'ruby' },
      { key: 'tr', type: 'stone', parent: 'top', anchor: 'socket-ring', all: true, params: { shape: 'cabochon', size: 1.6 }, gem: 'kemp-green' },
      { key: 'bell', type: 'jhumkaBell', parent: 'top', anchor: 'drop', params: { diameter: 13, height: 10, rim: 12 } },
      { key: 'pr', type: 'dropBead', parent: 'bell', anchor: 'rim', all: true, params: { size: 2.4, mat: 'stone' }, gem: 'pearl' },
    ],
  },
  {
    id: 'er-cz-jhumka', category: 'earrings', name: 'Diamond-top jhumka', blurb: 'Light jhumka under a diamond flower, gold bead rim.', pair: true, metal: '18k-yellow',
    parts: [
      { key: 'top', type: 'earStud', params: { shape: 'floral', size: 10, thickness: 1.3, ring: 6 } },
      { key: 'post', type: 'earPost', parent: 'top', anchor: 'post' },
      { key: 'ts', type: 'stone', parent: 'top', anchor: 'socket', params: { shape: 'round', size: 2.8 }, gem: 'diamond' },
      { key: 'tr', type: 'stone', parent: 'top', anchor: 'socket-ring', all: true, params: { shape: 'round', size: 1.5 }, gem: 'diamond' },
      { key: 'bell', type: 'jhumkaBell', parent: 'top', anchor: 'drop', params: { diameter: 11, height: 9, rim: 10 } },
      { key: 'gb', type: 'dropBead', parent: 'bell', anchor: 'rim', all: true, params: { size: 1.8, mat: 'metal' } },
    ],
  },
  {
    id: 'er-heart-studs', category: 'earrings', name: 'Ruby heart studs', blurb: 'Gold heart studs with a heart-coloured ruby centre.', pair: true, metal: '22k-yellow',
    parts: [
      { key: 'top', type: 'earStud', params: { shape: 'heart', size: 8, thickness: 1.2 } },
      { key: 'post', type: 'earPost', parent: 'top', anchor: 'post' },
      { key: 'b', type: 'setting-bezel', parent: 'top', anchor: 'socket', params: { shape: 'round', size: 3, height: 1 } },
      { key: 'g', type: 'stone', parent: 'b', anchor: 'stone', params: { shape: 'round', size: 3 }, gem: 'ruby' },
    ],
  },
  {
    id: 'er-emerald-drop-hoop', category: 'earrings', name: 'Hoop with emerald drop', blurb: 'Gold bali with one pear emerald hanging in the middle.', pair: true, metal: '22k-yellow',
    parts: [
      { key: 'h', type: 'earHoop', params: { diameter: 18, wire: 1.5 } },
      { key: 'd', type: 'dropBead', parent: 'h', anchor: 'drop', params: { size: 6, mat: 'stone' }, gem: 'emerald' },
    ],
  },
  {
    id: 'er-cz-cluster-studs', category: 'earrings', name: 'Diamond cluster studs', blurb: 'Centre diamond with a ring of eight on a gold flower — looks like one big stone.', pair: true, metal: '18k-yellow',
    parts: [
      { key: 'top', type: 'earStud', params: { shape: 'floral', size: 9, thickness: 1.2, ring: 8 } },
      { key: 'post', type: 'earPost', parent: 'top', anchor: 'post' },
      { key: 'pr', type: 'setting-prong', parent: 'top', anchor: 'socket', params: { shape: 'round', size: 3.2, height: 1.6, prongs: 6 } },
      { key: 'c', type: 'stone', parent: 'pr', anchor: 'stone', params: { shape: 'round', size: 3.2 }, gem: 'diamond' },
      { key: 'r', type: 'stone', parent: 'top', anchor: 'socket-ring', all: true, params: { shape: 'round', size: 1.5 }, gem: 'diamond' },
    ],
  },
  {
    id: 'er-huggie-charm', category: 'earrings', name: 'Huggie with heart charm', blurb: 'Small diamond huggie with a little gold heart hanging.', pair: true, metal: '18k-rose',
    parts: [
      { key: 'h', type: 'earHoop', params: { diameter: 12, wire: 1.8, stations: 5 } },
      { key: 'b', type: 'setting-bezel', parent: 'h', anchor: 'station', all: true, params: { shape: 'round', size: 1.4, height: 0.7 } },
      { key: 'g', type: 'stone', parent: 'b', anchor: 'stone', all: true, params: { shape: 'round', size: 1.4 }, gem: 'diamond' },
      { key: 'c', type: 'pendantArt', parent: 'h', anchor: 'drop', params: { design: 'heart', height: 10, thickness: 0.9 } },
    ],
  },
  // rare
  {
    id: 'er-two-tier-jhumka', category: 'earrings', name: 'Two-tier jhumka', blurb: 'Rare: a small bell hanging under a bigger bell, kemp top.', pair: true, metal: '22k-yellow', finish: 'antique',
    parts: [
      { key: 'top', type: 'earStud', params: { shape: 'floral', size: 11, thickness: 1.5, ring: 6 } },
      { key: 'post', type: 'earPost', parent: 'top', anchor: 'post' },
      { key: 'ts', type: 'stone', parent: 'top', anchor: 'socket', params: { shape: 'cabochon', size: 3 }, gem: 'kemp-red' },
      { key: 'tr', type: 'stone', parent: 'top', anchor: 'socket-ring', all: true, params: { shape: 'cabochon', size: 1.6 }, gem: 'kemp-green' },
      { key: 'bell', type: 'jhumkaBell', parent: 'top', anchor: 'drop', params: { diameter: 10, height: 7.5, rim: 0 } },
      { key: 'bell2', type: 'jhumkaBell', parent: 'bell', anchor: 'drop', params: { diameter: 13, height: 10, rim: 12 } },
      { key: 'pr', type: 'dropBead', parent: 'bell2', anchor: 'rim', all: true, params: { size: 2.4, mat: 'stone' }, gem: 'pearl' },
    ],
  },
  {
    id: 'er-leaf-duster', category: 'earrings', name: 'Long three-tier duster', blurb: 'Rare: hook, diamond teardrop, long leaf and a pearl — reaches toward the shoulder.', pair: true, metal: '18k-yellow',
    parts: [
      { key: 'hook', type: 'fishHook', params: { height: 14 } },
      { key: 't', type: 'pendantBody', parent: 'hook', anchor: 'drop', params: PB('teardrop', 11, { thickness: 1, drops: 1 }) },
      { key: 'tc', type: 'stone', parent: 't', anchor: 'socket', params: { shape: 'round', size: 3 }, gem: 'diamond' },
      { key: 'l', type: 'pendantBody', parent: 't', anchor: 'drop', params: PB('leaf', 22, { thickness: 0.9, ring: 6, drops: 1 }) },
      { key: 'lr', type: 'stone', parent: 'l', anchor: 'socket-ring', all: true, params: { shape: 'round', size: 1.6 }, gem: 'diamond' },
      { key: 'lc', type: 'stone', parent: 'l', anchor: 'socket', params: { shape: 'marquise', size: 3.6, ratio: 2 }, gem: 'emerald' },
      { key: 'ld', type: 'dropBead', parent: 'l', anchor: 'drop', all: true, params: { size: 4.5, mat: 'stone' }, gem: 'pearl' },
    ],
  },
  {
    id: 'er-peacock-stud', category: 'earrings', name: 'Big peacock studs', blurb: 'Rare statement studs: a large peacock with emerald body and pearl drop.', pair: true, metal: '22k-yellow',
    parts: [
      { key: 'top', type: 'earStud', params: { shape: 'peacock', size: 20, thickness: 1.5, ring: 7 } },
      { key: 'post', type: 'earPost', parent: 'top', anchor: 'post' },
      { key: 'ts', type: 'stone', parent: 'top', anchor: 'socket', params: { shape: 'pear', size: 4, ratio: 1.4 }, gem: 'emerald' },
      { key: 'tr', type: 'stone', parent: 'top', anchor: 'socket-ring', all: true, params: { shape: 'cabochon', size: 1.8 }, gem: 'ruby', altGem: 'emerald' },
      { key: 'd', type: 'dropBead', parent: 'top', anchor: 'drop', params: { size: 5, mat: 'stone' }, gem: 'pearl' },
    ],
  },
  {
    id: 'er-sapphire-drop-hook', category: 'earrings', name: 'Sapphire teardrop hooks', blurb: 'Rare: blue sapphire teardrops in a diamond halo on hooks.', pair: true, metal: '18k-white',
    parts: [
      { key: 'hook', type: 'fishHook', params: { height: 14 } },
      { key: 'p', type: 'pendantBody', parent: 'hook', anchor: 'drop', params: PB('teardrop', 16, { thickness: 1.2, ring: 10 }) },
      { key: 'h', type: 'setting-halo', parent: 'p', anchor: 'socket', params: { shape: 'pear', size: 5, ratio: 1.35, height: 1.8 } },
      { key: 'c', type: 'stone', parent: 'h', anchor: 'stone', params: { shape: 'pear', size: 5, ratio: 1.35 }, gem: 'sapphire' },
      { key: 'hs', type: 'stone', parent: 'h', anchor: 'socket-ring', all: true, params: { shape: 'round', size: 1 }, gem: 'diamond' },
    ],
  },
  {
    id: 'er-lozenge-kite', category: 'earrings', name: 'Kite drop earrings', blurb: 'Rare: open lozenge (kite) on a hook with a ruby centre and gold drop.', pair: true, metal: '22k-yellow',
    parts: [
      { key: 'hook', type: 'fishHook', params: { height: 14 } },
      { key: 'p', type: 'pendantBody', parent: 'hook', anchor: 'drop', params: PB('lozenge', 22, { thickness: 1.2, drops: 1 }) },
      { key: 'b', type: 'setting-bezel', parent: 'p', anchor: 'socket', params: { shape: 'round', size: 3.6, height: 1 } },
      { key: 'c', type: 'stone', parent: 'b', anchor: 'stone', params: { shape: 'round', size: 3.6 }, gem: 'ruby' },
      { key: 'd', type: 'dropBead', parent: 'p', anchor: 'drop', all: true, params: { size: 3, mat: 'metal' } },
    ],
  },
  // regular
  { id: 'er-plain-bali', category: 'earrings', name: 'Plain gold bali', blurb: 'Simple round gold hoop for every day.', pair: true, metal: '22k-yellow', parts: [{ key: 'h', type: 'earHoop', params: { diameter: 16, wire: 1.6 } }] },
  {
    id: 'er-gold-ball-stud', category: 'earrings', name: 'Gold ball studs', blurb: 'Round polished gold ball studs.', pair: true, metal: '22k-yellow',
    parts: [
      { key: 'top', type: 'earStud', params: { shape: 'medallion', size: 5, thickness: 1 } },
      { key: 'post', type: 'earPost', parent: 'top', anchor: 'post' },
      { key: 'b', type: 'motif-bead', parent: 'top', anchor: 'socket', params: { size: 5, beadMat: 'metal' } },
    ],
  },
  {
    id: 'er-tablet-stud', category: 'earrings', name: 'Square emerald studs', blurb: 'Square gold studs with an emerald-cut emerald.', pair: true, metal: '22k-yellow',
    parts: [
      { key: 'top', type: 'earStud', params: { shape: 'tablet', size: 7, thickness: 1.2 } },
      { key: 'post', type: 'earPost', parent: 'top', anchor: 'post' },
      { key: 'b', type: 'setting-bezel', parent: 'top', anchor: 'socket', params: { shape: 'emerald', size: 4.4, ratio: 1, height: 1 } },
      { key: 'g', type: 'stone', parent: 'b', anchor: 'stone', params: { shape: 'emerald', size: 4.4, ratio: 1 }, gem: 'emerald' },
    ],
  },
  {
    id: 'er-bar-drop', category: 'earrings', name: 'Bar drop earrings', blurb: 'Thin gold bars hanging from hooks.', pair: true, metal: '18k-yellow',
    parts: [
      { key: 'hook', type: 'fishHook', params: { height: 13 } },
      { key: 'b', type: 'pendantArt', parent: 'hook', anchor: 'drop', params: { design: 'bar', height: 18, thickness: 0.9 } },
    ],
  },
];
export const MEN_EARRING_TEMPLATES: Template[] = [
  {
    id: 'ms-onyx-stud', category: 'earrings', name: 'Onyx stud', blurb: 'Round black onyx in a gold bezel.', pair: true, metal: '22k-yellow',
    parts: [
      { key: 'top', type: 'earStud', params: { shape: 'medallion', size: 6, thickness: 1.2 } },
      { key: 'post', type: 'earPost', parent: 'top', anchor: 'post' },
      { key: 'b', type: 'setting-bezel', parent: 'top', anchor: 'socket', params: { shape: 'round', size: 5, height: 1.2 } },
      { key: 'g', type: 'stone', parent: 'b', anchor: 'stone', params: { shape: 'round', size: 5 }, gem: 'onyx' },
    ],
  },
  { id: 'ms-plain-huggie', category: 'earrings', name: 'Plain gold huggie', blurb: 'Thick small hoop for men.', pair: true, metal: '22k-yellow', parts: [{ key: 'h', type: 'earHoop', params: { diameter: 10, wire: 2.2 } }] },
  {
    id: 'ms-diamond-huggie', category: 'earrings', name: 'Men’s diamond huggie', blurb: 'Small thick hoop with a row of diamonds.', pair: true, metal: '18k-white',
    parts: [
      { key: 'h', type: 'earHoop', params: { diameter: 10, wire: 2.2, stations: 5 } },
      { key: 'b', type: 'setting-bezel', parent: 'h', anchor: 'station', all: true, params: { shape: 'round', size: 1.5, height: 0.7 } },
      { key: 'g', type: 'stone', parent: 'b', anchor: 'stone', all: true, params: { shape: 'round', size: 1.5 }, gem: 'diamond' },
    ],
  },
  {
    id: 'ms-ruby-stud', category: 'earrings', name: 'Ruby stud', blurb: 'Single ruby in four claws.', pair: true, metal: '22k-yellow',
    parts: [
      { key: 'top', type: 'earStud', params: { shape: 'medallion', size: 4, thickness: 1 } },
      { key: 'post', type: 'earPost', parent: 'top', anchor: 'post' },
      { key: 'pr', type: 'setting-prong', parent: 'top', anchor: 'socket', params: { shape: 'round', size: 4.4, height: 2, prongs: 4 } },
      { key: 'g', type: 'stone', parent: 'pr', anchor: 'stone', params: { shape: 'round', size: 4.4 }, gem: 'ruby' },
    ],
  },
];
