# Checklist audit legale — 20 punti
Aggiornata il 1 dicembre 2026. Mandato originale del 26 novembre 2026, conversazione Audit legale app. Numerazione 1–20 recuperata dal contesto; formulazioni dei titoli sintetizzate, non trascrizione integrale. Bozza di audit tecnico-legale da revisionare professionalmente.

**Perimetro:** repository sito-personale, branch crm/brevo-newsletter, PR #30. Verifica mirata dei file sotto indicati, non scansione integrale del repository né audit live degli account. mentalpro.it e dormirefacile.com sono esterni e richiedono verifica autonoma. Nessuna modifica legale o di produzione autorizzata automaticamente. Procedere un punto alla volta: riscontro, proposta, diff, verifica, approvazione. Non rimuovere funzionalità né inventare dati aziendali. Gli stati descrivono le evidenze disponibili, non certificano la conformità.

Legenda: P = parziale (esistono evidenze o predisposizioni, restano verifiche/modifiche); V = da verificare; R = da completare prima dell'eventuale vendita o servizio a pagamento, verificando comunque ciò che si offre oggi. Nessun punto chiuso integralmente in questo audit preliminare.

| N. | Requisito originale sintetizzato | Stato | Riscontro | Intervento e verifica necessari |
|---|---|---|---|---|
| 1 | Privacy Policy | P | privacy/index.html: titolare, finalità, diritti, Zoho, Brevo, questionari locali; sezioni storiche incoerenti. Bozza CRM/tracciamenti disponibile. | Armonizzare testo e indice; completare art. 13, ruoli, conservazione, trasferimenti, tracking email, versionamento. Approvare testo e verificare account. |
| 2 | Termini e condizioni | R | termini/index.html non trovato; non è una ricerca esaustiva. Portale rinvia ai siti di vendita; modulo Assetto Biologico disattivato. | Verificare condizioni d'uso e prestazioni già offerte; redigere condizioni di vendita/servizi e consegna digitale prima di contratti a distanza. Audit separato dei siti esterni. |
| 3 | Diritto di recesso | R | recesso/index.html non trovato; nessun checkout in portale nei percorsi esaminati. | Disciplina applicabile ai contratti a distanza B2C, modalità e modulo di recesso; verificare eccezioni/consenso per contenuti digitali e servizi, anche su siti esterni. |
| 4 | Cookie Policy | P | cookie/index.html presente; banner ancora descritto come in preparazione e mancano due chiavi localStorage. | Integrare Diario PRO e Turni, CMP, future categorie GA4/Ads/Meta/TikTok; inventario effettivo con durata e dominio, no cookie inventati. |
| 5 | Banner e consenso cookie | P | assets/cookie-consent.js: statistiche/marketing default disabilitati, Google Consent Mode denied, preferenze riapribili, autoClear vuoto. | QA reale CMP, rifiuto, revoca, no traffico preventivo, prova del consenso, Basic Consent Mode per eventuali tag, allowlist pagine non sensibili. Nessuna attivazione ora. |
| 6 | Form e consensi | P | Brevo TEST #2: otto PASS riferiti; #1 trasferita e inattiva secondo operatore. 15 test link browser offline PASS. | Verificare #1 vs #2, modulo mobile reale, testo, prova DOI e versione; tracking email facoltativo e separato; due link DOI distinti entrambi confermati non testati. |
| 7 | Minimizzazione dei dati | P | QA questionari e tre diari in locale superate; link newsletter senza referrer o dati sanitari. | Estendere verifica a tutti i form/percorsi, risorse esterne, CRM, conservazione e future campagne; nessun dato o inferenza sanitaria verso tracker. |
| 8 | SDK, servizi terzi, DPA e font | P | GitHub Pages, jsDelivr CookieConsent, CDN animazioni, immagini remote, Zoho e Brevo documentati. | Inventario completo anche font, versioni/librerie, rete, DPA dove applicabili, ruoli, subresponsabili, trasferimenti e garanzie; preferire risorse locali ove opportuno. |
| 9 | Dark pattern | P | Invito newsletter facoltativo, strumenti e guida accessibili, opzioni banner distinte in codice. | Verifica visiva e usabilità del rifiuto/revoca, moduli, CTA, checkout e offerte; nessuna pressione indebita o opzione preselezionata. |
| 10 | Trasparenza di costi, rinnovi e disdette | R | Pagina Mental Pro rinvia prezzi/acquisti al sito esterno; nessun checkout nel portale esaminato. | Verificare prezzi/IVA/spedizione/costi totali, rinnovi e cancellazione dove applicabili; nessun abbonamento presunto. Audit separato dei funnel. |
| 11 | Recensioni autentiche | V | Non è stata svolta verifica esaustiva delle recensioni né della loro provenienza. | Inventariare eventuali recensioni/testimonianze, documentare autenticità e modalità di verifica, evitare claim non dimostrati. |
| 12 | Promesse commerciali dimostrabili | P | Disclaimer e formulazioni prudenti su homepage, Mental Pro e questionari; landing Assetto Biologico contiene copy promozionale non revisionato integralmente. | Audit claim, prove e limiti; per integratori verificare claim autorizzati e materiale pubblicitario. Non confondere disclaimer con conformità. |
| 13 | Alt delle immagini | P | Alcune immagini homepage/landing/Mental Pro con alt descrittivo. | Inventario di tutte le immagini, decorative con alt vuoto, informative con descrizione adeguata; test automatizzati e manuali. |
| 14 | Contrasto 4,5:1 | V | Nessuna misurazione completa disponibile. | Test WCAG AA: 4,5:1 testo normale, 3:1 testo grande ove applicabile, componenti e stati focus; correggere senza alterare identità grafica. |
| 15 | Tastiera, focus, Esc, label | P | Focus-visible, skip link e label presenti in alcuni file; QA mobile non è audit accessibilità. | Test tastiera, focus order, Esc, menu/modali, campi, etichette e screen reader; verificare eventuali requisiti applicabili. |
| 16 | Dati aziendali nel footer | P | Nome, ruolo e link contatti/privacy presenti; recapiti nell'informativa. | Verificare dati obbligatori effettivi, inclusi eventuale P.IVA e dati professionali/impresa se applicabili; non inventare valori. |
| 17 | Tutela dei minori (14 anni) | V | Nessuna procedura specifica verificata per newsletter e servizi. | Valutare destinatari ed età, informativa chiara, consenso genitoriale se applicabile sotto 14 anni nei servizi della società dell'informazione offerti direttamente e fondati sul consenso; evitare raccolte di età non necessarie. |
| 18 | Email e disiscrizione | P | Revoca marketing e posta di servizio separate, test riferito PASS; DOI/benvenuto testati. | Verificare tracking individuale aperture/clic, opt-in specifico e revoca selettiva, impostazioni Free e modelli; allineare #1 e versione informativa. |
| 19 | Licenze | V | LICENSE alla radice non trovato; non implica assenza di licenze sui singoli materiali. | Inventario font, immagini, librerie, testi, questionari, PDF e contenuti digitali; documentare licenze/attribuzioni e diritti di distribuzione. |
| 20 | Cancellazione account e dati entro 30 giorni | P | Nessun account nei percorsi esaminati; diritti indicati e cancellazione locale diari testata. | Procedura per richieste e dati Brevo/Zoho, verifica identità proporzionata, cancellazione e comunicazione ai fornitori ove dovuta. Termine GDPR ordinario di risposta: un mese, non cancellazione indiscriminata entro 30 giorni; eccezioni/estensioni ex art. 12 e 17. |

