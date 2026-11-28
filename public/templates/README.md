# InviteHub template assets

Optional per-template artwork. Prefer **WebP** for photos and **PNG** for overlays with transparency.

## Folder layout

```
/public/templates/<templateId>/
  envelope.webp
  envelope-open.webp
  seal.png
  arch.webp
  curtains.webp
  florals.png
  corners.png
  venue.webp
  dresscode.webp
  torn-paper.png
  couple.webp
  cover.webp
  gallery-1.webp … gallery-6.webp
```

Category fallbacks also work under `/public/images/<category>/` (see `lib/templateAssets.ts` manifest).

## Recommended sizes

| Asset | Size | Notes |
|-------|------|--------|
| envelope / envelope-open | ~900×1600 (9:16) | under ~250 KB |
| seal | 512×512 PNG | transparent |
| florals / corners | up to 1500px PNG | transparent |
| venue | ~1200×900 (4:3) | |
| dresscode | ~1200×900 | |
| couple / cover / gallery | ~800×1000 (4:5) | under ~250 KB |
| torn-paper | ~1200×1600 PNG | transparent |

### WebP tip

```bash
npx @squoosh/cli --webp auto input.png
```

## Signature template → opening + key assets

| Template (category) | Opening | Primary assets |
|---------------------|---------|----------------|
| wedding | envelope-seal | envelope, envelope-open, seal, couple, florals, venue, dresscode |
| engagement | curtain-arch | arch, curtains, florals, dresscode |
| corporate | double-door | cover, venue, dresscode |
| ceremony | scroll | torn-paper, seal, venue |
| housewarming | gift-box | cover, florals |
| birthday | balloon-pop | cover, gallery-* |
| baby-shower | lantern-release | cover, florals |
| anniversary | book-open | couple, florals, dresscode |
| party | ticket-tear | cover, dresscode, gallery-* |
| festival | diya-light | cover, gallery-* |

## AI image prompts (reference — generate later)

1. ENVELOPE (wedding, cream): Top-down view of a tall vertical cream paper envelope, 9:16, with an embossed floral vine pattern on both sides, closed V-shaped flap, a deep burgundy wax seal in the center (leave the seal blank, no letters). Matte paper texture, soft studio light.
2. ENVELOPE OPEN: Same envelope with the flap lifted open, warm golden light glowing from inside, inner lining in soft taupe, 9:16.
3. WAX SEAL (transparent PNG): Burgundy wax seal with a scalloped edge, glossy highlight, blank center, isolated on a transparent background, 1024x1024.
4. CURTAIN ARCH: Tall ornate arch with sheer beige draped curtains parting to reveal a grand palace courtyard with palm trees and a glowing chandelier, warm sand and cream palette, 9:16.
5. FLORAL FRAME (transparent PNG): Watercolor wreath of peonies, roses and eucalyptus leaves, arranged along the bottom and left edges, blush, ivory and sage, transparent background, 1500x1500.
6. FLORAL CORNERS (transparent PNG): Four-corner floral set, delicate flowers, transparent background.
7. VENUE ILLUSTRATION: Hand-drawn style illustration of an elegant garden banquet hall at golden hour with lanterns, 4:3, soft vignette edges.
8. DRESS CODE: Illustrated group of five elegantly dressed adults in formal gowns and suits, jewel tones (emerald, navy, burgundy), watercolor-ink style, full-length figures, plain background.
9. TORN PAPER (transparent PNG): Torn cream paper strip with deckled bottom edge, subtle fibers, 1200x1600.
10. COUPLE PHOTO placeholder: AI-generated couple (fictional, not real people) walking hand in hand in a golden meadow at sunset, soft light, 4:5.
11. BIRTHDAY: Balloons in pastel pink and gold with confetti and a cake with candles on a soft peach background, 4:5.
12. DIWALI: Row of glowing diyas, marigold garlands and rangoli on a dark maroon background, 4:5.
13. BABY SHOWER: Soft clouds, stars and a hanging baby mobile in pastel blue and cream, 4:5.
14. CORPORATE: Minimal modern conference stage with soft blue and white lighting, 4:5.
15. PARTY: Neon disco lights, confetti and a dance floor glow, purple and orange, 4:5.
