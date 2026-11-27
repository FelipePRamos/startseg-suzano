(function (app) {
  app.initFaq = function () {
    const root = document.querySelector("[data-accordion]");
    if (!root) return;

    root.querySelectorAll(".accordion__item").forEach(function (item) {
      const button = item.querySelector(".accordion__button");
      const panel = item.querySelector(".accordion__panel");
      if (!button || !panel) return;

      button.addEventListener("click", function () {
        const open = button.getAttribute("aria-expanded") === "true";
        button.setAttribute("aria-expanded", open ? "false" : "true");
        panel.hidden = open;
        item.classList.toggle("is-open", !open);
      });
    });
  };
})(window.StartSeg);