Riepilogo: 13 parziali, 4 da verificare, 3 da completare in vista della vendita/servizi; nessuno integralmente chiuso. Priorità rilascio CRM: 1, 4, 5, 6, 7, 8, 17, 18, 20, con verifica delle altre voci pertinenti al portale attuale. I tracciamenti futuri non sono prerequisito per avviare newsletter senza tracking facoltativo: possono restare spenti fino a collaudo/approvazione.

## Evidenze e documenti
- privacy/index.html; cookie/index.html; assets/cookie-consent.js; assets/freebie-newsletter.js; index.html; contatti/index.html; assetto-biologico/index.html; mental-pro/index.html.
- docs/revisione-privacy-2026-11-27.md; docs/verbale-brevo-2026-12-01.md; docs/bozza-privacy-crm-tracciamenti-2026-12-01.md.
- QA browser run 46651249224: 9 combinazioni diari, 15 scenari collegamenti newsletter (5 pagine x 3 profili), intercettazione offline; run 46651249355 CRM service e 46651249263 Autovalutazione riusciti. Non provano funzionamento live del modulo esterno, conformità CMP o assenza globale di tracker.
- GDPR artt. 12, 13, 17: https://eur-lex.europa.eu/legal-content/IT/TXT/?uri=CELEX%3A32016R0679
- Garante, minori: https://www.garanteprivacy.it/temi/minori
- Garante, tracking pixel email: https://www.garanteprivacy.it/home/docweb/-/docweb-display/docweb/10241943 ; vademecum https://www.garanteprivacy.it/web/guest/home/docweb/-/docweb-display/docweb/10303585
- Le fonti normative non sostituiscono la verifica professionale e delle configurazioni effettive.

