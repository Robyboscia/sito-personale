# Avanzamento tecnico DocBoscia

Questo registro coordina i cantieri. I dettagli operativi restano nelle checklist e nei verbali collegati.

| Cantiere | Evidenza verificata | Prossimo incremento |
| --- | --- | --- |
| Negozio | Base shop/cart-prototype be9a9d7. Nove test locali carrello/ordini passati. Il modello attuale è offline. | Adattatore Checkout solo test, importi dal catalogo server, persistenza e riconciliazione webhook. |
| CRM | PR #30 aperta in bozza, base 040f181, quattro check GitHub riusciti. Otto prove Brevo già conservate nel verbale. | Separare gli eventi di ordine dal marketing. Verificare revoca e prova dei consensi senza invii reali. |
| Privacy | Disponibile la checklist dei venti punti. Le modifiche legali seguono l'approvazione per punto. | Riesaminare i flussi nuovi e verificare documenti e impostazioni effettive dei fornitori. |
| QA | Test unitari negozio eseguiti localmente. Controlli CI CRM, questionari, diari e audit risultano verdi sulla base indicata. | Verificare le nuove integrazioni, poi eseguire QA mobile, accessibilità e regressioni. |

Riferimenti: [audit](checklist-audit-legale-20-punti.md), [piano Brevo](piano-brevo-nativo.md), [verbale Brevo](verbale-brevo-2026-12-01.md).

Lo sviluppo negozio prosegue separatamente da CRM. Servono un ambiente di test Stripe autorizzato per il collaudo con il provider e decisioni commerciali/fiscali per i valori reali. Nessun rilascio o merge autorizzato.
