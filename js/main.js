(function (app) {
  function applyContact() {
    const config = app.config;

    document.querySelectorAll("[data-contact='phone']").forEach(function (element) {
      element.textContent = config.phoneDisplay;
      if (element.tagName === "A") element.href = "tel:" + config.phoneTel;
    });

    document.querySelectorAll("[data-contact='email']").forEach(function (element) {
      element.textContent = config.email;
      if (element.tagName === "A") element.href = "mailto:" + config.email;
    });

    document.querySelectorAll("[data-contact='whatsapp-display']").forEach(function (element) {
      element.textContent = config.whatsappDisplay;
    });

    document.querySelectorAll("[data-contact='address']").forEach(function (element) {
      element.textContent = config.addressLines.join("\n");
    });

    document.querySelectorAll("[data-year]").forEach(function (element) {
      element.textContent = String(new Date().getFullYear());
    });

    (config.social || []).forEach(function (item) {
      document.querySelectorAll("[data-social='" + item.id + "']").forEach(function (element) {
        element.href = item.href;
      });
    });
  }

  applyContact();
  app.applyWhatsappLinks();
  app.initNav();
  app.initFaq();
  app.initQuoteForm();
  app.initContactForm();
})(window.StartSeg);
