# Bozza integrativa Privacy e Cookie Policy — CRM e tracciamenti
Revisione proposta 1 dicembre 2026. **Documento interno da approvare, non informativa pubblicata.** Non attiva tag, pixel, pubblici personalizzati né modifiche Brevo. Non costituisce attestazione di conformità. Applicare le modifiche una per volta secondo il protocollo di audit.

## 1. Riscontri e perimetro

- privacy/index.html: contiene sezioni Zoho, Brevo, questionari locali, conservazione e testo storico ancora riferito a contatti/moduli futuri. L'indice laterale non include tutte le sezioni aggiunte. Il titolare, i recapiti già indicati e le descrizioni delle funzioni esistenti vanno conservati e verificati, non sostituiti con dati inventati.
- cookie/index.html: parla di banner in preparazione e documenta soltanto la chiave del diario base; mancano Diario PRO e Turni & Sonno.
- assets/cookie-consent.js: importa CookieConsent da jsDelivr; categorie analytics e marketing non abilitate per default, comandi Google Consent Mode con stati iniziali denied. Non carica tag pubblicitari o di misurazione; autoClear non configurato. La presenza di questa predisposizione non garantisce il blocco di eventuali futuri script inseriti altrove.
- Il sito collega il modulo ospitato Brevo con un link fisso senza referrer o dati del questionario. Il collaudo desktop/iPhone SE/iPhone 13 su 5 pagine è passato nel run 46651249224, job 142655718525 (15 scenari; destinazione Brevo intercettata, nessuna iscrizione reale). Anche QA CRM e Autovalutazione risultano riuscite. Non è un test del modulo esterno reale o dei pixel.
- L'operatore Brevo ha riferito otto PASS sulla copia TEST #2; #1 è stata poi configurata e le due automazioni lasciate inattive. I test precedenti contengono aperture e clic/DOI nei report. Quindi non affermare che il tracking email è spento senza ispezionare tutte le impostazioni effettive dell'account e dei modelli (marketing, automazioni, transazionali).
- Meta, TikTok, Google Analytics/Ads: nell'integrazione e nel modulo di consenso esaminati non vengono caricati tag. Verificare anche gli altri percorsi, eventuali GTM, integrazioni server-side e domini mentalpro.it/dormirefacile.com prima di estendere questa affermazione. L'informativa di questo portale non copre automaticamente quei domini.

## 2. Testi proposti per privacy/index.html

I paragrafi seguenti sono materiale pronto per revisione editoriale. Le diciture [DA CONFERMARE] sono interne e bloccano la pubblicazione; le sezioni future si pubblicano come tali finché il trattamento non è effettivamente attivato. Non descrivere servizi inattivi come operativi.

### 2.1 Richieste e newsletter (sostituzione/armonizzazione delle sezioni esistenti)

Quando ci scrivi all'indirizzo professionale, trattiamo il tuo indirizzo email, i dati tecnici del messaggio e le informazioni necessarie per rispondere alla richiesta. Utilizziamo Zoho Mail. Per richieste riguardanti un prodotto o servizio la base giuridica è, ove applicabile, l'esecuzione di misure precontrattuali richieste da te (art. 6, par. 1, lett. b GDPR); per altre comunicazioni, il legittimo interesse a gestire la corrispondenza, nei limiti del necessario, previa verifica del bilanciamento (lett. f). Non inviare referti, risposte ai questionari o altri dati sanitari mediante questo canale. Scriverci non comporta l'iscrizione alla newsletter.

Se scegli di iscriverti alla newsletter, utilizziamo il tuo indirizzo email per inviarti guide, aggiornamenti, approfondimenti e offerte riguardanti libri, integratori, corsi e consulenze. L'iscrizione è facoltativa e si basa sul consenso (art. 6, par. 1, lett. a GDPR e art. 130 del Codice privacy). Puoi utilizzare gratuitamente gli strumenti e la guida senza iscriverti. Il modulo e l'invio delle comunicazioni sono gestiti con Brevo. L'iscrizione richiede una conferma tramite email (double opt-in). Registriamo le informazioni necessarie a documentare la scelta, la versione dell'informativa presentata, l'evento di conferma e l'eventuale revoca. La data scritta dall'automazione indica il passaggio del flusso e non sostituisce la registrazione dell'evento effettivo di conferma.

