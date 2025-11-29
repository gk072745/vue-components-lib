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
      <div class="result-header">
        <div
          class="swatch"
          :style="{ backgroundColor: result.normalizedHex }"
        />

        <div class="result-info">
          <p class="result-name">{{ result.modifiedName }}</p>
          <p class="result-value">{{ result.displayValue }}</p>
          <p v-if="result.opacity < 0.999" class="result-opacity">
            opacity {{ result.opacityLabel }}
          </p>
        </div>
      </div>

      <div class="detail-list">
        <div class="detail-row" v-for="row in detailRows" :key="row.id">
          <div class="detail-copy">
            <p class="detail-copy-preview">{{ row.copyText }}</p>
          </div>
          <div class="copy-section">
            <button
              type="button"
              class="copy-btn"
              @click="copyDetail(row)"
              :disabled="copyStatus === row.id"
            >
              {{ copyStatus === row.id ? "Copied!" : "Copy" }}
            </button>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, computed } from "vue";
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

const formatAlphaDecimal = (value) => {
  const clamped = Math.min(Math.max(value, 0), 1);
  if (clamped >= 0.999) {
    return "1";
  }
  const formatted = parseFloat(clamped.toFixed(3));
  if (Number.isNaN(formatted)) {
    return clamped.toString();
  }
  const str = formatted.toString();
  return str === "" ? "0" : str;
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
        const [r, g, b] = chromaColor
          .rgb()
          .map((channel) => Math.round(channel));
        const alphaDecimal = formatAlphaDecimal(opacity);
        const rgbString = `rgb(${r}, ${g}, ${b})`;
        const rgbaString =
          opacity < 0.999
            ? `rgba(${r}, ${g}, ${b}, ${alphaDecimal})`
            : rgbString;
        const [h, s, l] = chromaColor.hsl();
        const safeHue = Number.isFinite(h) ? Math.round(h) : 0;
        const safeSaturation = Math.round(Math.min(Math.max(s, 0), 1) * 100);
        const safeLightness = Math.round(Math.min(Math.max(l, 0), 1) * 100);
        const hslString = `hsl(${safeHue}, ${safeSaturation}%, ${safeLightness}%)`;
        const hslaString =
          opacity < 0.999
            ? `hsla(${safeHue}, ${safeSaturation}%, ${safeLightness}%, ${alphaDecimal})`
            : hslString;
        return {
          hex,
          opacity,
          displayHex,
          rgbString,
          rgbaString,
          hslString,
          hslaString,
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
      rgbString,
      rgbaString,
      hslString,
      hslaString,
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
      rgbString,
      rgbaString,
      hslString,
      hslaString,
      modifiedName: `${baseMatch.modifiedName}-${opacitySuffix}`,
    };
  } catch (error) {
    result.value = null;
    errorMessage.value =
      error?.message ?? "Something went wrong while parsing the color";
  }
};

const detailRows = computed(() => {
  if (!result.value) return [];

  const prefix = result.value.modifiedName;
  const toCopy = (value) => `${prefix} : ${value};`;

  const rows = [
    {
      id: "hex",
      label: "hex",
      value: result.value.displayHex,
      copyText: toCopy(result.value.displayHex),
    },
  ];

  if (result.value.opacity < 0.999) {
    rows.push({
      id: "rgba",
      label: "rgba",
      value: result.value.rgbaString,
      copyText: toCopy(result.value.rgbaString),
    });
    rows.push({
      id: "hsla",
      label: "hsla",
      value: result.value.hslaString,
      copyText: toCopy(result.value.hslaString),
    });
  } else {
    rows.push({
      id: "rgb",
      label: "rgb",
      value: result.value.rgbString,
      copyText: toCopy(result.value.rgbString),
    });
    rows.push({
      id: "hsl",
      label: "hsl",
      value: result.value.hslString,
      copyText: toCopy(result.value.hslString),
    });
  }

  return rows;
});

const copyDetail = async (row) => {
  if (!row) return;
  try {
    await navigator.clipboard.writeText(row.copyText);
    copyStatus.value = row.id;
    setTimeout(() => {
      if (copyStatus.value === row.id) {
        copyStatus.value = "";
      }
    }, 1500);
  } catch {
    copyStatus.value = "";
  }
};
</script>

