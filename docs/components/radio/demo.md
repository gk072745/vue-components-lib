# Radio Component Demo

This page demonstrates the Radio component with various configurations and examples.

## Basic Radio Button

A simple radio button with a label.

```vue
<template>
  <ORadio
    label="Option 1"
    value="option1"
    :modelValue="selectedOption"
    @update:modelValue="selectedOption = $event"
  />
</template>

<script setup>
import { ref } from 'vue'

const selectedOption = ref('')
</script>
```

<ORadio
  label="Option 1"
  value="option1"
  :modelValue="'option1'"
/>

## Radio Button Sizes

Radio buttons in different sizes.

```vue
<template>
  <div class="radio-size-demo">
    <ORadio
      label="Extra Small"
      value="xs"
      size="xs"
      :modelValue="selectedSize"
      @update:modelValue="selectedSize = $event"
    />
    
    <ORadio
      label="Small"
      value="sm"
      size="sm"
      :modelValue="selectedSize"
      @update:modelValue="selectedSize = $event"
    />
    
    <ORadio
      label="Medium"
      value="md"
      size="md"
      :modelValue="selectedSize"
      @update:modelValue="selectedSize = $event"
    />
    
    <ORadio
      label="Large"
      value="lg"
      size="lg"
      :modelValue="selectedSize"
      @update:modelValue="selectedSize = $event"
    />
    
    <ORadio
      label="Extra Large"
      value="xl"
      size="xl"
      :modelValue="selectedSize"
      @update:modelValue="selectedSize = $event"
    />
  </div>
</template>

<script setup>
import { ref } from 'vue'

const selectedSize = ref('md')
</script>

<style>
.radio-size-demo {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
</style>
```

<div class="radio-size-demo">
  <ORadio
    label="Extra Small"
    value="xs"
    size="xs"
    :modelValue="'xs'"
  />
  
  <ORadio
    label="Small"
    value="sm"
    size="sm"
    :modelValue="'sm'"
  />
  
  <ORadio
    label="Medium"
    value="md"
    size="md"
    :modelValue="'md'"
  />
  
  <ORadio
    label="Large"
    value="lg"
    size="lg"
    :modelValue="'lg'"
  />
  
  <ORadio
    label="Extra Large"
    value="xl"
    size="xl"
    :modelValue="'xl'"
  />
</div>

