# Linear Progress Component Demo

This page demonstrates the Linear Progress component with various configurations and examples.

## Basic Progress

A simple linear progress indicator showing 75% completion.

<script setup>
import { ref } from "vue";

const progress = ref(75);
</script>

```vue
<template>
  <OLinearProgress v-model="progress" />
</template>

<script setup>
import { ref } from "vue";

const progress = ref(75);
</script>
```

<OLinearProgress v-model="progress" />

## Different Heights

Linear progress indicators with different heights.

```vue
<template>
  <div class="height-demo">
    <OLinearProgress v-model="progress" :height="2" />
    <OLinearProgress v-model="progress" :height="4" />
    <OLinearProgress v-model="progress" :height="8" />
  </div>
</template>

<script setup>
import { ref } from "vue";

const progress = ref(75);
</script>

<style>
.height-demo {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
</style>
```

<div class="height-demo">
  <OLinearProgress v-model="progress" :height="2" />
  <OLinearProgress v-model="progress" :height="4" />
  <OLinearProgress v-model="progress" :height="8" />
</div>

<style>
.height-demo {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
</style>

## Custom Colors

Linear progress indicators with custom colors.

```vue
<template>
  <div class="color-demo">
    <OLinearProgress v-model="progress" color="#4a90e2" bg-color="#e0e0e0" />

    <OLinearProgress v-model="progress" color="#2ecc71" bg-color="#e0e0e0" />

    <OLinearProgress v-model="progress" color="#e74c3c" bg-color="#e0e0e0" />

    <OLinearProgress v-model="progress" color="#9b59b6" bg-color="#e0e0e0" />
  </div>
</template>

<script setup>
import { ref } from "vue";

const progress = ref(75);
</script>

<style>
.color-demo {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
</style>
```

<div class="color-demo">
  <OLinearProgress
    v-model="progress"
    color="#4a90e2"
    bg-color="#e0e0e0"
  />
  
  <OLinearProgress
    v-model="progress"
    color="#2ecc71"
    bg-color="#e0e0e0"
  />
  
  <OLinearProgress
    v-model="progress"
    color="#e74c3c"
    bg-color="#e0e0e0"
  />
  
  <OLinearProgress
    v-model="progress"
    color="#9b59b6"
    bg-color="#e0e0e0"
  />
</div>

<style>
.color-demo {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
</style>

## Indeterminate Loading

Linear progress indicators in indeterminate loading state.

```vue
<template>
  <div class="indeterminate-demo">
    <OLinearProgress indeterminate color="#4a90e2" />

    <OLinearProgress indeterminate color="#2ecc71" :height="8" />
  </div>
</template>

<script setup>
import { OLinearProgress } from "your-component-library";
</script>

<style>
.indeterminate-demo {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
</style>
```

<div class="indeterminate-demo">
  <OLinearProgress
    indeterminate
    color="#4a90e2"
  />
  
  <OLinearProgress
    indeterminate
    color="#2ecc71"
    :height="8"
  />
</div>

<style>
.indeterminate-demo {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
</style>

## Rounded Corners

Linear progress indicators with rounded corners.

```vue
<template>
  <div class="rounded-demo">
    <OLinearProgress v-model="progress" rounded color="#4a90e2" />

    <OLinearProgress v-model="progress" rounded color="#2ecc71" :height="8" />
  </div>
</template>

<script setup>
import { ref } from "vue";

const progress = ref(75);
</script>

<style>
.rounded-demo {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
</style>
```

<div class="rounded-demo">
  <OLinearProgress
    v-model="progress"
    rounded
    color="#4a90e2"
  />
  
  <OLinearProgress
    v-model="progress"
    rounded
    color="#2ecc71"
    :height="8"
  />
</div>

<style>
.rounded-demo {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
</style>

## Custom Max Value

Linear progress indicators with custom maximum values.

```vue
<template>
  <div class="max-value-demo">
    <OLinearProgress v-model="progress" :max="200" color="#4a90e2" />

    <OLinearProgress v-model="progress" :max="1000" color="#2ecc71" />
  </div>
</template>

<script setup>
import { ref } from "vue";

const progress = ref(150);
</script>

<style>
.max-value-demo {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
</style>
```

<div class="max-value-demo">
  <OLinearProgress
    v-model="progress"
    :max="200"
    color="#4a90e2"
  />
  
  <OLinearProgress
    v-model="progress"
    :max="1000"
    color="#2ecc71"
  />
</div>

<style>
.max-value-demo {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
</style>

## Absolute Positioning

Linear progress indicators with absolute positioning.

```vue
<template>
  <div class="absolute-demo">
    <div class="linear-progress-container">
      <OLinearProgress v-model="progress" absolute color="#4a90e2" />
      <div class="content">Content goes here</div>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";

const progress = ref(75);
</script>

<style>
.absolute-demo {
  margin: 20px 0;
}

.linear-progress-container {
  position: relative;
  min-height: 100px;
  border: 1px solid #e0e0e0;
  border-radius: 4px;
}

.content {
  padding: 20px;
  text-align: center;
}
</style>
```

<div class="absolute-demo">
  <div class="absolute-progress-container">
    <OLinearProgress
      v-model="progress"
      absolute
      color="#4a90e2"
    />
    <div class="absolute-progress-content">
      Content goes here
    </div>
  </div>
</div>

<style>
.absolute-demo {
  margin: 20px 0;
}

.absolute-progress-container {
  position: relative;
  min-height: 100px;
  border: 1px solid #e0e0e0;
  border-radius: 4px;
}

.absolute-progress-content {
  padding: 20px;
  text-align: center;
}
</style>