<style scoped lang="scss">
.color-finder {
  padding: $vp-space-lg;
  max-width: 640px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: $vp-space-md;

  .back-link {
    width: fit-content;
    color: var(--vp-c-brand-1);
    text-decoration: none;

    &:hover {
      color: var(--vp-c-brand-2);
      text-decoration: underline;
    }
  }

  h1 {
    margin: 0;
    font-size: 1.75rem;
    color: var(--vp-c-text-1);
  }
}

.color-form {
  display: flex;
  gap: 0.75rem;
  align-items: center;

  input {
    flex: 1;
    border: 1px solid var(--vp-c-divider);
    border-radius: 6px;
    padding: 0.55rem 0.75rem;
    font-size: 1rem;
    background: var(--vp-c-bg-alt);
    color: var(--vp-c-text-1);

    &::placeholder {
      color: var(--vp-c-text-2);
    }

    &:focus {
      outline: none;
      border-color: var(--vp-c-brand-1);
      box-shadow: 0 0 0 2px var(--vp-c-brand-soft);
    }
  }

  button {
    border: none;
    border-radius: 6px;
    background: var(--vp-c-brand-1);
    color: #fff;
    padding: 0.55rem 1.25rem;
    cursor: pointer;
    transition: background-color 0.2s;
    font-weight: 500;

    &:hover {
      background: var(--vp-c-brand-2);
    }

    &:active {
      background: var(--vp-c-brand-3);
    }
  }
}

.state {
  padding: 0.75rem $vp-space-md;
  border-radius: 6px;

  &--error {
    background: rgba($vp-error-color, 0.1);
    color: $vp-error-color;
  }
}

.result-row {
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  padding: $vp-space-md;
  display: flex;
  flex-direction: column;
  gap: $vp-space-md;
  background: var(--vp-c-bg-alt);
}

.result-header {
  display: flex;
  align-items: center;
  gap: $vp-space-md;
}

.swatch {
  width: 58px;
  height: 58px;
  border-radius: 10px;
  border: 1px solid var(--vp-c-divider);
}

.result-info {
  display: flex;
  flex-direction: column;
  gap: 0.2rem;

  p {
    margin: 0;
  }

  .result-name {
    font-weight: 600;
    text-transform: lowercase;
    font-size: 1.15rem;
    color: var(--vp-c-text-1);
  }

  .result-value {
    font-family: "Courier New", Courier, monospace;
    color: var(--vp-c-text-1);
  }

  .result-opacity {
    font-size: 0.85rem;
    color: var(--vp-c-text-2);
  }
}

.detail-list {
  display: flex;
  flex-direction: column;
  gap: $vp-space-sm;
}

.detail-row {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding-top: $vp-space-sm;
  border-top: 1px solid var(--vp-c-divider);
}

.detail-row:first-child {
  border-top: none;
  padding-top: 0;
}

.detail-copy {
  flex: 1;
}

.detail-label {
  margin: 0;
  font-size: 0.75rem;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  color: var(--vp-c-text-2);
}

.detail-value {
  margin: 0;
  font-family: "Courier New", Courier, monospace;
  color: var(--vp-c-text-1);
  word-break: break-all;
}

.detail-copy-preview {
  margin: 0;
  font-family: "Courier New", Courier, "Consolas", "Monaco", monospace;
  font-size: 0.875rem;
  color: var(--vp-c-text-1);
  word-break: break-all;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-divider);
  border-radius: 6px;
  padding: 0.65rem 0.85rem;
  line-height: 1.5;
}

.copy-section {
  display: flex;
  align-items: center;
}

.copy-btn {
  border: none;
  border-radius: 6px;
  background: var(--vp-c-brand-1);
  color: #fff;
  padding: 0.4rem 0.85rem;
  cursor: pointer;
  font-size: 0.85rem;
  transition: background-color 0.2s;
  font-weight: 500;

  &:hover:not(:disabled) {
    background: var(--vp-c-brand-2);
  }

  &:active:not(:disabled) {
    background: var(--vp-c-brand-3);
  }

  &:disabled {
    opacity: 0.7;
    cursor: not-allowed;
  }
}
</style>
