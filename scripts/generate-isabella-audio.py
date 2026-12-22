#!/usr/bin/env python3
"""Audio di Isabella per schede di vocabolario e glossari (2026-12-22).

Raccoglie i testi che il sito fa ascoltare (data-word dei pulsanti .speak-word; parola ed esempi di
public/assets/glossario/*.json) e crea gli mp3 che mancano in work/audio-isabella/ (fuori dal
repository). Le letture e le favole intere NON si generano: le legge Martin di persona.

Il nome del file è l'impronta del testo (cyrb53), la stessa che calcola public/assets/audio-isabella.js:
se il testo cambia, cambia il file. Se un mp3 manca, il sito usa la voce del browser.

Uso:
  python scripts/generate-isabella-audio.py     crea gli mp3 mancanti
  python scripts/upload-isabella-audio.py       li carica su R2
"""
import asyncio, html, json, re, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "work/audio-isabella"
CARICATI = OUT / "caricati.json"
VOCE = "it-IT-IsabellaNeural"
INSIEME = 12


def impronta(testo):
    """cyrb53, identica alla versione JavaScript."""
    M = 0xFFFFFFFF
    h1, h2 = 0xDEADBEEF, 0x41C6CE57
    dati = testo.encode("utf-16-le")
    for i in range(0, len(dati), 2):
        c = dati[i] | dati[i + 1] << 8
        h1 = ((h1 ^ c) * 2654435761) & M
        h2 = ((h2 ^ c) * 1597334677) & M
    a = (((h1 ^ h1 >> 16) * 2246822507) & M) ^ (((h2 ^ h2 >> 13) * 3266489909) & M)
    b = (((h2 ^ h2 >> 16) * 2246822507) & M) ^ (((a ^ a >> 13) * 3266489909) & M)
    return f"{4294967296 * (2097151 & b) + a:014x}"


def raccogli():
    testi = set()
    for p in (ROOT / "src/html").rglob("*.html"):
        for x in re.findall(r'class="speak-word"[^>]*data-word="([^"]*)"', p.read_text(encoding="utf8")):
            testi.add(html.unescape(x))
    for p in (ROOT / "public/assets/glossario").glob("*.json"):
        for v in json.loads(p.read_text(encoding="utf8")).get("voci", []):
            testi.add(v["parola"])
            testi.update((v.get("esempi") or [v.get("esempio", "")])[:3])
    return sorted({t.strip() for t in testi if t.strip()})


def da_dire(t):
    """Il testo scritto non sempre si legge così com'è: parentesi, barre e lineette."""
    t = t.replace("km/h", "chilometri all'ora")
    t = re.sub(r"\bil/la (\w+)", r"il \1, la \1", t)
    t = re.sub(r"\s*\(((?:le|gli|i|il|la|lo) [^)]*)\)", lambda m: (", " if re.match(r"(il|lo|la|i|gli|le)\b|l'", t) else " ") + m[1] if re.match(r"(le|gli|i|il) \w+$", m[1]) else "", t)
    t = re.sub(r"\s*\([^)]*\)", "", t)
    t = t.replace(" / ", ", ")
    t = re.sub(r"^[–—]\s*", "", t)
    t = re.sub(r"(?<=[.?!…])\s*[–—]\s*", " ", t)
    return t.strip()


async def main():
    testi = raccogli()
    nomi = {}
    for t in testi:
        k = impronta(t)
        if k in nomi:
            sys.exit(f"Impronta doppia: {t!r} e {nomi[k]!r}")
        nomi[k] = t
    OUT.mkdir(parents=True, exist_ok=True)
    caricati = set(json.loads(CARICATI.read_text())) if CARICATI.exists() else set()

    import edge_tts

    mancano = [k for k in nomi if k not in caricati and not (OUT / f"{k}.mp3").exists()]
    print(f"Testi: {len(nomi)}, da creare: {len(mancano)}", flush=True)
    semaforo = asyncio.Semaphore(INSIEME)
    stato = {"ok": 0, "errori": []}

    async def crea(k):
        testo = da_dire(nomi[k])
        ritmo = "-10%" if len(testo.split()) <= 3 else "-5%"
        async with semaforo:
            for prova in range(5):
                try:
                    tmp = OUT / f"{k}.tmp"
                    await edge_tts.Communicate(testo, VOCE, rate=ritmo).save(str(tmp))
                    if tmp.stat().st_size < 2000:
                        raise ValueError("audio vuoto")
                    tmp.replace(OUT / f"{k}.mp3")
                    stato["ok"] += 1
                    if stato["ok"] % 500 == 0:
                        print(stato["ok"], flush=True)
                    return
                except Exception as e:
                    errore = e
                    await asyncio.sleep(2 ** prova)
            stato["errori"].append((nomi[k], str(errore)))

    await asyncio.gather(*(crea(k) for k in mancano))
    print(f"Creati: {stato['ok']}, errori: {len(stato['errori'])}")
    for e in stato["errori"][:20]:
        print("ERRORE", e)
    if stato["errori"]:
        sys.exit(1)


asyncio.run(main())
