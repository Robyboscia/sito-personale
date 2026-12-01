# Audit legale — completamento documentale e procedure
1 dicembre 2026. Bozza interna non pubblicabile come contratto. Nessuna attivazione, ordine, invio, sincronizzazione CRM o modifica a main.

## Punti 2, 3, 10 — condizioni di vendita, recesso e checkout
Condizioni d'uso del portale informativo predisposte in /condizioni-uso/. Il prototipo negozio-test è noindex, non ha checkout reale e rimane tale; shop e Mental Pro rinviano al sito esterno. Assetto Biologico mantiene il prezzo esistente e la prenotazione sospesa; non promette la disponibilità immediata. Non attivare vendita o servizi a pagamento senza i dati del venditore e la revisione del percorso.

### Schema condizioni B2C da completare con dati effettivi
1. Venditore e contatti: [denominazione, sede, P.IVA, eventuale registro, recapiti, indirizzo reclami e resi]. Non ricavare i dati da altri siti senza conferma.
2. Oggetto: descrizione, quantità, prezzo totale comprensivo di imposte, consegna/spedizione e costi prima dell'ordine; condizioni di disponibilità; eventuali limiti geografici; compatibilità e funzionalità dei contenuti digitali. Nessun rinnovo implicito.
3. Contratto: riepilogo modificabile prima di ordinare, pulsante che esprima obbligo di pagamento, conferma su supporto durevole, condizioni scaricabili. Indicare pagamenti effettivamente disponibili e tempi di consegna. Per upsell/bump, scelte non preselezionate e prezzo separato, consenso esplicito, ordine e ricevuta coerenti.
4. Assistenza, garanzia legale di conformità, rimedi per difetti e contenuti digitali non conformi, garanzia commerciale aggiuntiva solo se definita e non limitativa dei diritti legali. Non inserire rinuncia generalizzata per integratori.
5. Recesso: in linea generale 14 giorni dalla consegna dei beni o dalla conclusione del contratto per servizi e contenuti digitali non su supporto materiale, fatte salve le eccezioni pertinenti. Informare prima dell'ordine su termini, costi del reso e indirizzo, rimborso, eccezioni specifiche. Rimborsare entro i termini di legge, con le eventuali facoltà di sospensione previste per i beni. Non subordinare il diritto a motivazioni, telefono, registrazione o acquisto successivo.
6. Contenuti digitali a pagamento: per esecuzione immediata prima della scadenza, ottenere consenso espresso all'inizio, riconoscimento della perdita del diritto nelle condizioni di legge e conferma contrattuale su supporto durevole. Non usare checkbox unica per condizioni, marketing e rinuncia. Per servizi, trattare separatamente richiesta di inizio durante il periodo e corrispettivo proporzionale/servizio completamente eseguito secondo legge. Verificare se specifici servizi sanitari ricadano in esclusioni senza presumere che tutte le consulenze siano escluse.
7. Funzione di recesso online: dal 19 giugno 2026 il D.Lgs. 209/2025 ha introdotto l'art. 54-bis del Codice del consumo. Per contratti a distanza conclusi mediante interfaccia online soggetti a recesso, predisporre funzione facilmente accessibile e disponibile durante il periodo, identificazione proporzionata del contratto, dichiarazione e conferma, ricevuta su supporto durevole con contenuto, data e ora. Non basta il solo modulo PDF o mailto. Nessuna finta funzione viene attivata ora, poiché non esiste il checkout reale.
8. Reclami e ADR applicabili; foro e diritti inderogabili del consumatore; non inserire link alla dismessa piattaforma ODR UE. Definire effettivi termini e recapiti prima della pubblicazione.

