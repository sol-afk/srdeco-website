# S&R Decorators website

Plain static site (HTML + CSS, no build step). Pages: `index.html` (home) and `contact.html`.

## Swapping photos
Replace any file in `assets/` with your own photo using the same file name
(e.g. `assets/screen-printing.jpg`). Keep photos around 1600px wide, JPG.
The hero video is `assets/embroidery.mp4` (poster frame: `assets/embroidery-poster.jpg`).

Stock photos and video are from Pexels (free for commercial use, no attribution required).

## Deploy
- Cloudflare Pages: Workers & Pages → Create → Pages → Upload assets → drop this folder.
  Build command: none. Output directory: `/` (root).
- Render: New → Static Site → connect this repo. Build command: leave blank or `echo ok`. Publish directory: `.`
