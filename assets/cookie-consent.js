/* CookieConsent: no advertising/analytics scripts are loaded by this module.
   Future integrations must check acceptedCategory before injecting tracking tags. */
import * as CookieConsent from 'https://cdn.jsdelivr.net/npm/vanilla-cookieconsent@3/dist/cookieconsent.esm.js';
window.siteCookieConsent = CookieConsent;
// Google Consent Mode v2: default to denied. Future Google tags must
// be loaded only after this default has been established.
window.dataLayer = window.dataLayer || [];
window.gtag = window.gtag || function(){ window.dataLayer.push(arguments); };
window.gtag('consent', 'default', {
  ad_storage: 'denied',
  analytics_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied',
  functionality_storage: 'granted',
  security_storage: 'granted',
  wait_for_update: 500
});
function syncGoogleConsent() {
  // Neither purpose has a configured, approved tracking provider in this release.
  // Saved preferences alone do not authorize any future tag.
  const analytics = false;
  const marketing = false;
  window.gtag('consent', 'update', {
    analytics_storage: analytics ? 'granted' : 'denied',
    ad_storage: marketing ? 'granted' : 'denied',
    ad_user_data: marketing ? 'granted' : 'denied',
    ad_personalization: marketing ? 'granted' : 'denied'
  });
}
CookieConsent.run({
  // A new revision is mandatory before enabling a new purpose or provider.
  revision: 1,
  onConsent: syncGoogleConsent,
  onChange: syncGoogleConsent,
  guiOptions: { consentModal: { layout: 'box', position: 'bottom right', equalWeightButtons: true }, preferencesModal: { layout: 'box' } },
  categories: {
    necessary: { enabled: true, readOnly: true },
    analytics: { enabled: false, autoClear: { cookies: [] } },
    marketing: { enabled: false, autoClear: { cookies: [] } }
  },
  language: {
    default: 'it',
    translations: {
      it: {
        consentModal: {
          title: 'La tua privacy conta',
          description: 'Utilizziamo tecnologie necessarie al funzionamento del sito. Le funzioni di statistica e marketing sono in preparazione e non vengono attivate da questa scelta. Se verranno introdotte, ti chiederemo una nuova scelta informata. Puoi rifiutare i trattamenti facoltativi.',
          acceptAllBtn: 'Accetta tutti',
          acceptNecessaryBtn: 'Rifiuta non necessari',
          showPreferencesBtn: 'Personalizza',
          footer: '<a href="/privacy/">Privacy Policy</a> · <a href="/cookie/">Cookie Policy</a>'
        },
        preferencesModal: {
          title: 'Preferenze privacy',
          acceptAllBtn: 'Accetta tutti',
          acceptNecessaryBtn: 'Rifiuta non necessari',
          savePreferencesBtn: 'Salva preferenze',
          closeIconLabel: 'Chiudi',
          sections: [
            { title: 'Come utilizziamo i cookie', description: 'Puoi modificare la scelta in qualsiasi momento dal link Preferenze cookie nel sito.' },
            { title: 'Necessari', description: 'Tecnologie indispensabili per il funzionamento del sito e per ricordare la tua scelta.', linkedCategory: 'necessary' },
            { title: 'Statistiche (non ancora attive)', description: 'Google Analytics non è attivo in questa versione. Prima di introdurlo sarà richiesta una nuova scelta informata.', linkedCategory: 'analytics' },
            { title: 'Marketing (non ancora attivo)', description: 'Meta, Google Ads e TikTok non sono attivi in questa versione. Prima di introdurli sarà richiesta una nuova scelta informata.', linkedCategory: 'marketing' },
            { title: 'Informazioni', description: 'Consulta <a href="/privacy/">Privacy Policy</a> e <a href="/cookie/">Cookie Policy</a>.' }
          ]
        }
      }
    }
  }
});
document.addEventListener('click', (event) => {
  const link = event.target.closest('[data-cookie-preferences]');
  if (link) { event.preventDefault(); CookieConsent.showPreferences(); }
});
