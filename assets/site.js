"use strict";

const copyButton = document.querySelector("[data-copy-email]");
const status = document.querySelector("[data-copy-status]");

if (copyButton && status && navigator.clipboard?.writeText && window.isSecureContext) {
  copyButton.hidden = false;
  copyButton.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(copyButton.dataset.copyEmail);
      status.textContent = copyButton.dataset.success;
    } catch {
      status.textContent = copyButton.dataset.failure;
    }
  });
}
