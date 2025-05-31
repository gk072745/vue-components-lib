# Checkbox API Reference

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `size` | String | `'md'` | Size of the checkbox button. Options: `'xs'`, `'sm'`, `'md'`, `'lg'`, `'xl'` |
| `disabled` | Boolean | `false` | Disables the checkbox button |
| `readonly` | Boolean | `false` | Makes the checkbox button read-only |
| `label` | String | `''` | Label text for the checkbox button |
| `value` | String/Number/Boolean | Required | Value associated with this checkbox button |
| `modelValue` | Array | `[]` | v-model binding value |
| `selected` | Array | `[]` | Alternative to modelValue |
| `valueComparator` | Function | Default comparator | Custom function to compare values |
| `innerTickColor` | String | `'#fff'` | Color of the checkbox button |
| `backgroundColor` | String | `'#000'` | Color of the checkbox button |
| `labelColor` | String | `'#000'` | Color of the label text |
| `allItems` | Array | `[]` | items list for select All items at once |
| `valueKey` | Array | `[]` | value key if items are in a object |

## Events

| Event | Payload | Description |
|-------|---------|-------------|
| `update:modelValue` | Value | Emitted when selection changes |
| `change` | Value, InputValue, Event | Emitted when selection changes with additional context |

## Slots

| Slot | Props | Description |
|------|-------|-------------|
| `icon` | `{ isChecked }` | Custom checkbox button icon |
| `label` | `{ isChecked }` | Custom label content |

## Methods

The component doesn't expose any methods via template refs.

### Example Usage

#### Basic Usage

```vue
<template>
  <OCheckbox
    v-model="selectedOption"
    label="Option 1"
    value="option1"
    innerTickColor="teal"
    backgroundColor="red"
    labelColor="green" 
  />
</template>

<script setup>
import { ref } from 'vue'
import { OCheckbox } from 'your-component-library'

const selectedOption = ref([])
</script>
```

#### Checkbox Group

```vue
<template>
  <div class="checkbox-group">
    <OCheckbox
      v-for="option in options"
      :key="option.value"
      v-model="selectedOption"
      :label="option.label"
      :value="option.value"
      size="md"
    />
  </div>
  
  <div>Selected: {{ selectedOption.join(', ') }}</div>
</template>

<script setup>
import { ref } from 'vue'
import { OCheckbox } from 'your-component-library'

const options = [
  { label: 'Option 1', value: 'option1' },
  { label: 'Option 2', value: 'option2' },
  { label: 'Option 3', value: 'option3' }
]

const selectedOption = ref([])
</script>
```

#### Multiple Selection Mode

```vue
<template>
  <div class="checkbox-group">
    <OCheckbox
      v-for="option in options"
      :key="option.value"
      v-model="selectedOptions"
      :label="option.label"
      :value="option.value"
      :allItems="options"
      valueKey="value"
    />
  </div>
  
  <div>Selected: {{ selectedOptions.join(', ') }}</div>
</template>

<script setup>
import { ref } from 'vue'
import { OCheckbox } from 'your-component-library'

const options = [
  { label: 'Select All', value: 'selectAll' },
  { label: 'Option 1', value: 'option1' },
  { label: 'Option 2', value: 'option2' },
  { label: 'Option 3', value: 'option3' }
]

const selectedOptions = ref([])
</script>
```
