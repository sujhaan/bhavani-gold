import { describe, expect, it } from 'vitest';
import { buildDesign, decodeCfg, defaultCfg, encodeCfg, overrideSummary, PIECES, type Overrides } from './designer';
import { estimateWeight, validate } from '../engine/assembly';

describe('simple designer — per-part changes', () => {
  it('every style in every section builds without errors', () => {
    for (const aud of ['women', 'men'] as const) for (const p of PIECES[aud]) for (const style of p.styles) {
      const d = buildDesign({ ...defaultCfg(aud, p.id), style });
      expect(validate(d).filter((i) => i.level === 'error'), style).toEqual([]);
      expect(estimateWeight(d).theoreticalG, style).toBeGreaterThan(0.2);
    }
  }, 120000);
  it('part ids are stable across rebuilds', () => {
    const c = defaultCfg('women', 'earrings');
    expect(buildDesign(c).nodes.map((n) => n.id)).toEqual(buildDesign({ ...c, metal: '18k-rose' }).nodes.map((n) => n.id));
  });
  it('changing one stone part changes only that part', () => {
    const c = { ...defaultCfg('women', 'earrings'), style: 'temple-jhumka' };
    const ov: Overrides = { 'temple-jhumka.ruby': { gem: 'emerald', params: { shape: 'oval', size: 4 } } };
    const d = buildDesign(c, ov);
    const ruby = d.nodes.find((n) => n.id === 'temple-jhumka.ruby')!;
    const petal = d.nodes.find((n) => n.id === 'temple-jhumka.petal')!;
    expect(ruby.material.gem).toBe('emerald');
    expect(ruby.params.shape).toBe('oval');
    expect(petal.material.gem).not.toBe('emerald');
  });
  it('swapping bells for pearl drops and removing a part work, and weight responds', () => {
    const c = { ...defaultCfg('women', 'haram'), style: 'mango-haram' };
    const base = estimateWeight(buildDesign(c)).theoreticalG;
    const d = buildDesign(c, { 'mango-haram.bell': { type: 'dropBead', params: { mat: 'stone' }, gem: 'pearl' }, 'mango-haram.pend': { hidden: true } });
    expect(d.nodes.find((n) => n.id === 'mango-haram.bell')!.type).toBe('dropBead');
    expect(estimateWeight(d).theoreticalG).toBeLessThan(base);
  });
  it('switching an earring to a hook hides the screw back', () => {
    const c = { ...defaultCfg('women', 'earrings'), style: 'temple-jhumka' };
    const d = buildDesign(c, { 'temple-jhumka.top': { type: 'fishHook' } });
    expect(d.nodes.find((n) => n.type === 'earPost')!.visible).toBe(false);
  });
  it('design code keeps every change', () => {
    const c = { ...defaultCfg('men', 'ring'), style: 'men-signet-stone' };
    const ov: Overrides = { 'men-signet-stone.cs': { gem: 'ruby' }, 'men-signet-stone.d': { hidden: true } };
    const back = decodeCfg('Design code: BHV2:' + encodeCfg(c, ov));
    expect(back.cfg).toEqual({ ...c, pendant: 'none', addon: 'none' });
    expect(back.ov).toEqual(ov);
  });
  it('the WhatsApp summary lists the changes in words', () => {
    const c = { ...defaultCfg('women', 'haram'), style: 'mango-haram' };
    const ov: Overrides = { 'mango-haram.kemp': { gem: 'emerald', params: { size: 4 } } };
    const lines = overrideSummary(buildDesign(c, ov), ov);
    expect(lines[0]).toMatch(/Stones on mangoes.*Emerald.*size 4 mm/i);
  });
});

import { estimateWeight as ew2 } from '../engine/assembly';
import { buildDesign as bd2, defaultCfg as dc2, encodeCfg as en2, decodeCfg as de2 } from './designer';
describe('chain pendant', () => {
  it('hangs a pendant on a plain chain and round-trips the choice', () => {
    const base = dc2('women', 'chain');
    const plain = bd2(base, {});
    const withP = bd2({ ...base, pendant: 'temple-coin' }, {});
    const pend = withP.nodes.find((n) => n.type === 'pendantBody');
    expect(pend?.visible).toBe(true);
    expect(ew2(withP).theoreticalG).toBeGreaterThan(ew2(plain).theoreticalG + 0.5);
    expect(de2(en2({ ...base, pendant: 'peacock' })).cfg.pendant).toBe('peacock');
  });
});

describe('modern pendant designs in the studio', () => {
  it('every art pendant style builds, has stones where expected, and weighs a few grams', async () => {
    const { PIECES, buildDesign: bd, defaultCfg: dc } = await import('./designer');
    const { estimateWeight: ew } = await import('../engine/assembly');
    const styles = PIECES.women.find((p) => p.id === 'pendant')!.styles.filter((s) => s.startsWith('art-'));
    expect(styles.length).toBe(9);
    for (const style of styles) {
      const d = bd({ ...dc('women', 'pendant'), style }, {});
      const g = ew(d).theoreticalG;
      console.log(style.padEnd(16), g.toFixed(2), 'g', d.nodes.filter((n) => n.type === 'stone').length, 'stone parts');
      expect(g).toBeGreaterThan(0.5); expect(g).toBeLessThan(12);
    }
    const chain = bd({ ...dc('women', 'chain'), pendant: 'art:butterfly' }, {});
    expect(chain.nodes.some((n) => n.type === 'pendantArt')).toBe(true);
  });
});

