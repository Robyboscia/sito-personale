/* Modulo Assetto Biologico™ — prenotazioni sospese.
 * Non compilare/inviare: il modulo non è un canale di prenotazione attivo.
 * Alla futura attivazione, testare effettiva consegna PRIMA di riabilitare.
 */
(() => {
  "use strict";
  const form = document.getElementById("contact-form");
  if (!form) return;
  for (const el of form.querySelectorAll("input, textarea, button[type='submit']")) el.disabled = true;
  const status = document.getElementById("contact-form-status");
  if (status) status.textContent = "Modulo di prenotazione disabilitato. Per informazioni generali usa la pagina Contatti.";
  form.addEventListener("submit", event => {
    event.preventDefault();
    if (status) status.textContent = "Nessuna richiesta inviata: questo modulo è disabilitato.";
  });
})();
