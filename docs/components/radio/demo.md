# Radio Component Demos

<script setup>
import { ref } from 'vue';

const singleChoice = ref('email');
const planChoice = ref('standard');
const sizeChoice = ref('md');
const toppings = ref(['cheese', 'pepperoni']);
const toggleValue = ref('weekly');
const variantChoice = ref('default');
const ratingValue = ref('great');

const contactOptions = [
  { label: 'Email', value: 'email' },
  { label: 'SMS', value: 'sms' },
  { label: 'Push', value: 'push' },
];

const planOptions = [
  { label: 'Basic Plan', value: 'basic' },
  { label: 'Standard Plan', value: 'standard' },
  { label: 'Premium Plan', value: 'premium' },
];

const sizeOptions = [
  { label: 'XS', value: 'xs' },
  { label: 'SM', value: 'sm' },
  { label: 'MD', value: 'md' },
  { label: 'LG', value: 'lg' },
  { label: 'XL', value: 'xl' },
];

const toppingOptions = [
  { label: 'Cheese', value: 'cheese' },
  { label: 'Pepperoni', value: 'pepperoni' },
  { label: 'Mushrooms', value: 'mushrooms' },
  { label: 'Olives', value: 'olives' },
];

const variantOptions = [
  { label: 'Default', value: 'default' },
  { label: 'Success', value: 'success' },
];

const ratingOptions = [
  { label: '⭐', value: 'ok' },
  { label: '⭐⭐', value: 'good' },
  { label: '⭐⭐⭐', value: 'great' },
];

const logChange = (value, toggled, event) => {
  console.log('Radio change →', { value, toggled, event });
};
</script>

## Basic Single Selection

```vue
<template>
  <div class="demo-card">
    <p class="demo-label">Preferred contact:</p>
    <ORadio
      v-for="option in contactOptions"
      :key="option.value"
      v-model="singleChoice"
      :label="option.label"
      :value="option.value"
      @change="logChange"
    />
  </div>
</template>
```

<div class="demo-card">
  <p class="demo-label">Preferred contact:</p>
  <ORadio
    v-for="option in contactOptions"
    :key="option.value"
    v-model="singleChoice"
    :label="option.label"
    :value="option.value"
    @change="logChange"
  />
  <p class="demo-selection">Selected: {{ singleChoice }}</p>
</div>

## Plan Selector

```vue
<template>
  <div class="demo-card">
    <p class="demo-label">Choose a plan:</p>
    <ORadio
      v-for="option in planOptions"
      :key="option.value"
      v-model="planChoice"
      :label="option.label"
      :value="option.value"
      size="md"
    />
  </div>
</template>
```

<div class="demo-card">
  <p class="demo-label">Choose a plan:</p>
  <ORadio
    v-for="option in planOptions"
    :key="option.value"
    v-model="planChoice"
    :label="option.label"
    :value="option.value"
    size="md"
  />
  <p class="demo-selection">Selected plan: {{ planChoice }}</p>
</div>

## Size Variants

```vue
<template>
  <div class="size-grid">
    <ORadio
      v-for="option in sizeOptions"
      :key="option.value"
      v-model="sizeChoice"
      :label="option.label"
      :value="option.value"
      :size="option.value"
    />
  </div>
</template>
```

<div class="size-grid">
  <ORadio
    v-for="option in sizeOptions"
    :key="option.value"
    v-model="sizeChoice"
    :label="option.label"
    :value="option.value"
    :size="option.value"
  />
</div>

## Multiple Selection (Checkbox Mode)

```vue
<template>
  <div class="demo-card">
    <p class="demo-label">Pizza toppings (multiple):</p>
    <ORadio
      v-for="option in toppingOptions"
      :key="option.value"
      v-model="toppings"
      :label="option.label"
      :value="option.value"
      :multiple="true"
      :toggle="true"
    />
    <p class="demo-selection">
      Selected: {{ toppings.length ? toppings.join(', ') : 'None' }}
    </p>
  </div>
</template>
```

