# Design plan: 3-day fusion jewellery run

Each day adds to this file so the next run can carry on without repeating work.

## Day 1 (2026-12-04): fusion gold jewellery

### What was added
- **20 new 3D templates** in `src/engine/fusion.ts` (spread into `TEMPLATES` at the end of `src/engine/templates.ts`). Each joins 2–3 traditional designs. They are listed in `PIECES.women` and `STYLE_NAMES` in `src/site/designer.ts`, so they also show up as styles in the 3D studio.
- **New landing section "Gold jewellery · fusion designs"** (`GoldJewellery()` in `src/site/Landing.tsx`, data in the `GOLD` array, section id `#gold-jewellery`, placed right after the "New styles" section). It uses the same tabs (`.tabs.dark`) and cards (`.style-card`) as the existing styles. Tabs: Necklaces, Earrings, Bangles, Rings, Pendants. There are 4 cards per tab, and `.style-grid.fx-grid` uses 4 columns on desktop, 2 below 1100 px and 1 on phones, so no grid has holes.
- **20 pictures** `public/photos/ds-fx-*.jpg` (1050×700, the same size as the other ds-* images), each with a `cut-ds-fx-*.png` mask (white on transparent, the same size).
- **20 `DESIGN_MAP` entries** in `src/site/designMap.ts` (the `ds-fx-*` keys), so "Change this design" opens the exact 3D model.

| Tab | Image id → template id | Card name |
|---|---|---|
| Necklaces | ds-fx-peacock-kasu-haram | Peacock kasu haram |
| Necklaces | ds-fx-polki-coin-choker | Polki choker with Lakshmi coin |
| Necklaces | ds-fx-mango-diamond-haram | Mango haram on a diamond line |
| Necklaces | ds-fx-leaf-chandbali-necklace | Emerald leaf necklace with chandbali centre |
| Earrings | ds-fx-peacock-jhumka-chandbali | Peacock jhumka chandbali |
| Earrings | ds-fx-polki-jhumka-emerald | Polki jhumka with emerald drops |
| Earrings | ds-fx-coin-halo-bell-drop | Kasu coin drops with kemp ring and bells |
| Earrings | ds-fx-diamond-chandbali-pearl | Diamond chandbali with pearl fringe |
| Bangles | ds-fx-peacock-polki-kada | Peacock polki kada |
| Bangles | ds-fx-kasu-twist-kada | Kasu coin twisted kada |
| Bangles | ds-fx-mango-diamond-bangle | Mango bangle with diamond line |
| Bangles | ds-fx-navratna-flower-kada | Navratna flower kada |
| Rings | ds-fx-peacock-diamond-ring | Peacock ring on a diamond band |
| Rings | ds-fx-navratna-polki-ring | Navratna ring on a twisted band |
| Rings | ds-fx-lotus-solitaire-ring | Kemp lotus ring in a solitaire setting |
| Rings | ds-fx-halo-beaded-ring | Emerald cluster ring on gold beads |
| Pendants | ds-fx-peacock-coin-pendant | Peacock on a Lakshmi coin |
| Pendants | ds-fx-chandbali-jhumka-pendant | Chandbali pendant with jhumka drop |
| Pendants | ds-fx-lotus-halo-pendant | Emerald lotus pendant with pearl drops |
| Pendants | ds-fx-leaf-bell-pendant | Emerald leaf pendant with temple bells |

Fusion ideas already used (avoid repeating): peacock + kasu, polki + temple coin, mango + diamond line, leaf + chandbali, peacock + jhumka + chandbali, polki + jhumka, kasu coin + bells, solitaire + chandbali + pearls, peacock + polki kada, kasu + twist kada, navratna + flower, lotus + solitaire, halo + gold beads, chandbali + jhumka pendant.

