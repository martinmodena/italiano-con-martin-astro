// Voce di Isabella per schede di vocabolario e glossari (2026-12-22).
//
// Gli mp3 stanno su Cloudflare R2 (audio.italianoconmartin.com), li crea
// scripts/generate-isabella-audio.py. Il nome del file è l'impronta del testo:
// la funzione qui sotto deve restare identica a quella dello script Python.
// Se un mp3 manca o non arriva, parla la voce del browser, come prima.
(function () {
  const BASE = 'https://audio.italianoconmartin.com/isabella/';
  let attuale = null;

  function impronta(testo) {
    let h1 = 0xdeadbeef;
    let h2 = 0x41c6ce57;
    for (let i = 0; i < testo.length; i += 1) {
      const c = testo.charCodeAt(i);
      h1 = Math.imul(h1 ^ c, 2654435761);
      h2 = Math.imul(h2 ^ c, 1597334677);
    }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(16).padStart(14, '0');
  }

  function ferma() {
    if (attuale) attuale.pause();
    attuale = null;
    if ('speechSynthesis' in window) speechSynthesis.cancel();
  }

  function voceDelBrowser(testo, velocita) {
    if (!('speechSynthesis' in window)) return;
    const voce = new SpeechSynthesisUtterance(testo);
    voce.lang = 'it-IT';
    voce.rate = velocita;
    speechSynthesis.speak(voce);
  }

  function parla(valore, velocita) {
    const testo = (valore || '').trim();
    ferma();
    if (!testo) return;
    const audio = new Audio(BASE + impronta(testo) + '.mp3');
    attuale = audio;
    audio.play().catch(() => {
      // Se nel frattempo è partita un'altra parola, questa non serve più.
      if (attuale !== audio) return;
      attuale = null;
      voceDelBrowser(testo, velocita);
    });
  }

  window.voceItaliana = { parla, ferma, impronta };
})();
