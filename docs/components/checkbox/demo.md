# Checkbox Component Demo

This page demonstrates the Checkbox component with various configurations and examples.

## Basic Checkbox

A simple checkbox with a label.

```vue
<template>
  <OCheckbox
    label="Option 1"
    value="option1"
    :modelValue="selectedOptions"
    @update:modelValue="handleSelect"
  />
</template>

<script setup>
import { ref } from "vue";

const selectedOptions = ref([]);
const handleSelect = (updatedValue, checkboxValue, event) => {
  selectedOptions.value = updatedValue;
};
</script>
```

<OCheckbox
  label="Option 1"
  value="option1"
  :modelValue="['option1']"
/>

## Checkbox Sizes

Checkboxes in different sizes.

```vue
<template>
  <div class="checkbox-size-demo">
    <OCheckbox
      label="Extra Small"
      value="xs"
      size="xs"
      :modelValue="selectedOptions"
      @update:modelValue="selectedOptions = $event"
    />

    <OCheckbox
      label="Small"
      value="sm"
      size="sm"
      :modelValue="selectedOptions"
      @update:modelValue="selectedOptions = $event"
    />

    <OCheckbox
      label="Medium"
      value="md"
      size="md"
      :modelValue="selectedOptions"
      @update:modelValue="selectedOptions = $event"
    />

    <OCheckbox
      label="Large"
      value="lg"
      size="lg"
      :modelValue="selectedOptions"
      @update:modelValue="selectedOptions = $event"
    />

    <OCheckbox
      label="Extra Large"
      value="xl"
      size="xl"
      :modelValue="selectedOptions"
      @update:modelValue="selectedOptions = $event"
    />
  </div>
</template>

<script setup>
import { ref } from "vue";

const selectedOptions = ref([]);
</script>

<style>
.checkbox-size-demo {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
</style>
```

<div class="checkbox-size-demo">
  <OCheckbox
    label="Extra Small"
    value="xs"
    size="xs"
    :modelValue="['xs']"
  />
  
  <OCheckbox
    label="Small"
    value="sm"
    size="sm"
    :modelValue="['sm']"
  />
  
  <OCheckbox
    label="Medium"
    value="md"
    size="md"
    :modelValue="['md']"
  />
  
  <OCheckbox
    label="Large"
    value="lg"
    size="lg"
    :modelValue="['lg']"
  />
  
  <OCheckbox
    label="Extra Large"
    value="xl"
    size="xl"
    :modelValue="['xl']"
  />
</div>

## Custom Colors

Checkboxes with custom colors for both the checkbox and label.

```vue
<template>
  <div class="custom-color-demo">
    <OCheckbox
      label="Default Colors"
      value="default"
      :modelValue="selectedOptions"
      @update:modelValue="selectedOptions = $event"
    />

    <OCheckbox
      label="Blue Theme"
      value="blue"
      backgroundColor="#4a90e2"
      labelColor="#4a90e2"
      :modelValue="selectedOptions"
      @update:modelValue="selectedOptions = $event"
    />

    <OCheckbox
      label="Red Theme"
      value="red"
      backgroundColor="#e24a4a"
      labelColor="#e24a4a"
      :modelValue="selectedOptions"
      @update:modelValue="selectedOptions = $event"
    />

    <OCheckbox
      label="Purple Theme"
      value="purple"
      backgroundColor="#9c4ae2"
      labelColor="#9c4ae2"
      :modelValue="selectedOptions"
      @update:modelValue="selectedOptions = $event"
    />

    <OCheckbox
      label="Orange Theme"
      value="orange"
      backgroundColor="#e29c4a"
      labelColor="#e29c4a"
      :modelValue="selectedOptions"
      @update:modelValue="selectedOptions = $event"
    />

    <OCheckbox
      label="Green Theme"
      value="green"
      backgroundColor="#4ae24a"
      labelColor="#4ae24a"
      :modelValue="selectedOptions"
      @update:modelValue="selectedOptions = $event"
    />

    <OCheckbox
      label="Custom Tick Color"
      value="custom-tick"
      backgroundColor="#333333"
      innerTickColor="#ffeb3b"
      labelColor="#333333"
      :modelValue="selectedOptions"
      @update:modelValue="selectedOptions = $event"
    />
  </div>
</template>

<script setup>
import { ref } from "vue";

const selectedOptions = ref(["blue"]);
</script>
```