describe('new pendant variants (Dec 7)', () => {
  it('every pd- pendant builds with stones, sits first in the list and weighs a pendant-like amount', async () => {
    const { PIECES, buildDesign: bd, defaultCfg: dc } = await import('./designer');
    const { estimateWeight: ew } = await import('../engine/assembly');
    const styles = PIECES.women.find((p) => p.id === 'pendant')!.styles;
    const pd = styles.filter((s) => s.startsWith('pd-'));
    expect(pd.length).toBe(12);
    expect(styles.slice(15, 27).every((s) => s.startsWith('pd-'))).toBe(true);
    for (const style of pd) {
      const d = bd({ ...dc('women', 'pendant'), style }, {});
      const w = ew(d);
      console.log(style.padEnd(24), w.theoreticalG.toFixed(2), 'g', w.stoneCount, 'stones');
      expect(w.stoneCount).toBeGreaterThan(0);
      expect(w.theoreticalG).toBeGreaterThan(0.8); expect(w.theoreticalG).toBeLessThan(25);
    }
  });
});

describe('Dubai and international designs', () => {
  it('every new style builds, is visible and weighs a sensible amount', async () => {
    const { PIECES, buildDesign: bd, defaultCfg: dc } = await import('./designer');
    const { estimateWeight: ew } = await import('../engine/assembly');
    const want: [string, string][] = [['necklace', 'dubai-lira-necklace'], ['necklace', 'dubai-filigree-collar'], ['necklace', 'station-necklace'], ['earrings', 'dubai-chandelier'], ['earrings', 'lira-earrings'], ['earrings', 'evil-eye-earrings'], ['bangle', 'dubai-coin-bangle'], ['bangle', 'dubai-broad-kada'], ['bracelet', 'evil-eye-bracelet'], ['bracelet', 'lira-bracelet']];
    for (const [piece, style] of want) {
      const pc = PIECES.women.find((p) => p.styles.includes(style));
      expect(pc, style).toBeTruthy();
      const d = bd({ ...dc('women', pc!.id), style }, {});
      const g = ew(d).theoreticalG;
      console.log(piece.padEnd(9), style.padEnd(22), g.toFixed(2), 'g', d.nodes.length, 'nodes');
      expect(d.nodes.length).toBeGreaterThan(0);
      expect(g).toBeGreaterThan(1); expect(g).toBeLessThan(120);
    }
  });
});

describe('add-ons and bead designs', () => {
  it('every style builds with every add-on', async () => {
    const { PIECES, ADDONS, CHAIN_PENDANTS, buildDesign: bd, defaultCfg: dc } = await import('./designer');
    const { estimateWeight: ew } = await import('../engine/assembly');
    let n = 0;
    for (const aud of ['women', 'men'] as const) for (const pc of PIECES[aud]) for (const style of pc.styles) {
      const opts = pc.id === 'chain' || pc.id === 'necklace' ? CHAIN_PENDANTS.map((x) => ({ pendant: x.id })) : (ADDONS[pc.id]?.options ?? [{ id: 'none' }]).map((x) => ({ addon: x.id }));
      for (const o of opts) {
        const d = bd({ ...dc(aud, pc.id), style, ...o }, {});
        const g = ew(d).theoreticalG;
        expect(Number.isFinite(g), `${style} ${JSON.stringify(o)}`).toBe(true);
        expect(g, `${style} ${JSON.stringify(o)}`).toBeGreaterThan(0.2);
        n++;
      }
    }
    expect(n).toBeGreaterThan(400);
  }, 30000);
  it('bead styles weigh sensibly', async () => {
    const { PIECES, buildDesign: bd, defaultCfg: dc } = await import('./designer');
    const { estimateWeight: ew } = await import('../engine/assembly');
    const out: string[] = [];
    for (const [aud, style] of [['women', 'gundla-mala'], ['women', 'pearl-mala'], ['women', 'nallapusalu'], ['women', 'bead-hoops'], ['women', 'pearl-drop-studs'], ['women', 'bead-bangle'], ['women', 'bead-bracelet'], ['women', 'bead-ring'], ['men', 'men-bead-bracelet']] as const) {
      const pc = PIECES[aud].find((p) => p.styles.includes(style))!;
      const g = ew(bd({ ...dc(aud, pc.id), style }, {})).theoreticalG;
      out.push(`${style}=${g.toFixed(1)}`);
      expect(g).toBeLessThan(120);
    }
    console.log('BEADW', out.join(' '));
  });
});

