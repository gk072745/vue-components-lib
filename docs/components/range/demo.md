# Range Component Demo

This page demonstrates the Range component with various configurations and examples.

## Basic Range

A simple range with default configuration.

```vue
<template>
  <ORange v-model="value" label="Basic Range" :min="0" :max="100" />
</template>

<script setup>
import { ref } from "vue";

const value = ref([20, 80]);
</script>
```

<ORange
  label="Basic Range"
  :modelValue="[20, 80]"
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
import { ref } from "vue";

const value1 = ref([30, 70]);
const value2 = ref([20, 80]);
const value3 = ref([10, 90]);
</script>
```

<div class="step-demo">
  <ORange
    label="Step: 0.1"
    :modelValue="[30, 70]"
    :step="0.1"
    :min="0"
    :max="100"
  />
  
  <ORange
    label="Step: 1"
    :modelValue="[20, 80]"
    :step="1"
    :min="0"
    :max="100"
  />
  
  <ORange
    label="Step: 5"
    :modelValue="[10, 90]"
    :step="5"
    :min="0"
    :max="100"
  />
</div>

<style>
.step-demo {
  display: flex;
  flex-direction: column;
  gap: 24px;
}
</style>

## Custom Colors

Ranges with custom colors for track, thumb, and filled area.

```vue
<template>
  <div class="color-demo">
    <ORange
      v-model="value1"
      label="Blue Theme"
      color="#4a90e2"
      thumbColor="#4a90e2"
      trackColor="#e8f0fe"
      :min="0"
      :max="100"
    />

    <ORange
      v-model="value2"
      label="Red Theme"
      color="#e24a4a"
      thumbColor="#e24a4a"
      trackColor="#fde8e8"
      :min="0"
      :max="100"
    />

    <ORange
      v-model="value3"
      label="Green Theme"
      color="#4ae24a"
      thumbColor="#4ae24a"
      trackColor="#e8fde8"
      :min="0"
      :max="100"
    />
  </div>
</template>

<script setup>
import { ref } from "vue";

const value1 = ref([30, 70]);
const value2 = ref([20, 80]);
const value3 = ref([10, 90]);
</script>
```

<div class="color-demo">
  <ORange
    label="Blue Theme"
    :modelValue="[30, 70]"
    color="#4a90e2"
    thumbColor="#4a90e2"
    trackColor="#e8f0fe"
    :min="0"
    :max="100"
  />
  
  <ORange
    label="Red Theme"
    :modelValue="[20, 80]"
    color="#e24a4a"
    thumbColor="#e24a4a"
    trackColor="#fde8e8"
    :min="0"
    :max="100"
  />
  
  <ORange
    label="Green Theme"
    :modelValue="[10, 90]"
    color="#4ae24a"
    thumbColor="#4ae24a"
    trackColor="#e8fde8"
    :min="0"
    :max="100"
  />
</div>

<style>
.color-demo {
  display: flex;
  flex-direction: column;
  gap: 24px;
}
</style>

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
      label="Show on Hover/Focus"
      :thumbLabel="true"
      :min="0"
      :max="100"
    />

    <ORange v-model="value3" label="No Label" :min="0" :max="100" />
  </div>
</template>

<script setup>
import { ref } from "vue";

const value1 = ref([30, 70]);
const value2 = ref([20, 80]);
const value3 = ref([10, 90]);
</script>
```

<div class="thumb-label-demo">
  <ORange
    label="Always Show Label"
    :modelValue="[30, 70]"
    thumbLabel="always"
    :min="0"
    :max="100"
  />
  
  <ORange
    label="Show on Hover/Focus"
    :modelValue="[20, 80]"
    :thumbLabel="true"
    :min="0"
    :max="100"
  />
  
  <ORange
    label="No Label"
    :modelValue="[10, 90]"
    :min="0"
    :max="100"
  />
</div>

<style>
.thumb-label-demo {
  display: flex;
  flex-direction: column;
  gap: 24px;
}
</style>

## Custom Label

Range with a custom label using the label slot.

```vue
<template>
  <ORange v-model="value" :min="0" :max="100">
    <template #label>
      <div class="custom-label">
        <span>Custom Label</span>
        <span class="value">{{ value }}%</span>
      </div>
    </template>
  </ORange>
</template>

<script setup>
import { ref } from "vue";

const value = ref([50, 50]  );
</script>

<style>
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
```

<div class="custom-label-demo">
  <ORange
    :modelValue="[50, 50]"
    :min="0"
    :max="100"
  >
    <template #label>
      <div class="custom-label">
        <span>Custom Label</span>
        <span class="value">50%</span>
      </div>
    </template>
  </ORange>
</div>

<style>
.custom-label-demo {
  margin: 24px 0;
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
import { ref } from "vue";

const value1 = ref([30, 70]);
const value2 = ref([20, 80]);
const value3 = ref([10, 90]);
</script>
```

<div class="state-demo">
  <ORange
    label="Normal Range"
    :modelValue="[30, 70]"
    :min="0"
    :max="100"
  />
  
  <ORange
    label="Disabled Range"
    :modelValue="[20, 80]"
    :disabled="true"
    :min="0"
    :max="100"
  />
  
  <ORange
    label="Readonly Range"
    :modelValue="[10, 90]"
    :readonly="true"
    :min="0"
    :max="100"
  />
</div>

<style>
.state-demo {
  display: flex;
  flex-direction: column;
  gap: 24px;
}
</style>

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
import { ref } from "vue";

const value1 = ref([0, 100]);
const value2 = ref([-50, 50]);
const value3 = ref([0, 1000]);
</script>
```

<div class="range-demo">
  <ORange
    label="0 to 100"
    :modelValue="[0, 100]"
    :min="0"
    :max="100"
  />
  
  <ORange
    label="-50 to 50"
    :modelValue="[-50, 50]"
    :min="-50"
    :max="50"
  />
  
  <ORange
    label="0 to 1000"
    :modelValue="[0, 1000]"
    :min="0"
    :max="1000"
    :step="10"
  />
</div>

<style>
.range-demo {
  display: flex;
  flex-direction: column;
  gap: 24px;
}
</style>