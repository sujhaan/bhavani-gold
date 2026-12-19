# AI pictures for Collections, 19 Dec 2026 (Sujan's request, 18 Dec 23:12 IST)

**Ask (from Sujan):** tomorrow, 8 AM to 11 PM, every 2 hours, add new designs the same way as the Day 1–3 work (4–7 Dec).
- Make each picture with AI (Gemini), edit it, and put it on the page in the same photographic style: espresso velvet background with a warm spotlight, bright and colourful.
- Use only new designs, never old ones.
- No design may look like another, whether already on the page or added today.
- Every picture must look good and fit the page exactly.

## His answers (18 Dec)
- **Count:** 5 new designs per section, 50 in total.
- **Fancy jewellery:** light modern gold, meaning lightweight trendy 18K/22K pieces such as party wear, CZ, rose gold and office wear.
- **Anklets:** both gold and silver. Add 3 to a new Gold → Anklets tab and 2 to the existing Silver → Anklets tab.
- **Laptop:** Gemini runs in the built-in browser on his laptop. If the laptop is off or asleep, try Canva instead.
  - The Canva fallback only works if Sujan allows `*.canva.com` (export-download.canva.com, media.canva.com) under claude.ai Settings → Capabilities. On 18 Dec these hosts were blocked (403).
  - If Canva is still blocked and the laptop is offline, don't make anything up. Write down which sections are pending and do them in the next run.
- A tab with 9 cards leaves 1 card alone on its last row. He accepted this.

## Sections and runs (IST, 19 Dec)
| Run | Time | Sections | Where on the page |
|---|---|---|---|
| 1 | 08:00 | Necklaces 5 + Earrings 5 | Gold → Necklaces, Earrings |
| 2 | 10:00 | Bangles 5 + Bracelets 5 | Gold → Bangles, Bracelets |
| 3 | 12:00 | Rings (women) 5 + Pendants 5 | Gold → Rings, Pendants |
| 4 | 14:00 | Men's rings 5 + Vaddanam 5 | New Gold tabs "Men's rings" and "Vaddanam" |
| 5 | 16:00 | Anklets 5 (3 gold, 2 silver) + Fancy 5 | New Gold tabs "Anklets" and "Light & modern", plus Silver → Anklets |
| 6 | 18:00 | Catch-up | Redo any picture that failed or looks weak; link pictures to 3D studio styles where one truly matches |
| 7 | 20:00 | Catch-up and polish | Masks, phone layout, viewer, Ask-price text |
| 8 | 22:00 | Final check | Publish, then send the day summary with contact sheets and a push notification |

Runs 6–8 also finish anything that an earlier run could not do, for example because the laptop was asleep.

## Design ideas (research the market first; swap any idea that is already on the page)
- **Necklaces:** Kundan-polki layered necklace, Ruby-emerald Lakshmi kasu choker, Pearl-and-gold bead guttapusalu short, Diamond (CZ) floral collar, Antique nakshi peacock necklace.
- **Earrings:** Ear-chain jhumka (with mattalu), Polki chandbali with pearl hangings, Kemp peacock stud with drops, Diamond floral cluster drops, Nakshi bali with ghungroo.
- **Bangles:** Kemp temple kadiyam pair, Polki-ruby broad kada, Diamond (CZ) bangle set of 4, Nakshi gajjelu bangles, Emerald-and-pearl screw kada.
- **Bracelets:** Polki flower link bracelet, Rose-gold CZ tennis bracelet, Kada-style ladies bracelet with Lakshmi coin, Pearl-and-ruby string bracelet, Men's Nawabi rope kada.
- **Rings (women):** Polki cocktail ring, Kemp Lakshmi ring, Ruby-emerald peacock ring, Diamond (CZ) cluster flower ring, Vanki-style adjustable ring.
- **Pendants:** Polki Lakshmi pendant with pearl drops, Ruby-emerald mango pendant, Diamond (CZ) Om pendant, Kemp Ganesha-style temple pendant (no deity face close-up), Navratna round pendant.
- **Men's rings:** Navratna square ring, Onyx signet with gold border, Ruby-diamond men's band, Nakshi engraved heavy ring, Sapphire (neelam) ring with diamond sides.
- **Vaddanam (waist belts):** Lakshmi kasu vaddanam, Kemp temple vaddanam, Polki-emerald vaddanam, Light nakshi vaddanam, Peacock motif vaddanam with pearl fringe.
- **Anklets:**
  - Gold: Pearl-drop gold anklet, Ghungroo gold anklet, Light flower-link gold anklet.
  - Silver: Broad nakshi pattilu (bridal), Kids' bell pattilu. Skip either one if Silver → Anklets already has it.
