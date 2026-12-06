(() => {
  const { userAgent, platform, maxTouchPoints, userAgentData } = navigator;
  const device = userAgentData?.platform || platform;
  const isAppleMobile = /iPhone|iPad|iPod/i.test(`${device} ${userAgent}`)
    || (/^Mac/i.test(device) && maxTouchPoints > 1);
  const isAndroid = /Android/i.test(`${device} ${userAgent}`);
  const recommendedStore = isAppleMobile ? 'app_store' : isAndroid ? 'google_play' : '';

  if (recommendedStore) {
    document.querySelectorAll(`.store-link[data-store="${recommendedStore}"]`).forEach((link) => {
      link.dataset.recommended = 'true';
      link.setAttribute('aria-description', 'Tienda recomendada para este dispositivo');
    });
  }

  const query = new URLSearchParams(location.search);
  const campaign = {};
  for (const key of ['utm_source', 'utm_medium', 'utm_campaign', 'utm_id', 'utm_content', 'utm_term']) {
    const value = query.get(key)?.trim().slice(0, 120);
    if (value) campaign[key] = value;
  }

  function reportStoreClick(event) {
    const link = event.target.closest('a[data-store]');
    if (!link || event.defaultPrevented) return;

    link.dispatchEvent(new CustomEvent('store_click', {
      bubbles: true,
      detail: {
        store: link.dataset.store,
        placement: link.dataset.placement,
        campaign: { ...campaign },
      },
    }));
  }

  document.addEventListener('click', reportStoreClick);
  document.addEventListener('auxclick', (event) => {
    if (event.button === 1) reportStoreClick(event);
  });
})();
