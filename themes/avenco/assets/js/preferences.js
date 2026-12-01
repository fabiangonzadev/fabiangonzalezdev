'use strict';

const preferenceAge = 60 * 60 * 24 * 180;
const consentCookie = 'fg_analytics_v1';

function readCookie(name) {
  return document.cookie.split('; ').find(entry => entry.startsWith(name + '='))?.split('=')[1];
}

function writeCookie(name, value) {
  const secure = location.protocol === 'https:' ? '; Secure' : '';
  document.cookie = `${name}=${value}; Max-Age=${preferenceAge}; Path=/; SameSite=Lax${secure}`;
}

for (const link of document.querySelectorAll('[data-site-language]')) {
  link.addEventListener('click', () => writeCookie('fg_language', link.dataset.siteLanguage));
}

const banner = document.querySelector('#cookie-notice');
const preferenceButton = document.querySelector('[data-cookie-settings]');
const measurementId = document.body.dataset.analyticsId;

function clearAnalyticsCookies() {
  for (const entry of document.cookie.split('; ')) {
    const name = entry.split('=')[0];
    if (name !== '_ga' && !name.startsWith('_ga_')) continue;
    document.cookie = `${name}=; Max-Age=0; Path=/`;
    document.cookie = `${name}=; Max-Age=0; Path=/; Domain=${location.hostname}`;
  }
}

function enableAnalytics() {
  if (!measurementId || document.querySelector('[data-analytics-script]')) return;

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  gtag('consent', 'default', {
    analytics_storage: 'denied', ad_storage: 'denied',
    ad_user_data: 'denied', ad_personalization: 'denied'
  });
  gtag('consent', 'update', { analytics_storage: 'granted' });
  gtag('js', new Date());
  gtag('config', measurementId, { allow_google_signals: false, allow_ad_personalization_signals: false });

  const script = document.createElement('script');
  script.async = true;
  script.dataset.analyticsScript = '';
  script.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(measurementId);
  document.head.append(script);
}

const savedConsent = readCookie(consentCookie);
if (savedConsent === 'yes') enableAnalytics();
else clearAnalyticsCookies();

preferenceButton.hidden = false;
banner.hidden = savedConsent === 'yes' || savedConsent === 'no';

preferenceButton.addEventListener('click', () => {
  banner.hidden = !banner.hidden;
  if (!banner.hidden) banner.querySelector('button').focus();
});

for (const choice of banner.querySelectorAll('[data-analytics-choice]')) {
  choice.addEventListener('click', () => {
    const allowed = choice.dataset.analyticsChoice === 'yes';
    const wasEnabled = Boolean(document.querySelector('[data-analytics-script]'));
    writeCookie(consentCookie, allowed ? 'yes' : 'no');
    banner.hidden = true;

    if (allowed) {
      enableAnalytics();
    } else {
      if (measurementId) window['ga-disable-' + measurementId] = true;
      clearAnalyticsCookies();
      if (wasEnabled) location.reload();
    }
    preferenceButton.focus({ preventScroll: true });
  });
}