- **Light & modern (fancy):** Rose-gold butterfly CZ set, 18K office-wear geometric pendant set, Evil-eye charm bracelet, Infinity CZ ring stack, Light leaf ear-cuff style earring.

## How (same as Day 1–2; see docs/design-plan.md, "How images get from Gemini into the repo")
1. Open Gemini (gemini.google.com, signed in) in the built-in browser.
   - Send each prompt in its own call, then wait for the image.
   - Get the image out as `canvas.toDataURL('image/jpeg',0.92)` wrapped in `BEGIN<tag>…END<tag>`, and decode it from the saved tool-result file.
2. Prompt suffix (keep the look): "luxury product photograph, single piece of Indian 22K gold jewellery, rich espresso-brown velvet background, warm golden spotlight from above, soft shadow, sharp macro detail, bright saturated gemstones, no people, no hands, no text, no logos, landscape 3:2".
   - Silver pictures use "bright polished sterling silver" in the suffix instead.
3. Remove the Gemini sparkle (bottom-right) by inpainting, then crop or resize to **1050×700** and save as `public/photos/ds-<id>.jpg`. Make the `cut-ds-<id>.png` mask with an edge map plus GrabCut.
4. Add each item to `GOLD` or `SILVER_ITEMS` in `src/site/Landing.tsx` with these fields:
   - tab, img, name, karat, note
   - The note is one plain sentence. No prices, no promises.
5. New tabs go in `CATS` (gold tabs). Check that the tab row scrolls on phones.
6. Look at every picture before using it.
   - Regenerate if any of these show: wrong anatomy (no people anyway), melted shapes, text or brand marks, a design that duplicates another, or a dull or dark picture.
   - Two attempts at most; after that pick another idea.
7. Run vitest and the build. Check desktop and a 390 px phone (new tab, cards, viewer). Commit and push.
   - Publish to artifact 1ba82a32-ff06-43bc-9c38-b60ebf672ae3: get_artifact for base_version, shared_live public, artifact_title, mode patch. Include the new photos plus the changed dist files.
8. Send Sujan a short update with a contact sheet of the run's pictures (SendUserFile), then a push notification.

## Standing rules
- **Never:**
  - Chitti Gold
  - People or faces
  - Real refiner brands
  - Pinterest or other shops' photos
  - Prices or investment promises
  - Higgsfield
- Don't change the Rose gold, Beads or Diamonds tab pictures, the Day 1–2 pictures, or the hero.
- Release in small versions, which here means one publish per run.

## Run 1 (08:00 IST): NOT DONE, still pending
- Neither Gemini nor Canva could be used:
  - The laptop's built-in browser and Chrome were both offline (the laptop is asleep or off, or the desktop app is closed).
  - The Canva download hosts are still blocked (403). Sujan hasn't added canva.com under Settings → Capabilities.
- Nothing was made up. **Necklaces 5 and Earrings 5 move to the next run that can reach the laptop.**
- The prompts are ready. They were checked against the names already on the page: peacock kasu haram, polki choker with Lakshmi coin, mango haram, emerald leaf necklace, layered pearl, pearl choker, bridal diamond choker, leaf choker; peacock jhumka chandbali, polki jhumka, kasu coin drops, diamond chandbali with pearl fringe, diamond jhumkas.
  - Necklaces:
    - nk19-kundan-layered: two-layer kundan-polki necklace with ruby drops
    - nk19-guttapusalu: short guttapusalu necklace, pearl clusters on nakshi gold
    - nk19-bottu-mala: bottu mala, round gold discs each with a ruby centre and an emerald rim
    - nk19-navratna-flower: navratna flower necklace, nine-stone flowers linked in gold
    - nk19-hamsa: antique hamsa (swan) necklace with kemp and pearl drops
  - Earrings:
    - er19-mattalu-jhumka: kemp jhumka with pearl ear chain (mattalu)
    - er19-kemp-mango-stud: kemp flower stud with a gold mango drop
    - er19-diamond-cluster-drop: long diamond floral cluster drops
    - er19-nakshi-bali: nakshi bali hoops with ghungroo
    - er19-polki-latkan: polki-ruby long tassel (latkan) earrings

