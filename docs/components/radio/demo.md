# Radio Component Demos

<script setup>
import { ref } from 'vue';

// Common data for all demos
const selectedOption1 = ref('option1');
const selectedOption2 = ref('md');
const selectedPlan = ref('standard');
const selectedToppings = ref(['cheese', 'pepperoni']);
const selectedColor = ref('blue');
const selectedSize = ref('md');
const selectedToggle = ref('option1');

// Radio options for different demos
const sizeOptions = [
  { label: 'Extra Small', value: 'xs' },
  { label: 'Small', value: 'sm' },
  { label: 'Medium', value: 'md' },
  { label: 'Large', value: 'lg' },
  { label: 'Extra Large', value: 'xl' }
];

const planOptions = [
  { label: 'Basic Plan', value: 'basic' },
  { label: 'Standard Plan', value: 'standard' },
  { label: 'Premium Plan', value: 'premium' }
];

const toppingOptions = [
  { label: 'Cheese', value: 'cheese' },
  { label: 'Pepperoni', value: 'pepperoni' },
  { label: 'Mushrooms', value: 'mushrooms' },
  { label: 'Onions', value: 'onions' },
  { label: 'Bell Peppers', value: 'bell-peppers' }
];

const colorOptions = [
  { label: 'Default Color', value: 'default' },
  { label: 'Blue', value: 'blue', color: '#4a90e2' },
  { label: 'Red', value: 'red', color: '#e24a4a' },
  { label: 'Purple', value: 'purple', color: '#9c4ae2' },
  { label: 'Orange', value: 'orange', color: '#e29c4a' }
];

// Methods
const handleRadioChange = (value, radioValue, event) => {
  console.log('Radio changed:', { value, radioValue, event });
};

const handleMultipleChange = (value, radioValue, event) => {
  console.log('Multiple selection changed:', { value, radioValue, event });
};
</script>

## Basic Radio Button

Simple radio button with a label and default styling.

### Code Example

```vue
<template>
  <ORadio
    label="Option 1"
    value="option1"
    :modelValue="selectedOption1"
    @update:modelValue="selectedOption1 = $event"
    @change="handleRadioChange"
  />
</template>

<script setup>
import { ref } from 'vue'

const selectedOption1 = ref('option1')

const handleRadioChange = (value, radioValue, event) => {
  console.log('Radio changed:', { value, radioValue, event })
}
</script>
```

### Demo

<ORadio
  label="Option 1"
  value="option1"
  :modelValue="selectedOption1"
  @update:modelValue="selectedOption1 = $event"
  @change="handleRadioChange"
/>

## Radio Button Sizes

Radio buttons in different sizes from extra small to extra large.

### Code Example

```vue
<template>
  <div class="radio-size-demo">
    <ORadio
      v-for="option in sizeOptions"
      :key="option.value"
      :label="option.label"
      :value="option.value"
      :size="option.value"
      :modelValue="selectedSize"
      @update:modelValue="selectedSize = $event"
    />
  </div>
</template>

<script setup>
import { ref } from 'vue'

const sizeOptions = [
  { label: 'Extra Small', value: 'xs' },
  { label: 'Small', value: 'sm' },
  { label: 'Medium', value: 'md' },
  { label: 'Large', value: 'lg' },
  { label: 'Extra Large', value: 'xl' }
]

const selectedSize = ref('md')
</script>
```

### Demo

<div class="radio-size-demo">
  <ORadio
    v-for="option in sizeOptions"
    :key="option.value"
    :label="option.label"
    :value="option.value"
    :size="option.value"
    :modelValue="selectedSize"
    @update:modelValue="selectedSize = $event"
  />
</div>

## Radio Button Group

A group of radio buttons for selecting a single option from multiple choices.

### Code Example

```vue
<template>
  <div class="radio-group-demo">
    <h3>Select a plan:</h3>
    
    <ORadio
      v-for="option in planOptions"
      :key="option.value"
      :label="option.label"
      :value="option.value"
      :modelValue="selectedPlan"
      @update:modelValue="selectedPlan = $event"
      @change="handleRadioChange"
    />
    
    <div class="selected-value">
      Selected plan: {{ selectedPlan }}
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const planOptions = [
  { label: 'Basic Plan', value: 'basic' },
  { label: 'Standard Plan', value: 'standard' },
  { label: 'Premium Plan', value: 'premium' }
]

const selectedPlan = ref('standard')

const handleRadioChange = (value, radioValue, event) => {
  console.log('Radio changed:', { value, radioValue, event })
}
</script>
```

### Demo

<div class="radio-group-demo">
  <h3>Select a plan:</h3>
  
  <ORadio
    v-for="option in planOptions"
    :key="option.value"
    :label="option.label"
    :value="option.value"
    :modelValue="selectedPlan"
    @update:modelValue="selectedPlan = $event"
    @change="handleRadioChange"
  />
  
  <div class="selected-value">
    Selected plan: {{ selectedPlan }}
  </div>
