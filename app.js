"use strict";

const form = document.querySelector("#generator");
const input = document.querySelector("#link");
const error = document.querySelector("#error");
const result = document.querySelector("#result");
const canvas = document.querySelector("#qr");

function clearResult() {
  result.hidden = true;
  canvas.width = canvas.height = 0;
  error.hidden = true;
  error.textContent = "";
  input.removeAttribute("aria-invalid");
}

function showError(message) {
  input.setAttribute("aria-invalid", "true");
  error.hidden = false;
  error.textContent = message;
  input.focus();
}

input.addEventListener("input", clearResult);

window.addEventListener("pageshow", () => {
  form.reset();
  clearResult();
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  clearResult();

  const link = input.value.trim();
  const url = URL.canParse(link) ? new URL(link) : null;
  if (!/^https?:\/\//i.test(link) || !url?.hostname || /[\s\\]/u.test(link)) {
    showError("Masukkan link lengkap dengan https:// atau http://.");
    return;
  }

  const { QrCode } = qrcodegen;
  let qr;
  try {
    qr = QrCode.encodeText(url.href, QrCode.Ecc.MEDIUM);
  } catch (error) {
    if (!(error instanceof RangeError)) throw error;
    showError("Link terlalu panjang untuk dijadikan QR.");
    return;
  }

  const padding = 4;
  const scale = Math.ceil(512 / (qr.size + padding * 2));
  canvas.width = canvas.height = (qr.size + padding * 2) * scale;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "#000";
  for (let y = 0; y < qr.size; y++) {
    for (let x = 0; x < qr.size; x++) {
      if (qr.getModule(x, y)) {
        ctx.fillRect((x + padding) * scale, (y + padding) * scale, scale, scale);
      }
    }
  }
  result.hidden = false;
  download.focus();
});

const download = document.querySelector("#download");
download.addEventListener("click", () => {
  const file = document.createElement("a");
  file.href = canvas.toDataURL("image/png");
  file.download = "qrcode.png";
  file.click();
});
