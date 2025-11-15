# Checkbox Component Demo

This page demonstrates the Checkbox component with the latest API surface, covering basic usage, sizing, variants, states, select-all workflows, and slot customization.

## Basic Checkbox

A single checkbox bound to an array via `v-model`.

```vue
<template>
  <OCheckbox v-model="selectedOptions" label="Option 1" value="option1" />
</template>

<script setup>
import { ref } from "vue";

const selectedOptions = ref([]);
</script>
```

<OCheckbox
  label="Option 1"
  value="option1"
  :modelValue="['option1']"
/>

## Checkbox Sizes

All available size options in a vertical stack.

```vue
<template>
  <div class="checkbox-size-demo">
    <OCheckbox
      v-for="size in sizes"
      :key="size.value"
      v-model="selected"
      :label="size.label"
      :value="size.value"
      :size="size.value"
    />
  </div>
</template>

<script setup>
import { ref } from "vue";

const sizes = [
  { label: "Extra Small", value: "xs" },
  { label: "Small", value: "sm" },
  { label: "Medium", value: "md" },
  { label: "Large", value: "lg" },
  { label: "Extra Large", value: "xl" },
];

const selected = ref([]);
</script>

<style scoped>
.checkbox-size-demo {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
</style>
```

<div class="checkbox-size-demo">
  <OCheckbox label="Extra Small" value="xs" size="xs" :modelValue="['xs']" />
  <OCheckbox label="Small" value="sm" size="sm" :modelValue="['sm']" />
  <OCheckbox label="Medium" value="md" size="md" :modelValue="['md']" />
  <OCheckbox label="Large" value="lg" size="lg" :modelValue="['lg']" />
  <OCheckbox label="Extra Large" value="xl" size="xl" :modelValue="['xl']" />
</div>

## Variant Styles

Use the `variant` prop to switch between the styles shipped with the component.

```vue
<template>
  <div class="variant-demo">
    <OCheckbox
      v-model="selected"
      label="Default Variant"
      value="default"
      variant="default"
    />
    <OCheckbox
      v-model="selected"
      label="Success Variant"
      value="success"
      variant="success"
    />
  </div>
</template>

<script setup>
import { ref } from "vue";

const selected = ref(["success"]);
</script>
```

<div class="variant-demo">
  <OCheckbox
    label="Default Variant"
    value="default"
    variant="default"
    :modelValue="['default']"
  />
  <OCheckbox
    label="Success Variant"
    value="success"
    variant="success"
    :modelValue="['success']"
  />
</div>

<style scoped>
.variant-demo {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
</style>

## Disabled and Readonly States

Prevent user interaction while still rendering the checkbox for context.

```vue
<template>
  <div class="state-demo">
    <OCheckbox label="Normal" value="normal" v-model="selected" />
    <OCheckbox
      label="Disabled (unchecked)"
      value="disabled-unchecked"
      disabled
    />
    <OCheckbox
      label="Disabled (checked)"
      value="disabled-checked"
      :disabled="true"
      :modelValue="['disabled-checked']"
    />
    <OCheckbox
      label="Readonly (unchecked)"
      value="readonly-unchecked"
      readonly
    />
    <OCheckbox
      label="Readonly (checked)"
      value="readonly-checked"
      :readonly="true"
      :modelValue="['readonly-checked']"
    />
  </div>
</template>

<script setup>
import { ref } from "vue";

const selected = ref(["normal"]);
</script>
```

<div class="state-demo">
  <OCheckbox label="Normal" value="normal" :modelValue="['normal']" />
  <OCheckbox
    label="Disabled (unchecked)"
    value="disabled-unchecked"
    :disabled="true"
    :modelValue="[]"
  />
  <OCheckbox
    label="Disabled (checked)"
    value="disabled-checked"
    :disabled="true"
    :modelValue="['disabled-checked']"
  />
  <OCheckbox
    label="Readonly (unchecked)"
    value="readonly-unchecked"
    :readonly="true"
    :modelValue="[]"
  />
  <OCheckbox
    label="Readonly (checked)"
    value="readonly-checked"
    :readonly="true"
    :modelValue="['readonly-checked']"
  />
</div>

## Select All Functionality

Combine `allItems`, `valueKey`, and the special `selectAll` value to add a “Select All” option to a list.

```vue
<template>
  <div class="select-all-demo">
    <OCheckbox
      v-model="selectedIds"
      label="Select All"
      value="selectAll"
      :allItems="items"
      valueKey="id"
    />

    <OCheckbox
      v-for="item in items"
      :key="item.id"
      v-model="selectedIds"
      :label="item.name"
      :value="item.id"
    />

    <div class="selected-value">
      Selected items: {{ selectedIds.join(", ") || "none" }}
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";

const items = [
  { id: 1, name: "Item 1" },
  { id: 2, name: "Item 2" },
  { id: 3, name: "Item 3" },
];

const selectedIds = ref([]);
</script>

<style scoped>
.select-all-demo {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.selected-value {
  margin-top: 16px;
  padding: 8px;
  background-color: #f5f5f5;
  border-radius: 4px;
}
</style>
```

<div class="select-all-demo">
  <OCheckbox
    label="Select All"
    value="selectAll"
    :modelValue="[1, 2, 3]"
    :allItems="[
      { id: 1, name: 'Item 1' },
      { id: 2, name: 'Item 2' },
      { id: 3, name: 'Item 3' }
    ]"
    valueKey="id"
  />
  <OCheckbox label="Item 1" :value="1" :modelValue="[1, 2, 3]" />
  <OCheckbox label="Item 2" :value="2" :modelValue="[1, 2, 3]" />
  <OCheckbox label="Item 3" :value="3" :modelValue="[1, 2, 3]" />
  <div class="selected-value">Selected items: 1, 2, 3</div>
</div>

## Custom Icon Slot

Use the `icon` slot to render your own checkmark UI.

```vue
<template>
  <OCheckbox v-model="selected" value="custom" label="Custom Icon">
    <template #icon="{ props }">
      <span class="custom-icon" :class="{ checked: props.isChecked }"> ✓ </span>
    </template>
  </OCheckbox>
</template>

<script setup>
import { ref } from "vue";

const selected = ref(["custom"]);
</script>

<style scoped>
.custom-icon {
  width: 1.5rem;
  height: 1.5rem;
  border: 1px solid #000;
  border-radius: 0.25rem;
  display: flex;
  align-items: center;
  justify-content: center;
  color: transparent;
  transition: background-color 0.2s, color 0.2s;
}

.custom-icon.checked {
  background-color: #000;
  color: #fff;
}
</style>
```

<OCheckbox
  label="Custom Icon"
  value="custom"
  :modelValue="['custom']"
>
  <template #icon="{ props }">
    <span class="custom-icon" :class="{ checked: props.isChecked }">
      ✓
    </span>
  </template>
</OCheckbox>

<style>
.checkbox-size-demo,
.variant-demo,
.state-demo,
.select-all-demo {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.selected-value {
  margin-top: 16px;
  padding: 8px;
  background-color: #f5f5f5;
  border-radius: 4px;
}

.custom-icon {
  width: 1.5rem;
  height: 1.5rem;
  border: 1px solid #000;
  border-radius: 0.25rem;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: transparent;
  transition: background-color 0.2s, color 0.2s;
}

.custom-icon.checked {
  background-color: #000;
  color: #fff;
}
</style>
