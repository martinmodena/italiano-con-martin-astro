# Ritocchi alle immagini del 2026-10-29

Nessun prompt nuovo: solo ricompressione, per alleggerire le pagine.

- `python scripts/optimize-images.py`: tutte le WebP di `public/assets` ricodificate a qualità 72 (method 6, trasparenza con `alpha_quality` 90). Foto delle parole di `vocabolario/` e `grammatica/pronuncia/` (non testate né tessere) ridotte a 512 px di lato; le altre al massimo a 1280 px di larghezza. Un file è stato sostituito solo se diventava almeno il 10% più leggero. Elenco e impronte in `scripts/data/optimized-images.json`.
- `martin-portrait-cta.webp` e `licia-portrait-cta.webp`: i ritratti ridotti a 320 px di larghezza, stesso taglio, per i cerchi dei riquadri degli insegnanti.

## 2026-12-07 · «I verbi del mare»: `vocabolario/verbi-mare/abbronzarsi.webp` rifatta

Chiesta da Martin («rifai l'immagine di abbronzarsi»; il costume intero va bene). La vecchia aveva un'espressione
strana. Hugging Face Z-Image-Turbo (gratis: `openai/gpt-image-1-mini` su OpenRouter dà 404), 1024x1024, seed 448469;
lettino di legno e non bianco, perché `remove-white-background.py` mangiava le parti bianche del lettino. Poi
`remove-white-background.py`, `convert-vocabulary-images.mjs --subdir verbi-mare`, `optimize-images.py`.

```
Realistic photograph: a smiling young woman with deeply sun-tanned golden-brown skin lying relaxed on a dark brown wooden sun lounger with a striped blue cushion, face turned up to the sun with eyes closed and dark sunglasses, calm happy expression, wearing a modest navy blue one-piece swimsuit, barefoot, hair tied back. Whole lounger and person visible in the centre, isolated on a plain pure white background, wide white margins, bright sunlight, vivid colours, strong contrast. Blank background with nothing written, no words, no letters
```

Poi, lo stesso giorno, Martin: «metti un uomo che si abbronza». Stesso modello e seed 448469, foto in pagina:

```
Realistic photograph: a smiling man with deeply sun-tanned golden-brown skin on his arms, legs and face lying relaxed on a dark brown wooden sun lounger with a striped blue cushion, face turned up to the sun with eyes closed and dark sunglasses, wearing a buttoned light blue short-sleeved linen shirt and loose knee-length navy swim shorts, barefoot. Whole lounger and person visible in the centre, isolated on a plain pure white background, wide white margins, bright sunlight, vivid colours, strong contrast. Blank background with nothing written, no words, no letters
```

## 2026-12-29 · «I verbi delle relazioni»: `vocabolario/relazioni/promettere.webp` rifatta

La vecchia (due bambini che si stringono i mignoli) aveva i colori bruciati e i visi quasi bianchi. Hugging Face
Z-Image-Turbo, 1024x1024, seed 77. Il modello non sa fare i mignoli intrecciati (due prove scartate: indici puntati),
quindi il gesto è cambiato: mano sul cuore e palmo alzato. Poi `remove-white-background.py`,
`convert-vocabulary-images.mjs --subdir relazioni`, `optimize-images.py`, e rifatti i PDF che la contengono.

```
Realistic photograph: a dark-haired father in a green long-sleeved sweater making a solemn promise to his little daughter in a red dress with long sleeves: he looks at her with a sincere smile, one hand pressed flat on his heart, the other hand raised with open palm next to his shoulder; she stands in front of him and looks up at him happily. Seen from the knees up, natural warm skin tones, true-to-life hands with five fingers. Both completely visible in the centre, isolated on a plain pure white background, wide white margins, soft even light, vivid colours, strong contrast. No text, no logo.
```

## 2026-12-30 · «I verbi delle relazioni»: `vocabolario/relazioni/divorziare.webp` rifatta

La vecchia era troppo chiara, con i colori finti e il foglio che spariva sul tavolo. Hugging Face Z-Image-Turbo,
1024x1024, seed 2912. Il modello aveva messo tre fedi: una tolta a mano copiando il legno accanto (riquadro 705,792-735,816).
Poi gli stessi passaggi di `promettere` (sfondo, conversione, `optimize-images.py`, PDF).

```
Realistic photograph: a serious sad man in a dark blue long-sleeved shirt and a serious sad woman in a burgundy long-sleeved sweater, both about forty, sitting on opposite sides of a small dark brown wooden table, turned slightly away from each other, not touching. On the table between them a signed document and two gold wedding rings lying apart on it. Natural warm skin tones, true-to-life hands. The whole table and both people visible in the centre, isolated on a plain pure white background, wide white margins, soft even light, vivid colours, strong contrast. No readable text, no logo.
```
