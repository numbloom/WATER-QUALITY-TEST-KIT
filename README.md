# Trekking Water Quality Test Kit — Team 6

REVA Science Projects · National School of Sciences (NSS), Kathmandu

A pocket-size water tester for trekkers who must drink from streams, ponds and lakes. An **ESP32** reads a **TDS sensor** (dissolved solids), a **turbidity sensor** (cloudiness) and a **DS18B20** temperature probe, and shows the three readings on an **OLED**. A 3.7 V Li-ion battery and an **XL6009 boost converter** (3.7 V → 5 V) power it.

> The kit gives **readings, not a "safe to drink" verdict**. Always boil, filter or purify trail water.

**Team 6:** Yogesh Bhattarai (Captain), Pratik Budhathoki, Aanya Roka Magar, Sarosha Aryal, Neeva Nakarmi, Anurag Kushwaha

---

## How to run the presentation

1. Download or clone this repository.
2. Double-click **`index.html`** — it opens in any modern browser (Chrome, Edge, Firefox, Safari).
3. No internet and no server are needed. Everything (diagrams, fonts, code) works **offline**.

Live version (GitHub Pages): `https://<your-username>.github.io/<repository-name>/`

## Controls

| Key / action | What it does |
| --- | --- |
| `→` `↓` `Space` `PageDown` or **Next →** button | Next slide |
| `←` `↑` `PageUp` or **← Prev** button | Previous slide |
| Swipe left / right (touch screens) | Next / previous slide |
| `Home` / `End` | First / last slide |
| `N` | Show / hide teammate notes (plain-language explanation of each slide) |
| `O` | Overview grid — jump to any slide |
| `T` | Show / hide the 10-minute timer |
| `F` | Fullscreen |

The address bar follows the slide (`#slide-7`), so refreshing keeps your place.

## Deck map (30 slides)

| Slides | Section | Time |
| --- | --- | --- |
| 1–4 | 1 · Introduction (problem, niche, device and parts) | 2 min |
| 5–11 | 2 · Device Information (circuit, pins, power, flowchart, reading the numbers) | 4 min |
| 12–17 | 3 · Main Tech (TDS, turbidity, DS18B20, maths, calibration & proof, limits) | 2 min |
| 18–19 | 4 · Future Improvements and summary | 2 min |
| 20–30 | Backup: Q&A menu, glossary, code walkthrough, hardware / voltage / code / science / safety Q&A | only if asked |

## Files

```
├── index.html     # all 30 slides (each is a <section class="slide">)
├── style.css      # 16:9 layout, colours, big fonts
├── script.js      # navigation, swipe, timer, notes, overview, test results
├── README.md      # this file
└── assets/        # offline SVG + PNG backups of the main diagrams
```

## How to edit

- **Change text:** open `index.html` in a text editor, find the words, change them, save, refresh the browser.
- **Add a slide:** copy any `<section class="slide"> … </section>` block and paste it where you want it. Slide numbers and the overview update by themselves.
- **Change colours:** edit the variables at the top of `style.css` (`--aqua`, `--sky`, `--amber`, …).
- **Change the timer:** edit `TIMER_SECONDS_DEFAULT` at the top of `script.js` (default `10 * 60`).
- **Teammate notes:** each slide has a hidden `<div class="notes">` — edit it to change what appears when you press `N`.

## Adding your own test results (important)

Slide 16 ("Calibration & Proof It Works") has an **"Our reading"** column that stays hidden until you fill it in. After testing the kit, open `script.js`, find `RESULTS` at the top and type your real readings, for example:

```js
const RESULTS = {
  t1: "Bottled 48 → Tap 126 → Salty 910 ppm",
  t2: "Clear 4.05 V → Muddy 2.8 V",
  t3: "Ice water 0.4 °C",
  t4: "Within 3 %",
  t5: "Stable for 2 h"
};
```

(The numbers above are only an example of the format. Use what you actually measured.)

## Reference sources used on the slides

- Nepal National Drinking Water Quality Standards, 2062 B.S. (2005): turbidity 5 NTU (10 NTU only if no alternative), TDS 1000 mg/L, pH 6.5–8.5.
- WHO taste scale for TDS: < 300 excellent · 300–600 good · 600–900 fair · 900–1200 poor · > 1200 unacceptable (mg/L).
- US CDC boiling guidance: rolling boil for 1 minute; 3 minutes above 6,500 ft (about 2,000 m).
- Sensor specifications are typical datasheet values for these module types.
