(function (app) {
  app.whatsappUrl = function (message) {
    const digits = String(app.config.whatsappNumber || "").replace(/\D/g, "");
    return "https://wa.me/" + digits + "?text=" + encodeURIComponent(message);
  };

  app.quoteMessage = function (categoryLabel, lines, intent) {
    const pedido =
      intent === "informacoes"
        ? "quero informações sobre " + (categoryLabel.indexOf("Swile") === 0 ? "" : "o ") + categoryLabel
        : "quero uma cotação de " + categoryLabel;
    const intro = "Olá! Vim pelo site da " + app.config.companyName + " e " + pedido + ".";
    if (!lines || !lines.length) return intro;
    return intro + "\n\n" + lines.join("\n");
  };

  app.generalMessage = function () {
    return "Olá! Vim pelo site da " + app.config.companyName + " e quero falar com um consultor.";
  };

  app.applyWhatsappLinks = function () {
    document.querySelectorAll("[data-quote]").forEach(function (link) {
      const label = link.getAttribute("data-label") || "solução";
      const intent = link.getAttribute("data-intent") || "cotacao";
      link.href = app.whatsappUrl(app.quoteMessage(label, null, intent));
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    });

    document.querySelectorAll("[data-whatsapp='geral']").forEach(function (link) {
      link.href = app.whatsappUrl(app.generalMessage());
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    });
  };
})(window.StartSeg);
