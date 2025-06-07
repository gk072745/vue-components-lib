# Linear Progress API Reference

## Props

| Prop            | Type    | Default     | Description                                         |
| --------------- | ------- | ----------- | --------------------------------------------------- |
| `modelValue`    | Number  | `0`         | v-model binding value for progress                  |
| `max`           | Number  | `100`       | Maximum value for progress calculation              |
| `height`        | Number  | `4`         | Height of the progress bar in pixels                |
| `bgColor`       | String  | `'#e0e0e0'` | Background color of the progress bar                |
| `color`         | String  | `'#000'`    | Color of the progress indicator                     |
| `indeterminate` | Boolean | `false`     | Whether to show indeterminate loading animation     |
| `absolute`      | Boolean | `false`     | Whether to position the progress bar absolutely     |
| `rounded`       | Boolean | `false`     | Whether to use rounded corners for the progress bar |

## Events

The component doesn't emit any events.

## Slots

The component doesn't provide any slots.

## Methods

The component doesn't expose any methods via template refs.

### Example Usage

#### Basic Usage

```vue
<template>
  <OLinearProgress v-model="progress" />
</template>

<script setup>
import { ref } from "vue";
import { OLinearProgress } from "your-component-library";

const progress = ref(75);
</script>
```

#### Indeterminate Loading

```vue
<template>
  <OLinearProgress indeterminate color="#4a90e2" />
</template>

<script setup>
import { OLinearProgress } from "your-component-library";
</script>
```

#### With Custom Colors and Height

```vue
<template>
  <OLinearProgress
    v-model="progress"
    color="#4a90e2"
    bg-color="#e0e0e0"
    :height="8"
    rounded
  />
</template>

<script setup>
import { ref } from "vue";
import { OLinearProgress } from "your-component-library";

const progress = ref(60);
</script>
```

#### Different Heights

```vue
<template>
  <div class="progress-group">
    <OLinearProgress v-model="progress" :height="2" />
    <OLinearProgress v-model="progress" :height="4" />
    <OLinearProgress v-model="progress" :height="8" />
  </div>
</template>

<script setup>
import { ref } from "vue";
import { OLinearProgress } from "your-component-library";

const progress = ref(75);
</script>
```

#### With Custom Max Value

```vue
<template>
  <OLinearProgress v-model="progress" :max="200" color="#4a90e2" show-value />
</template>

<script setup>
import { ref } from "vue";
import { OLinearProgress } from "your-component-library";

const progress = ref(150);
</script>
```

#### Absolute Positioning

```vue
<template>
  <div class="container">
    <OLinearProgress v-model="progress" absolute color="#4a90e2" />
    <!-- Other content -->
  </div>
</template>

<script setup>
import { ref } from "vue";
import { OLinearProgress } from "your-component-library";

const progress = ref(75);
</script>

<style>
.container {
  position: relative;
  min-height: 100px;
}
</style>
```
