# Radio API Reference

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `size` | String | `'sm'` | Size of the radio button. Options: `'xs'`, `'sm'`, `'md'`, `'lg'`, `'xl'` |
| `disabled` | Boolean | `false` | Disables the radio button |
| `readonly` | Boolean | `false` | Makes the radio button read-only |
| `toggle` | Boolean | `false` | Allows deselection when clicking a selected radio button |
| `label` | String | `''` | Label text for the radio button |
| `value` | String/Number/Boolean | Required | Value associated with this radio button |
| `multiple` | Boolean | `false` | Enables multiple selection mode (checkbox-like behavior) |
| `modelValue` | String/Number/Boolean/Array | Based on `multiple` | v-model binding value |
| `selected` | String/Number/Boolean/Array | Based on `multiple` | Alternative to modelValue |
| `valueComparator` | Function | Default comparator | Custom function to compare values |
| `color` | String | `'green'` | Color of the radio button |
| `labelColor` | String | `'#000'` | Color of the label text |

## Events

| Event | Payload | Description |
|-------|---------|-------------|
| `update:modelValue` | Value | Emitted when selection changes |
| `change` | Value, InputValue, Event | Emitted when selection changes with additional context |

## Slots

| Slot | Props | Description |
|------|-------|-------------|
| `icon` | `{ isChecked }` | Custom radio button icon |
| `label` | `{ isChecked }` | Custom label content |

## Methods

The component doesn't expose any methods via template refs.

### Example Usage

#### Basic Usage

```vue
<template>
  <ORadio
    v-model="selectedOption"
    label="Option 1"
    value="option1"
    color="#4a90e2"
  />
</template>

<script setup>
import { ref } from 'vue'
import { ORadio } from 'your-component-library'

const selectedOption = ref('')
</script>
```

#### Radio Group

```vue
<template>
  <div class="radio-group">
    <ORadio
      v-for="option in options"
      :key="option.value"
      v-model="selectedOption"
      :label="option.label"
      :value="option.value"
      size="md"
    />
  </div>
  
  <div>Selected: {{ selectedOption }}</div>
</template>

<script setup>
import { ref } from 'vue'
import { ORadio } from 'your-component-library'

const options = [
  { label: 'Option 1', value: 'option1' },
  { label: 'Option 2', value: 'option2' },
  { label: 'Option 3', value: 'option3' }
]

const selectedOption = ref('')
</script>
```

#### Multiple Selection Mode

```vue
<template>
  <div class="checkbox-group">
    <ORadio
      v-for="option in options"
      :key="option.value"
      v-model="selectedOptions"
      :label="option.label"
      :value="option.value"
      :multiple="true"
    />
  </div>
  
  <div>Selected: {{ selectedOptions.join(', ') }}</div>
</template>

<script setup>
import { ref } from 'vue'
import { ORadio } from 'your-component-library'

const options = [
  { label: 'Option 1', value: 'option1' },
  { label: 'Option 2', value: 'option2' },
  { label: 'Option 3', value: 'option3' }
]

const selectedOptions = ref([])
</script>
```