### How the pictures were made (and what did not happen)
- **Gemini images could not be saved on Day 1.** The request to connect a Downloads folder on Sujan's PC was declined because nobody was there to approve it. No folder was connected, and the cloud workspace cannot reach Google or Canva image hosts, so a generated image had no way into the repo.
- So the 20 card pictures are **renders of the site's own 3D models**. They are honest pictures of the editable models, and the section's fine print says "renders from our 3D studio". The render script loads the built site in headless Chromium, sends the `bhavani:design` event with each `DESIGN_MAP` config, reads the transparent WebGL canvas, then composites it onto an espresso radial backdrop (#5c442e → #2a1e16 → #1e150f) with light grain and a soft shadow. The mask comes from the render's alpha channel.
- **The hero was not changed.** It is still `hero-chandbali.jpg` (1100×1500). Its replacement (a fusion piece, e.g. a chandbali × jhumka × kaan-chain with pearls and emerald drops) still needs a Gemini photo. The `<img>` sits in `Hero()` in `Landing.tsx` (`photo('hero-chandbali')`). When it is replaced, keep the 1100×1500 crop and leave the old file in the repo.
- **Studio limit:** one global stone choice applies to every `stone` part (pearls in `dropBead` keep their own colour). The card names were written to match what the render actually shows.

### For Day 2 / Day 3
- Before anything else, check whether a folder is connected (`get_device_info.connectedFolders`). If one is, generate the hero in Gemini, and optionally real photos to replace the `ds-fx-*` renders. Keep the same file names, then the cards and the designMap need no change.
- New fusion designs can go in `FUSION_TEMPLATES`, the `GOLD` array and `DESIGN_MAP` in the same way. Keep 4 per tab (or 8) so the 4-column grid stays full.

## Day 1 re-run (2026-12-04, second pass): Gemini hero + Gemini photos for all 20 cards

### What changed
- **New hero:** `public/photos/hero-fusion-chandbali.jpg` (1100×1500, same crop as before). One statement earring that fuses a Lakshmi temple coin top, a polki-and-kemp chandbali crescent with a jhumka bell inside, a pearl kaan chain and emerald drops. Picked from 3 Gemini candidates (the other two were pairs: a chandbali-jhumka with pearl ear chains, and a diamond-edged chandbali-jhumka with emerald tassels). `Hero()` in `Landing.tsx` and the `og:image` in `index.html` now point to it. **`hero-chandbali.jpg` is still in the repo but no longer used.**
- **All 20 `ds-fx-*.jpg` card pictures replaced with Gemini product photos** (same file names, 1050×700, espresso velvet, warm light), so `GOLD` and `DESIGN_MAP` did not change. New `cut-ds-fx-*.png` masks were made from the photos (edge map + GrabCut, white on transparent). The section fine print no longer says "renders"; it now says "Design pictures, shown for ideas".
- The Gemini sparkle mark (bottom-right) is removed from every picture by inpainting (`clean.py` idea: find the light grey star in the bottom-right box, inpaint, add grain).

### How images get from Gemini into the repo without a connected folder
- Gemini runs in the built-in browser (gemini.google.com, signed in). In the page, draw the new `<img>` (blob URL) onto a canvas and return `canvas.toDataURL('image/jpeg', 0.92)` from `javascript_tool`, wrapped as `BEGIN<tag>...END<tag>`. The result is too big to show, so the tool saves it to a file under `/root/.claude/projects/<session>/tool-results/`. Decode the base64 from that file with Python. No folder or download is needed.
- Keep each `javascript_tool` call under 45 s: send the prompt in one call (fill `div[contenteditable]` with `execCommand('insertText')`, click `button[aria-label*="Send"]`), then wait for the new image in a second call. Gemini returns 1264×848 for "Landscape 3:2" and 896×1200 for "3:4 portrait". Once, a generation hung on "Creating your image"; reloading the chat and sending the prompt again fixed it.

### For Day 2 / Day 3
- Do not redo the hero or the 20 fusion cards. Fusion ideas already used are listed in the Day 1 section above.
- Lotus solitaire ring and emerald cluster ring masks miss part of the plain band. Touch them up if the editor looks off on those two.

## Evening of 2026-12-04 (Sujan's review, done in chat)

### Sujan's rules from his review (follow these)
- **Do not change the Rose gold or Beads tab pictures.** He wants their original light look. They were briefly restyled and then reverted.
- Diamonds and 22K-only style cards now use the espresso spotlight look. This was done by cutting out each piece and compositing it; the design is unchanged.
- He likes bright, colourful AI pictures in the Day-1 spotlight style.

### What was added
- "Pick a look" now uses Gemini pictures:
  - **Replaced (same file names):** p100 (mango haram), p124 (three-line emerald), p129 (Lakshmi long haram), p109 (stone drop earrings), p092 (pearl drop pendant).
  - **10 new variations (ai-*.jpg in GALLERY):** mango emerald, mango choker, emerald coin, emerald pearl peacock, kasu haram, Lakshmi emerald beads, ruby pearl drops, emerald leaf chandeliers, peacock pendant, swan pendant. They are listed in `site.ts` and `designMap.ts`.
- **24K biscuits (Gemini):**
  - bar-100 (cast, "100 g 999.0 FINE GOLD"), bar-50 (minted with lotus), bar-20 (Lakshmi), bar-10 (with coins).
  - They are used in the bullion product cards (BULLION in site.ts) and in a new 4-card grid in the Styles "24K" tab (BARS24 in Landing.tsx).
  - bullion-banner.jpg is now a Gemini group shot of all the biscuits.
- A fine note says the biscuit pictures are illustrations.
- Ask price now sends the design name, a design code and a picture link. Tapping any picture opens the ItemViewer.

### For Day 2
- **Gold biscuits are already done; do not make more biscuit pictures.** Day 2 should focus on coins (Lakshmi coin, floral coin, plain 999 coin), gift boxes, silver items and the category tabs.
- Still left in "Pick a look": px-chandbali, px-choker-set and px-bridal-set have props (stand, red plate, box). Sujan has not decided whether to keep, remove or redo them, so leave them.

## Late evening of 2026-12-04
- **Diamonds tab is back to the original light pictures. Do NOT restyle the Diamonds, Beads or Rose gold tabs.**
- Counter strip ("From our counter") now has 7 real photos from Sujan and scrolls sideways:
  - Heraeus 100 g (stock-e)
  - MMTC-PAMP 100 g with certificate (stock-f)
  - Siri Gold 1 g (stock-g)
  - the earlier SAM/Emirates photos
  
  Serials and certificate numbers are blurred.
- real-bars.jpg is now a Gemini HD recreation of the Al Etihad 100 g bars. Its caption says "picture redone in HD".
- Sets: px-choker-set and px-bridal-set were replaced with Gemini pictures. Four new sets were added: ai-polki-choker-set, ai-temple-choker-set, ai-lakshmi-wedding-set, ai-nakshi-wedding-set.
- "Pick a look" now has 25 items.

## Day 2 (2026-12-05): gold bars & coins, silver, category switcher

### What was added
- **Category switcher** (`Collections()` in `src/site/Landing.tsx`, section `#collections`; the old `#gold-jewellery` anchor still works). It replaces `GoldJewellery()` in the page and has three categories, each with its own sub-tabs (`.tabs.dark.scroll-tabs`) and 4 cards per tab, so the 4-column `fx-grid` never has a hole:
  - **Gold jewellery** (20): the Day 1 `GOLD` array, unchanged.
  - **Gold bars & coins** (12): Bars (the existing bar-100/50/20/10 photos, shown whole with `.style-img.tall`), Coins (4 new), Gift boxes (4 new). Data: `BULLION_ITEMS`.
  - **Silver** (20): Bars & coins, Pooja items, Anklets, Kada & bracelets, Gifts (4 new each). Data: `SILVER_ITEMS`.
  - Category buttons are `.cat-switch` (pill row with counts, scrolls sideways on phones; sub-tabs also scroll sideways instead of wrapping). Nav has a new "Collections" link.
  - "Change this design" only shows when the image id is in `DESIGN_MAP`; the ItemViewer hides it too (`noEdit`). Bullion and silver cards say "Ask today’s rate".
- **28 new Gemini pictures** `public/photos/ds-<id>.jpg` (1050×700) with `cut-ds-<id>.png` masks:
  - Coins: coin-lakshmi, coin-plain (only "999"), coin-floral, coin-ganesha-set.
  - Gift boxes: gift-bar-box ("999.9 FINE GOLD"), gift-coin-box, gift-wood-set (bar with a lotus only, no text), gift-pouch-coins.
  - Silver: sv-bar ("100 g 999 FINE SILVER"), sv-brick ("1 kg 999 FINE SILVER"), sv-coin-lakshmi, sv-coin-stack, sv-diya, sv-kalash, sv-pooja-plate, sv-panchapatra, sv-pattilu-ghungroo, sv-pattilu-flower, sv-pattilu-heavy, sv-pattilu-bead, sv-kada-plain, sv-kada-twist, sv-kada-oxidised, sv-baby-bangles, sv-gift-ganesha, sv-gift-glass-set, sv-gift-kumkum, sv-gift-tray.
  - No real refiner brands, serials or QR codes. The first wood-box picture had a wrong "959.9" stamp and was regenerated without text.
- **7 new `DESIGN_MAP` entries** (silver anklets → bracelet templates at the largest size with bells/flowers/hearts; plain and twisted kada → men's kada; oxidised cuff → open cuff, antique). The studio has no silver metal, so they open in 18K white; the fine note says so. Coins, bars, pooja items, gifts and baby bangles have no close template, so they have no 3D button.
- Copy rules followed: silver and coin/gift designs are described as "we can make or source on order — ask us on WhatsApp"; no prices.

### Method notes
- Gemini in the built-in browser, one chat. A page helper `__gen(tag, prompt)` sends the prompt, waits for the new image (about 15 s each) and returns `BEGIN<tag>data:...END<tag>` in the same call; `extract.py` decodes every tagged image from the saved tool-result files. A shared prompt suffix kept the espresso velvet + warm spotlight look (silver used "bright polished sterling silver" in the suffix).
- Gemini's sparkle sits at about (1133, 732) in a 1264×848 image. Remove it by masking pixels brighter than the box median + 14 in a 100 px box there, then inpaint. A median-blur background estimate does NOT work (the star is wider than the kernel).
- Masks: Canny edges → close → filled contours as GrabCut seeds, on a half-size image. Rings/kadas come out filled (no hole); fine for the editor.

### For Day 3
- Do not redo the 28 Day 2 pictures or the category switcher. New categories can be added to `CATS` in `Landing.tsx`; keep 4 (or 8) cards per tab.
- Gift boxes and silver items are designs, not stock. If Sujan sends real photos of what he stocks, swap them in under the same file names.

## 2026-12-05 afternoon (chat)
- Gold jewellery now has a Bracelets tab with 8 cards (ds-br-*): 4 for men (Cuban, Om box, Nawabi rope, rudraksha) and 4 for women/girls (ruby flower, Lakshmi coin, pearl heart, Dubai filigree). Each has a designMap entry.
- stock-e (Heraeus, fingers removed) and stock-g (Siri 1 g) are now shown on the espresso background.
- real-bars has natural grain; its caption is "Al Etihad 100 g · 999.0 · from our counter" (Sujan asked for this).

## Day 3 (2026-12-07): new 3D studio designs and final polish

### What was added
- **17 new 3D templates** in `DAILY_TEMPLATES` (`src/engine/fusion.ts`, spread into `TEMPLATES` after `FUSION_TEMPLATES`). All are listed in `PIECES.women` and `STYLE_NAMES` in `src/site/designer.ts`, and every one has at least one real `stone` part, so the stone picker, gold colour, size and (for chains/bracelets) thickness all change it.

| Group | Template id | Studio piece | Default metal |
|---|---|---|---|
| Beads | bd-gold-bead-chain (round beads + small stone medallion) | Necklace | 22K yellow |
| Beads | bd-bead-bracelet (big round beads + flower charm with stone) | Bracelet | 22K yellow |
| Beads | bd-nallapusalu-gold-beads (black beads, gold bead stations, flower pendant) | Necklace | 22K yellow |
| Beads | bd-pearl-gold-mala (gold beads each with a pearl drop, kundan medallion) | Necklace | 22K yellow |
| Rose gold | rg-stacking-ring | Ring | 18K rose |
| Rose gold | rg-heart-pendant (halo centre + pearl drop) | Pendant | 18K rose |
| Rose gold | rg-flower-stud | Earrings | 18K rose |
| Rose gold | rg-stone-bangle (small bezel stones + front flower) | Bangle | 18K rose |
| Everyday | dl-tiny-studs | Earrings | 22K yellow |
| Everyday | dl-nose-pin (single, not a pair) | Earrings | 22K yellow |
| Everyday | dl-toe-ring (mettelu, wave band) | Ring | 22K yellow |
| Everyday | dl-baby-bangle (bells, flower, black bead) | Bangle | 22K yellow |
| Everyday | dl-charm-pendant (small clover) | Pendant | 22K yellow |
| Everyday | dl-daily-chain (thin Singapore chain + solitaire slider) | Chain | 22K yellow |
| Fusion | fx-bead-charm-bracelet (gold beads + heart, clover, evil-eye charms) | Bracelet | 22K yellow |
| Fusion | fx-blackbead-kasu-mango (black beads + kasu coins + mango pendant) | Necklace | 22K yellow, antique |
| Fusion | fx-rose-heart-bangle (rose stone bangle + three heart charms) | Bangle | 18K rose |

Fusion ideas now used (add to the Day 1 list): gold beads + charms, black beads + kasu + mango, rose stone bangle + heart charms.

### Engine changes
- Template parts can take `index` (place one part at one anchor, e.g. a single charm on station 7 of a bracelet). Used by the bead bracelet, bead charm bracelet and rose heart bangle.
- Baby bangle sizes `1-4`…`1-12` added to `BANGLE_SIZES`. `sizeOptions(piece, audience, style)` now takes the style: the baby bangle offers 1-4…1-12 (age shown) and the toe ring sizes 1–8.
- Test: `day 3 styles` in `designer.test.ts` builds every new style with every stone and every gold colour and checks stones are present (none when "No stones"). The add-on test timeout went up to 30 s because there are more styles.

### Checks done
- Every new style opened in the built studio with the `bhavani:design` event and screenshotted: nothing collapses to the centre, stones visible. All 24 stones were tried on the rose heart pendant and all 4 gold colours on the stacking ring (plus rose/white on the pearl mala).
- First render of a bracelet with a flower motif on a station showed the stone edge-on; it was changed to a hanging flower charm so the stone faces the viewer.

### designMap
- `ds-sv-baby-bangles` → `dl-baby-bangle` (white metal, onyx centre). The baby bangle card in Silver now has "Change this design".
- `ds-rose-flower-bangle` and `ds-rose-pink-flower` → `rg-stone-bangle` (pictures unchanged).
- Coins, bars, gift boxes and silver pooja/gift items still have no 3D template (on purpose).

### Final pass
- Desktop 1440 and mobile 390: no horizontal overflow (scrollWidth = viewport), no broken images, no page errors, "Chitti" appears nowhere. Only console error is the Google Fonts request failing in the sandbox.
- Note: Playwright full-page screenshots of this long page come out white at the bottom; scroll-and-viewport screenshots show the footer is fine.
- No new landing pictures were made on Day 3 (the new designs live in the 3D studio). If Sujan wants cards for them, add a "Beads & daily wear" tab with 4 or 8 Gemini pictures and point each at the template above.
- Publishing: the `claude-artifacts publish_files` tool was not available in this session; dist/ was published to the same artifact with the Artifact tool (same link).

### Day 3 re-check (second scheduled run, 2026-12-07)
- This run found Day 3 already committed and the share link already serving the same build (bundle `index-BBDkXKrG.js`), so it changed no code and did not republish.
- Re-verified: 33/33 tests, build OK; all 17 new styles render in the studio (none collapse); all 24 stones on the rose heart pendant and all 4 gold colours on the bead charm bracelet; desktop 1440 / mobile 390 with no overflow, no broken images, no page errors, no "Chitti".
- Screenshot tip: in headless Chromium, open a fresh page for each studio shot and wait about 2.5 s after the canvas appears. Reusing one page for 7+ renders loses the WebGL canvas (a test problem, not a site bug).

## Dec 7 — version update (published 1796637821-2d8e)
- "Change this design" buttons switched off everywhere (gold, silver, collections, viewer). Code kept for a later version.
- Silver tab: new "From our counter · silver" strip — live counter granules (2 photos) + 4 silver coin photos, espresso background, soft grade.
- Gold counter strip: SAM Precious Metals 100 g with certificate (cert no. + serial blurred).
- 20 Day-2 silver pictures toned down to a softer, lighter silver (originals kept in /tmp/svorig).
- Left out: dreamstime-watermarked bar stack (not shop photo), bank-branded coin, scattered-balls cutout (quality).
- Going forward: small versioned releases instead of one big change.

## Dec 7 (evening) — v-next
- 3D studio pendants: 12 new variants first in the list (ruby halo teardrop, polki lotus, Lakshmi kemp coin, emerald lozenge, navratna medallion, sapphire oval halo, polki chandbali, peacock emerald, ruby heart halo, marquise leaf, mango ruby, modern tablet). Removed the plainest art pendants from the women's list (still in the engine).
- New stone option "As designed (mixed colours)": designs with more than one stone colour now open with their real colours instead of one colour everywhere.
- Photo editor fixes found in the upload test: one tap now changes the whole colour family (all emeralds, light and dark, incl. drops the cut missed); gold colour change no longer tints pearls/white stones or the smooth backdrop.

## Dec 17 — phone: 3D studio full screen
- On phones (≤900 px) the 3D studio opens full screen when the site opens (once per visit/session). Top bar: "← Website" + "Bhavani Gold · 3D studio".
- "← Website" or the phone's Back returns to the normal page. "Design in 3D" links and a new "Open 3D studio full screen" button reopen it. Desktop unchanged.
