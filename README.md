# Luxury Baraat by Harsh — website

Next.js (App Router) + Tailwind v4 + next-themes + Motion + Lenis. No backend: every CTA opens WhatsApp.

## Run
```bash
export PATH=~/.local/node/bin:$PATH   # Node is installed locally here
npm run dev                            # http://localhost:3000
npm run build                          # production build
```
Deploy: push to GitHub → import on Vercel → add the domain `baratonwheelsbyharsh.com`.

## Content still needed from Harsh (search the code for `TODO(Harsh)`)
| What | Where |
|---|---|
| Address, Maps link, coordinates, logo | `data/site.ts` |
| Founder story (3–4 lines) + quote | `data/site.ts` |
| Real truck packages, inclusions, 3–4 photos each | `data/trucks.ts`, `public/images/trucks/` |
| Real stats (baraats done, rating) | `data/stats.ts` |
| Real reviews (with permission) | `data/reviews.ts` |
| FAQ answers, esp. price range | `data/faqs.ts` |
| Add-ons list | `data/addons.ts` |
| 20–40 gallery photos | `data/gallery.ts`, `public/images/gallery/` |
| Hero night photo (<250 KB) | `public/images/hero.svg` → swap path in `components/Hero.tsx` |
| Founder portrait | `public/images/founder.svg` |
| Values (3) | `data/copy.ts` |

All images in `public/images` are generated placeholders. Drop in real JPG/WebP files and update the paths; `next/image` will serve AVIF/WebP automatically.
