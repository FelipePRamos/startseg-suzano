(function (app) {
  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function onlyDigits(value) {
    return String(value || "").replace(/\D/g, "");
  }

  function formatPhone(value) {
    const digits = onlyDigits(value).slice(0, 11);
    if (digits.length < 3) return digits ? "(" + digits : "";
    if (digits.length < 7) return "(" + digits.slice(0, 2) + ") " + digits.slice(2);
    if (digits.length < 11) {
      return "(" + digits.slice(0, 2) + ") " + digits.slice(2, 6) + "-" + digits.slice(6);
    }
    return "(" + digits.slice(0, 2) + ") " + digits.slice(2, 7) + "-" + digits.slice(7);
  }

  function formatCep(value) {
    const digits = onlyDigits(value).slice(0, 8);
    if (digits.length <= 5) return digits;
    return digits.slice(0, 5) + "-" + digits.slice(5);
  }

  function formatPlate(value) {
    const raw = String(value || "")
      .toUpperCase()
      .replace(/[^A-Z0-9]/g, "")
      .slice(0, 7);
    if (/^[A-Z]{0,3}\d{0,4}$/.test(raw) && raw.length > 3) {
      return raw.slice(0, 3) + "-" + raw.slice(3);
    }
    return raw;
  }

  function plateMessage(value) {
    const raw = String(value || "")
      .toUpperCase()
      .replace(/[^A-Z0-9]/g, "");
    if (/^[A-Z]{3}\d{4}$/.test(raw) || /^[A-Z]{3}\d[A-Z]\d{2}$/.test(raw)) return "";
    return "Informe a placa no formato ABC-1234 ou ABC1D23.";
  }

  function todayISO() {
    const now = new Date();
    const local = new Date(now.getTime() - now.getTimezoneOffset() * 60000);
    return local.toISOString().slice(0, 10);
  }

  function setError(input, message) {
    const error = document.getElementById(input.id + "-erro");
    if (!error) return;
    const hint = document.getElementById(input.id + "-dica");
    if (message) {
      error.hidden = false;
      error.textContent = message;
      input.setAttribute("aria-invalid", "true");
      input.setAttribute(
        "aria-describedby",
        [hint ? hint.id : "", error.id].filter(Boolean).join(" ")
      );
      return;
    }
    error.hidden = true;
    error.textContent = "";
    input.removeAttribute("aria-invalid");
    if (hint) input.setAttribute("aria-describedby", hint.id);
    else input.removeAttribute("aria-describedby");
  }

  function clearErrors(form) {
    form.querySelectorAll("[aria-invalid]").forEach(function (field) {
      field.removeAttribute("aria-invalid");
    });
    form.querySelectorAll(".field-error").forEach(function (error) {
      error.hidden = true;
      error.textContent = "";
    });
  }

  function isEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
  }

  function phoneMessage(value) {
    const digits = onlyDigits(value);
    if (!(digits.length === 10 || digits.length === 11)) return "Informe um telefone com DDD.";
    if (/^(\d)\1+$/.test(digits)) return "Informe um telefone válido.";
    return "";
  }

  function yearMessage(value) {
    if (!/^\d{4}$/.test(value)) return "Informe o ano com 4 dígitos.";
    const year = Number(value);
    const max = new Date().getFullYear() + 1;
    if (year < 1970 || year > max) return "Informe um ano entre 1970 e " + max + ".";
    return "";
  }

  function ageMessage(value, min, max) {
    if (!/^\d{1,3}$/.test(value)) return "Informe a idade em anos.";
    const age = Number(value);
    if (age < min || age > max) return "Informe uma idade entre " + min + " e " + max + " anos.";
    return "";
  }

  async function post(endpoint, payload) {
    const url = String(endpoint || "").trim();
    if (!url) return { status: "unconfigured" };

    const controller = new AbortController();
    const timer = setTimeout(function () {
      controller.abort();
    }, 15000);

    try {
      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify(payload),
        signal: controller.signal
      });
      const type = response.headers.get("content-type") || "";
      let data = null;
      if (type.indexOf("application/json") !== -1) {
        try {
          data = await response.json();
        } catch (error) {
          data = null;
        }
      }
      if (!response.ok || type.indexOf("application/json") === -1 || !data) {
        return { status: "error", data: data, code: response.status };
      }
      if (data.ok === false || data.success === false || data.erro || data.error) {
        return { status: "error", data: data, code: response.status };
      }
      return { status: "ok", data: data };
    } catch (error) {
      return { status: "network" };
    } finally {
      clearTimeout(timer);
    }
  }

  app.forms = {
    escapeHtml: escapeHtml,
    onlyDigits: onlyDigits,
    formatPhone: formatPhone,
    formatCep: formatCep,
    formatPlate: formatPlate,
    plateMessage: plateMessage,
    todayISO: todayISO,
    setError: setError,
    clearErrors: clearErrors,
    isEmail: isEmail,
    phoneMessage: phoneMessage,
    yearMessage: yearMessage,
    ageMessage: ageMessage,
    post: post
  };
})(window.StartSeg);
