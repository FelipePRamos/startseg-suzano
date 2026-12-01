(function (app) {
  function messageFor(field) {
    const value = field.value.trim();
    if (field.name === "assunto") {
      return value ? "" : "Selecione o assunto.";
    }
    if (!value) {
      if (field.name === "nome") return "Informe seu nome completo.";
      if (field.name === "telefone") return "Informe um telefone com DDD.";
      if (field.name === "email") return "Informe seu e-mail.";
      if (field.name === "mensagem") return "Escreva sua mensagem.";
      return "Preencha este campo.";
    }
    if (field.name === "nome" && (value.length < 5 || value.indexOf(" ") === -1)) {
      return "Informe nome e sobrenome.";
    }
    if (field.name === "telefone") return app.forms.phoneMessage(value);
    if (field.name === "email" && !app.forms.isEmail(value)) return "Informe um e-mail válido.";
    if (field.name === "mensagem" && value.length < 10) {
      return "Escreva uma mensagem com pelo menos 10 caracteres.";
    }
    return "";
  }

  function collect(form) {
    const dados = {
      nome: form.nome.value.trim(),
      telefone: form.telefone.value.trim(),
      email: form.email.value.trim(),
      assunto: form.assunto.value.trim(),
      mensagem: form.mensagem.value.trim()
    };
    const assuntoLabel = form.assunto.options[form.assunto.selectedIndex].textContent.trim();
    const message = [
      "Olá! Vim pelo site da " + app.config.companyName + " e quero entrar em contato.",
      "",
      "Nome: " + dados.nome,
      "Telefone: " + dados.telefone,
      "E-mail: " + dados.email,
      "Assunto: " + assuntoLabel,
      "Mensagem: " + dados.mensagem
    ].join("\n");

    return {
      message: message,
      body: {
        formulario: "contato",
        enviadoEm: new Date().toISOString(),
        pagina: window.location.href,
        dados: dados
      }
    };
  }

  function fillStatus(box, title, text, href) {
    box.innerHTML = "<h3>" + title + "</h3><p>" + text + "</p>";
    if (href) {
      const link = document.createElement("a");
      link.className = "btn btn--primary";
      link.href = href;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = "Continuar no WhatsApp";
      box.appendChild(link);
    }
    box.focus();
  }

  app.initContactForm = function () {
    const form = document.getElementById("form-contato");
    if (!form) return;

    const alertBox = document.getElementById("contato-alerta");
    const statusBox = document.getElementById("contato-status");

    form.addEventListener("input", function (event) {
      const field = event.target;
      if (field.dataset && field.dataset.mask === "phone") {
        field.value = app.forms.formatPhone(field.value);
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

      app.forms.clearErrors(form);
      const fields = [form.nome, form.telefone, form.email, form.assunto, form.mensagem];
      const errors = [];
      fields.forEach(function (field) {
        const message = messageFor(field);
        if (message) {
          app.forms.setError(field, message);
          errors.push(field);
        }
      });

      const consent = form.querySelector("#contato-privacidade");
      const consentError = document.getElementById("contato-privacidade-erro");
      if (!consent.checked) {
        consentError.hidden = false;
        consentError.textContent = "Confirme a autorização para uso dos dados.";
        consent.setAttribute("aria-invalid", "true");
        consent.setAttribute("aria-describedby", "contato-privacidade-erro");
        errors.push(consent);
      }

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
        "A mensagem foi montada com os dados preenchidos. Envie a conversa no WhatsApp para concluir o contato. Nada foi enviado a um servidor.",
        url
      );
    });
  };
})(window.StartSeg);