### Modulo tipo recesso (bozza per allegato, da completare con venditore)
Destinatario: [venditore, indirizzo geografico, recapito email].
Con la presente notifico il recesso dal contratto di vendita dei seguenti beni / prestazione dei seguenti servizi: [descrizione].
Ordinato il / ricevuto il: [data].
Nome e indirizzo del consumatore: [campi].
Data: [campo].
Firma: solo se trasmesso in formato cartaceo.
Questo modello non esclude altri modi legittimi di comunicare il recesso. Completare la funzione online sopra descritta al lancio del checkout.

## Punti 8, 19 — fornitori e proprietà intellettuale
| Componente | Evidenza | Azione necessaria |
|---|---|---|
| GitHub Pages | hosting e log IP dichiarati; repo statico | verificare termini di account, ruoli, retention e accordi/trasferimenti pertinenti |
| jsDelivr CookieConsent | import CDN vanilla-cookieconsent@3 | versione effettiva non pin, acquisire licenza e termini CDN; verificare cookie tecnici, preferire hosting locale se consentito |
| cdnjs | GSAP e ScrollTrigger 3.12.5 su Assetto | verificare licenza applicabile a quella versione e uso commerciale, inventario rete; non attribuire licenza MIT senza evidenza |
| Font locali | Cormorant Garamond e Plus Jakarta Sans, WOFF2 in fonts/ | acquisire esatti file licenza e attribuzioni della distribuzione usata; verificare provenienza e versione |
| Immagini | ritratti locali, copertina da dormirefacile.com, packshot mentalpro.it | confermare diritti e autorizzazioni; verificare risorse remote; non rimuovere o sostituire senza approvazione |
| Materiali | Diario PDF, Mappa 15 questionari + ACE e sorgenti, articoli e guide | verificare titolarità, traduzioni, licenze questionari, fonte ACE e permessi per riproduzione/distribuzione commerciale; non assumere che una citazione equivalga a licenza |
| Brevo | modulo esterno, DOI, email, CRM; test riferiti | scaricare DPA applicabile dal profilo/account, entità, subresponsabili, trasferimenti e retention; verificare tracking per contatto e Free |
| Zoho Mail | casella professionale | DPA nel proprio account; verificare regione, entità, subresponsabili, retention e backup |
| Google, Meta, TikTok | non attivati da questa revisione | DPA/termini, ruoli (anche contitolarità se applicabile), trasferimenti e garanzie; limitazioni health; niente pixel/lista prima del collaudo |
| Stripe, Worker e Turnstile | checkout non attivo; Worker sospeso/staging | non usare finché autorizzati e valutati, nessun acquisto o Cloudflare |

Il fatto che un font sia libero non sostituisce la copia della licenza applicabile. Non aggiungere una licenza generale al repository che possa concedere diritti non autorizzati sui testi e prodotti del titolare. L'inventario licenze non equivale a verifica dei diritti.

## Punti 11, 12 — recensioni e promesse
I precedenti audit scientifici 26/10 hanno rimosso contatori numerici non verificati e corretto claim diagnostici. Nelle pagine HTML ispezionate non è emerso un sistema di recensioni attivo; questo non dimostra l'autenticità di eventuali testimonial, post o siti esterni. Prima di pubblicare recensioni, registrare origine, consenso alla pubblicazione ove necessario, modalità ragionevoli di verifica e indicazione di eventuali incentivi; non modificare il senso delle recensioni. Non inventare testimonianze o classifiche.
Per ogni claim commerciale registrare testo, pagina, prova pertinente, data di riesame, responsabile, limitazioni e stato. Per integratori verificare claim autorizzati, condizioni d'uso, etichetta e avvertenze; non usare promesse di cura o diagnosi. Per servizi Assetto/BioSignal verificare ruolo professionale, protocollo, prezzo effettivo, modalità di consenso e tutela sanitaria prima dell'attivazione. I disclaimer non sostituiscono le verifiche di sostanza.

