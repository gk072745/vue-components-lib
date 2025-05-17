# Slider API Reference

## Props

| Prop                | Type           | Default   | Description                                                           |
| ------------------- | -------------- | --------- | --------------------------------------------------------------------- |
| `modelValue`        | Number         | `0`       | v-model binding value                                                 |
| `value`             | Number         | `0`       | Alternative to modelValue                                             |
| `disabled`          | Boolean        | `false`   | Disables the slider                                                   |
| `readonly`          | Boolean        | `false`   | Makes the slider read-only                                            |
| `step`              | Number         | `0.1`     | Step increment/decrement value                                        |
| `color`             | String         | `'black'` | Color of the filled track                                             |
| `thumbColor`        | String         | `'black'` | Color of the slider thumb                                             |
| `trackColor`        | String         | `'grey'`  | Color of the unfilled track                                           |
| `label`             | String         | `'asdf'`  | Label text for the slider                                             |
| `min`               | Number         | `0`       | Minimum value of the slider                                           |
| `max`               | Number         | `100`     | Maximum value of the slider                                           |
| `thumbLabel`        | String/Boolean | `false`    | Controls thumb label visibility. Options: `'always'`, `true`, `false` |
| `thumbLabelClasses` | Array          | `[]`      | Additional CSS classes for the thumb label                            |
| `labelClasses`      | Array          | `[]`      | Additional CSS classes for the main label                             |

## Events

| Event               | Payload | Description                                            |
| ------------------- | ------- | ------------------------------------------------------ |
| `update:modelValue` | Number  | Emitted when the value changes                         |
| `change`            | Number  | Emitted when the value changes with additional context |

## Slots

| Slot    | Props | Description          |
| ------- | ----- | -------------------- |
| `label` | -     | Custom label content |

## Accessibility

The slider component implements the following ARIA attributes:

- `role="slider"`
- `aria-valuemin`: Set to the `min` prop value
- `aria-valuemax`: Set to the `max` prop value
- `aria-valuenow`: Current value of the slider
- `aria-disabled`: Set based on the `disabled` prop
- `aria-readonly`: Set based on the `readonly` prop

## Keyboard Navigation

The slider supports the following keyboard interactions:

- `ArrowRight`: Increase value by step amount
- `ArrowLeft`: Decrease value by step amount

## Example Usage

### Basic Usage

```vue
<template>
  <OSlider
    v-model="value"
    label="Volume"
    :min="0"
    :max="100"
    :step="1"
    color="#4a90e2"
    thumbColor="#4a90e2"
  />
</template>

<script setup>
import { ref } from "vue";
import { OSlider } from "your-component-library";

const value = ref(50);
</script>
```

### With Custom Label

```vue
<template>
  <OSlider v-model="value" :min="0" :max="100">
    <template #label>
      <div class="custom-label">
        <span>Custom Label</span>
        <span class="value">{{ value }}</span>
      </div>
    </template>
  </OSlider>
</template>

<script setup>
import { ref } from "vue";
import { OSlider } from "your-component-library";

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
}
</style>
```

### Disabled State

```vue
<template>
  <OSlider v-model="value" label="Disabled Slider" :disabled="true" />
</template>

<script setup>
import { ref } from "vue";
import { OSlider } from "your-component-library";

const value = ref(50);
</script>
```

### Custom Colors and Thumb Label

```vue
<template>
  <OSlider
    v-model="value"
    label="Custom Colors"
    color="#e24a4a"
    thumbColor="#e24a4a"
    trackColor="#f5f5f5"
    thumbLabel="always"
    :thumbLabelClasses="['custom-thumb-label']"
  />
</template>

<script setup>
import { ref } from "vue";
import { OSlider } from "your-component-library";

const value = ref(50);
</script>

<style>
.custom-thumb-label {
  background: #e24a4a !important;
}
</style>
```