</div>

## Multiple Selection Mode

Radio buttons in multiple selection mode, behaving like checkboxes for selecting multiple options.

### Code Example

```vue
<template>
  <div class="multiple-selection-demo">
    <h3>Select toppings:</h3>
    
    <ORadio
      v-for="option in toppingOptions"
      :key="option.value"
      :label="option.label"
      :value="option.value"
      :modelValue="selectedToppings"
      :multiple="true"
      @update:modelValue="selectedToppings = $event"
      @change="handleMultipleChange"
    />
    
    <div class="selected-value">
      Selected toppings: {{ selectedToppings.join(', ') }}
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const toppingOptions = [
  { label: 'Cheese', value: 'cheese' },
  { label: 'Pepperoni', value: 'pepperoni' },
  { label: 'Mushrooms', value: 'mushrooms' },
  { label: 'Onions', value: 'onions' },
  { label: 'Bell Peppers', value: 'bell-peppers' }
]

const selectedToppings = ref(['cheese', 'pepperoni'])

const handleMultipleChange = (value, radioValue, event) => {
  console.log('Multiple selection changed:', { value, radioValue, event })
}
</script>
```

### Demo

<div class="multiple-selection-demo">
  <h3>Select toppings:</h3>
  
  <ORadio
    v-for="option in toppingOptions"
    :key="option.value"
    :label="option.label"
    :value="option.value"
    :modelValue="selectedToppings"
    :multiple="true"
    @update:modelValue="selectedToppings = $event"
    @change="handleMultipleChange"
  />
  
  <div class="selected-value">
    Selected toppings: {{ selectedToppings.join(', ') }}
  </div>
</div>

## Custom Colors

Radio buttons with custom colors for the radio circle and label text.

### Code Example

```vue
<template>
  <div class="custom-color-demo">
    <ORadio
      v-for="option in colorOptions"
      :key="option.value"
      :label="option.label"
      :value="option.value"
      :color="option.color || 'green'"
      :labelColor="option.labelColor || '#000'"
      :modelValue="selectedColor"
      @update:modelValue="selectedColor = $event"
    />
  </div>
</template>

<script setup>
import { ref } from 'vue'

const colorOptions = [
  { label: 'Default Color', value: 'default' },
  { label: 'Blue', value: 'blue', color: '#4a90e2' },
  { label: 'Red', value: 'red', color: '#e24a4a' },
  { label: 'Purple', value: 'purple', color: '#9c4ae2' },
  { label: 'Orange', value: 'orange', color: '#e29c4a' }
]

const selectedColor = ref('blue')
</script>
```

### Demo

<div class="custom-color-demo">
  <ORadio
    v-for="option in colorOptions"
    :key="option.value"
    :label="option.label"
    :value="option.value"
    :color="option.color || 'green'"
    :labelColor="option.labelColor || '#000'"
    :modelValue="selectedColor"
    @update:modelValue="selectedColor = $event"
  />
</div>

## Toggle Mode

Radio buttons in toggle mode, allowing deselection by clicking the selected option.

### Code Example

```vue
<template>
  <div class="toggle-demo">
    <h3>Toggle Mode (click selected to deselect):</h3>
    
    <ORadio
      label="Option 1"
      value="option1"
      :toggle="true"
      :modelValue="selectedToggle"
      @update:modelValue="selectedToggle = $event"
    />
    
    <ORadio
      label="Option 2"
      value="option2"
      :toggle="true"
      :modelValue="selectedToggle"
      @update:modelValue="selectedToggle = $event"
    />
    
    <ORadio
      label="Option 3"
      value="option3"
      :toggle="true"
      :modelValue="selectedToggle"
      @update:modelValue="selectedToggle = $event"
    />
    
    <div class="selected-value">
      Selected: {{ selectedToggle || 'None' }}
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const selectedToggle = ref('option1')
</script>
```

### Demo

<div class="toggle-demo">
  <h3>Toggle Mode (click selected to deselect):</h3>
  
  <ORadio
    label="Option 1"
    value="option1"
    :toggle="true"
    :modelValue="selectedToggle"
    @update:modelValue="selectedToggle = $event"
  />
  
  <ORadio
    label="Option 2"
    value="option2"
    :toggle="true"
    :modelValue="selectedToggle"
    @update:modelValue="selectedToggle = $event"
  />
  
  <ORadio
    label="Option 3"
    value="option3"
    :toggle="true"
    :modelValue="selectedToggle"
    @update:modelValue="selectedToggle = $event"
  />
  
  <div class="selected-value">
    Selected: {{ selectedToggle || 'None' }}
  </div>
</div>

## Disabled and Readonly States

Radio buttons in disabled and readonly states with different visual feedback.

### Code Example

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

### Demo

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

## Custom Icon Slot

Radio buttons with custom icons using the icon slot for advanced customization.