<div class="custom-color-demo">
  <OCheckbox
    label="Default Colors"
    value="default"
    :modelValue="['blue']"
  />
  
  <OCheckbox
    label="Blue Theme"
    value="blue"
    backgroundColor="#4a90e2"
    labelColor="#4a90e2"
    :modelValue="['blue']"
  />
  
  <OCheckbox
    label="Red Theme"
    value="red"
    backgroundColor="#e24a4a"
    labelColor="#e24a4a"
    :modelValue="['blue']"
  />
  
  <OCheckbox
    label="Purple Theme"
    value="purple"
    backgroundColor="#9c4ae2"
    labelColor="#9c4ae2"
    :modelValue="['blue']"
  />
  
  <OCheckbox
    label="Orange Theme"
    value="orange"
    backgroundColor="#e29c4a"
    labelColor="#e29c4a"
    :modelValue="['blue']"
  />

<OCheckbox
    label="Green Theme"
    value="green"
    backgroundColor="#4ae24a"
    labelColor="#4ae24a"
    :modelValue="['blue']"
  />

<OCheckbox
    label="Custom Tick Color"
    value="custom-tick"
    backgroundColor="#333333"
    innerTickColor="#ffeb3b"
    labelColor="#333333"
    :modelValue="['blue']"
  />

</div>

<style>
.custom-color-demo {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
</style>

## Disabled and Readonly States

Checkboxes in disabled and readonly states.

```vue
<template>
  <div class="state-demo">
    <OCheckbox
      label="Normal Checkbox"
      value="normal"
      :modelValue="['normal']"
    />

    <OCheckbox
      label="Disabled Checkbox (Unchecked)"
      value="disabled-unchecked"
      :disabled="true"
      :modelValue="['normal']"
    />

    <OCheckbox
      label="Disabled Checkbox (Checked)"
      value="disabled-checked"
      :disabled="true"
      :modelValue="['disabled-checked']"
    />

    <OCheckbox
      label="Readonly Checkbox (Unchecked)"
      value="readonly-unchecked"
      :readonly="true"
      :modelValue="['normal']"
    />

    <OCheckbox
      label="Readonly Checkbox (Checked)"
      value="readonly-checked"
      :readonly="true"
      :modelValue="['readonly-checked']"
    />
  </div>
</template>
```

<div class="state-demo">
  <OCheckbox
    label="Normal Checkbox"
    value="normal"
    :modelValue="['normal']"
  />
  
  <OCheckbox
    label="Disabled Checkbox (Unchecked)"
    value="disabled-unchecked"
    :disabled="true"
    :modelValue="['normal']"
  />
  
  <OCheckbox
    label="Disabled Checkbox (Checked)"
    value="disabled-checked"
    :disabled="true"
    :modelValue="['disabled-checked']"
  />
  
  <OCheckbox
    label="Readonly Checkbox (Unchecked)"
    value="readonly-unchecked"
    :readonly="true"
    :modelValue="['normal']"
  />
  
  <OCheckbox
    label="Readonly Checkbox (Checked)"
    value="readonly-checked"
    :readonly="true"
    :modelValue="['readonly-checked']"
  />
</div>

## Select All Functionality

Checkbox with select all functionality.

```vue
<template>
  <div class="select-all-demo">
    <OCheckbox
      label="Select All"
      value="selectAll"
      :modelValue="selectedItems"
      :allItems="items"
      :valueKey="'id'"
      @update:modelValue="selectedItems = $event"
    />

    <OCheckbox
      v-for="item in items"
      :key="item.id"
      :label="item.name"
      :value="item.id"
      :modelValue="selectedItems"
      @update:modelValue="selectedItems = $event"
    />

    <div class="selected-value">
      Selected items: {{ selectedItems.join(", ") }}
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

const selectedItems = ref([1, 2, 3]);
</script>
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
    :valueKey="'id'"
  />
  
  <OCheckbox
    label="Item 1"
    :value="1"
    :modelValue="[1, 2, 3]"
  />
  
  <OCheckbox
    label="Item 2"
    :value="2"
    :modelValue="[1, 2, 3]"
  />
  
  <OCheckbox
    label="Item 3"
    :value="3"
    :modelValue="[1, 2, 3]"
  />
  
  <div class="selected-value">
    Selected items: 1, 2, 3
  </div>
</div>

<style>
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
