<template>
  <div class="color-finder">
    <router-link class="back-link" to="/demos">← Back to demos</router-link>
    <h1>Color Finder</h1>

    <form class="color-form" @submit.prevent="handleSearch">
      <input
        id="color-value"
        v-model="colorInput"
        placeholder="#ffffff or 255,255,255"
        autocomplete="off"
      />

      <button type="submit">Find</button>
    </form>

    <section v-if="errorMessage" class="state state--error">
      {{ errorMessage }}
    </section>

    <section v-if="result" class="result-row">
      <div class="swatch" :style="{ backgroundColor: result.normalizedHex }" />

      <div class="result-info">
        <p class="result-name">{{ result.modifiedName }}</p>
        <p class="result-value">{{ result.displayValue }}</p>
        <p v-if="result.opacity < 0.999" class="result-opacity">
          opacity {{ result.opacityLabel }}
        </p>
      </div>

      <button
        type="button"
        class="copy-btn"
        @click="copyResult"
        :disabled="copyStatus === 'copied'"
      >
        {{ copyStatus === "copied" ? "Copied!" : "Copy" }}
      </button>
    </section>
  </div>
</template>

<script setup>
import { ref } from "vue";
import chroma from "chroma-js";
import namer from "color-namer";

const PRIMARY_LIST = "basic";
const paletteEntries = namer.lists[PRIMARY_LIST].map((entry) => ({
  ...entry,
  hex: entry.hex.toUpperCase(),
}));
const paletteLookup = paletteEntries.reduce((acc, entry) => {
  acc.set(entry.hex, entry);
  return acc;
}, new Map());

const colorInput = ref("#ffffff");
const result = ref(null);
const errorMessage = ref("");
const copyStatus = ref("");

const slugifyName = (name) => name.trim().replace(/\s+/g, "").toLowerCase();
const formatOpacityLabel = (value) => {
  const clamped = Math.min(Math.max(value, 0), 1);
  const formatted = clamped.toFixed(2).replace(/\.?0+$/, "");
  return formatted || "0";
};
const formatOpacityToken = (value) => {
  const clamped = Math.min(Math.max(value, 0), 1);
  if (clamped >= 0.999) {
    return "100";
  }

  const percentValue = clamped * 100;
  const roundedPercent = Math.round(percentValue);
  if (Math.abs(percentValue - roundedPercent) < 0.0001) {
    return roundedPercent.toString().padStart(2, "0");
  }

  const precise = Math.round(clamped * 1000) / 1000;
  let label = precise.toString();
  if (label.startsWith("0.")) {
    label = label.replace(/^0\./, ".");
  }
  return label;
};

const normalizeHexNotation = (value) => {
  const body = value.startsWith("#") ? value.slice(1) : value;
  if (![3, 4, 6, 8].includes(body.length) || !/^[0-9a-f]+$/i.test(body)) {
    return null;
  }
  if (body.length === 3 || body.length === 4) {
    return `#${body
      .split("")
      .map((char) => char + char)
      .join("")}`.toUpperCase();
  }
  return `#${body}`.toUpperCase();
};

const buildCandidateValues = (rawValue) => {
  const trimmed = rawValue.trim();
  if (!trimmed) {
    throw new Error("Color value is required");
  }

  const candidates = new Set();
  const normalizedHex = normalizeHexNotation(trimmed);
  if (normalizedHex) {
    candidates.add(normalizedHex);
  }

  const lowered = trimmed.toLowerCase();
  if (/^(rgb|rgba|hsl|hsla)/.test(lowered)) {
    candidates.add(trimmed);
  }

  const numericOnly = trimmed.replace(/\s+/g, "");
  if (/^\d+,\d+,\d+(,\d+)?$/.test(numericOnly)) {
    const fn = numericOnly.split(",").length === 4 ? "rgba" : "rgb";
    candidates.add(`${fn}(${numericOnly})`);
  }

  const spacedToCsv = trimmed.trim().replace(/\s+/g, ",");
  if (/^\d+(,\d+){2,3}$/.test(spacedToCsv)) {
    const fn = spacedToCsv.split(",").length === 4 ? "rgba" : "rgb";
    candidates.add(`${fn}(${spacedToCsv})`);
  }

  // fallback: attempt as-is and with #
  candidates.add(trimmed);
  if (!trimmed.startsWith("#")) {
    candidates.add(`#${trimmed}`);
  }

  return Array.from(candidates);
};

const toSixDigitHex = (chromaColor) => {
  const [r, g, b] = chromaColor.rgb().map((channel) => Math.round(channel));
  return `#${[r, g, b]
    .map((channel) => channel.toString(16).padStart(2, "0"))
    .join("")
    .toUpperCase()}`;
};