## Run 2 (10:00 IST): NOT DONE, still pending
- Blocked again: the built-in browser tools are missing, the Chrome extension isn't connected, and the Canva hosts still return 403.
- Pending so far:
  - Necklaces 5 and Earrings 5 (prompts in Run 1)
  - Bangles 5 and Bracelets 5 (prompts below)
- The prompts below were checked against the page's existing names:
  - Bangles: diamond bangles, kasu coin twisted kada, mango bangle, navratna flower kada, peacock polki kada, pearl bangles and vines, pink blossom and vine, single flower, baby bangles
  - Bracelets: diamond tennis, Dubai filigree, flower and pearl, Lakshmi coin temple, pearl and gold bead, ruby flower link, woven pearl, men's Cuban, Nawabi rope, Om box, rudraksha
  - Bangles:
    - bg19-kemp-kadiyam: kemp temple kadiyam pair with gold bead rim
    - bg19-polki-ruby-broad: broad polki and ruby openable kada
    - bg19-cz-set4: set of 4 thin CZ-studded bangles
    - bg19-nakshi-gajjelu: antique nakshi gajjelu bangles with tiny bells
    - bg19-emerald-screw: emerald and pearl screw kada
  - Bracelets:
    - br19-polki-flower: polki flower link bracelet
    - br19-rose-cz-tennis: rose-gold CZ tennis bracelet with colour stones (pink and blue)
    - br19-kemp-cuff: ladies' kemp cuff bracelet
    - br19-pearl-ruby-string: pearl and ruby multi-string bracelet with gold clasp
    - br19-men-nakshi-kada: men's nakshi engraved kada bracelet

## Run 3 (12:00 IST): NOT DONE, still pending
- Still blocked: the laptop is offline (no built-in browser, no Chrome) and Canva is 403.
- Pending: necklaces, earrings, bangles, bracelets, plus the rings and pendants below (30 in total).
- Checked against the page:
  - Rings: emerald cluster, kemp lotus, navratna twisted, peacock diamond band, solitaire
  - Pendants: chandbali-jhumka, emerald leaf with bells, emerald lotus, pear diamond
  - Rings (women):
    - rg19-polki-cocktail: big polki cocktail ring with ruby border
    - rg19-lakshmi-kemp: kemp Lakshmi coin ring, plain gold, no close-up of a face
    - rg19-ruby-emerald-mango: ruby and emerald mango (paisley) ring
    - rg19-cz-flower-cluster: CZ flower cluster ring in rose gold
    - rg19-vanki: adjustable vanki ring with kemp and pearls
  - Pendants:
    - pn19-polki-pearl: polki round pendant with pearl drops
    - pn19-mango-ruby-emerald: ruby and emerald mango pendant
    - pn19-cz-om: CZ Om pendant in white and yellow gold
    - pn19-kemp-gopuram: kemp temple gopuram (tower) pendant with bells
    - pn19-navratna-round: navratna round pendant with diamond border

## Run 4 (14:00 IST): laptop is back online
- **Done and live:** Necklaces 5 and Earrings 5 (ids nk19-*, er19-*).
- **Use this prompt style. It matches Day 1 better than the flat lay in the plan:** the piece stands upright on a dark espresso velvet display form, with a bright, soft, round warm spotlight glow on the backdrop behind it.
  - The first flat-lay versions on wrinkled velvet did not match the Day 1 cards, so all 10 were remade in this style.
  - Suffix (__S2):
    > Luxury jewellery product photograph in the exact style of a high-end catalogue: the piece displayed upright, front view, on a dark espresso-brown velvet display form (a velvet neck bust for necklaces, a velvet ledge for earrings, rings and bangles), plain very dark brown backdrop with one bright soft round warm golden spotlight glow on the backdrop behind the piece, dramatic low-key lighting, sharp macro detail, rich 22K yellow gold, bright saturated gemstones, whole piece in frame and centred, no people, no hands, no text, no logos, no watermark. Landscape 3:2.
  - Earrings use: "one pair of earrings displayed upright side by side, hanging from …"