## Prossimo punto da approvare: 1 — Privacy Policy
Trovato: informativa esistente con riferimenti storici e sezioni CRM aggiunte. Proposta: armonizzare senza eliminare le tutele, inserire testo attuale CRM e sezioni distinte per tracking futuro Meta/TikTok/Google/email; specificare trattamenti realmente attivi, lasciare tracker spenti, non applicare finché dati account/DPA/retention mancanti non sono verificati. Diff concettuale e testi in docs/bozza-privacy-crm-tracciamenti-2026-12-01.md (sezioni 2 e 6). Verifica: confronto art. 13, controllo coerenza con modulo/consensi e provider, revisione del diff HTML prima del rilascio. Nessuna modifica alle pagine legali in questa sessione.

## Avanzamento GOAL — 1 dicembre 2026, seconda revisione

Mandato: completare in autonomia gli interventi preparatori sul branch, senza merge o pubblicazione. La numerazione qui usata corrisponde alla checklist già confermata dall'utente; non è disponibile la trascrizione integrale parola per parola del prompt originale, quindi non presentarla come tale.

### Modifiche effettive
| Punto | Stato aggiornato | Diff e evidenza | Restante |
|---|---|---|---|
| 1 | HTML predisposto, approvazione/accertamenti | privacy/index.html: armonizzazione riferimenti Zoho, Brevo, DOI, revoca, diritti, indice e tracking futuro; commit f2c5a7f | DPA, ruoli, trasferimenti, retention e stato effettivo tracking email; versione da allineare al modulo |
| 2 | Condizioni d'uso in HTML, vendita in bozza | condizioni-uso/index.html, collegata da home/contatti/privacy/cookie; docs/adempimenti-commerciali-diritti-e-fornitori.md | confermare dati e termini vendita, contratti servizi ed esterni; non attivare checkout |
| 3 | Modello e specifica pronti | stesso documento, modulo tipo e funzione di recesso art. 54-bis (dal 19/06/2026) | implementazione al checkout reale e revisione applicabilità; nessuna finta funzione |
| 4 | HTML aggiornato | cookie/index.html: tre chiavi locali, banner presente, servizi futuri e tracking email separato; f5359f9 | inventario cookie/CDN effettivo e aggiornamento alla data di attivazione |
| 5 | Default deny rinforzato, QA pendente | assets/cookie-consent.js: revision 1, stati Google sempre negati anche se scelta provvisoria accettata; 64e981a | test effettivo UI, nuova scelta informata/versione al lancio tag, modalità Basic, nessun tag attivo |
| 6 | Modulo e workflow collaudati in precedenza, nuova protezione form | 8 PASS riferiti Brevo, 15 PASS link browser; nessun invio nativo da cinque strumenti con CSP; form Assetto disabilitato | #1 parità, modulo live, tracking e prova/versione, verifica CSP browser |
| 7 | Protezione aggiunta | CSP connect-src none, form-action none sui cinque strumenti; questionario aveva CSP; no referrer; cinque commit 997744c..e8c6db5 | collaudo effettivo nuovo e controllo traffico produzione |
| 8 | Inventario ampliato | CDN GSAP 3.12.5, font locali Cormorant Garamond/Plus Jakarta Sans, CMP e fornitori in documento adempimenti | contratti e DPA di account, rete live, trasferimenti, licenze |
| 9 | Revisione mirata | invito facoltativo, strumenti liberi; banner non autorizza tracker futuri; Assetto prenotazioni sospese con canale generale separato | verifica visiva completa, futuri funnel, revoca e modalità rifiuto |
| 10 | Prezzo mantenuto, stato chiarito | Assetto: €497 esistente, non prenotabile; negozio-test senza checkout e noindex; modello checkout in docs | dati fiscali, prezzo totale, resi, upsell e condizioni effettive; siti esterni |
| 11 | Verifica markup, procedura definita | nessuna recensione attiva emersa nell'HTML esaminato; audit precedente contatori rimossi; registro prove proposto | confermare eventuali testimonial/offerte esterne e prova autenticità |
| 12 | Revisione mirata, procedura definita | audit scientifico pregresso; precisato stato Assetto e mantenuti disclaimer; registro claim proposto | revisione professionale completa, prove delle affermazioni e claim integratori |
| 13 | Verifica statica | immagini delle pagine esaminate dotate di alt; QA automatica prevista per markup renderizzato | qualità descrizioni/elementi dinamici e PDF |
| 14 | QA automatica predisposta | axe-core su 23 percorsi, report contrasto e regole WCAG | esito, correzioni e test manuale contrasto, anche mobile |
| 15 | QA automatica predisposta | verifica browser; link focus sulle nuove condizioni, skip/focus già in varie pagine; test CMP | risultati, tastiera e screen reader manuali, applicabilità EAA |
| 16 | Identità e contatti preservati | footer con nome/ruolo, Privacy, Contatti e nuove condizioni; nessun dato fiscale inventato | dati obbligatori reali, P.IVA quando applicabile, eventuali estremi professionali |
| 17 | Testo e procedura pronti | sezione Minori in privacy, procedura per consenso genitoriale se applicabile | verificare pubblico, configurazione Brevo e gestione pratica |
| 18 | Testo e procedura pronti | sezione tracciamento email, Garante 17/04/2026; revoca distinta; documentato opt-in facoltativo per progetto | effettivo setting Brevo Free e modelli/DOI/transazionali; nessun nuovo invio |
| 19 | Inventario ampliato | font, GSAP, CMP, immagini, questionari, PDF, contenuti e attribuzioni in documento adempimenti | acquisire licenze/versioni e autorizzazioni reali, non applicare licenza generale |
| 20 | Procedura diritti pronta | privacy con contatto, opposizione marketing e risposta entro un mese; procedura Zoho/Brevo e storage locale | test operativo richieste, cancellazione e retention, eccezioni e prova minima di revoca |

