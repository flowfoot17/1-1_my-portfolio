"use strict";

const initializeContactForm = () => {
  const form = document.querySelector("#contact-form");
  const status = document.querySelector("#form-status");

  if (!form || !status) return;

  const nameInput = document.querySelector("#contact-name");
  const emailInput = document.querySelector("#contact-email");
  const messageInput = document.querySelector("#contact-message");

  const fields = [
    {
      input: nameInput,
      error: document.querySelector("#name-error"),
      validate: (value) => value.length > 0 ? "" : "이름을 입력해 주세요."
    },
    {
      input: emailInput,
      error: document.querySelector("#email-error"),
      validate: (value) => {
        if (!value) return "이메일을 입력해 주세요.";
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
          ? ""
          : "올바른 이메일 형식으로 입력해 주세요.";
      }
    },
    {
      input: messageInput,
      error: document.querySelector("#message-error"),
      validate: (value) => value.length > 0 ? "" : "메시지를 입력해 주세요."
    }
  ];

  fields.forEach(({ input, error, validate }) => {
    input.addEventListener("input", () => {
      const message = validate(input.value.trim());
      error.textContent = message;
      input.setAttribute("aria-invalid", String(Boolean(message)));
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    let isValid = true;

    fields.forEach(({ input, error, validate }) => {
      const message = validate(input.value.trim());
      error.textContent = message;
      input.setAttribute("aria-invalid", String(Boolean(message)));
      if (message) isValid = false;
    });

    if (!isValid) {
      status.textContent = "입력 내용을 확인해 주세요.";
      return;
    }

    status.textContent = "입력이 확인되었습니다. (현재 데모에서는 실제 전송되지 않습니다.)";
    form.reset();

    fields.forEach(({ input, error }) => {
      error.textContent = "";
      input.setAttribute("aria-invalid", "false");
    });
  });
};