<div class="demo-card">
  <p class="demo-label">Pizza toppings (multiple):</p>
  <ORadio
    v-for="option in toppingOptions"
    :key="option.value"
    v-model="toppings"
    :label="option.label"
    :value="option.value"
    :multiple="true"
    :toggle="true"
  />
  <p class="demo-selection">
    Selected: {{ toppings.length ? toppings.join(', ') : 'None' }}
  </p>
</div>

## Toggle Mode

```vue
<template>
  <div class="demo-card">
    <p class="demo-label">Newsletter frequency:</p>
    <ORadio
      label="Weekly"
      value="weekly"
      :toggle="true"
      v-model="toggleValue"
    />
    <ORadio label="Monthly" value="monthly" :toggle="true" v-model="toggleValue" />
    <ORadio label="Quarterly" value="quarterly" :toggle="true" v-model="toggleValue" />
  </div>
</template>
```

<div class="demo-card">
  <p class="demo-label">Newsletter frequency:</p>
  <ORadio label="Weekly" value="weekly" :toggle="true" v-model="toggleValue" />
  <ORadio label="Monthly" value="monthly" :toggle="true" v-model="toggleValue" />
  <ORadio label="Quarterly" value="quarterly" :toggle="true" v-model="toggleValue" />
  <p class="demo-selection">
    Selected: {{ toggleValue || 'None (click an active option to deselect)' }}
  </p>
</div>

## Variants & Disabled

```vue
<template>
  <div class="demo-card">
    <p class="demo-label">Variant styling:</p>
    <ORadio
      v-for="option in variantOptions"
      :key="option.value"
      v-model="variantChoice"
      :label="option.label"
      :value="option.value"
      :variant="option.value"
    />
    <ORadio label="Disabled sample" value="disabled" disabled />
  </div>
</template>
```

<div class="demo-card">
  <p class="demo-label">Variant styling:</p>
  <ORadio
    v-for="option in variantOptions"
    :key="option.value"
    v-model="variantChoice"
    :label="option.label"
    :value="option.value"
    :variant="option.value"
  />
  <ORadio label="Disabled sample" value="disabled" disabled />
</div>

## Custom Icon Slot

```vue
<template>
  <div class="demo-card">
    <p class="demo-label">How was the support experience?</p>
    <ORadio
      v-for="option in ratingOptions"
      :key="option.value"
      v-model="ratingValue"
      :value="option.value"
    >
      <template #icon="{ props }">
        <span class="rating-icon" :class="{ active: props.isChecked }">
          {{ option.label }}
        </span>
      </template>
      <template #label="{ props }">
        <span :class="{ 'rating-label': true, active: props.isChecked }">
          {{ option.value }}
        </span>
      </template>
    </ORadio>
  </div>
</template>
```

<div class="demo-card">
  <p class="demo-label">How was the support experience?</p>
  <ORadio
    v-for="option in ratingOptions"
    :key="option.value"
    v-model="ratingValue"
    :value="option.value"
  >
    <template #icon="{ props }">
      <span class="rating-icon" :class="{ active: props.isChecked }">
        {{ option.label }}
      </span>
    </template>
    <template #label="{ props }">
      <span :class="{ 'rating-label': true, active: props.isChecked }">
        {{ option.value }}
      </span>
    </template>
  </ORadio>
</div>

<style scoped>
.demo-card {
  padding: 1rem;
  border: 1px solid #e5e7eb;
  border-radius: 0.75rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin-bottom: 1.5rem;
}

.demo-label {
  font-weight: 600;
  margin-bottom: 0.25rem;
}

.demo-selection {
  margin-top: 0.25rem;
  font-size: 0.85rem;
  color: #4b5563;
}

.size-grid {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
  padding: 1rem;
  border: 1px dashed #d1d5db;
  border-radius: 0.75rem;
  margin-bottom: 1.5rem;
}

.rating-icon {
  font-size: 1.25rem;
  transition: transform 0.2s;
}

.rating-icon.active {
  transform: scale(1.2);
}

.rating-label {
  text-transform: capitalize;
  font-weight: 500;
  color: #6b7280;
}

.rating-label.active {
  color: #111827;
}
</style>
