(() => {
  const SHEET_URL = "https://script.google.com/macros/s/AKfycbxgQaoCWRcLu9SAxOIwEyT4uG1hZgpApRyGDQVrwwPTOFubValNPDt8J7NuxVSuyCkeuA/exec";
  const FORM_SELECTOR = "#form1152279161";

  const sendResponse = async (form, event) => {
    event.preventDefault();
    event.stopPropagation();
    event.stopImmediatePropagation();

    const nameInput = form.querySelector('input[type="text"], input:not([type])');
    const attendingInput = form.querySelector('input[type="radio"]:checked');
    const submitButton = form.querySelector('button[type="submit"], input[type="submit"]');
    let status = form.querySelector(".rsvp-submit-status");
    if (!status) {
      status = document.createElement("p");
      status.className = "rsvp-submit-status";
      status.setAttribute("role", "status");
      status.setAttribute("aria-live", "polite");
      (form.querySelector(".t-form__submit") || form).append(status);
    }

    const name = nameInput?.value.trim();
    if (!name || !attendingInput) {
      status.textContent = "Заполните имя и выберите вариант ответа.";
      return;
    }

    const previousLabel = submitButton?.value || submitButton?.textContent;
    if (submitButton) {
      submitButton.disabled = true;
      if ("value" in submitButton) submitButton.value = "Отправляем…";
      else submitButton.textContent = "Отправляем…";
    }
    status.textContent = "";

    try {
      await fetch(SHEET_URL, {
        method: "POST",
        mode: "no-cors",
        body: new URLSearchParams({ name, attend: attendingInput.value }),
      });
      status.textContent = "Спасибо! Ваш ответ принят.";
      form.reset();
    } catch {
      status.textContent = "Не удалось отправить ответ. Попробуйте ещё раз.";
    } finally {
      if (submitButton) {
        submitButton.disabled = false;
        if ("value" in submitButton) submitButton.value = previousLabel;
        else submitButton.textContent = previousLabel;
      }
    }
  };

  // Tilda's exported forms submit from a button click and may bypass the
  // native submit event. Intercept the click first so its old form receiver
  // cannot reject the GitHub Pages domain.
  document.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;

    const button = target.closest('button[type="submit"], input[type="submit"], .t-submit');
    const form = button?.closest("form");
    if (form instanceof HTMLFormElement && form.matches(FORM_SELECTOR)) {
      void sendResponse(form, event);
    }
  }, true);

  document.addEventListener("submit", (event) => {
    const form = event.target;
    if (form instanceof HTMLFormElement && form.matches(FORM_SELECTOR)) {
      void sendResponse(form, event);
    }
  }, true);
})();
