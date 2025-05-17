# Input Component Code

::: warning Dependencies
This component requires:

- Vue 3 with Composition API
:::

## Full Component Code

Due to the length of this component, only key sections are shown here. For the complete code, please refer to the source file.

```vue
<script setup>
// Import necessary Vue features
import { ref, useAttrs } from 'vue';

// Define emitted events for the component
const emit = defineEmits([
  'prepend:click', 'prependInner:click', 'clear:click', 'append:click', 'appendInner:click',
  'update:modelValue', 'validate', 'focus', 'blur', 'input', 'change', 'keydown', 'keyup',
  'keypress', 'click', 'dblclick', 'mousedown', 'mouseup', 'mouseenter', 'mouseleave',
  'copy', 'cut', 'paste', 'compositionstart', 'compositionupdate', 'compositionend'
]);

// Define component props
const props = defineProps({
  prepend: { type: Boolean, required: false, default: false },
  prependInner: { type: Boolean, required: false, default: false },
  label: { type: String, required: false, default: '' },
  appendInner: { type: Boolean, required: false, default: false },
  append: { type: Boolean, required: false, default: false },
  clearable: { type: Boolean, required: false, default: false },
  hideDetails: { type: Boolean, required: false, default: false },
  hint: { type: String, required: false },
  persistentHint: { type: Boolean, required: false, default: false },
  loading: { type: Boolean, required: false, default: false },
  disabled: { type: Boolean, required: false },
  readonly: { type: Boolean, required: false },
  placeholder: { type: String, required: false, default: '' },
  type: { type: String, default: 'text', required: false },
  persistentDetails: { type: Boolean, required: false },
  modelValue: { type: [String, Number, Object, Array], required: false },
  value: [String, Number, Object, Array],
  rules: { type: Array, default: () => [], required: false },
  hideSpinButtons: { type: Boolean, required: false },
});

// Use attributes passed to the component
const attrs = useAttrs();

// Internal state for the input value
const internalValue = ref(props.modelValue ?? props.value ?? '');
const internalType = ref(props.type);
// State for focus and validation
const focused = ref(false);
const error = ref(false);
const errorMessage = ref('');

// Validation function to check input value against rules
const validate = () => {
  error.value = false;
  errorMessage.value = '';

  // Check if the value is empty and validate required rule
  if (
    internalValue.value === '' ||
    internalValue.value === null ||
    internalValue.value === undefined ||
    (Array.isArray(internalValue.value) && internalValue.value.length === 0)
  ) {
    const requiredRule = props.rules.find((rule) => rule.rule === 'required');
    if (requiredRule && !handleStringRule('required', internalValue.value)) {
      error.value = true;
      errorMessage.value = getDefaultErrorMessage('required');
      emit('validate', false, internalValue.value, errorMessage.value);
      return;
    }
  }

  // Validate other rules
  for (const rule of props.rules) {
    if (rule.rule === 'required') continue; // Already handled

    let isValid = true;
    if (rule.rule === 'custom' && typeof rule.validator === 'function') {
      isValid = rule.validator(internalValue.value);
    } else {
      isValid = handleStringRule(rule.rule, internalValue.value, rule.value);
    }

    if (!isValid) {
      error.value = true;
      errorMessage.value = rule.message || getDefaultErrorMessage(rule.rule, rule.value);
      emit('validate', false, internalValue.value, errorMessage.value);
      return;
    }
  }

  // If all rules pass
  emit('validate', true, internalValue.value, '');
};

// Helper function to get default error messages
const getDefaultErrorMessage = (rule, value) => {
  switch (rule) {
    case 'required':
      return 'This field is required';
    case 'email':
      return 'Please enter a valid email address';
    case 'min':
      return `Minimum length is ${value} characters`;
    case 'max':
      return `Maximum length is ${value} characters`;
    case 'numeric':
      return 'Please enter numbers only';
    case 'alpha':
      return 'Please enter letters only';
    case 'alphaNumeric':
      return 'Please enter letters and numbers only';
    case 'phone':
      return 'Please enter a valid phone number';
    case 'url':
      return 'Please enter a valid URL';
    default:
      return 'Invalid input';
  }
};

// Function to handle string validation rules
const handleStringRule = (rule, value, ruleValue) => {
  if (!value && rule !== 'required') return true;

  switch (rule) {
    case 'required':
      return !!value;

    case 'email':
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      return emailPattern.test(value);

    case 'min':
      return value.length >= ruleValue;

    case 'max':
      return value.length <= ruleValue;

    case 'numeric':
      return /^[0-9]+$/.test(value);

    case 'alpha':
      return /^[a-zA-Z]+$/.test(value);

    case 'alphaNumeric':
      return /^[a-zA-Z0-9]+$/.test(value);

    case 'phone':
      const phonePattern = /^[0-9]{10}$/;
      return phonePattern.test(value);

    case 'url':
      const urlPattern = /^(https?:\/\/)?([a-z0-9-]+\.)+[a-z0-9]{2,}(\/[^\s]*)?$/;
      return urlPattern.test(value);

    default:
      return true;
  }
};

// Event handlers for various actions
const handlePrependClick = (payload) => {
  triggerEvent('prepend:click', payload);
};

const handlePrependInnerClick = (payload) => {
  triggerEvent('prependInner:click', payload);
};

const handleClearClick = (payload) => {
  internalValue.value = '';
  triggerEvent('clear:click', payload);
  triggerEvent('update:modelValue', '');
};

const handleAppendInnerClick = (payload) => {
  triggerEvent('appendInner:click', payload);
};

const handleAppendClick = (payload) => {
  triggerEvent('append:click', payload);
};

// Function to change input type (e.g., for password visibility)
const changeInternalType = (type) => {
  internalType.value = type;
};

// Function to set the internal value
const setInternalValue = (value) => {
  internalValue.value = value;
  triggerEvent('update:modelValue', value);
};

// Generic event handler
const triggerEvent = (eventName, payload) => {
  if (eventName === 'input' || eventName === 'change') {
    internalValue.value = payload?.target?.value ?? payload;
    emit('update:modelValue', internalValue.value);
  }

  if (eventName === 'focus') {
    focused.value = true;
  }

  if (eventName === 'blur') {
    focused.value = false;
    validate();
  }

  emit(eventName, payload);
};

// Expose methods to parent components
defineExpose({
  validate,
  setInternalValue,
});
</script>

<template>
  <div class="basic-input-wrapper" :class="{ disabled, readonly }">
    <!-- Prepend slot -->
    <div v-if="prepend" class="prepend-wrapper">
      <slot name="prepend" :props="{ click: handlePrependClick }">
        <!-- Default prepend icon -->
      </slot>
    </div>
    
    <div class="input-container">
      <!-- Inner prepend slot -->
      <div v-if="prependInner" class="prepend-inner-wrapper">
        <slot name="prependInner" :props="{ click: handlePrependInnerClick }">
          <!-- Default inner prepend icon -->
        </slot>
      </div>
      
      <div class="input-field-wrapper" tabindex="-1">
        <!-- Floating label -->
        <label
          v-if="label"
          class="label"
          :class="{
            floating: focused || internalValue,
            'has-inner-prepend': prependInner,
            'un-floating': !focused && !internalValue && prependInner,
          }"
        >
          {{ label }}
        </label>
        
        <!-- Input field slot -->
        <slot
          name="input-field"
          :props="{
            hideSpinButtons,
            internalType,
            readonly,
            disabled,
            placeholder,
            attrs,
            internalValue,
            triggerEvent,
          }"
        >
          <input
            class="input-field"
            :class="{ hideSpinButtons }"
            :type="internalType"
            :readonly="readonly"
            :disabled="disabled"
            :placeholder="placeholder"
            v-bind="attrs"
            :value="internalValue"
            @input="triggerEvent('input', $event)"
            @change="triggerEvent('change', $event)"
            @focus="triggerEvent('focus', $event)"
            @blur="triggerEvent('blur', $event)"
            @keydown="triggerEvent('keydown', $event)"
            @keyup="triggerEvent('keyup', $event)"
            @keypress="triggerEvent('keypress', $event)"
            @click="triggerEvent('click', $event)"
            @dblclick="triggerEvent('dblclick', $event)"
            @mousedown="triggerEvent('mousedown', $event)"
            @mouseup="triggerEvent('mouseup', $event)"
            @mouseenter="triggerEvent('mouseenter', $event)"
            @mouseleave="triggerEvent('mouseleave', $event)"
            @copy="triggerEvent('copy', $event)"
            @cut="triggerEvent('cut', $event)"
            @paste="triggerEvent('paste', $event)"
            @compositionstart="triggerEvent('compositionstart', $event)"
            @compositionupdate="triggerEvent('compositionupdate', $event)"
            @compositionend="triggerEvent('compositionend', $event)"
          />
        </slot>
      </div>
      
      <!-- Clear button -->
      <div v-if="clearable && internalValue" class="clear-wrapper" @click="handleClearClick">
        <slot name="clear" :props="{ click: handleClearClick }">
          <!-- Default clear icon -->
        </slot>
      </div>
      
      <!-- Loading indicator or inner append slot -->
      <div class="append-inner-wrapper">
        <slot v-if="loading" name="loading">
          <!-- Default loading indicator -->
        </slot>
        <slot
          v-else-if="appendInner"
          name="append-inner"
          :props="{ click: handleAppendInnerClick, changeInternalType, internalType }"
        >
          <!-- Default inner append content (password toggle for password inputs) -->
        </slot>
      </div>
    </div>
    
    <!-- Append slot -->
    <div v-if="append" class="append-wrapper">
      <slot name="append" :props="{ click: handleAppendClick }">
        <!-- Default append icon -->
      </slot>
    </div>
    
    <!-- Details area (validation messages or hints) -->
    <div
      v-if="(!hideDetails && (error || hint || persistentHint)) || persistentDetails"
      class="details-wrapper"
    >
      <slot name="details" :props="{ errorMessage, hint }">
        <div v-if="error" class="error-message">{{ errorMessage }}</div>
        <div v-else-if="hint || persistentHint" class="hint-message">{{ hint }}</div>
      </slot>
    </div>
  </div>
</template>

<style scoped>
/* Styles omitted for brevity */
</style>
```