Puoi disiscriverti dalla newsletter in qualsiasi momento mediante il link nelle comunicazioni o contattando privacy@drrobertoboscia.com. La revoca non pregiudica la liceità dei trattamenti precedenti né impedisce le comunicazioni di servizio effettivamente necessarie che abbiano una base giuridica distinta.

### 2.2 Tracciamento nelle email (nuova sezione; subordinata a verifica impostazioni Brevo)

Per misurare l'interesse verso le comunicazioni, potremmo utilizzare immagini di tracciamento (pixel) e collegamenti individualizzati che rilevano aperture e clic, con informazioni come identificativo del messaggio, data e ora dell'interazione, dati tecnici della connessione e dispositivo ove rilevati. Il servizio di invio e misurazione è Brevo. Le informazioni possono essere associate al contatto per valutare l'efficacia delle comunicazioni e personalizzare i contenuti promozionali.

Per la misurazione individuale facoltativa chiediamo una scelta specifica e separata dall'iscrizione alla newsletter (art. 122 del Codice privacy e art. 6, par. 1, lett. a GDPR). Puoi ricevere la newsletter anche senza acconsentire alla misurazione. Puoi revocare il consenso al tracciamento tramite l'apposito link nelle email o contattandoci, senza necessariamente disiscriverti dalla newsletter. Non utilizziamo questi dati per ricavare informazioni sulla tua salute.

I dati tecnici necessari per consegnare i messaggi, gestire gli errori di recapito, confermare una richiesta o documentare le scelte di consenso sono distinti dalla profilazione commerciale. Eventuali statistiche realmente aggregate o misure di sicurezza e recapito che non richiedono consenso saranno utilizzate soltanto se ne ricorrono le condizioni, con informativa adeguata e senza monitoraggio individuale non autorizzato.

