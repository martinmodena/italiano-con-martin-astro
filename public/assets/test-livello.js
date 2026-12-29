// Test di livello di italiano. Dati e testi arrivano dal JSON #test-dati della pagina
// (scripts/create-level-test.mjs). Il «motore» non tocca la pagina: lo prova anche
// scripts/audit-level-test.mjs con studenti simulati.
(function () {
  const LIVELLI = ['a1', 'a2', 'b1', 'b2', 'c1'];
  const PASSA = 6; // risposte giuste su 8 per superare un livello
  const QUASI = 4; // da qui in su, nel livello non superato, «sei già a buon punto»

  // ---- Motore -------------------------------------------------------------
  // stato = { partenza, versione, risposte: [{ id, livello, posto, scelta }] }; scelta = indice o -1 (non lo so)
  function punti(stato, livello) {
    const date = stato.risposte.filter((r) => r.livello === livello);
    const giuste = date.filter((r) => r.scelta === 0).length;
    return { date: date.length, giuste, sbagliate: date.length - giuste };
  }

  // 'superato' | 'fallito' | 'aperto' | 'nuovo'
  function esito(stato, livello, prove) {
    const p = punti(stato, livello);
    if (!p.date) return 'nuovo';
    // Si chiude prima della fine solo quando non si può più arrivare nemmeno a «quasi».
    if (prove - p.sbagliate < QUASI) return 'fallito';
    if (p.date < prove) return 'aperto';
    return p.giuste >= PASSA ? 'superato' : 'fallito';
  }

  // Livello della prossima domanda, oppure null se il test è finito.
  function prossimoLivello(stato, prove) {
    let i = LIVELLI.indexOf(stato.partenza);
    let e = esito(stato, LIVELLI[i], prove);
    if (e === 'nuovo' || e === 'aperto') return LIVELLI[i];
    if (e === 'superato') {
      for (i += 1; i < LIVELLI.length; i += 1) {
        e = esito(stato, LIVELLI[i], prove);
        if (e === 'fallito') return null;
        if (e !== 'superato') return LIVELLI[i];
      }
      return null;
    }
    for (i -= 1; i >= 0; i -= 1) {
      e = esito(stato, LIVELLI[i], prove);
      if (e === 'superato') return null;
      if (e !== 'fallito') return LIVELLI[i];
    }
    return null;
  }

  function risultato(stato, prove) {
    const superati = LIVELLI.filter((l) => esito(stato, l, prove) === 'superato');
    const livello = superati.length ? superati[superati.length - 1] : 'pre';
    const dopo = LIVELLI[livello === 'pre' ? 0 : LIVELLI.indexOf(livello) + 1];
    const quasi = dopo && punti(stato, dopo).giuste >= QUASI ? dopo : null;
    return { livello, quasi };
  }

  globalThis.TestLivello = { LIVELLI, PASSA, QUASI, punti, esito, prossimoLivello, risultato };
  if (typeof document === 'undefined') return;

  // ---- Pagina -------------------------------------------------------------
  const radice = document.getElementById('test');
  const nodoDati = document.getElementById('test-dati');
  if (!radice || !nodoDati) return;
  const { domande, temi, letture, ui } = JSON.parse(nodoDati.textContent);
  const PROVE = domande.a1.length;
  const CHIAVE = 'test-livello';
  const perId = {};
  Object.values(domande).forEach((posti) => posti.forEach((posto) => posto.forEach((d) => (perId[d.id] = d))));

  const memoria = {
    leggi() {
      try {
        const s = JSON.parse(localStorage.getItem(CHIAVE)) || {};
        if (s.stato && !s.stato.risposte.every((r) => perId[r.id])) delete s.stato;
        return s;
      } catch {
        return {};
      }
    },
    scrivi(dati) {
      try {
        localStorage.setItem(CHIAVE, JSON.stringify({ ...memoria.leggi(), ...dati }));
      } catch {
        /* navigazione privata: il test funziona lo stesso, senza ripresa */
      }
    },
  };

  let stato = null;
  let audio = null;

  function el(tag, attributi, ...figli) {
    const nodo = document.createElement(tag);
    Object.entries(attributi || {}).forEach(([k, v]) => {
      if (v === null || v === undefined || v === false) return;
      if (k === 'onclick') nodo.addEventListener('click', v);
      else nodo.setAttribute(k, v === true ? '' : v);
    });
    figli.flat().forEach((f) => f !== null && f !== undefined && nodo.append(f));
    return nodo;
  }
  const riempi = (testo, valori) => testo.replace(/\{(\w+)\}/g, (_, k) => valori[k]);
  // Le domande e i brani sono italiani anche nelle pagine straniere.
  const it = (tag, attributi, ...figli) => el(tag, { ...attributi, lang: 'it', translate: 'no' }, ...figli);
  // «*forma*» nei testi tradotti è una forma italiana.
  const ricco = (testo) => testo.split('*').map((p, i) => (i % 2 ? it('em', {}, p) : p));

  function mostra(nodo, fuoco) {
    if (audio) audio.pause();
    audio = null;
    radice.replaceChildren(nodo);
    // Durante il test e nel risultato la presentazione sparisce: conta la domanda.
    document.body.classList.toggle('tl-attivo', Boolean(stato));
    if (!fuoco) return;
    fuoco.setAttribute('tabindex', '-1');
    fuoco.focus({ preventScroll: true });
    const alto = radice.getBoundingClientRect().top;
    if (alto < 90 || alto > window.innerHeight * 0.3) radice.scrollIntoView({ block: 'start', behavior: 'instant' });
  }

  // Ordine delle opzioni: mescolato, ma sempre uguale per la stessa domanda nello stesso test.
  function ordine(d) {
    let seme = stato.seme;
    for (const c of d.id) seme = Math.imul(seme ^ c.charCodeAt(0), 2654435761) >>> 0;
    const indici = d.opz.map((_, i) => i);
    for (let i = indici.length - 1; i > 0; i -= 1) {
      seme = (Math.imul(seme ^ (seme >>> 15), 2246822507) + 0x9e3779b9) >>> 0;
      const j = seme % (i + 1);
      [indici[i], indici[j]] = [indici[j], indici[i]];
    }
    return indici;
  }

  function comincia(partenza) {
    const versione = memoria.leggi().versione === 0 ? 1 : 0;
    stato = { partenza, versione, seme: Math.floor(Math.random() * 4294967296), risposte: [] };
    memoria.scrivi({ stato, versione });
    domanda(true);
  }

  function inizio(fuoco) {
    stato = null;
    const salvato = memoria.leggi().stato;
    const titolo = el('h2', {}, ui.inizio.titolo);
    const ripresa =
      salvato && salvato.risposte.length
        ? el(
            'div',
            { class: 'tl-ripresa' },
            el('span', {}, ui.riprendi),
            el(
              'button',
              {
                type: 'button',
                class: 'button primary',
                onclick: () => {
                  stato = salvato;
                  domanda(true);
                },
              },
              ui.continua
            )
          )
        : null;
    mostra(
      el(
        'div',
        { class: 'tl-scheda' },
        ripresa,
        titolo,
        el('p', { class: 'tl-aiuto' }, ui.inizio.aiuto),
        el(
          'div',
          { class: 'tl-partenze' },
          ui.inizio.scelte.map(([livello, nome, testo]) =>
            el('button', { type: 'button', class: 'tl-partenza', onclick: () => comincia(livello) }, el('strong', {}, nome), el('span', {}, testo))
          )
        ),
        el('p', { class: 'tl-nota' }, ui.inizio.regola)
      ),
      fuoco ? titolo : null
    );
  }

  function lettoreAudio(d) {
    const errore = el('p', { class: 'tl-errore', role: 'status' });
    const etichetta = el('span', {}, ui.ascolta);
    const bottone = el('button', { type: 'button', class: 'button secondary tl-audio' }, el('span', { 'aria-hidden': 'true' }, '▶'), etichetta);
    bottone.addEventListener('click', () => {
      if (!audio) {
        audio = new Audio(`/assets/test-livello/${d.id}.mp3`);
        const questo = audio;
        audio.addEventListener('ended', () => {
          bottone.classList.remove('suona');
          etichetta.textContent = ui.riascolta;
        });
        audio.addEventListener('error', () => {
          bottone.classList.remove('suona');
          errore.textContent = ui.audioErrore;
          if (audio === questo) audio = null;
        });
      }
      errore.textContent = '';
      audio.currentTime = 0;
      bottone.classList.add('suona');
      audio.play().catch(() => bottone.classList.remove('suona'));
    });
    return el('div', { class: 'tl-ascolto' }, bottone, errore);
  }

  function domanda(fuoco) {
    const livello = prossimoLivello(stato, PROVE);
    if (!livello) return fine(true);
    const fatte = punti(stato, livello).date;
    const d = domande[livello][fatte][stato.versione];
    const numero = stato.risposte.length + 1;
    let scelta = null;

    const avanti = el('button', { type: 'button', class: 'button primary tl-avanti', disabled: true }, ui.avanti);
    const opzioni = [...ordine(d), -1].map((i) => {
      const input = el('input', { type: 'radio', name: 'risposta', value: String(i) });
      input.addEventListener('change', () => {
        scelta = i;
        avanti.disabled = false;
      });
      const testo = i === -1 ? el('span', {}, d.tipo === 'ascolto' ? `${ui.nonSo} / ${ui.salta}` : ui.nonSo) : it('span', {}, d.opz[i]);
      return el('label', { class: i === -1 ? 'tl-opzione tl-nonso' : 'tl-opzione' }, input, testo);
    });

    const testoDomanda = it('legend', { class: 'tl-domanda' });
    d.q.split('___').forEach((pezzo, i) => {
      if (i) testoDomanda.append(el('span', { class: 'tl-vuoto', role: 'img', 'aria-label': '…' }));
      testoDomanda.append(pezzo);
    });

    const titolo = el('h2', { class: 'tl-numero' }, riempi(ui.domanda, { n: numero }));
    const modulo = el(
      'form',
      { class: 'tl-scheda' },
      el(
        'div',
        { class: 'tl-testa' },
        titolo,
        el(
          'span',
          { class: 'tl-punti', 'aria-hidden': 'true' },
          domande[livello].map((_, i) => el('i', { class: i < fatte ? 'fatto' : i === fatte ? 'ora' : null }))
        )
      ),
      el('p', { class: 'tl-tipo' }, ui.tipi[d.tipo]),
      d.tipo === 'lettura' ? it('div', { class: 'tl-brano' }, d.testo.split('\n').map((r) => el('p', {}, r))) : null,
      d.tipo === 'ascolto' ? lettoreAudio(d) : null,
      el('fieldset', { class: 'tl-opzioni' }, testoDomanda, opzioni),
      el(
        'div',
        { class: 'tl-azioni' },
        numero > 1
          ? el(
              'button',
              {
                type: 'button',
                class: 'tl-link',
                onclick: () => {
                  stato.risposte.pop();
                  memoria.scrivi({ stato });
                  domanda(true);
                },
              },
              `← ${ui.indietro}`
            )
          : el('button', { type: 'button', class: 'tl-link', onclick: () => inizio(true) }, `← ${ui.ricomincia}`),
        avanti
      )
    );
    modulo.addEventListener('submit', (e) => {
      e.preventDefault();
      if (scelta === null) return;
      stato.risposte.push({ id: d.id, livello, posto: fatte, scelta });
      memoria.scrivi({ stato });
      domanda(true);
    });
    avanti.type = 'submit';
    mostra(modulo, fuoco ? titolo : null);
  }

  function elencoTemi(chiavi, daFare) {
    return el(
      'ul',
      { class: 'tl-temi' },
      chiavi.map((k) => {
        const t = temi[k];
        return el('li', {}, t.url ? el('a', { href: t.url }, ricco(t.nome)) : [...ricco(t.nome), daFare ? el('small', {}, ` (${ui.risultato.inLezione})`) : null]);
      })
    );
  }

  function fine(fuoco) {
    const r = ui.risultato;
    const { livello, quasi } = risultato(stato, PROVE);
    memoria.scrivi({ stato: null });
    const nome = livello === 'pre' ? r.pre : livello.toUpperCase();
    const risposte = stato.risposte.map((x) => ({ ...x, d: perId[x.id] }));
    const unici = (lista) => [...new Set(lista)];
    // Prima i livelli più bassi: è da lì che conviene ripassare.
    const perLivello = [...risposte].sort((x, y) => LIVELLI.indexOf(x.livello) - LIVELLI.indexOf(y.livello));
    const sbagliati = unici(perLivello.filter((x) => x.scelta !== 0).map((x) => x.d.tema));
    const daRipassare = sbagliati.slice(0, 5);
    const forti = unici(
      [...perLivello]
        .reverse()
        .filter((x) => x.scelta === 0)
        .map((x) => x.d.tema)
    )
      .filter((k) => !sbagliati.includes(k))
      .slice(0, 5);

    const nomiTemi = daRipassare
      .slice(0, 3)
      .map((k) => temi[k].wa ?? temi[k].nome)
      .map((n) => n.charAt(0).toLowerCase() + n.slice(1))
      .join(', ');
    const messaggio = riempi(r.messaggio, { livello: nome, temi: nomiTemi ? riempi(r.messaggioTemi, { temi: nomiTemi }) : '' });
    const suLetture = livello === 'pre' ? 'a1' : livello;
    const titolo = el('h2', { class: 'tl-livello' }, el('small', {}, r.sopra), el('span', {}, nome));

    mostra(
      el(
        'div',
        { class: 'tl-scheda tl-risultato' },
        titolo,
        el(
          'ol',
          { class: 'tl-scala', 'aria-hidden': 'true' },
          LIVELLI.map((l) =>
            el('li', { class: LIVELLI.indexOf(l) <= LIVELLI.indexOf(livello) ? 'raggiunto' : l === quasi ? 'quasi' : null }, l.toUpperCase())
          )
        ),
        quasi ? el('p', { class: 'tl-quasi' }, document.documentElement.lang === 'ja' ? riempi(r.quasi, { livello: quasi.toUpperCase() }) + '。' : `${nome}, ${riempi(r.quasi, { livello: quasi.toUpperCase() })}.`) : null,
        el('p', { class: 'tl-descrizione' }, ricco(r.descrizioni[livello])),
        el(
          'div',
          { class: 'tl-colonne' },
          el('div', {}, el('h3', {}, r.ripassa), daRipassare.length ? elencoTemi(daRipassare, true) : el('p', {}, r.ripassaVuoto)),
          forti.length ? el('div', {}, el('h3', {}, r.forti), elencoTemi(forti)) : null,
          el(
            'div',
            {},
            el('h3', {}, r.leggi),
            el(
              'ul',
              { class: 'tl-temi' },
              letture[suLetture].map(([url, t]) => el('li', {}, it('a', { href: url }, t))),
              el('li', {}, el('a', { href: ui.indici[suLetture] }, riempi(r.tutte, { livello: suLetture.toUpperCase() })))
            )
          )
        ),
        el(
          'div',
          { class: 'tl-cta' },
          el('h3', {}, r.ctaTitolo),
          el('p', {}, `${r.parlare} ${r.cta}`),
          el(
            'a',
            { class: 'button light', href: `https://wa.me/393280555034?text=${encodeURIComponent(messaggio)}`, target: '_blank', rel: 'noopener' },
            r.ctaBottone
          )
        ),
        el(
          'details',
          { class: 'tl-risposte' },
          el('summary', {}, r.risposte),
          el(
            'ol',
            {},
            risposte.map(({ d, scelta }) =>
              el(
                'li',
                { class: scelta === 0 ? 'giusta' : 'sbagliata' },
                it('p', { class: 'tl-r-domanda' }, d.q.replace('___', '…')),
                d.tipo === 'ascolto' ? el('p', { class: 'tl-r-audio' }, `${r.testoAudio}: `, it('span', {}, `«${d.testo}»`)) : null,
                scelta === 0
                  ? null
                  : el('p', {}, `${r.tua}: `, scelta === -1 ? ui.nonSo : it('span', {}, d.opz[scelta])),
                el('p', {}, `${r.giusta}: `, it('strong', {}, d.opz[0])),
                el('p', { class: 'tl-r-perche' }, ricco(d.perche))
              )
            )
          )
        ),
        el('button', { type: 'button', class: 'button secondary', onclick: () => inizio(true) }, r.rifai)
      ),
      fuoco ? titolo : null
    );
  }

  inizio(false);
})();
