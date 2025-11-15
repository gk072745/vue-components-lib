# Range Component Demos

<script setup>
import { ref } from 'vue';

const basicRange = ref([20, 80]);
const step1 = ref([30, 70]);
const step2 = ref([20, 80]);
const step3 = ref([10, 90]);
const variantDefault = ref([30, 70]);
const variantSuccess = ref([20, 80]);
const thumbAlways = ref([30, 70]);
const thumbOnDrag = ref([20, 80]);
const thumbNever = ref([10, 90]);
const customLabelValue = ref([50, 50]);
const normalRange = ref([30, 70]);
const disabledRange = ref([20, 80]);
const readonlyRange = ref([10, 90]);
const range1 = ref([0, 100]);
const range2 = ref([-25, 25]);
const range3 = ref([0, 1000]);
</script>

## Basic Range

A simple range with default configuration.

```vue
<template>
  <ORange v-model="rangeValues" label="Basic Range" :min="0" :max="100" />
</template>

<script setup>
import { ref } from 'vue';

const rangeValues = ref([20, 80]);
</script>
```

<ORange
  v-model="basicRange"
  label="Basic Range"
  :min="0"
  :max="100"
/>

## Range with Different Steps

Ranges with different step values.

```vue
<template>
  <div class="step-demo">
    <ORange
      v-model="value1"
      label="Step: 0.1"
      :step="0.1"
      :min="0"
      :max="100"
    />
    <ORange v-model="value2" label="Step: 1" :step="1" :min="0" :max="100" />
    <ORange v-model="value3" label="Step: 5" :step="5" :min="0" :max="100" />
  </div>
</template>

<script setup>
import { ref } from 'vue';

const value1 = ref([30, 70]);
const value2 = ref([20, 80]);
const value3 = ref([10, 90]);
</script>
```

<div class="step-demo">
  <ORange
    v-model="step1"
    label="Step: 0.1"
    :step="0.1"
    :min="0"
    :max="100"
  />
  <ORange v-model="step2" label="Step: 1" :step="1" :min="0" :max="100" />
  <ORange v-model="step3" label="Step: 5" :step="5" :min="0" :max="100" />
</div>

## Variant Styles

Ranges with different variant styles.

```vue
<template>
  <div class="variant-demo">
    <ORange
      v-model="value1"
      label="Default Variant"
      variant="default"
      :min="0"
      :max="100"
    />
    <ORange
      v-model="value2"
      label="Success Variant"
      variant="success"
      :min="0"
      :max="100"
    />
  </div>
</template>

<script setup>
import { ref } from 'vue';

const value1 = ref([30, 70]);
const value2 = ref([20, 80]);
</script>
```

<div class="variant-demo">
  <ORange
    v-model="variantDefault"
    label="Default Variant"
    variant="default"
    :min="0"
    :max="100"
  />
  <ORange
    v-model="variantSuccess"
    label="Success Variant"
    variant="success"
    :min="0"
    :max="100"
  />
</div>

## Thumb Label Variations

Ranges with different thumb label configurations.

```vue
<template>
  <div class="thumb-label-demo">
    <ORange
      v-model="value1"
      label="Always Show Label"
      thumbLabel="always"
      :min="0"
      :max="100"
    />
    <ORange
      v-model="value2"
      label="Show on Drag/Focus"
      :thumbLabel="true"
      :min="0"
      :max="100"
    />
    <ORange v-model="value3" label="No Label" :min="0" :max="100" />
  </div>
</template>

<script setup>
import { ref } from 'vue';

const value1 = ref([30, 70]);
const value2 = ref([20, 80]);
const value3 = ref([10, 90]);
</script>
```

<div class="thumb-label-demo">
  <ORange
    v-model="thumbAlways"
    label="Always Show Label"
    thumbLabel="always"
    :min="0"
    :max="100"
  />
  <ORange
    v-model="thumbOnDrag"
    label="Show on Drag/Focus"
    :thumbLabel="true"
    :min="0"
    :max="100"
  />
  <ORange v-model="thumbNever" label="No Label" :min="0" :max="100" />
</div>

## Custom Label

Range with a custom label using the label slot.

```vue
<template>
  <ORange v-model="value" :min="0" :max="100">
    <template #label>
      <div class="custom-label">
        <span>Custom Label</span>
        <span class="value">{{ value[0] }}-{{ value[1] }}</span>
      </div>
    </template>
  </ORange>
</template>

<script setup>
import { ref } from 'vue';

const value = ref([50, 50]);
</script>
```

<ORange v-model="customLabelValue" :min="0" :max="100">
  <template #label>
    <div class="custom-label">
      <span>Custom Label</span>
      <span class="value">{{ customLabelValue[0] }}-{{ customLabelValue[1] }}</span>
    </div>
  </template>
</ORange>

## Disabled and Readonly States

Range in disabled and readonly states.

```vue
<template>
  <div class="state-demo">
    <ORange v-model="value1" label="Normal Range" :min="0" :max="100" />
    <ORange
      v-model="value2"
      label="Disabled Range"
      :disabled="true"
      :min="0"
      :max="100"
    />
    <ORange
      v-model="value3"
      label="Readonly Range"
      :readonly="true"
      :min="0"
      :max="100"
    />
  </div>
</template>

<script setup>
import { ref } from 'vue';

const value1 = ref([30, 70]);
const value2 = ref([20, 80]);
const value3 = ref([10, 90]);
</script>
```

<div class="state-demo">
  <ORange v-model="normalRange" label="Normal Range" :min="0" :max="100" />
  <ORange
    v-model="disabledRange"
    label="Disabled Range"
    :disabled="true"
    :min="0"
    :max="100"
  />
  <ORange
    v-model="readonlyRange"
    label="Readonly Range"
    :readonly="true"
    :min="0"
    :max="100"
  />
</div>

## Custom Range

Range with different min/max ranges.

```vue
<template>
  <div class="range-demo">
    <ORange v-model="value1" label="0 to 100" :min="0" :max="100" />
    <ORange v-model="value2" label="-50 to 50" :min="-50" :max="50" />
    <ORange
      v-model="value3"
      label="0 to 1000"
      :min="0"
      :max="1000"
      :step="10"
    />
  </div>
</template>

<script setup>
import { ref } from 'vue';

const value1 = ref([0, 100]);
const value2 = ref([-25, 25]);
const value3 = ref([0, 1000]);
</script>
```

<div class="range-demo">
  <ORange v-model="range1" label="0 to 100" :min="0" :max="100" />
  <ORange v-model="range2" label="-50 to 50" :min="-50" :max="50" />
  <ORange
    v-model="range3"
    label="0 to 1000"
    :min="0"
    :max="1000"
    :step="10"
  />
</div>

<style scoped>
.step-demo,
.variant-demo,
.thumb-label-demo,
.state-demo,
.range-demo {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  margin-bottom: 1.5rem;
}

.custom-label {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
}

.value {
  color: #666;
  font-size: 0.875rem;
}
</style>
