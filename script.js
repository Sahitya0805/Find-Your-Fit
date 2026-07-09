// Sizes and chart data (inches)
const sizes = ["XXS","XS","S","M","L","XL","2XL","3XL","4XL","5XL","6XL"];
const chart = [
  {size:"XXS", bust:32, hip:36},
  {size:"XS",  bust:34, hip:38},
  {size:"S",   bust:36, hip:40},
  {size:"M",   bust:38, hip:42},
  {size:"L",   bust:40, hip:44},
  {size:"XL",  bust:42, hip:46},
  {size:"2XL", bust:44, hip:48},
  {size:"3XL", bust:46, hip:51},
  {size:"4XL", bust:48, hip:54},
  {size:"5XL", bust:50, hip:56},
  {size:"6XL", bust:52, hip:58},
];

// Populate mini chart
const miniChartBody = document.getElementById('miniChartBody');
chart.forEach(row => {
  const tr = document.createElement('tr');
  tr.innerHTML = `<td>${row.size}</td><td>${row.bust}"</td><td>${row.hip}"</td>`;
  tr.dataset.size = row.size;
  miniChartBody.appendChild(tr);
});

// Chart toggle
document.getElementById('chartToggle').addEventListener('click', (e) => {
  const el = document.getElementById('miniChart');
  const open = el.classList.toggle('show');
  e.currentTarget.textContent = open ? "Hide SOY's size chart ▴" : "See SOY's size chart ▾";
});

// Fit chips
const chips = document.querySelectorAll('.chip');
let fit = 'regular';
chips.forEach(c => c.addEventListener('click', () => {
  chips.forEach(x => x.classList.remove('active'));
  c.classList.add('active');
  fit = c.dataset.fit;
}));

// Unit toggle and inputs
let unit = 'in';
const unitChips = document.querySelectorAll('.unit-chip');
const bustInput = document.getElementById('bust');
const hipInput = document.getElementById('hip');
const bustLabel = document.querySelector('label[for="bust"]');
const hipLabel = document.querySelector('label[for="hip"]');

unitChips.forEach(u => u.addEventListener('click', () => {
  if (u.dataset.unit === unit) return;
  const newUnit = u.dataset.unit;
  const convert = (val, toUnit) => {
    if (val === '' || isNaN(parseFloat(val))) return '';
    const n = parseFloat(val);
    return toUnit === 'cm' ? (n * 2.54).toFixed(1) : (n / 2.54).toFixed(2);
  };
  bustInput.value = convert(bustInput.value, newUnit);
  hipInput.value = convert(hipInput.value, newUnit);
  unit = newUnit;
  unitChips.forEach(x => x.classList.remove('active'));
  u.classList.add('active');
  const step = unit === 'cm' ? '0.5' : '0.25';
  bustInput.placeholder = unit === 'cm' ? 'e.g. 91' : 'e.g. 36';
  hipInput.placeholder = unit === 'cm' ? 'e.g. 102' : 'e.g. 40';
  bustInput.step = step;
  hipInput.step = step;
  bustLabel.textContent = `Bust (${unit === 'cm' ? 'cm' : 'in'})`;
  hipLabel.textContent = `Hip (${unit === 'cm' ? 'cm' : 'in'})`;
}));

function sizeForMeasurement(value, key){
  for (const row of chart){
    if (value <= row[key]) return row.size;
  }
  return chart[chart.length-1].size;
}

let computedNote = '';
const requestsBox = document.getElementById('requestsBox');
const requestsHint = document.getElementById('requestsHint');
const baChips = document.querySelectorAll('.ba-chip');
let inserted = false;

function setBAMode(mode){
  baChips.forEach(c => c.classList.toggle('active', c.dataset.mode === mode));
  if (mode === 'before'){
    requestsBox.value = '';
    requestsBox.disabled = true;
    requestsHint.textContent = "This is what shoppers see today — an empty box with no guidance.";
  } else {
    requestsBox.value = computedNote;
    requestsBox.disabled = false;
    requestsHint.textContent = "Filled in for you — edit or add anything else before checkout.";
  }
}

baChips.forEach(c => c.addEventListener('click', () => setBAMode(c.dataset.mode)));

document.getElementById('insertBtn').addEventListener('click', (e) => {
  setBAMode('after');
  inserted = true;
  e.currentTarget.textContent = "✓ Inserted into requests box";
  e.currentTarget.classList.add('done');
});

document.getElementById('revealBtn').addEventListener('click', () => {
  let bust = parseFloat(bustInput.value);
  let hip = parseFloat(hipInput.value);
  const between = document.getElementById('between').checked;

  if (isNaN(bust) || isNaN(hip)) return;

  const bustIn = unit === 'cm' ? bust / 2.54 : bust;
  const hipIn = unit === 'cm' ? hip / 2.54 : hip;

  const bustSize = sizeForMeasurement(bustIn, 'bust');
  const hipSize = sizeForMeasurement(hipIn, 'hip');
  const bustIdx = sizes.indexOf(bustSize);
  const hipIdx = sizes.indexOf(hipSize);
  const gap = Math.abs(bustIdx - hipIdx);
  let idx = Math.max(bustIdx, hipIdx);

  if (fit === 'relaxed') idx = Math.min(idx + 1, sizes.length - 1);
  if (fit === 'snug') idx = Math.max(idx - 1, 0);

  const recommend = sizes[idx];
  const mismatch = bustSize !== hipSize;
  const wideMismatch = gap > 1;
  const showCustomNudge = between || mismatch;

  document.getElementById('sizeOut').textContent = recommend;
  document.getElementById('confOut').textContent = wideMismatch
    ? `Your bust (${bustSize}) and hip (${hipSize}) span more than one size — a strong case for free custom tailoring rather than picking off the rack.`
    : mismatch
    ? `Your bust matches ${bustSize}, hip matches ${hipSize} — we've gone with the larger for comfort.`
    : (fit === 'regular' ? "Matches SOY's size chart exactly." :
       fit === 'snug' ? "Sized down from your chart match, for a closer fit." :
       "Sized up from your chart match, for a relaxed fit.");

  document.getElementById('customNudge').style.display = showCustomNudge ? 'block' : 'none';

  // highlight matched rows in the mini chart
  document.querySelectorAll('#miniChartBody tr').forEach(tr => {
    tr.classList.toggle('hl', tr.dataset.size === bustSize || tr.dataset.size === hipSize);
  });

  const unitLabel = unit === 'cm' ? 'cm' : '"';
  let note = `Bust ${bust}${unitLabel}, hip ${hip}${unitLabel} — matches ${recommend} on your size chart.`;
  if (wideMismatch) note += ` Bust and hip span more than one size — please custom-tailor between ${bustSize}/${hipSize}.`;
  else if (showCustomNudge) note += ` Bust/hip fall across two sizes — please custom-tailor between ${bustSize}/${hipSize} for the best fit.`;

  computedNote = note;
  document.getElementById('previewText').textContent = note;
  document.getElementById('previewBlock').classList.add('show');

  inserted = false;
  const insertBtn = document.getElementById('insertBtn');
  insertBtn.textContent = 'Insert into requests box →';
  insertBtn.classList.remove('done');

  document.getElementById('requestsBlock').style.display = 'block';
  document.getElementById('requestsBlock').classList.add('show');
  setBAMode('before');

  const resultEl = document.getElementById('result');
  const mask = document.getElementById('dyeMask');
  resultEl.classList.add('show');
  mask.classList.remove('run');
  void mask.offsetWidth; // restart animation
  requestAnimationFrame(() => mask.classList.add('run'));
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
