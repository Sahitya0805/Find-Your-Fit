// Find Your Fit — simple frontend script for the current UI
const sizes = ["XS", "S", "M", "L", "XL", "2XL"];
const chips = document.querySelectorAll(".chip");
let fit = "regular";

chips.forEach((chip) => {
  chip.addEventListener("click", () => {
    chips.forEach((item) => item.classList.remove("active"));
    chip.classList.add("active");
    fit = chip.dataset.fit;
  });
});

document.getElementById("revealBtn").addEventListener("click", () => {
  const heightInput = parseFloat(document.getElementById("height").value);
  const usualIdx = parseInt(document.getElementById("usual").value, 10);
  const between = document.getElementById("between").checked;

  let idx = usualIdx;
  if (fit === "relaxed") idx = Math.min(idx + 1, sizes.length - 1);
  if (fit === "snug") idx = Math.max(idx - 1, 0);

  const heightNote = !Number.isNaN(heightInput) && heightInput < 155
    ? " Given your height, expect a slightly longer fall than shown on the model."
    : "";

  const showCustomNudge = between || fit === "relaxed";
  const resultEl = document.getElementById("result");
  const mask = document.getElementById("dyeMask");

  document.getElementById("sizeOut").textContent = sizes[idx];
  document.getElementById("confOut").textContent =
    ((fit === "regular")
      ? "Good match for your usual size, true to fit."
      : (fit === "snug" ? "Sized down for a closer, snug fit." : "Sized up for a relaxed, breezy fit.")) + heightNote;

  document.getElementById("customNudge").style.display = showCustomNudge ? "block" : "none";

  resultEl.classList.add("show");
  mask.classList.remove("run");
  void mask.offsetWidth;
  requestAnimationFrame(() => mask.classList.add("run"));
});

const sizes = ["XS", "S", "M", "L", "XL", "2XL"];
const chips = document.querySelectorAll(".chip");
let fit = "regular";

chips.forEach((chip) => {
  chip.addEventListener("click", () => {
    chips.forEach((item) => item.classList.remove("active"));
    chip.classList.add("active");
    fit = chip.dataset.fit;
  });
});

document.getElementById("revealBtn").addEventListener("click", () => {
  const heightInput = parseFloat(document.getElementById("height").value);
  const usualIdx = parseInt(document.getElementById("usual").value, 10);
  const between = document.getElementById("between").checked;

  let idx = usualIdx;
  if (fit === "relaxed") idx = Math.min(idx + 1, sizes.length - 1);
  if (fit === "snug") idx = Math.max(idx - 1, 0);

  const heightNote = !Number.isNaN(heightInput) && heightInput < 155
    ? " Given your height, expect a slightly longer fall than shown on the model."
    : "";

  const showCustomNudge = between || fit === "relaxed";
  const resultEl = document.getElementById("result");
  const mask = document.getElementById("dyeMask");

  document.getElementById("sizeOut").textContent = sizes[idx];
  document.getElementById("confOut").textContent =
    (fit === "regular"
      ? "Good match for your usual size, true to fit."
      : fit === "snug"
        ? "Sized down for a closer, snug fit."
        : "Sized up for a relaxed, breezy fit.") + heightNote;

  document.getElementById("customNudge").style.display = showCustomNudge ? "block" : "none";

  resultEl.classList.add("show");
  mask.classList.remove("run");
  void mask.offsetWidth;
  requestAnimationFrame(() => mask.classList.add("run"));
});