## Punti 16, 17, 18, 20 — procedura operativa privacy
1. Titolare: confermare identità, recapito già presente, contatti, eventuale P.IVA e dati obbligatori professionali/impresa prima di aggiornare footer e vendita. Non inventare DPO, sede, iscrizioni o dati fiscali. Il portale informativo ha già nome, ruolo, contatti e link legali.
2. Destinatari minori: newsletter destinata principalmente ad adulti; sotto 14 anni, quando ricorrono le condizioni art. 8 GDPR e art. 2-quinquies Codice, consenso di chi esercita la responsabilità genitoriale. Non raccogliere date di nascita a prescindere. Se non è possibile verificare l'autorizzazione, non attivare iscrizione del minore; sospendere invii e gestire richiesta documentando il minimo necessario. Nessuna profilazione pubblicitaria dei minori.
3. Canale richieste: privacy@drrobertoboscia.com. Registrare data ricezione, riferimento, tipo, scadenza e stato; verificare identità in modo proporzionato solo quando necessario. Rispondere di norma entro un mese; eventuale proroga motivata entro il primo mese nei casi ammessi (art. 12 GDPR). Non richiedere documenti d'identità sistematicamente.
4. Ricerca dati: Zoho Mail (messaggi e archivi), Brevo (contatto, liste, log consenso e revoca, tracking se attivo), eventuali altri sistemi effettivamente utilizzati. Non chiedere di trasmettere diari locali: utente può cancellarli dallo strumento o dal browser. Esportazioni già salvate sono autonome.
5. Revoca marketing: mantenere separata dalla posta di servizio necessaria. Non reinserire un contatto bloccato senza nuova scelta valida. Revoca tracking email separata; rifiuto cookie non modifica automaticamente il CRM. Per eventuali pubblici personalizzati, rimuovere/sincronizzare presso ciascun fornitore; al momento vietato caricare liste.
6. Cancellazione: valutare art. 17 e basi di conservazione; cancellare o anonimizzare i dati non più necessari, limitare accesso alle prove e al dato minimo di blocco per evitare ricontatti; comunicare ai destinatari ove dovuto. Non eliminare indiscriminatamente prove di consenso o dati soggetti a obbligo legale. Documentare esito e motivi di eventuale conservazione. Il termine ordinario riguarda la risposta, non un obbligo indiscriminato di eliminare tutto entro 30 giorni.
7. Retention proposta (da approvare e verificare tecnicamente): richieste generiche non contrattualizzate riesame a 12 mesi; lista marketing finché valida, riesame annuale; dati di blocco/prova per tempo giustificato e documentato; aperture/clic individuali solo con consenso e proposta 90 giorni; analytics evento/utente 2 mesi ove disponibile; dati contrattuali/fiscali secondo obblighi applicabili. Non pubblicare termini non realizzabili. Definire calendario, responsabile e procedura cancellazione/backup.
8. Incidenti: limitare accesso, MFA, revocare credenziali compromesse, registrare data, natura, conseguenze e misure. Valutare notifica al Garante entro 72 ore dalla conoscenza quando richiesta e comunicazione agli interessati in caso di rischio elevato. Nessuna chiave nel codice. Registro trattamenti da completare con dati effettivi e valutare DPIA prima di profilazione o trattamenti salute.
9. Brevo prima del rilascio: verificare impostazioni pixel per contatto, sconosciuto = no, newsletter/automazioni/transazionali, checkbox facoltativa non preselezionata e link revoca selettiva; se il piano gratuito non consente enforcement, tenere tracking individuale spento. Controllare anche DOI e due link distinti confermati; non ripetere gli 8 test già dimostrati salvo differenze. Modulo post-iscrizione da aggiornare, #1/#2 inattive fino al via libera. Allineare data/versione informativa. La scelta separata è prudenziale per questo progetto: il Garante 17/04/2026 ammette in linea di principio un consenso informato unico per email promozionali e pixel in determinate circostanze, non autorizza estensioni automatiche di consensi precedenti.
10. Nessun tracciamento web per il lancio CRM: il codice mantiene negati gli stati Google anche se sono salvate preferenze per funzioni non ancora disponibili; richiedere nuovo consenso specifico e alzare revisione al momento di attivare servizi effettivi. Escludere aree e dati sanitari. Per i servizi futuri consultare la bozza CRM e tracciamenti.

