#!/usr/bin/env python3
"""Audio delle prove di ascolto del test di livello (voce di Isabella, edge-tts).

Legge i testi dalla pagina italiana già generata da scripts/create-level-test.mjs e scrive
public/assets/test-livello/<id>.mp3. Crea solo quelli che mancano; dopo aver cambiato un testo:
  python scripts/generate-level-test-audio.py --rifai a2-8a b1-8b
"""
import asyncio, json, re, sys
from pathlib import Path

import edge_tts

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public/assets/test-livello"
RITMO = {"a1": "-15%", "a2": "-10%", "b1": "-5%", "b2": "+0%", "c1": "+0%"}


async def main():
    pagina = (ROOT / "src/html/test-di-livello/index.html").read_text(encoding="utf8")
    dati = json.loads(re.search(r'<script type="application/json" id="test-dati">(.*?)</script>', pagina, re.S)[1])
    rifai = set(sys.argv[2:]) if sys.argv[1:2] == ["--rifai"] else set()
    OUT.mkdir(parents=True, exist_ok=True)

    async def crea(d):
        file = OUT / f"{d['id']}.mp3"
        if file.exists() and d["id"] not in rifai:
            return
        await edge_tts.Communicate(d["testo"], "it-IT-IsabellaNeural", rate=RITMO[d["id"][:2]]).save(str(file))
        if file.stat().st_size < 5000:
            file.unlink()
            raise ValueError(f"audio vuoto: {d['id']}")
        print(file.name, file.stat().st_size // 1024, "KB")

    prove = [d for posti in dati["domande"].values() for posto in posti for d in posto if d["tipo"] == "ascolto"]
    await asyncio.gather(*(crea(d) for d in prove))


asyncio.run(main())
