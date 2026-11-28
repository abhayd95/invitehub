# InviteHub gallery images

Drop real photos into these folders. Until files exist, the site uses original SVG illustrations (`components/art/CategoryArt.tsx`) automatically via `onError` fallback in the gallery.

## Folder layout

```
/public/images/
  wedding/
  birthday/
  baby-shower/
  anniversary/
  engagement/
  housewarming/
  corporate/
  festival/
  party/
  ceremony/
```

Each category folder needs:

| File | Size | Notes |
|------|------|--------|
| `cover.webp` | ~1200×1500 (4:5) | Hero / cover |
| `gallery-1.webp` … `gallery-6.webp` | ~800×1000 (4:5) | Gallery grid |

Prefer WebP, under ~200KB each. Check every image’s licence before shipping.

## Search keywords (Unsplash / Pexels / Pixabay)

### wedding
- indian wedding decor, mandap flowers, bride groom silhouette, floral arch gold

### birthday
- birthday balloons gold, birthday cake candles, party bunting pastel, gift box bow

### baby-shower
- baby mobile nursery, soft clouds pastel, baby shower decor, teddy nursery

### anniversary
- anniversary candles dinner, couple rings closeup, rose petals table, gold heart decor

### engagement
- engagement ring box, proposal decor flowers, champagne toast soft, floral backdrop

### housewarming
- new home keys, housewarming decor diya, cozy living room plants, door wreath

### corporate
- modern city skyline dusk, conference stage lights, handshake business, office lobby elegant

### festival
- diwali diya lights, holi colors powder, eid lanterns night, rangoli pattern closeup

### party
- neon party lights, confetti party, disco ball sparkle, dj booth colorful

### ceremony
- traditional ceremony mandap, kalash flowers, puja thali closeup, sacred fire soft

## Licence note

Do **not** use photos of identifiable private people without rights. Prefer stock with clear commercial licences, or generate original artwork. Always keep attribution records if the licence requires it.