### Fonti e verifiche
Tutti gli HTML applicativi elencati nell'albero e i principali JS di produzione sono stati esaminati per form, immagini, riferimenti esterni, richieste e storage, in gruppi. Non equivale a verifica di tutti i binari, font, PDF o ogni riga di CSS. Le fonti normative sono nei documenti collegati. I test CRM service, Autovalutazione e Diari privacy risultano passati sul commit 080af847; il nuovo test legale (run 46656796654) si è fermato sul timeout del pulsante di rifiuto. Correzione del test per simulare navigazione non bot commit c62b7f2; esito da acquisire. Nessun PASS attribuito al nuovo test senza log. Non dichiarare 20/20 chiusi.

### Gate residui non aggirabili
1. Brevo: accesso account, tracking effettivo, DPA, quota Free, testo modulo, equivalenza #1/#2, versione consenso; test reali solo indirizzo autorizzato.
2. Zoho e hosting: accordi, ruoli, trasferimenti, retention effettiva; confermare tempi e procedure con titolare.
3. Licenze/prove e dati professionali/fiscali: documenti effettivi. Condizioni di vendita e recesso online solo dopo identificazione venditore, checkout, verifiche legali e approvazione.
4. QA: esito definitivo del nuovo test, eventuali correzioni e controlli manuali accessibilità; verifica modulo esterno e sito live al rilascio.
5. Nessun tracker, pubblico CRM, pagamento o trattamento salute attivato. Approvazione finale e verifica PR prima del merge. Gli altri domini non sono stati modificati.

Documenti: [bozza privacy e tracciamenti](bozza-privacy-crm-tracciamenti-2026-12-01.md), [adempimenti commerciali, diritti e fornitori](adempimenti-commerciali-diritti-e-fornitori.md), [verbale Brevo](verbale-brevo-2026-12-01.md).


### Esiti QA e correzioni accessibilità (1 dicembre 2026)
- Run [46658022623](https://github.com/Robyboscia/sito-personale/actions/runs/46658022623): banner/CMP 3 profili PASS, blocco invio moduli 7/7 PASS, audit automatico 23 pagine: zero immagini senza alt, zero richieste verso tracker noti, zero errori JS rilevati. Test offline con risorse esterne intercettate: non sostituisce verifica live.
- Axe ha rilevato contrasti insufficienti e nomi accessibili discordanti. Correzioni mirate in `87f08fb` e nel commit successivo; serve rilettura report del nuovo run, verifica manuale tastiera/lettore schermo e risoluzione di eventuali residui. Non dichiarare WCAG conforme.
- Font Cormorant Garamond e Plus Jakarta Sans: licenze upstream aggiunte in `fonts/`; riferimento licenza CookieConsent in `docs/licenses/` (versione CDN effettiva da confermare).
- Restano bloccanti verifica reale Brevo (modulo, consenso pixel, template, quota, parità #1/#2), DPA/retention dei fornitori, conferma fiscale e commerciale, verifiche live e approvazione pubblicazione. Checkout, pixel e pubblici personalizzati non attivati. Nessun merge.
