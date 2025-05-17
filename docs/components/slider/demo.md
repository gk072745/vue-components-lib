# Slider Component Demo

This page demonstrates the Slider component with various configurations and examples.

## Basic Slider

A simple slider with default configuration.

```vue
<template>
  <OSlider v-model="value" label="Basic Slider" :min="0" :max="100" />
</template>

<script setup>
import { ref } from "vue";

const value = ref(50);
</script>
```

<OSlider
  label="Basic Slider"
  :modelValue="50"
  :min="0"
  :max="100"
/>

## Slider with Different Steps

Sliders with different step values.

```vue
<template>
  <div class="step-demo">
    <OSlider
      v-model="value1"
      label="Step: 0.1"
      :step="0.1"
      :min="0"
      :max="100"
    />

    <OSlider v-model="value2" label="Step: 1" :step="1" :min="0" :max="100" />

    <OSlider v-model="value3" label="Step: 5" :step="5" :min="0" :max="100" />
  </div>
</template>

<script setup>
import { ref } from "vue";

const value1 = ref(50);
const value2 = ref(50);
const value3 = ref(50);
</script>
```

<div class="step-demo">
  <OSlider
    label="Step: 0.1"
    :modelValue="50"
    :step="0.1"
    :min="0"
    :max="100"
  />
  
  <OSlider
    label="Step: 1"
    :modelValue="50"
    :step="1"
    :min="0"
    :max="100"
  />
  
  <OSlider
    label="Step: 5"
    :modelValue="50"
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

Sliders with custom colors for track, thumb, and filled area.

```vue
<template>
  <div class="color-demo">
    <OSlider
      v-model="value1"
      label="Blue Theme"
      color="#4a90e2"
      thumbColor="#4a90e2"
      trackColor="#e8f0fe"
      :min="0"
      :max="100"
    />

    <OSlider
      v-model="value2"
      label="Red Theme"
      color="#e24a4a"
      thumbColor="#e24a4a"
      trackColor="#fde8e8"
      :min="0"
      :max="100"
    />

    <OSlider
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

const value1 = ref(50);
const value2 = ref(50);
const value3 = ref(50);
</script>
```

<div class="color-demo">
  <OSlider
    label="Blue Theme"
    :modelValue="50"
    color="#4a90e2"
    thumbColor="#4a90e2"
    trackColor="#e8f0fe"
    :min="0"
    :max="100"
  />
  
  <OSlider
    label="Red Theme"
    :modelValue="50"
    color="#e24a4a"
    thumbColor="#e24a4a"
    trackColor="#fde8e8"
    :min="0"
    :max="100"
  />
  
  <OSlider
    label="Green Theme"
    :modelValue="50"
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

Sliders with different thumb label configurations.

```vue
<template>
  <div class="thumb-label-demo">
    <OSlider
      v-model="value1"
      label="Always Show Label"
      thumbLabel="always"
      :min="0"
      :max="100"
    />

    <OSlider
      v-model="value2"
      label="Show on Hover/Focus"
      :thumbLabel="true"
      :min="0"
      :max="100"
    />

    <OSlider v-model="value3" label="No Label" :min="0" :max="100" />
  </div>
</template>

<script setup>
import { ref } from "vue";

const value1 = ref(50);
const value2 = ref(50);
const value3 = ref(50);
</script>
```

<div class="thumb-label-demo">
  <OSlider
    label="Always Show Label"
    :modelValue="50"
    thumbLabel="always"
    :min="0"
    :max="100"
  />
  
  <OSlider
    label="Show on Hover/Focus"
    :modelValue="50"
    :thumbLabel="true"
    :min="0"
    :max="100"
  />
  
  <OSlider
    label="No Label"
    :modelValue="50"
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

Slider with a custom label using the label slot.

```vue
<template>
  <OSlider v-model="value" :min="0" :max="100">
    <template #label>
      <div class="custom-label">
        <span>Custom Label</span>
        <span class="value">{{ value }}%</span>
      </div>
    </template>
  </OSlider>
</template>

<script setup>
import { ref } from "vue";

const value = ref(50);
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
  <OSlider
    :modelValue="50"
    :min="0"
    :max="100"
  >
    <template #label>
      <div class="custom-label">
        <span>Custom Label</span>
        <span class="value">50%</span>
      </div>
    </template>
  </OSlider>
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

Sliders in disabled and readonly states.

```vue
<template>
  <div class="state-demo">
    <OSlider v-model="value1" label="Normal Slider" :min="0" :max="100" />

    <OSlider
      v-model="value2"
      label="Disabled Slider"
      :disabled="true"
      :min="0"
      :max="100"
    />

    <OSlider
      v-model="value3"
      label="Readonly Slider"
      :readonly="true"
      :min="0"
      :max="100"
    />
  </div>
</template>

<script setup>
import { ref } from "vue";

const value1 = ref(50);
const value2 = ref(50);
const value3 = ref(50);
</script>
```

<div class="state-demo">
  <OSlider
    label="Normal Slider"
    :modelValue="50"
    :min="0"
    :max="100"
  />
  
  <OSlider
    label="Disabled Slider"
    :modelValue="50"
    :disabled="true"
    :min="0"
    :max="100"
  />
  
  <OSlider
    label="Readonly Slider"
    :modelValue="50"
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

Sliders with different min/max ranges.

```vue
<template>
  <div class="range-demo">
    <OSlider v-model="value1" label="0 to 100" :min="0" :max="100" />

    <OSlider v-model="value2" label="-50 to 50" :min="-50" :max="50" />

    <OSlider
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

const value1 = ref(50);
const value2 = ref(0);
const value3 = ref(500);
</script>
```

<div class="range-demo">
  <OSlider
    label="0 to 100"
    :modelValue="50"
    :min="0"
    :max="100"
  />
  
  <OSlider
    label="-50 to 50"
    :modelValue="0"
    :min="-50"
    :max="50"
  />
  
  <OSlider
    label="0 to 1000"
    :modelValue="500"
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
