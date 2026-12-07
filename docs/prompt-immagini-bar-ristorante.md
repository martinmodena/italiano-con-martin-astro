# Immagini della lezione «Al bar e al ristorante» (2026-12-08)

## Le foto delle schede

I soggetti stanno nel campo `subject` di `scripts/data/bar-vocabulary.mjs` (28 schede in `barVocabulary`). Lo stile è `BAR_STYLE` in `scripts/generate-animal-images.mjs` (`workplaceStyle`: niente scritte, niente marchi, niente simboli religiosi, niente carne né pesce; piatti, tazze, tovaglie e tovaglioli in colori decisi, mai bianco su bianco, perché il ritaglio mangia il bianco). Il secondo sono polpette di lenticchie.

**Modello nuovo: `bytedance-seed/seedream-5-0-flash`** su OpenRouter, 0,018 $ a foto (`openai/gpt-image-1-mini` dà 404 dal dicembre 2026). Provato prima contro `black-forest-labs/flux-3-image-klein` (0,009 $, ma vuole `size: "1K"` + `aspect_ratio` invece dei pixel) sul tramezzino: Seedream ha fatto i triangoli richiesti, FLUX un sandwich quadrato. Seedream accetta `size: "1024x1024"` come `generate-animal-images.mjs` lo manda.

```
node scripts/generate-animal-images.mjs --set bar --model bytedance-seed/seedream-5-0-flash --out-dir <cartella-grezza>
python scripts/remove-white-background.py <cartella-grezza> <cartella-pulita>
node scripts/convert-vocabulary-images.mjs <cartella-pulita> --subdir bar
python scripts/optimize-images.py
```

Tutte buone al primo colpo (foglio di provini: nessuna scritta, il menù ha solo righe grigie, nessuna croce). Il calice, la caraffa e il ghiaccio, trasparenti, restano un po' «di vetro» dopo il ritaglio ma sul bianco delle schede si leggono bene.

Costo: 0,50 $ (più 0,027 $ di prove).

## La testata — `public/assets/vocabolario/bar-ristorante-hero.webp`

Gratis con lo Space Hugging Face `Z-Image-Turbo` (`1248x832 ( 3:2 )`, seme 329946), portata a 1280×853 in webp qualità 82 con sharp. Niente «Italian» nel prompt (fa comparire campanili).

```
Minimal, elegant photorealistic photograph: one small white espresso cup on a matching saucer with a teaspoon, on a small round dark green metal café table outdoors, morning sunlight, behind it softly blurred green hills, olive trees and blue sky, warm natural light, one subject only, lots of empty space, no buildings, no towers, no people, no text, no logos
```