<style>
.radio-size-demo {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
</style>

## Radio Button Group

A group of radio buttons for selecting a single option.

```vue
<template>
  <div class="radio-group-demo">
    <h3>Select a plan:</h3>
    
    <ORadio
      v-for="option in options"
      :key="option.value"
      :label="option.label"
      :value="option.value"
      :modelValue="selectedPlan"
      @update:modelValue="selectedPlan = $event"
    />
    
    <div class="selected-value">
      Selected plan: {{ selectedPlan }}
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const options = [
  { label: 'Basic Plan', value: 'basic' },
  { label: 'Standard Plan', value: 'standard' },
  { label: 'Premium Plan', value: 'premium' }
]

const selectedPlan = ref('standard')
</script>

<style>
.radio-group-demo {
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

<div class="radio-group-demo">
  <h3>Select a plan:</h3>
  
  <ORadio
    label="Basic Plan"
    value="basic"
    :modelValue="'standard'"
  />
  
  <ORadio
    label="Standard Plan"
    value="standard"
    :modelValue="'standard'"
  />
  
  <ORadio
    label="Premium Plan"
    value="premium"
    :modelValue="'standard'"
  />
  
  <div class="selected-value">
    Selected plan: standard
  </div>
</div>

<style>
.radio-group-demo {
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

## Multiple Selection Mode (Checkbox-like)

Radio buttons in multiple selection mode, behaving like checkboxes.

```vue
<template>
  <div class="multiple-selection-demo">
    <h3>Select toppings:</h3>
    
    <ORadio
      v-for="option in toppings"
      :key="option.value"
      :label="option.label"
      :value="option.value"
      :modelValue="selectedToppings"
      :multiple="true"
      @update:modelValue="selectedToppings = $event"
    />
    
    <div class="selected-value">
      Selected toppings: {{ selectedToppings.join(', ') }}
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const toppings = [
  { label: 'Cheese', value: 'cheese' },
  { label: 'Pepperoni', value: 'pepperoni' },
  { label: 'Mushrooms', value: 'mushrooms' },
  { label: 'Onions', value: 'onions' },
  { label: 'Bell Peppers', value: 'bell-peppers' }
]

const selectedToppings = ref(['cheese', 'pepperoni'])
</script>
```

<div class="multiple-selection-demo">
  <h3>Select toppings:</h3>
  
  <ORadio
    label="Cheese"
    value="cheese"
    :modelValue="['cheese', 'pepperoni']"
    :multiple="true"
  />
  
  <ORadio
    label="Pepperoni"
    value="pepperoni"
    :modelValue="['cheese', 'pepperoni']"
    :multiple="true"
  />
  
  <ORadio
    label="Mushrooms"
    value="mushrooms"
    :modelValue="['cheese', 'pepperoni']"
    :multiple="true"
  />
  
  <ORadio
    label="Onions"
    value="onions"
    :modelValue="['cheese', 'pepperoni']"
    :multiple="true"
  />
  
  <ORadio
    label="Bell Peppers"
    value="bell-peppers"
    :modelValue="['cheese', 'pepperoni']"
    :multiple="true"
  />
  
  <div class="selected-value">
    Selected toppings: cheese, pepperoni
  </div>
</div>

<style>
.multiple-selection-demo {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
</style>

## Custom Colors

Radio buttons with custom colors.

```vue
<template>
  <div class="custom-color-demo">
    <ORadio
      label="Default Color"
      value="default"
      :modelValue="selectedColor"
      @update:modelValue="selectedColor = $event"
    />
    
    <ORadio
      label="Blue"
      value="blue"
      color="#4a90e2"
      :modelValue="selectedColor"
      @update:modelValue="selectedColor = $event"
    />
    
    <ORadio
      label="Red"
      value="red"
      color="#e24a4a"
      :modelValue="selectedColor"
      @update:modelValue="selectedColor = $event"
    />
    
    <ORadio
      label="Purple"
      value="purple"
      color="#9c4ae2"
      :modelValue="selectedColor"
      @update:modelValue="selectedColor = $event"
    />
    
    <ORadio
      label="Orange"
      value="orange"
      color="#e29c4a"
      :modelValue="selectedColor"
      @update:modelValue="selectedColor = $event"
    />
  </div>
</template>

<script setup>
import { ref } from 'vue'

const selectedColor = ref('blue')
</script>
```

<div class="custom-color-demo">
  <ORadio
    label="Default Color"
    value="default"
    :modelValue="'blue'"
  />
  
  <ORadio
    label="Blue"
    value="blue"
    color="#4a90e2"
    :modelValue="'blue'"
  />
  
  <ORadio
    label="Red"
    value="red"
    color="#e24a4a"
    :modelValue="'blue'"
  />
  
  <ORadio
    label="Purple"
    value="purple"
    color="#9c4ae2"
    :modelValue="'blue'"
  />
  
  <ORadio
    label="Orange"
    value="orange"
    color="#e29c4a"
    :modelValue="'blue'"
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

Radio buttons in disabled and readonly states.

```vue
<template>
  <div class="state-demo">
    <ORadio
      label="Normal Radio"
      value="normal"
      :modelValue="'normal'"
    />
    
    <ORadio
      label="Disabled Radio (Unchecked)"
      value="disabled-unchecked"
      :disabled="true"
      :modelValue="'normal'"
    />
    
    <ORadio
      label="Disabled Radio (Checked)"
      value="disabled-checked"
      :disabled="true"
      :modelValue="'disabled-checked'"
    />
    
    <ORadio
      label="Readonly Radio (Unchecked)"
      value="readonly-unchecked"
      :readonly="true"
      :modelValue="'normal'"
    />
    
    <ORadio
      label="Readonly Radio (Checked)"
      value="readonly-checked"
      :readonly="true"
      :modelValue="'readonly-checked'"
    />
  </div>
</template>
```

<div class="state-demo">
  <ORadio
    label="Normal Radio"
    value="normal"
    :modelValue="'normal'"
  />
  
  <ORadio
    label="Disabled Radio (Unchecked)"
    value="disabled-unchecked"
    :disabled="true"
    :modelValue="'normal'"
  />
  
  <ORadio
    label="Disabled Radio (Checked)"
    value="disabled-checked"
    :disabled="true"
    :modelValue="'disabled-checked'"
  />
  
  <ORadio
    label="Readonly Radio (Unchecked)"
    value="readonly-unchecked"
    :readonly="true"
    :modelValue="'normal'"
  />
  
  <ORadio
    label="Readonly Radio (Checked)"
    value="readonly-checked"
    :readonly="true"
    :modelValue="'readonly-checked'"
  />
</div>

<style>
.state-demo {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
</style>

## Custom Icon Slot

Radio buttons with custom icons using slots.

```vue
<template>
  <div class="custom-icon-demo">
    <ORadio
      label="Custom Icon Radio"
      value="custom"
      :modelValue="'custom'"
    >
      <template #icon="{ props: { isChecked } }">
        <div class="custom-radio-icon" :class="{ checked: isChecked }">
          <span v-if="isChecked">✓</span>
        </div>
      </template>
    </ORadio>
  </div>
</template>

<style>
.custom-radio-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  border: 2px solid #ccc;
  border-radius: 4px;
  margin-right: 8px;
}

.custom-radio-icon.checked {
  background-color: #4a90e2;
  border-color: #4a90e2;
  color: white;
}
</style>
```

<div class="custom-icon-demo">
  <ORadio
    label="Custom Icon Radio"
    value="custom"
    :modelValue="'custom'"
  >
    <template #icon="{ props: { isChecked } }">
      <div class="custom-radio-icon" :class="{ checked: isChecked }">
        <span v-if="isChecked">✓</span>
      </div>
    </template>
  </ORadio>
</div>

<style>
.custom-icon-demo {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.custom-radio-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  border: 2px solid #ccc;
  border-radius: 4px;
  margin-right: 8px;
}

.custom-radio-icon.checked {
  background-color: #4a90e2;
  border-color: #4a90e2;
  color: white;
}
</style>
