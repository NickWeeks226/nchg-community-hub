// Google Analytics 4 with Consent Mode v2.
// Kept in its own file (not inline in index.html) so the Content Security
// Policy can forbid inline scripts. Everything starts as "denied";
// CookieConsent.tsx updates consent once the visitor makes a choice.
window.dataLayer = window.dataLayer || [];
function gtag() { dataLayer.push(arguments); }

gtag('consent', 'default', {
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied',
  analytics_storage: 'denied',
  functionality_storage: 'granted',
  personalization_storage: 'denied',
  security_storage: 'granted',
  wait_for_update: 500
});

gtag('js', new Date());
gtag('config', 'G-QZ19MYM39Z', {
  send_page_view: true,
  anonymize_ip: true,
  cookie_flags: 'SameSite=None;Secure'
});