describe('day 3 styles', () => {
  const NEW = ['bd-gold-bead-chain', 'bd-bead-bracelet', 'bd-nallapusalu-gold-beads', 'bd-pearl-gold-mala', 'rg-stacking-ring', 'rg-heart-pendant', 'rg-flower-stud', 'rg-stone-bangle',
    'dl-tiny-studs', 'dl-nose-pin', 'dl-toe-ring', 'dl-baby-bangle', 'dl-charm-pendant', 'dl-daily-chain', 'fx-bead-charm-bracelet', 'fx-blackbead-kasu-mango', 'fx-rose-heart-bangle'];
  it('every new style is listed, named, has stones and takes every stone and gold colour', async () => {
    const { PIECES, STYLE_NAMES, STONE_CHOICES, METAL_CHOICES, buildDesign: bd, defaultCfg: dc, styleMetal } = await import('./designer');
    const { placements } = await import('../engine/assembly');
    for (const style of NEW) {
      const pc = PIECES.women.find((p) => p.styles.includes(style));
      expect(pc, style).toBeTruthy();
      expect(STYLE_NAMES[style], style).toBeTruthy();
      if (style.startsWith('rg-') || style === 'fx-rose-heart-bangle') expect(styleMetal(style)).toBe('18k-rose');
      for (const s of STONE_CHOICES) for (const m of METAL_CHOICES) {
        const d = bd({ ...dc('women', pc!.id), style, stone: s.id, metal: m.id }, {});
        const pl = placements(d);
        const stones = d.nodes.filter((n) => n.type === 'stone' && n.visible && (pl.get(n.id)?.length ?? 0) > 0);
        if (s.id === 'none') expect(stones.length, style).toBe(0);
        else expect(stones.length, `${style} ${s.id}`).toBeGreaterThan(0);
      }
    }
  });
});

describe('18 Dec design drop', () => {
  // [section, id prefix, min g, max g] — weights at the section's default size
  const SECTIONS: [string, string, number, number][] = [['haram', 'hm-', 12, 130], ['necklace', 'nk-', 2, 70], ['bangle', 'bg-', 4, 60], ['bracelet', 'br-', 2, 35], ['chain', 'ch-', 3, 45], ['ring', 'rg-', 1.5, 16], ['pendant', 'pn-', 0.5, 14], ['earrings', 'er-', 0.3, 20]];
  for (const [piece, prefix, lo, hi] of SECTIONS) {
    it(`${piece}: 15 new designs (6 popular, 5 rare, 4 regular) first in the list, all build with sensible weight`, async () => {
      const { PIECES: P, buildDesign: bd, defaultCfg: dc, styleStone: ss, styleSize: sz, STYLE_NAMES: SN } = await import('./designer');
      const { estimateWeight: ew } = await import('../engine/assembly');
      const styles = P.women.find((p) => p.id === piece)!.styles;
      const fresh = styles.slice(0, 15);
      expect(fresh.every((s) => s.startsWith(prefix) && s !== 'rg-stacking-ring')).toBe(true);
      expect(new Set(fresh).size).toBe(15);
      for (const style of fresh) {
        expect(SN[style], style).toBeTruthy();
        const d = bd({ ...dc('women', piece as never), style, stone: ss(style), size: sz(piece as never, 'women', style) });
        const w = ew(d);
        console.log(piece, style.padEnd(26), w.theoreticalG.toFixed(1), 'g', w.stoneCount, 'stones');
        expect(w.theoreticalG, style).toBeGreaterThan(lo);
        expect(w.theoreticalG, style).toBeLessThan(hi);
      }
    }, 60000);
  }
});

describe('styles open at their own length', () => {
  it('a choker opens at the shortest length, a long haram long', async () => {
    const { styleSize, sizeOptions } = await import('./designer');
    expect(sizeOptions('necklace', 'women').values[styleSize('necklace', 'women', 'nk-temple-kemp-choker')]).toBe(16);
    expect(sizeOptions('haram', 'women').values[styleSize('haram', 'women', 'hm-chandra-haar')]).toBe(26);
  });
});

describe('18 Dec design drop — men', () => {
  it('men get new kadas, bracelets, chains and rings first in their lists', async () => {
    const { PIECES: P, buildDesign: bd, defaultCfg: dc, styleStone: ss } = await import('./designer');
    const { estimateWeight: ew } = await import('../engine/assembly');
    for (const [piece, prefix, lo, hi, n] of [['bangle', 'mk-', 15, 110, 4], ['bracelet', 'mb-', 6, 70, 4], ['chain', 'mc-', 10, 120, 5], ['ring', 'mr-', 4, 30, 4], ['pendant', 'mp-', 2, 30, 4], ['earrings', 'ms-', 0.3, 8, 4]] as const) {
      const styles = P.men.find((p) => p.id === piece)!.styles;
      const fresh = styles.filter((s) => s.startsWith(prefix));
      expect(fresh.length).toBe(n);
      expect(styles.slice(0, n)).toEqual(fresh);
      for (const style of fresh) {
        const w = ew(bd({ ...dc('men', piece), style, stone: ss(style) }));
        console.log('men', piece, style.padEnd(20), w.theoreticalG.toFixed(1), 'g', w.stoneCount);
        expect(w.theoreticalG, style).toBeGreaterThan(lo); expect(w.theoreticalG, style).toBeLessThan(hi);
      }
    }
  }, 60000);
});
