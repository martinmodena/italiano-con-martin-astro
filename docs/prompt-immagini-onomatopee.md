# Immagini della lezione «Le onomatopee e i suoni» (2026-12-08)

## Le foto delle schede

I soggetti stanno nel campo `subject` di `scripts/data/sound-vocabulary.mjs` (44 schede in `soundVocabulary`). Lo stile è `SOUND_STYLE` in `scripts/generate-animal-images.mjs` (`workplaceStyle`: il suono si vede solo dalla scena che lo produce, mai parole del suono, nuvolette o lettere da fumetto; niente croci né simboli religiosi, niente carne). La sirena è un camion dei pompieri, non un'ambulanza (la croce rossa è vietata).

```
node scripts/generate-animal-images.mjs --set suoni --model bytedance-seed/seedream-5-0-flash --out-dir <cartella-grezza>
python scripts/remove-white-background.py <cartella-grezza> <cartella-pulita>
node scripts/convert-vocabulary-images.mjs <cartella-pulita> --subdir suoni
python scripts/optimize-images.py
```

Controllate in un foglio di provini: nessuna scritta (il camion dei pompieri ingrandito: niente lettere). Rifatte con `--only` **bip-bip**, **din-don**, **toc-toc**, **plic-plic** (toccavano i bordi della foto: ora sono dentro un cerchio, «cropped into a perfect circle with wide white margins») e **borbottio** (la prima moka era trasparente: ora «opaque aluminium eight-sided stovetop coffee maker with its lid open»).

Costo: 0,79 $ + 0,09 $ per le cinque rifatte.

## La testata — `public/assets/vocabolario/onomatopee-hero.webp`

Gratis con lo Space Hugging Face `Z-Image-Turbo` (`1248x832 ( 3:2 )`, seme 948889), portata a 1280×853 in webp qualità 82 con sharp.

```
Minimal, elegant photorealistic photograph: one friendly brown dog sitting on a sunny green lawn, head raised, barking happily with its mouth open, behind it softly blurred green hills, olive trees and blue sky, warm natural light, one subject only, lots of empty space, no buildings, no towers, no people, no text, no logos
```
