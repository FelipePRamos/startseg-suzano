(function (app) {
  const intents = {
    automoto: "cotacao",
    residencial: "cotacao",
    empresarial: "cotacao",
    "plano-saude": "cotacao",
    cartao: "informacoes",
    swile: "informacoes"
  };

  const categories = {
    automoto: [
      {
        name: "tipo_veiculo",
        label: "Veículo",
        type: "select",
        empty: "Selecione se é carro ou motocicleta.",
        options: [
          { value: "carro", label: "Carro" },
          { value: "moto", label: "Motocicleta" }
        ]
      },
      { name: "veiculo", label: "Marca e modelo", empty: "Informe a marca e o modelo.", placeholder: "Ex.: Honda Civic ou CG 160" },
      { name: "placa", label: "Placa", empty: "Informe a placa do veículo.", mask: "plate", validate: "plate", maxlength: 8, autocapitalize: "characters", placeholder: "ABC1D23", hint: "Placa antiga ABC-1234 ou Mercosul ABC1D23." },
      { name: "ano", label: "Ano do veículo", empty: "Informe o ano do veículo.", mask: "year", validate: "year", inputmode: "numeric", maxlength: 4 },
      { name: "cep", label: "CEP", empty: "Informe o CEP.", mask: "cep", validate: "cep", inputmode: "numeric", autocomplete: "postal-code", placeholder: "00000-000", hint: "Onde o veículo costuma ficar.", full: true }
    ],
    residencial: [
      {
        name: "imovel",
        label: "Tipo do imóvel",
        type: "select",
        empty: "Selecione o tipo do imóvel.",
        options: [
          { value: "apartamento", label: "Apartamento" },
          { value: "casa", label: "Casa" },
          { value: "condominio", label: "Casa em condomínio" },
          { value: "outro", label: "Outro" }
        ]
      },
      { name: "cep", label: "CEP", empty: "Informe o CEP do imóvel.", mask: "cep", validate: "cep", inputmode: "numeric", autocomplete: "postal-code", placeholder: "00000-000" }
    ],
    empresarial: [
      { name: "empresa", label: "Nome da empresa", empty: "Informe o nome da empresa.", full: true, autocomplete: "organization" },
      { name: "ramo", label: "Ramo de atividade", empty: "Informe o ramo de atividade.", placeholder: "Ex.: comércio, serviço, indústria" },
      {
        name: "porte",
        label: "Porte da equipe",
        type: "select",
        empty: "Selecione o porte da equipe.",
        options: [
          { value: "1-5", label: "1 a 5 pessoas" },
          { value: "6-20", label: "6 a 20 pessoas" },
          { value: "21-50", label: "21 a 50 pessoas" },
          { value: "51-200", label: "51 a 200 pessoas" },
          { value: "200+", label: "Mais de 200 pessoas" }
        ]
      }
    ],
    "plano-saude": [
      { name: "idade", label: "Idade", empty: "Informe a idade.", mask: "digits", maxdigits: 3, validate: "age", min: 0, max: 110, inputmode: "numeric" },
      { name: "pessoas", label: "Quantidade de pessoas", empty: "Informe quantas pessoas entram no plano.", mask: "digits", maxdigits: 2, validate: "people", inputmode: "numeric" },
      {
        name: "tipo_plano",
        label: "Tipo de plano",
        type: "select",
        empty: "Selecione o tipo de plano.",
        full: true,
        options: [
          { value: "individual", label: "Individual" },
          { value: "adesao", label: "Adesão" },
          { value: "empresa", label: "Empresa" }
        ]
      }
    ],
    cartao: [
      {
        name: "abrangencia",
        label: "Para quem é o cartão",
        type: "select",
        empty: "Selecione para quem é o cartão.",
        options: [
          { value: "individual", label: "Individual" },
          { value: "familiar", label: "Familiar" },
          { value: "empresa", label: "Empresa" }
        ]
      },
      { name: "pessoas", label: "Quantidade de pessoas", empty: "Informe quantas pessoas serão incluídas.", mask: "digits", maxdigits: 2, validate: "people", inputmode: "numeric" }
    ],
    swile: [
      { name: "empresa", label: "Nome da Empresa", empty: "Informe o nome da empresa.", full: true, autocomplete: "organization" },
      { name: "vidas", label: "Quantidade de vida", empty: "Informe a quantidade de vidas.", mask: "digits", maxdigits: 4, validate: "vidas", inputmode: "numeric" }
    ]
  };

  const sharedCopy = {
    padrao: {
      nome: { label: "Nome completo", empty: "Informe seu nome completo." },
      telefone: { label: "Telefone / WhatsApp", empty: "Informe um telefone com DDD." },
      email: { label: "E-mail", empty: "Informe seu e-mail." }
    },
    swile: {
      nome: { label: "Nome de contato", empty: "Informe o nome de contato." },
      telefone: { label: "Celular / telefone", empty: "Informe um celular ou telefone com DDD." },
      email: { label: "E-mail de contato", empty: "Informe o e-mail de contato." }
    }
  };

  function setSharedCopy(id) {
    const copy = id === "swile" ? sharedCopy.swile : sharedCopy.padrao;
    Object.keys(copy).forEach(function (key) {
      const input = document.getElementById("cotacao-" + key);
      const label = document.querySelector("label[for='cotacao-" + key + "']");
      if (label && label.childNodes[0]) label.childNodes[0].textContent = copy[key].label + " ";
      if (input) input.setAttribute("data-empty", copy[key].empty);
    });
  }

  function renderField(field) {
    const id = "cotacao-" + field.name;
    const span = field.full ? " field--full" : "";
    const attrs = [
      'id="' + id + '"',
      'name="' + app.forms.escapeHtml(field.name) + '"',
      field.optional ? "" : "required",
      field.mask ? 'data-mask="' + field.mask + '"' : "",
      field.maxdigits ? 'data-maxdigits="' + field.maxdigits + '"' : "",
      field.validate ? 'data-validate="' + field.validate + '"' : "",
      field.empty ? 'data-empty="' + app.forms.escapeHtml(field.empty) + '"' : "",
      field.min !== undefined ? 'data-min="' + field.min + '"' : "",
      field.max !== undefined ? 'data-max="' + field.max + '"' : "",
      field.placeholder ? 'placeholder="' + app.forms.escapeHtml(field.placeholder) + '"' : "",
      field.autocapitalize ? 'autocapitalize="' + field.autocapitalize + '"' : "",
      field.autocomplete ? 'autocomplete="' + field.autocomplete + '"' : "",
      field.inputmode ? 'inputmode="' + field.inputmode + '"' : "",
      field.maxlength ? 'maxlength="' + field.maxlength + '"' : "",
      field.hint ? 'aria-describedby="' + id + '-dica"' : "",
      field.type === "date" ? 'min="' + app.forms.todayISO() + '"' : ""
    ]
      .filter(Boolean)
      .join(" ");

    let control = "";
    if (field.type === "select") {
      const options = ['<option value="">Selecione</option>']
        .concat(
          field.options.map(function (option) {
            return (
              '<option value="' +
              app.forms.escapeHtml(option.value) +
              '">' +
              app.forms.escapeHtml(option.label) +
              "</option>"
            );
          })
        )
        .join("");
      control = "<select " + attrs + ">" + options + "</select>";
    } else if (field.type === "textarea") {
      control = "<textarea " + attrs + ' rows="4"></textarea>';
    } else {
      control = '<input ' + attrs + ' type="' + (field.type || "text") + '" />';
    }

    const hint = field.hint
      ? '<p class="field-hint" id="' + id + '-dica">' + app.forms.escapeHtml(field.hint) + "</p>"
      : "";

    return (
      '<div class="field' +
      span +
      '"><label for="' +
      id +
      '">' +
      app.forms.escapeHtml(field.label) +
      ' <span class="req" aria-hidden="true">*</span><span class="sr-only"> (obrigatório)</span></label>' +
      control +
      hint +
      '<p class="field-error" id="' +
      id +
      '-erro" hidden></p></div>'
    );
  }

  function messageFor(field, form) {
    const value = field.value.trim();
    if (!value) return field.dataset.empty || "Preencha este campo.";

    if (field.name === "nome") {
      if (value.length < 5 || value.indexOf(" ") === -1) return "Informe nome e sobrenome.";
    }
    if (field.type === "email" && !app.forms.isEmail(value)) return "Informe um e-mail válido.";
    if (field.dataset.mask === "phone") return app.forms.phoneMessage(value);

    if (field.dataset.validate === "plate") return app.forms.plateMessage(value);
    if (field.dataset.validate === "year") return app.forms.yearMessage(value);
    if (field.dataset.validate === "cep" && !/^\d{5}-\d{3}$/.test(value)) {
      return "Informe um CEP no formato 00000-000.";
    }
    if (field.dataset.validate === "age" || field.dataset.validate === "petAge") {
      const min = field.dataset.validate === "petAge" ? 0 : Number(field.dataset.min || 0);
      const max = field.dataset.validate === "petAge" ? 40 : Number(field.dataset.max || 110);
      return app.forms.ageMessage(value, min, max);
    }
    if (field.dataset.validate === "people") {
      if (!/^\d{1,2}$/.test(value) || Number(value) < 1 || Number(value) > 30) {
        return "Informe um número de pessoas entre 1 e 30.";
      }
    }
    if (field.dataset.validate === "vidas") {
      if (!/^\d{1,4}$/.test(value) || Number(value) < 1) {
        return "Informe a quantidade de vidas.";
      }
    }
    if (field.dataset.validate === "futureDate") {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return "Informe uma data válida.";
      if (value < app.forms.todayISO()) return "Informe uma data de ida a partir de hoje.";
    }
    if (field.dataset.validate === "returnDate") {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return "Informe uma data válida.";
      const ida = form.querySelector("[name='ida']");
      if (ida && ida.value && value < ida.value) return "A volta precisa ser na mesma data ou depois da ida.";
    }
    return "";
  }

  function selectedRadio(form) {
    return form.querySelector("input[name='categoria']:checked");
  }

  function categoryLabel(radio) {
    const title = radio.closest(".choice").querySelector(".choice__title");
    return title ? title.textContent.trim() : radio.value;
  }

  function showCategory(form, id) {
    const details = document.getElementById("cotacao-detalhes");
    const specific = document.getElementById("campos-especificos");
    const note = document.getElementById("cotacao-selecao");
    const fields = categories[id] || [];
    specific.innerHTML = fields.map(renderField).join("");
    setSharedCopy(id);
    details.hidden = false;
    const radio = selectedRadio(form);
    note.hidden = false;
    const intent = intents[id] || "cotacao";
    note.textContent =
      (intent === "informacoes" ? "Você está pedindo informações sobre " : "Você está cotando ") +
      categoryLabel(radio) +
      ". Os campos abaixo são desta solução.";
  }

  function validate(form) {
    app.forms.clearErrors(form);
    const found = [];
    const radio = selectedRadio(form);
    const groupError = document.getElementById("categoria-erro");
    const fieldset = document.getElementById("grupo-categoria");

    if (!radio) {
      groupError.hidden = false;
      groupError.textContent = "Selecione uma solução.";
      fieldset.setAttribute("aria-invalid", "true");
      const firstRadio = form.querySelector("input[name='categoria']");
      if (firstRadio) found.push(firstRadio);
      return found;
    }

    const fields = Array.prototype.slice
      .call(form.querySelectorAll("#cotacao-detalhes input, #cotacao-detalhes select, #cotacao-detalhes textarea"))
      .filter(function (field) {
        return field.name && field.type !== "checkbox" && field.name !== "website";
      });

    fields.forEach(function (field) {
      if (field.name === "observacoes") return;
      const message = messageFor(field, form);
      if (message) {
        app.forms.setError(field, message);
        found.push(field);
      }
    });

    const consent = form.querySelector("#cotacao-privacidade");
    const consentError = document.getElementById("cotacao-privacidade-erro");
    if (consent && !consent.checked) {
      consentError.hidden = false;
      consentError.textContent = "Confirme a autorização para uso dos dados.";
      consent.setAttribute("aria-invalid", "true");
      consent.setAttribute("aria-describedby", "cotacao-privacidade-erro");
      found.push(consent);
    }

    return found;
  }

  function collect(form) {
    const radio = selectedRadio(form);
    const label = categoryLabel(radio);
    const dados = {};
    const lines = [];

    Array.prototype.slice
      .call(form.querySelectorAll("#cotacao-detalhes input, #cotacao-detalhes select, #cotacao-detalhes textarea"))
      .forEach(function (field) {
        if (!field.name || field.type === "checkbox" || field.name === "website") return;
        const value = field.value.trim();
        dados[field.name] = value;
        if (!value) return;
        const labelEl = form.querySelector("label[for='" + field.id + "']");
        const fieldLabel = labelEl && labelEl.childNodes[0] ? labelEl.childNodes[0].textContent.trim() : field.name;
        let shown = value;
        if (field.tagName === "SELECT" && field.selectedIndex >= 0) {
          shown = field.options[field.selectedIndex].textContent.trim();
        }
        lines.push(fieldLabel + ": " + shown);
      });

    return {
      message: app.quoteMessage(label, lines, intents[radio.value]),
      body: {
        formulario: "cotacao",
        categoria: radio.value,
        categoriaNome: label,
        enviadoEm: new Date().toISOString(),
        pagina: window.location.href,
        dados: dados
      }
    };
  }

  function bannerLink(href, text) {
    const link = document.createElement("a");
    link.className = "btn btn--primary";
    link.href = href;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = text;
    return link;
  }

  function fillStatus(box, title, text, href) {
    box.innerHTML = "<h3>" + app.forms.escapeHtml(title) + "</h3><p>" + app.forms.escapeHtml(text) + "</p>";
    if (href) box.appendChild(bannerLink(href, "Continuar no WhatsApp"));
    box.focus();
  }

  app.initQuoteForm = function () {
    const form = document.getElementById("form-cotacao");
    if (!form) return;

    const details = document.getElementById("cotacao-detalhes");
    const alertBox = document.getElementById("cotacao-alerta");
    const statusBox = document.getElementById("cotacao-status");

    form.addEventListener("change", function (event) {
      if (event.target.name !== "categoria") return;
      showCategory(form, event.target.value);
      alertBox.innerHTML = "";
      statusBox.innerHTML = "";
    });

    form.querySelectorAll(".choice").forEach(function (choice) {
      choice.addEventListener("click", function () {
        window.requestAnimationFrame(function () {
          if (window.matchMedia("(max-width: 1023px)").matches && !details.hidden) {
            const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            details.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
          }
        });
      });
    });

    form.addEventListener("input", function (event) {
      const field = event.target;
      if (!field || !field.dataset) return;
      if (field.dataset.mask === "phone") field.value = app.forms.formatPhone(field.value);
      if (field.dataset.mask === "cep") field.value = app.forms.formatCep(field.value);
      if (field.dataset.mask === "plate") field.value = app.forms.formatPlate(field.value);
      if (field.dataset.mask === "year" || field.dataset.mask === "digits") {
        const max = Number(field.dataset.maxdigits || field.maxLength || 4);
        field.value = app.forms.onlyDigits(field.value).slice(0, max);
      }
      if (field.id) app.forms.setError(field, "");
    });

    form.addEventListener("submit", async function (event) {
      event.preventDefault();
      alertBox.innerHTML = "";
      statusBox.innerHTML = "";

      const honeypot = form.querySelector("input[name='website']");
      if (honeypot && honeypot.value.trim()) {
        fillStatus(statusBox, "Envio não processado", "Não foi possível processar este envio.", "");
        return;
      }

      const errors = validate(form);
      if (errors.length) {
        alertBox.innerHTML = "<p>Revise os campos destacados para continuar. O WhatsApp não foi aberto.</p>";
        errors[0].focus();
        return;
      }

      const payload = collect(form);
      const url = app.whatsappUrl(payload.message);
      window.open(url, "_blank", "noopener,noreferrer");
      fillStatus(
        statusBox,
        "WhatsApp aberto",
        "A mensagem foi montada com os dados preenchidos. Envie a conversa no WhatsApp para concluir o pedido. Nada foi enviado a um servidor.",
        url
      );
    });

    const preset = new URLSearchParams(window.location.search).get("seguro");
    if (preset && categories[preset]) {
      const radio = form.querySelector("input[name='categoria'][value='" + preset + "']");
      if (radio) {
        radio.checked = true;
        showCategory(form, preset);
      }
    }
  };
})(window.StartSeg);