const toAlphaHex = (opacity) =>
  Math.round(opacity * 255)
    .toString(16)
    .padStart(2, "0")
    .toUpperCase();

const normalizeToHex = (value) => {
  const candidates = buildCandidateValues(value);
  for (const attempt of candidates) {
    try {
      const chromaColor = chroma(attempt);
      const hex = toSixDigitHex(chromaColor);
      if (/^#[0-9A-F]{6}$/.test(hex)) {
        const opacity = chromaColor.alpha();
        const displayHex =
          opacity < 0.999 ? `${hex}${toAlphaHex(opacity)}` : hex;
        return {
          hex,
          opacity,
          displayHex,
        };
      }
    } catch {
      // try next
    }
  }
  throw new Error("Unable to normalize color to HEX");
};
const findBaseMatch = (targetHex) => {
  const targetValue = parseInt(targetHex.slice(1), 16);
  let match = paletteLookup.get(targetHex);
  let matchHex = targetHex;

  if (!match) {
    let cursor = targetValue - 1;
    while (cursor >= 0) {
      const candidateHex = `#${cursor
        .toString(16)
        .padStart(6, "0")}`.toUpperCase();
      if (paletteLookup.has(candidateHex)) {
        match = paletteLookup.get(candidateHex);
        matchHex = candidateHex;
        break;
      }
      cursor -= 1;
    }
  }

  if (!match) {
    match = { name: "unknown", hex: "#000000" };
    matchHex = "#000000";
  }

  const offset = targetValue - parseInt(matchHex.slice(1), 16);
  const modifiedName = `${slugifyName(match.name)}-${offset}`;

  return {
    baseName: match.name,
    baseHex: matchHex,
    offset,
    modifiedName,
  };
};

const handleSearch = () => {
  errorMessage.value = "";
  copyStatus.value = "";

  try {
    const submittedValue = colorInput.value.trim();
    const {
      hex: normalizedHex,
      opacity,
      displayHex,
    } = normalizeToHex(submittedValue);
    const opacityLabel = formatOpacityLabel(opacity);
    const baseMatch = findBaseMatch(normalizedHex);
    const opacitySuffix = formatOpacityToken(opacity);
    result.value = {
      ...baseMatch,
      normalizedHex,
      displayHex,
      displayValue: submittedValue,
      opacity,
      opacityLabel,
      modifiedName: `${baseMatch.modifiedName}-${opacitySuffix}`,
    };
  } catch (error) {
    result.value = null;
    errorMessage.value =
      error?.message ?? "Something went wrong while parsing the color";
  }
};

const copyResult = async () => {
  if (!result.value) return;
  try {
    await navigator.clipboard.writeText(
      `${result.value.modifiedName} : ${result.value.displayValue}`
    );
    copyStatus.value = "copied";
    setTimeout(() => {
      copyStatus.value = "";
    }, 1500);
  } catch {
    copyStatus.value = "failed";
  }
};
</script>

<style scoped lang="scss">
.color-finder {
  padding: 1.5rem;
  max-width: 640px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 1rem;

  .back-link {
    width: fit-content;
    color: #2563eb;
    text-decoration: none;

    &:hover {
      text-decoration: underline;
    }
  }

  h1 {
    margin: 0;
    font-size: 1.75rem;
  }
}

.color-form {
  display: flex;
  gap: 0.75rem;
  align-items: center;

  input {
    flex: 1;
    border: 1px solid #d0d5dd;
    border-radius: 6px;
    padding: 0.55rem 0.75rem;
    font-size: 1rem;
    background: #fff;
  }

  button {
    border: none;
    border-radius: 6px;
    background: #111827;
    color: #fff;
    padding: 0.55rem 1.25rem;
    cursor: pointer;
  }
}

.state {
  padding: 0.75rem 1rem;
  border-radius: 6px;

  &--error {
    background: #fee2e2;
    color: #991b1b;
  }
}

.result-row {
  border: 1px solid #e4e7ec;
  border-radius: 12px;
  padding: 0.75rem 1rem;
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.swatch {
  width: 50px;
  height: 50px;
  border-radius: 8px;
  border: 1px solid #d0d5dd;
}

.result-info {
  display: flex;
  flex-direction: column;
  gap: 0.15rem;

  p {
    margin: 0;
  }

  .result-name {
    font-weight: 600;
    text-transform: lowercase;
  }

  .result-value {
    font-family: "Courier New", Courier, monospace;
  }

  .result-opacity {
    font-size: 0.85rem;
    color: #4b5563;
  }
}

.copy-btn {
  margin-left: auto;
  border: none;
  border-radius: 6px;
  background: #2563eb;
  color: #fff;
  padding: 0.5rem 1rem;
  cursor: pointer;

  &:disabled {
    opacity: 0.7;
    cursor: not-allowed;
  }
}
</style>
