# Circular Progress Component Demo

This page demonstrates the Circular Progress component with various configurations and examples.

## Basic Progress

A simple circular progress indicator showing 75% completion.

<script setup>
import { ref } from "vue";

const progress = ref(75);
</script>

```vue
<template>
  <OCircularProgress v-model="progress" />
</template>

<script setup>
import { ref } from "vue";

const progress = ref(75);
</script>
```

<OCircularProgress v-model="progress" />

## Different Sizes

Circular progress indicators in different sizes.

```vue
<template>
  <div class="progress-size-demo">
    <OCircularProgress v-model="progress" :size="50" />
    <OCircularProgress v-model="progress" :size="100" />
    <OCircularProgress v-model="progress" :size="150" />
  </div>
</template>

<script setup>
import { ref } from "vue";

const progress = ref(75);
</script>

<style>
.progress-size-demo {
  display: flex;
  align-items: center;
  gap: 24px;
}
</style>
```

<div class="progress-size-demo">
  <OCircularProgress v-model="progress" :size="50" />
  <OCircularProgress v-model="progress" :size="100" />
  <OCircularProgress v-model="progress" :size="150" />
</div>

<style>
.progress-size-demo {
  display: flex;
  align-items: center;
  gap: 24px;
}
</style>

## Custom Colors

Circular progress indicators with custom colors.

```vue
<template>
  <div class="custom-color-demo">
    <OCircularProgress v-model="progress" color="#4a90e2" bg-color="#e0e0e0" />

    <OCircularProgress v-model="progress" color="#2ecc71" bg-color="#e0e0e0" />

    <OCircularProgress v-model="progress" color="#e74c3c" bg-color="#e0e0e0" />

    <OCircularProgress v-model="progress" color="#9b59b6" bg-color="#e0e0e0" />
  </div>
</template>

<script setup>
import { ref } from "vue";

const progress = ref(75);
</script>

<style>
.custom-color-demo {
  display: flex;
  align-items: center;
  gap: 24px;
}
</style>
```

<div class="custom-color-demo">
  <OCircularProgress
    v-model="progress"
    color="#4a90e2"
    bg-color="#e0e0e0"
  />
  
  <OCircularProgress
    v-model="progress"
    color="#2ecc71"
    bg-color="#e0e0e0"
  />
  
  <OCircularProgress
    v-model="progress"
    color="#e74c3c"
    bg-color="#e0e0e0"
  />
  
  <OCircularProgress
    v-model="progress"
    color="#9b59b6"
    bg-color="#e0e0e0"
  />
</div>

<style>
.custom-color-demo {
  display: flex;
  align-items: center;
  gap: 24px;
}
</style>

## With Value Display

Circular progress indicators showing the current progress percentage.

```vue
<template>
  <div class="value-display-demo">
    <OCircularProgress v-model="progress" show-value color="#4a90e2" />

    <OCircularProgress
      v-model="progress"
      show-value
      color="#2ecc71"
      :size="150"
    />
  </div>
</template>

<script setup>
import { ref } from "vue";

const progress = ref(75);
</script>

<style>
.value-display-demo {
  display: flex;
  align-items: center;
  gap: 24px;
}
</style>
```

<div class="value-display-demo">
  <OCircularProgress
    v-model="progress"
    show-value
    color="#4a90e2"
  />
  
  <OCircularProgress
    v-model="progress"
    show-value
    color="#2ecc71"
    :size="150"
  />
</div>

<style>
.value-display-demo {
  display: flex;
  align-items: center;
  gap: 24px;
}
</style>

## Indeterminate Loading

Circular progress indicators in indeterminate loading state.

```vue
<template>
  <div class="indeterminate-demo">
    <OCircularProgress indeterminate color="#4a90e2" />

    <OCircularProgress indeterminate color="#2ecc71" :size="150" />
  </div>
</template>

<script setup>
import { OCircularProgress } from "your-component-library";
</script>

<style>
.indeterminate-demo {
  display: flex;
  align-items: center;
  gap: 24px;
}
</style>
```

<div class="indeterminate-demo">
  <OCircularProgress
    indeterminate
    color="#4a90e2"
  />
  
  <OCircularProgress
    indeterminate
    color="#2ecc71"
    :size="150"
  />
</div>

<style>
.indeterminate-demo {
  display: flex;
  align-items: center;
  gap: 24px;
}
</style>

## Custom Stroke Width

Circular progress indicators with different stroke widths.

```vue
<template>
  <div class="stroke-width-demo">
    <OCircularProgress v-model="progress" :width="2" color="#4a90e2" />

    <OCircularProgress v-model="progress" :width="4" color="#4a90e2" />

    <OCircularProgress v-model="progress" :width="8" color="#4a90e2" />
  </div>
</template>

<script setup>
import { ref } from "vue";

const progress = ref(75);
</script>

<style>
.stroke-width-demo {
  display: flex;
  align-items: center;
  gap: 24px;
}
</style>
```

<div class="stroke-width-demo">
  <OCircularProgress
    v-model="progress"
    :width="2"
    color="#4a90e2"
  />
  
  <OCircularProgress
    v-model="progress"
    :width="4"
    color="#4a90e2"
  />
  
  <OCircularProgress
    v-model="progress"
    :width="8"
    color="#4a90e2"
  />
</div>

<style>
.stroke-width-demo {
  display: flex;
  align-items: center;
  gap: 24px;
}
</style>

## Rounded Ends

Circular progress indicators with rounded stroke caps.

```vue
<template>
  <div class="rounded-demo">
    <OCircularProgress v-model="progress" round color="#4a90e2" />

    <OCircularProgress v-model="progress" round color="#2ecc71" :size="150" />
  </div>
</template>

<script setup>
import { ref } from "vue";

const progress = ref(75);
</script>

<style>
.rounded-demo {
  display: flex;
  align-items: center;
  gap: 24px;
}
</style>
```

<div class="rounded-demo">
  <OCircularProgress
    v-model="progress"
    round
    color="#4a90e2"
  />
  
  <OCircularProgress
    v-model="progress"
    round
    color="#2ecc71"
    :size="150"
  />
</div>

<style>
.rounded-demo {
  display: flex;
  align-items: center;
  gap: 24px;
}
</style>

## Custom Rotation

Circular progress indicators with custom starting positions.

```vue
<template>
  <div class="rotation-demo">
    <OCircularProgress v-model="progress" :rotate="0" color="#4a90e2" />

    <OCircularProgress v-model="progress" :rotate="45" color="#4a90e2" />

    <OCircularProgress v-model="progress" :rotate="90" color="#4a90e2" />
  </div>
</template>

<script setup>
import { ref } from "vue";

const progress = ref(75);
</script>

<style>
.rotation-demo {
  display: flex;
  align-items: center;
  gap: 24px;
}
</style>
```

<div class="rotation-demo">
  <OCircularProgress
    v-model="progress"
    :rotate="0"
    color="#4a90e2"
  />
  
  <OCircularProgress
    v-model="progress"
    :rotate="45"
    color="#4a90e2"
  />
  
  <OCircularProgress
    v-model="progress"
    :rotate="90"
    color="#4a90e2"
  />
</div>

<style>
.rotation-demo {
  display: flex;
  align-items: center;
  gap: 24px;
}
</style>
