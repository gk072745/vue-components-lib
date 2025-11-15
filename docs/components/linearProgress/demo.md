# Linear Progress Component Demo

This page demonstrates the Linear Progress component across common configurations.

<script setup>
import { ref } from "vue";

const basicProgress = ref(72);
const heightProgress = ref(45);
const variantProgress = ref(30);
const maxProgress = ref(150);
const absoluteProgress = ref(60);
</script>

## Basic Progress

Simple determinate progress bound with `v-model`.

```vue
<template>
  <OLinearProgress v-model="progress" />
</template>

<script setup>
import { ref } from "vue";

const progress = ref(72);
</script>
```

<OLinearProgress v-model="basicProgress" />

## Height & Rounded Track

Adjust the bar thickness and optionally round the track for a pill look.

```vue
<template>
  <div class="progress-stack">
    <OLinearProgress v-model="progress" :height="2" />
    <OLinearProgress v-model="progress" :height="6" rounded />
    <OLinearProgress v-model="progress" :height="10" rounded />
  </div>
</template>
```

<div class="progress-stack">
  <OLinearProgress v-model="heightProgress" :height="2" />
  <OLinearProgress v-model="heightProgress" :height="6" rounded />
  <OLinearProgress v-model="heightProgress" :height="10" rounded />
</div>

## Variants

Built-in variants make it easy to align with the design system.

```vue
<template>
  <div class="progress-stack">
    <OLinearProgress v-model="value" variant="default" />
    <OLinearProgress v-model="value" variant="success" />
  </div>
</template>
```

<div class="progress-stack">
  <OLinearProgress v-model="variantProgress" variant="default" />
  <OLinearProgress v-model="variantProgress" variant="success" />
</div>

## Indeterminate Loading

Use `indeterminate` when the duration is unknown.

```vue
<template>
  <div class="progress-stack">
    <OLinearProgress indeterminate />
    <OLinearProgress indeterminate variant="success" :height="6" />
  </div>
</template>
```

<div class="progress-stack">
  <OLinearProgress indeterminate />
  <OLinearProgress indeterminate variant="success" :height="6" />
</div>

## Custom Max Value

Pair `v-model` with a larger `max` to show progress out of a custom total.

```vue
<template>
  <OLinearProgress v-model="taskProgress" :max="200" variant="success" />
</template>

<script setup>
import { ref } from "vue";

const taskProgress = ref(150);
</script>
```

<OLinearProgress v-model="maxProgress" :max="200" variant="success" />

## Absolute Positioning

Pin the bar to the top of its container using `absolute`.

```vue
<template>
  <div class="absolute-progress">
    <OLinearProgress v-model="value" absolute />
    <div class="absolute-progress__content">
      Loading account data...
    </div>
  </div>
</template>
```

<div class="absolute-progress">
  <OLinearProgress v-model="absoluteProgress" absolute />
  <div class="absolute-progress__content">
    Loading account data...
  </div>
</div>

<style scoped>
.progress-stack {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.absolute-progress {
  position: relative;
  min-height: 120px;
  border: 1px solid #e5e7eb;
  border-radius: 0.5rem;
  overflow: hidden;
}

.absolute-progress__content {
  padding: 1.5rem;
  text-align: center;
}
</style>
