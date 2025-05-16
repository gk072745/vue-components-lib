# Dropdown Component

A versatile dropdown component for selecting options from a list.

## Overview

The Dropdown component provides:

- Single and multiple selection modes
- Customizable appearance with support for icons
- Custom data structure support via `textKey` and `valueKey` props
- Keyboard navigation and accessibility features
- Disabled options

## Usage

The Dropdown component builds on the [Menu](/components/base/menu/) base component, adding selection functionality and styled UI.

```vue
<template>
  <ODropdown
    v-model="selected"
    :items="options"
    label="Select an option"
  />
</template>

<script setup>
import { ref } from 'vue'

const selected = ref(null)
const options = [
  { label: 'Option 1', value: 1 },
  { label: 'Option 2', value: 2 },
  { label: 'Option 3', value: 3, disabled: true }
]
</script>
```
