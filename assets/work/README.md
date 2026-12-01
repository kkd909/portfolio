# Home page work tiles (`index.html`)

Drop one image per case study. The preview area is **full card width** and **as tall as the image** (16∶9 banners work well at ~1600×900). The same files render on each **`case-study-*.html`** page in `.cs-product-hero` directly under the eyebrow (no duplicate headline above the banner; **no inset padding** on the hero frame). Former subtitle copy lives in a `.callout` after the main design / product-decision section.

## Filenames (required)

| File | Case study |
|------|------------|
| `billing.png` (or `.jpg` / `.webp`) | 01 Billing Intelligence |
| `meridian.png` | 02 Meridian |
| `checkpoint.png` | 03 Checkpoint |
| `internmatch.png` | 04 InternMatch |
| `greencampus.png` | 05 GreenCampus *(sample copied from `assets/greencampus-hero.png`)* |
| `thyroidtracker.png` | 06 ThyroidTracker |

## Recommended export

- **Aspect ratio:** 16∶9 (e.g. 1600×900 or 1200×675)
- **Format:** PNG or WebP for UI; JPG fine for photos
- **Content:** Real product UI; anonymize client data (Billing, InternMatch)
- **No** tiny text — tiles are small; hero screen or strongest single view

Current files are **wide hero banners** (title + product art). Home tiles use **intrinsic height** with **32px padding** on `.work-card-shot-wrap` and a light **`scaleX(1.025)`** inside that inset. For tighter crops later, export product-only PNGs or tweak padding/scale in `index.html`.

After adding files, refresh `index.html` locally. Missing files show the gray placeholder until the image loads.