### Code Example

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
    
    <ORadio
      label="Star Icon Radio"
      value="star"
      :modelValue="'star'"
    >
      <template #icon="{ props: { isChecked } }">
        <div class="star-icon" :class="{ checked: isChecked }">
          <span v-if="isChecked">⭐</span>
          <span v-else>☆</span>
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
  transition: all 0.2s ease;
}

.custom-radio-icon.checked {
  background-color: #4a90e2;
  border-color: #4a90e2;
  color: white;
}

.star-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  margin-right: 8px;
  font-size: 16px;
  transition: all 0.2s ease;
}

.star-icon.checked {
  transform: scale(1.2);
}
</style>
```

### Demo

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
  
  <ORadio
    label="Star Icon Radio"
    value="star"
    :modelValue="'star'"
  >
    <template #icon="{ props: { isChecked } }">
      <div class="star-icon" :class="{ checked: isChecked }">
        <span v-if="isChecked">⭐</span>
        <span v-else>☆</span>
      </div>
    </template>
  </ORadio>
</div>

## Custom Label Slot

Radio buttons with custom label content using the label slot.

### Code Example

```vue
<template>
  <div class="custom-label-demo">
    <ORadio
      value="custom-label"
      :modelValue="'custom-label'"
    >
      <template #label="{ props: { isChecked } }">
        <div class="custom-label" :class="{ selected: isChecked }">
          <span class="label-text">Custom Label</span>
          <span class="label-badge" v-if="isChecked">Selected</span>
        </div>
      </template>
    </ORadio>
    
    <ORadio
      value="rich-label"
      :modelValue="'rich-label'"
    >
      <template #label="{ props: { isChecked } }">
        <div class="rich-label">
          <div class="label-title">Rich Content Label</div>
          <div class="label-description">This is a description with more details</div>
          <div class="label-meta" v-if="isChecked">✓ Currently selected</div>
        </div>
      </template>
    </ORadio>
  </div>
</template>

<style>
.custom-label {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 4px 8px;
  border-radius: 4px;
  transition: all 0.2s ease;
}

.custom-label.selected {
  background-color: #eff6ff;
  color: #1d4ed8;
}

.label-badge {
  background: #3b82f6;
  color: white;
  padding: 2px 6px;
  border-radius: 12px;
  font-size: 0.75rem;
}

.rich-label {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.label-title {
  font-weight: 500;
}

.label-description {
  font-size: 0.875rem;
  color: #6b7280;
}

.label-meta {
  font-size: 0.75rem;
  color: #10b981;
  font-weight: 500;
}
</style>
```

### Demo

<div class="custom-label-demo">
  <ORadio
    value="custom-label"
    :modelValue="'custom-label'"
  >
    <template #label="{ props: { isChecked } }">
      <div class="custom-label" :class="{ selected: isChecked }">
        <span class="label-text">Custom Label</span>
        <span class="label-badge" v-if="isChecked">Selected</span>
      </div>
    </template>
  </ORadio>
  
  <ORadio
    value="rich-label"
    :modelValue="'rich-label'"
  >
    <template #label="{ props: { isChecked } }">
      <div class="rich-label">
        <div class="label-title">Rich Content Label</div>
        <div class="label-description">This is a description with more details</div>
        <div class="label-meta" v-if="isChecked">✓ Currently selected</div>
      </div>
    </template>
  </ORadio>
</div>

<style scoped>
.radio-size-demo {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.radio-group-demo {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.multiple-selection-demo {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.custom-color-demo {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.toggle-demo {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.state-demo {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.custom-icon-demo {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.custom-label-demo {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.selected-value {
  margin-top: 16px;
  padding: 8px 12px;
  background-color: #f3f4f6;
  border-radius: 6px;
  font-size: 0.875rem;
  color: #374151;
  border-left: 4px solid #3b82f6;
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
  transition: all 0.2s ease;
}

.custom-radio-icon.checked {
  background-color: #4a90e2;
  border-color: #4a90e2;
  color: white;
}

.star-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  margin-right: 8px;
  font-size: 16px;
  transition: all 0.2s ease;
}

.star-icon.checked {
  transform: scale(1.2);
}

.custom-label {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 4px 8px;
  border-radius: 4px;
  transition: all 0.2s ease;
}

.custom-label.selected {
  background-color: #eff6ff;
  color: #1d4ed8;
}

.label-badge {
  background: #3b82f6;
  color: white;
  padding: 2px 6px;
  border-radius: 12px;
  font-size: 0.75rem;
}

.rich-label {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.label-title {
  font-weight: 500;
}

.label-description {
  font-size: 0.875rem;
  color: #6b7280;
}

.label-meta {
  font-size: 0.75rem;
  color: #10b981;
  font-weight: 500;
}

h3 {
  margin: 0 0 12px 0;
  font-size: 1.125rem;
  font-weight: 600;
  color: #111827;
}
</style>
