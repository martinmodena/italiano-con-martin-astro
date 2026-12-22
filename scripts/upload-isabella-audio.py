#!/usr/bin/env python3
"""Carica su Cloudflare R2 gli mp3 di Isabella non ancora caricati (2026-12-22).

Cloudflare accetta 1.200 richieste ogni 5 minuti per account (429 oltre il limite) e un solo
errore ferma tutto il «bulk put» di wrangler: qui si va a lotti di 75, uno ogni 21 secondi, e
un lotto fallito si riprova dopo una pausa. L'elenco dei caricati (work/audio-isabella/caricati.json)
si aggiorna a ogni lotto, quindi si può interrompere e riprendere.

Uso, dopo generate-isabella-audio.py (serve «npx wrangler login»):
  python scripts/upload-isabella-audio.py
"""
import json, shutil, subprocess, sys, time
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "work/audio-isabella"
CARICATI = OUT / "caricati.json"
LOTTO, OGNI, PAUSA, PROVE = 75, 21, 60, 8


def carica(chiavi):
    lista = OUT / "lotto.json"
    lista.write_text(json.dumps([{"key": f"isabella/{k}.mp3", "file": str(OUT / f"{k}.mp3")} for k in chiavi]))
    r = subprocess.run(
        [shutil.which("npx"), "-y", "wrangler@4.164.0", "r2", "bulk", "put", "italianoconmartin-audio", "--remote",
         "--filename", str(lista), "--content-type", "audio/mpeg",
         "--cache-control", "public, max-age=31536000, immutable"],
        capture_output=True, text=True, encoding="utf8", errors="replace")
    lista.unlink()
    if r.returncode:
        print("Riprovo:", [x.strip()[-60:] for x in (r.stdout + r.stderr).splitlines() if "APIError" in x][:1], flush=True)
    return r.returncode == 0


fatti = set(json.loads(CARICATI.read_text())) if CARICATI.exists() else set()
errori = 0
while mancano := sorted(p.stem for p in OUT.glob("*.mp3") if p.stem not in fatti):
    inizio = time.time()
    if carica(mancano[:LOTTO]):
        errori = 0
        fatti.update(mancano[:LOTTO])
        CARICATI.write_text(json.dumps(sorted(fatti)))
        print(f"Caricati {len(fatti)}, mancano {len(mancano[LOTTO:])}", flush=True)
        time.sleep(max(0, OGNI - (time.time() - inizio)))
    else:
        errori += 1
        if errori == PROVE:
            sys.exit("Troppi errori di fila: riprovare più tardi.")
        time.sleep(PAUSA)
print(f"Finito: {len(fatti)} mp3 su R2")