[DA CONFERMARE prima dell'uso: effettivi dati e modalità di misurazione, pixel e link riscritti, impostazione per contatto, comportamento per No/Unknown, disponibilità e funzionamento del link di revoca selettiva, trattamento delle email transazionali, conservazione, ruoli e trasferimenti. Nessun consenso storico è esteso automaticamente al tracking.]

### 2.3 Misurazione del sito (Google Analytics 4 — trattamento futuro)

Se attiveremo Google Analytics 4, lo utilizzeremo per comprendere in che modo le pagine informative consentite vengono consultate, misurare le visite e migliorare il sito. Il servizio può trattare informazioni tecniche sulla connessione e sul dispositivo, identificatori online e dati relativi agli eventi di navigazione configurati. Il fornitore è Google, secondo i termini applicabili all'account. Il tracciamento statistico sarà attivato soltanto dopo consenso alla categoria Statistiche, salvo una diversa configurazione effettivamente esente e documentata; per questo progetto si adotta la scelta prudenziale del consenso preventivo. Il rifiuto non limita la fruizione degli strumenti. Potrai cambiare scelta tramite Preferenze cookie.

Non trasmetteremo a Google risposte, punteggi, diari, risultati sanitari, dati wearable, email o altri identificativi diretti attraverso Analytics. Disattiveremo Google Signals, User-ID, raccolta automatica di dati forniti dall'utente, funzionalità pubblicitarie e collegamenti per il remarketing finché non approvati e verificati separatamente. Prima del rilascio, verificare gli eventi automatici e gli URL/titoli/referrer effettivamente inviati. [DA CONFERMARE: servizio attivo, entità contrattuale, eventi, impostazioni, conservazione, trasferimenti.]

### 2.4 Pubblicità e misurazione campagne (Meta, TikTok, Google Ads — trattamenti futuri)

Per valutare i risultati delle campagne e, ove consentito, mostrare annunci pertinenti, potremmo utilizzare Meta Pixel, TikTok Pixel e strumenti di conversione Google Ads. A seconda della configurazione, i servizi possono ricevere dati tecnici della connessione, identificatori online e informazioni sugli eventi di interazione sulle sole pagine ammesse. L'attivazione avverrà soltanto dopo consenso alla categoria Marketing. Il consenso è facoltativo e revocabile da Preferenze cookie. Le preferenze statistiche non autorizzano la pubblicità.

Non installeremo questi servizi nelle aree che raccolgono o mostrano informazioni sulla salute, né invieremo dati o segnali che rivelino o permettano di inferire condizioni di salute, interessi sanitari sensibili, risposte o risultati dei questionari. La limitazione riguarda anche URL, titoli, referrer, nomi di prodotti/eventi e parametri. Il consenso non autorizza usi vietati dalle condizioni delle piattaforme. Nessuna integrazione server-side, condivisione automatica di dati di contatto, enhanced conversions o advanced matching è autorizzata per default.

[DA CONFERMARE per ogni servizio prima dell'attivazione: entità e ruoli GDPR, termini/accordi, pagina e finalità ammesse, dati effettivi, eventi, durata, destinatari e trasferimenti. Non promettere il remarketing su un sito o su offerte classificate in categorie sensibili.]

### 2.5 Pubblici personalizzati e caricamento liste CRM (funzione futura, distinta)

Potremmo valutare, esclusivamente ove permesso dalla legge e dalle piattaforme, il confronto di indirizzi email con utenti delle piattaforme pubblicitarie per creare pubblici personalizzati (Meta Customer List Custom Audiences, Google Customer Match, TikTok Customer File Custom Audiences). Si tratta di una finalità distinta dall'invio della newsletter e dal semplice uso dei pixel. Se autorizzata, verrà richiesta una scelta dedicata, facoltativa e revocabile, con informativa sui destinatari, modalità di confronto e conservazione. L'hashing è una forma di pseudonimizzazione e non rende automaticamente anonimi gli indirizzi.

**Blocco interno di rilascio:** nessuna lista caricata o sincronizzata. Verificare prima la natura della lista, incluse inferenze sanitarie derivanti dall'origine e dall'offerta pubblicizzata, le condizioni account/piattaforme (in particolare categorie sensibili), i ruoli GDPR, il consenso specifico, la procedura di rimozione/revoca e l'eventuale necessità di DPIA. Non creare pubblici o lookalike basati su salute, uso di strumenti di autovalutazione, diari, acquisti di prodotti che rivelano condizioni sanitarie o interesse sanitario sensibile. Se non è possibile dimostrare l'ammissibilità, mantenere la funzione disattivata anche in presenza di consenso. Il testo precedente non autorizza ora il trattamento.

### 2.6 Fornitori, trasferimenti, conservazione e diritti (integrazione delle sezioni esistenti)

Elencare i fornitori realmente utilizzati e per ciascuno identificare il ruolo in relazione al trattamento: GitHub Pages/risorse tecniche, Zoho Mail, Brevo; Google, Meta e TikTok solo se e quando attivati. Non qualificare tutti automaticamente come responsabili. Specificare i destinatari, eventuali trasferimenti fuori SEE e relative garanzie (decisione di adeguatezza o clausole contrattuali standard e misure aggiuntive, ove applicabili), e come ottenere informazioni sulle garanzie.

Conservare il recapito per l'invio finché il consenso è valido e l'iscrizione attiva, con criteri di riesame periodico; dopo la revoca conservare soltanto ciò che serve a impedire ulteriori invii e a documentare le scelte nei limiti giustificati. Separare conservazione dei messaggi di servizio, log di consegna, prova DOI, interazioni email, dati Analytics e pubblicitari. Definire e attuare criteri e termini effettivi prima della pubblicazione; non inventare scadenze. Proposta interna da approvare: eventi individuali email 90 giorni; analytics 2 mesi al livello evento/utente dove configurabile; pubblici pubblicitari e log di eventi limitati al minimo necessario, senza conservare liste sensibili; revisione annuale dei contatti marketing senza basarla su tracciamento non autorizzato. Verificare fattibilità tecnica, termini contrattuali e limiti del piano gratuito prima di trasformare le proposte in promesse agli interessati. Conservazione della prova e dei dati di blocco commisurata all'esigenza documentale e ai termini applicabili, da definire con il titolare.

Conservare i diritti già indicati (accesso, rettifica, cancellazione, limitazione, portabilità ove applicabile, opposizione, reclamo al Garante), esplicitando la revoca distinta dei consensi: newsletter, monitoraggio individuale email, statistiche del sito, pubblicità e, solo se autorizzati, pubblici personalizzati. Verificare che revoca e richieste siano attuabili presso i fornitori; evitare di cancellare indiscriminatamente la prova del consenso e della revoca.

Non vengono adottate decisioni individuali esclusivamente automatizzate con effetti giuridici o analogamente significativi mediante le funzioni previste dal portale; l'eventuale profilazione promozionale non va confusa con questa specifica nozione dell'art. 22. Verificare l'affermazione rispetto alle effettive configurazioni future.

## 3. Cookie Policy: testo e inventario da integrare

| Categoria | Servizio | Funzione | Stato prima del rilascio |
|---|---|---|---|
| Necessari | CookieConsent | Memorizza la scelta del visitatore | Modulo presente; rilevare nome, dominio, durata effettivi |
| Funzioni locali volontarie | Diario base, Diario PRO, Turni & Sonno | Salvataggio esplicito sul dispositivo | Presenti; separati da marketing e statistiche |
| Statistiche | Google Analytics 4 | Misurazione pagine ammesse | Non attivato dall'intervento; consenso richiesto prima di caricare tag |
| Marketing | Google Ads | Attribuzione conversioni consentite | Non attivato; verifiche pre-rilascio |
| Marketing | Meta Pixel | Misurazione campagne consentite | Non attivato; verifiche pre-rilascio |
| Marketing | TikTok Pixel | Misurazione campagne consentite | Non attivato; verifiche pre-rilascio |
| Esterno | Modulo Brevo ospitato | Newsletter su azione volontaria | Link esplicito, non iframe; trattamento sul servizio esterno da verificare |

I nomi e le durate dei cookie pubblicitari e analitici saranno aggiunti al momento del collaudo, rilevati dai dispositivi e confrontati con le configurazioni reali dei fornitori. Non riportare cookie ipotetici come presenti.

Completamento dell'inventario già presente: aggiungere localStorage roberto-boscia.sleep-pro.v2 (Diario PRO, salvataggio volontario/rimozione tramite strumento o browser) e dott-boscia-turni-sonno-diario-v1 (Turni & Sonno, salvataggio esplicito/rimozione tramite strumento o browser). Durata fino a cancellazione o rimozione del browser; non assegnare una scadenza programmata non presente. Conservare la riga roberto-boscia.sleep-diary.v1. Non far dipendere la disponibilità dei diari dal consenso marketing.

Testo proposto per la sezione Preferenze: «Le tecnologie necessarie consentono il funzionamento del sito e la gestione delle preferenze. Le tecnologie statistiche e pubblicitarie sono facoltative: se e quando attivate, verranno caricate soltanto dopo la tua scelta. Puoi rifiutarle tutte, scegliere per finalità o modificare la decisione in qualsiasi momento tramite Preferenze cookie. Non consideriamo il semplice utilizzo del sito un consenso.»

Distinguere la misurazione delle email dalla scelta cookie nel browser: le preferenze del sito non costituiscono consenso al pixel delle email. Collegare la sezione specifica dell'informativa privacy.

## 4. Copy delle scelte e requisiti tecnici

Proposta banner (solo dopo inventario e verifica): «Usiamo tecnologie necessarie al sito. Con il tuo consenso possiamo misurare le visite (Google Analytics) e le campagne pubblicitarie (Meta, TikTok e Google Ads), secondo i servizi effettivamente attivi. Puoi rifiutare i tracciamenti facoltativi o scegliere le preferenze.» Azioni con pari visibilità: Accetta tutti / Rifiuta non necessari / Personalizza; chiusura senza consenso facoltativo; link a Privacy e Cookie. Non mostrare interruttori come operativi per servizi non ancora disponibili.

Proposta checkbox newsletter, non preselezionata e necessaria esclusivamente per iscriversi: «Acconsento a ricevere via email la newsletter e comunicazioni commerciali su libri, integratori, corsi e consulenze. Ho letto l'informativa privacy e posso disiscrivermi in qualsiasi momento.»

Proposta seconda checkbox, autonoma, facoltativa e non preselezionata: «Acconsento al rilevamento individuale delle aperture e dei clic nelle email per misurarne l'efficacia e personalizzare le comunicazioni. Posso revocare questa scelta continuando a ricevere la newsletter.» Non pubblicarla prima di avere collegato l'attributo effettivo e collaudato la revoca.

Per pubblici personalizzati: non aggiungere ora una checkbox generica al modulo. Predisporre consenso distinto con elenco nominativo dei destinatari effettivamente ammissibili solo dopo verifica di eleggibilità, finalità, dati, conservazione e revoca sincronizzata.

Requisiti email Brevo: la documentazione corrente descrive la funzione Impostazioni > Contatti > Consenso al monitoraggio dei pixel per contatto. Verificare disponibilità nel piano Free e impostazione «Track contacts whose consent is unknown» = No. Verificare eventuale tracciamento residuo per clic, aperture e deliverability anche su automazioni e transazionali. Non presumere che modalità anonima sia sufficiente a esentare da consenso; verificare assenza di collegamento al singolo destinatario e condizioni dell'esenzione. Se non è possibile controllare i tracciamenti individuali con le opzioni gratuite, tenerli disabilitati o sospendere il rilascio del flusso interessato. Aggiungere link separato di revoca tracking supportato da Brevo ({{ revoke_open_pixel_tracking }} da collaudare) e mantenere link disiscrizione marketing. Non modificare Brevo in questo intervento.

## 5. Matrice di implementazione futura (non codice installato)

- Banner: default deny per analytics, ad_storage, ad_user_data, ad_personalization. Google Consent Mode v2 in modalità Basic: non caricare tag Google prima del consenso pertinente, nemmeno ping a scopo di misurazione. Separare GA4 e Google Ads e non inviare segnali pubblicitari quando è stata accettata soltanto la statistica. Evitare contenitori GTM globali non controllati.
- Allowlist esplicita per pagine ed eventi valutati come non sensibili; default deny anche dopo consenso per tutte le pagine non incluse. Escludere autovalutazione e relativi strumenti, Laboratorio e diari/calcolatori, guide o pagine che possano rivelare condizioni/interessi sanitari sensibili, BioSignal, moduli contatto o salute e checkout/prodotti che possano rivelare dati sensibili. Valutare singolarmente anche homepage e pagine generiche. Evitare raccolta automatica di URL/query/referrer/titoli e parametri non verificati; controllare anche la telemetria automatica dei tag. Se non è garantibile la non divulgazione di informazioni vietate, non caricare il tag. Non inviare dati pseudonimizzati sanitari tramite CAPI/Events API, server o liste.
- Revoca: interrompere invii successivi, applicare le procedure di revoca dei fornitori e pulizia dei cookie effettivamente rilevati ove tecnicamente possibile; per script che non possono essere disattivati in modo affidabile, prevedere ricaricamento sicuro dopo salvataggio delle preferenze. Non cancellare i diari per revocare cookie facoltativi. Aggiornare versione del consenso al mutare di finalità/servizi e richiedere nuove scelte quando necessario.
- Test con sessioni pulite desktop/mobile: nessun traffico ai tracker prima di consenso o dopo rifiuto; accettazione solo statistiche; solo marketing; revoca; persistenza scelte; assenza di eventi/URL/identificatori sensibili in ogni percorso; fallimento sicuro se CMP non disponibile; ispezione storage e richieste. Verificare separatamente il modulo Brevo ospitato, non controllato dal banner del portale. Non usare dati di salute reali nei test.
- Registri: conservare prova della scelta (versione testo, finalità, data e evento, stato e revoca) in modo proporzionato; verificare capacità del CMP locale e del provider, senza aggiungere un backend a pagamento. Documentare limiti della prova locale e soluzione gratuita prima dell'attivazione.
- Nessun ID pixel, API key o credenziale inventato; niente Cloudflare/Work/TinyFish a pagamento; nessun upload di contatti né attivazione automatica.

## 6. Diff previsto e approvazioni, un punto alla volta

| Punto | File/configurazione | Modifica prevista | Verifica |
|---|---|---|---|
| A — CRM e tracking email | privacy/index.html, modulo Brevo, modelli e impostazioni | Armonizzare sezioni storiche, aggiungere disclosure email, separare consensi e revoca, allineare versione informativa | Ispezionare DPA e impostazioni reali; test su solo contatto autorizzato con opt-out e opt-in tracking |
| B — Cookie e storage | cookie/index.html, assets/cookie-consent.js | Completare inventario locale, descrivere modulo presente e servizi non attivi, adeguare categorie e link | Sessioni pulite e test di rifiuto/revoca; nessun cambiamento ai dati dei diari |
| C — Google Analytics/Ads, Meta e TikTok | privacy/index.html, cookie/index.html, eventuali nuovi script | Sezioni future già predisposte; prima di attivare integrare solo tag consentiti e pagine ammesse | Verifica contratti/policy, traffico e storage, consensi, tempi, trasferimenti |
| D — Pubblici CRM | impostazioni Brevo e piattaforme, futura informativa dedicata | Soltanto se ammissibili: scelta dedicata, matching e cancellazione/revoca | Valutazione separata; niente upload finché non approvato |
| E — Rilascio | PR #30 e Brevo | Allineare versioni consenso, confermare termini e checklist, verificare differenze tra #1 e #2 | Approvazione esplicita, anteprima desktop/mobile, merge e attivazione solo in seguito |

Prima approvazione richiesta: punto A. La bozza comprende anche B/C/D ma non applica modifiche alle informative HTML, alle configurazioni o ai trattamenti. Verificare DPA applicabile all'account Brevo/Zoho, trasferimenti/subresponsabili, retention effettiva, impostazioni tracking, eventuale DPIA e competenza professionale prima del rilascio. Il testo definitivo deve riportare la versione/data effettiva, senza conservare riferimenti contraddittori a servizi inattivi. Nessun dato aziendale inventato.

## Fonti consultate

- GDPR: https://eur-lex.europa.eu/legal-content/IT/TXT/?uri=CELEX:32016R0679
- Garante, Linee guida cookie 10 giugno 2021: https://www.garanteprivacy.it/home/docweb/-/docweb-display/docweb/9677876
- Garante, provvedimento tracking pixel nelle email del 17 aprile 2026: https://www.garanteprivacy.it/home/docweb/-/docweb-display/docweb/10241943
- Garante, vademecum e-mail marketing (adeguamento entro 29 ottobre 2026): https://www.garanteprivacy.it/web/guest/home/docweb/-/docweb-display/docweb/10303585
- EDPB, Linee guida 2/2023, versione definitiva: https://www.edpb.europa.eu/documents/guideline/guidelines-22023-on-technical-scope-of-art-53-of-eprivacy-directive_en
- Brevo, consenso per contatto e revoca pixel: https://help.brevo.com/hc/it/articles/37114679474706-Informazioni-sui-pixel-di-monitoraggio-delle-email-e-sulla-raccomandazione-della-CNIL-in-Brevo (documentazione operativa sulla raccomandazione francese; la scelta prudenziale qui proposta per l'Italia tiene conto del provvedimento italiano)
- Brevo, DPA: https://help.brevo.com/hc/it/articles/15403782599570-Dove-posso-trovare-l-Accordo-per-il-trattamento-dei-dati-DPA
- Google Consent Mode: https://developers.google.com/tag-platform/security/concepts/consent-mode
- Google Ads, health in personalized advertising: https://support.google.com/adspolicy/answer/16701855?hl=en
- Google Ads, Customer Match: https://support.google.com/adspolicy/answer/6299717
- Meta, compliance: https://business.facebook.com/business/data-privacy/compliance
- TikTok, dati vietati: https://ads.tiktok.com/resources/help/article/about-notifications-of-potentially-prohibited-data-sharing-on-tiktok
- TikTok, termini dati business: https://ads.tiktok.com/i18n/official/policy/business-products-terms

Nessuna fonte pubblica sostituisce i termini contrattuali specifici dell'account e la verifica delle configurazioni.