## Fonti
- Codice del consumo e modifiche D.Lgs. 209/2025: https://www.normattiva.it/atto/caricaDettaglioAtto?atto.codiceRedazionale=26G00002&atto.dataPubblicazioneGazzetta=2026-01-08&tipoDettaglio=originario
- GDPR https://eur-lex.europa.eu/eli/reg/2016/679/oj
- AgID, ambito/esenzione microimprese servizi (da verificare sul caso concreto): https://accessibilita.agid.gov.it/domande-frequenti/
- Garante, pixel email https://www.garanteprivacy.it/home/docweb/-/docweb-display/docweb/10241943
- Brevo pixel https://help.brevo.com/hc/it/articles/37113920427922-Informazioni-sui-pixel-di-monitoraggio-delle-email-e-sulla-raccomandazione-della-CNIL-in-Brevo
- Zoho privacy https://www.zoho.com/privacy.html ; DPA account https://help.zoho.com/portal/en/kb/accounts/manage-your-zoho-account/articles/data-processing-addendum-17-11-2026
- Verificare contratto e configurazione effettivi per i servizi, non soltanto la documentazione pubblica.

## Gate finale
Non dichiarare il progetto conforme prima di esito delle verifiche. Nessuna vendita, pubblicazione, attivazione Brevo, pixel o matching CRM senza approvazione esplicita. Le bozze possono essere riesaminate tutte insieme; le condizioni giuridiche e operative rimaste sconosciute non possono essere chiuse per presunzione.

## Istruzioni account verificate
- Brevo: la guida ufficiale indica il DPA nella sezione Data Processing Agreement dei [Termini di servizio](https://www.brevo.com/legal/termsofuse/), non necessariamente come documento separato da scaricare dall'account. Archiviare testo/versione applicabile e prova dell'adesione, verificare elenco subresponsabili e trasferimenti. Nessuna firma o adesione effettuata qui.
- Zoho: l'amministratore può accedere a Zoho Accounts > Privacy > Data Processing Addendum > Initiate Now, indicare l'organizzazione e categorie effettive di dati, inviare la richiesta e firmare il documento ricevuto tramite Zoho Sign. La guida ufficiale aggiornata al 17/11/2026 è collegata sopra. Non compilare categorie sanitarie se il canale professionale non è autorizzato per tali dati. Nessuna richiesta/firma eseguita.
- Brevo: Impostazioni > Contatti > Consenso al monitoraggio dei pixel per contatto. La guida ufficiale conferma l'attributo nativo _PIXEL_TRACKING_CONSENT, stato Yes/No/vuoto, fonte e data, e la possibilità di impostare Unknown = No. Usare l'attributo nativo nel modulo, non un campo personalizzato che non controlli il tracking. Il link di revoca nativo è {{ revoke_open_pixel_tracking }}. Verificare quota Free e comportamento effettivo di ogni canale; nessuna modifica automatica dei contatti storici. Documentazione francese operativa, da applicare al progetto italiano secondo linee guida del Garante.

## Licenze recuperate da fonti upstream
Sono state aggiunte le licenze OFL 1.1 pubblicate nel repository Google Fonts per Cormorant Garamond e Plus Jakarta Sans in fonts/LICENSE-*.txt. Verificare che gli WOFF2 locali corrispondano alle distribuzioni/famiglie dichiarate e conservare attribuzioni originali. Licenza MIT CookieConsent v3.1.0 archiviata in docs/licenses come riferimento per quella versione: l'import CDN @3 non è ancora pin, quindi verificare la versione effettivamente servita. Nessuna licenza generale del sito e nessuna autorizzazione presunta per GSAP 3.12.5, immagini o questionari.
