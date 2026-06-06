(function () {
  "use strict";

  // Replace this with your GA4 Measurement ID, for example: G-ABC123DEF4.
  const measurementId = "G-LVDKLSSZ85";
  const isConfigured = measurementId && measurementId !== "G-XXXXXXXXXX";

  document.documentElement.dataset.metricsReady = "true";

  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () {
    window.dataLayer.push(arguments);
  };

  if (isConfigured) {
    const gaScript = document.createElement("script");
    gaScript.async = true;
    gaScript.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(measurementId);
    document.head.appendChild(gaScript);

    window.gtag("js", new Date());
    window.gtag("config", measurementId);
  }

  window.trackSiteEvent = function (eventName, parameters) {
    if (!isConfigured || typeof window.gtag !== "function") {
      return;
    }

    window.gtag("event", eventName, parameters || {});
  };

  document.addEventListener("click", function (event) {
    const clickedElement = event.target.closest("a, button");

    if (!clickedElement) {
      return;
    }

    const label = clickedElement.getAttribute("aria-label") || clickedElement.textContent.trim() || "Unnamed click";
    const href = clickedElement.getAttribute("href") || "";
    const shareType = clickedElement.dataset ? clickedElement.dataset.share : "";

    window.trackSiteEvent("site_click", {
      click_label: label,
      click_url: href,
      click_type: shareType || clickedElement.tagName.toLowerCase(),
      page_path: window.location.pathname
    });
  });
})();
