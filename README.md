# S&R Decorators website (srdeco.com)

Plain static site (HTML + CSS + a little JS). No build step. Hosted free on Render; every push to `main` redeploys srdeco.com.

## Change numbers, prices, hours, policies
Edit **`config.js`**. On GitHub, open the file, click the pencil, change the value between the quotes and commit.

Anything still wrapped in square brackets, like `"[X]"` or `"[$]"`, shows on the site with a yellow highlight, so you can see what isn't filled in yet. Remove the brackets when you put in the real value.

| What | Where in config.js |
|---|---|
| Email, office hours | `email`, `hours` |
| Stat bar (presses, heads, turnaround) | `stats` |
| Turnaround, rush, minimums | `turnaround`, `minimums`, `maxColors` |
| Dock hours, count time, overs, misprints | `receiving` |
| Payment terms | `payment` |
| Equipment cards | `equipment` |
| Price tables | `pricing.screen`, `pricing.embroidery` |

## Photos
All photos are in `assets/`. To swap one, upload a new photo with the **same file name** (WebP, about 2000px wide, under 300 KB).

| File | Used for |
|---|---|
| `screen-printing-floor.webp` | Home hero |
| `finished-screen-print.webp` | Screen printing section |
| `embroidery-floor.webp` | Embroidery section, contact page header |
| `finished-embroidery.webp` | Services section |
| `embroidery-room.webp` | Our floor (large) |
| `ink-room.webp` | Our floor |
| `embroidery-thread-wall.webp` | Our floor |

## Logos and files
- `assets/sanmar-logo.png`: SanMar logo
- `assets/ss-logo.png`: S&S Activewear logo. Not added yet; the site shows an "S&S" text wordmark until this file exists.
- `assets/srdeco-contract-price-sheet.pdf`: the "Download price sheet" button. Replace it with your real price sheet, keeping the same name.