- Scripts: /home/claude/ai19/extract.py, process.py (sparkle inpaint, 1050×700, mask) and sheet.py. The page helpers `__gen`/`__grab` are defined in the Gemini tab.
- Mask note: the polki latkan mask picks up a little of the lit stand. Touch it up in the polish run.

## Run 5 (16:00 IST)
- **Live:**
  - Bangles 5 (bg19-*)
  - Bracelets 5 (br19-*)
  - Gold anklets 3 (ak19-*) in a new Gold "Anklets" tab
  - Silver pattilu 2 (sv19-peacock, sv19-mesh)
  - Light & modern 5 (lm19-*) in a new Gold tab
- sv19-bridal-nakshi-pattilu was made but not used, because it is too close to the existing "Bridal pattilu".
- Gemini's image limit was hit at about 15:20 and reset at 16:24. Each time, start a NEW Gemini chat (gemini.google.com/app); a reloaded old chat returns its old images to __grab.
- **Still to do:** women's rings 5, pendants 5, men's rings 5, vaddanam 5. Rings and pendants are in Run 3's prompts. Men's rings and vaddanam need two new Gold tabs ("Men's rings", "Vaddanam").

## Run 6 (18:00 IST)
- **Live:** Rings 5 (rg19-*) and Pendant 1 (pn19-polki-pearl).
- Every 19 Dec picture is now linked to the closest 3D studio style in designMap, so "Design in 3D" works from each card.
- Gemini hit its limit again after 6 images; it resets at 21:24 IST. The 20:00 run can't make pictures before then.
- **Still to do (14):**
  - Pendants 4: pn19-mango-ruby-emerald, pn19-cz-om, pn19-kemp-gopuram, pn19-navratna-round
  - Men's rings 5
  - Vaddanam 5
  - This is for the 22:00 run, after 21:24, in a NEW Gemini chat. Add the two new Gold tabs "Men's rings" and "Vaddanam".

## 18:15–18:45 IST: Canva fallback (Sujan: "if gemini is unavailable use canva and other tools")
- **Canva route that works:**
  1. `generate-image`, then `create-design` (Presentation 16:9) with that media as reference: "a single page showing only the supplied product photo, full-bleed".
  2. `export-design` as jpg at width 1248.
  3. Open the export URL in the built-in browser. `export-download.canva.com` is allowed there now. Get the image out with `fetch(location.href)` and FileReader, wrapped in BEGIN…END.
  4. `process.py` centre-crops 16:9 to 3:2.
- Canva AI credits ran out after 4 images ("You have exceeded your credit quota"). The 4th, navratna pendant, failed at create-design.
- ChatGPT in the built-in browser is not signed in (chatgpt.com is allowed, but it shows the login page). I can't type passwords.
- **Live now:** Pendants 4/5 (polki-pearl, mango-ruby-emerald, cz-om, kemp-gopuram).
- **Left for 22:00 (Gemini after 21:24, new chat):** pendant pn19-navratna-round, men's rings 5, vaddanam 5. That is 11 in total.

## Run 7 (20:00 IST): checks, laptop offline
- Phone check at 390 px:
  - All 38 new Collections cards show.
  - Each card's "Ask price" WhatsApp text includes the design's name.
  - The gold tab row scrolls sideways.
  - The tap-to-view viewer opens. Checked on the Hamsa card.
  - No page errors.
- **Correction:** the "Change this design / Design in 3D" buttons are switched off in this version, at Sujan's earlier request. The new designMap entries are ready for when they are switched back on, but customers do not see a 3D button today. The 6 PM update to Sujan said they did; it was told the right state in the 8 PM update.
- No pictures this run: the laptop is offline and the Gemini limit runs until 21:24.
- Still to do for 22:00: pn19-navratna-round, men's rings 5, vaddanam 5.

## Run 8 (22:00 IST): DONE, 50/50 live
- Made in Gemini and put live:
  - Men's rings 5 (mr19-*) and Vaddanam 5 (vd19-*), in two new Gold tabs
  - pn19-navratna-round
- Final check, desktop and 390 px phone:
  - All 10 tabs have their 5 new cards (Gold Anklets has 3; Silver Anklets has the other 2).
  - No broken images and no page errors.
  - Tests pass (44) and the build is clean.
