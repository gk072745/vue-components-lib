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

<style scoped lang="scss">
/* Styles for the basic input component */
.basic-input-wrapper {
  width: 100%; /* Full width */
  display: grid; /* Use grid layout */
  grid-template-areas:
    'prepend control append'
    'a messages b'; /* Define grid areas */
  grid-template-columns: max-content minmax(0, 1fr) max-content; /* Define column sizes */
  grid-template-rows: 1fr auto; /* Define row sizes */
  align-items: center; /* Center items vertically */

  &.disabled {
    opacity: 0.5; /* Dim the component when disabled */
    pointer-events: none; /* Disable pointer events */

    .prepend-wrapper,
    .prepend-inner-wrapper,
    .input-field,
    .append-wrapper,
    .append-inner-wrapper,
    .details-wrapper {
      opacity: 0.5; /* Dim child elements */
      pointer-events: none; /* Disable pointer events for child elements */
    }

    .input-wrapper {
      .input-field-wrapper {
        .label.floating {
          color: rgba(#333, 0.5);
        }
      }
    }
  }

  &.readonly {
    pointer-events: none; /* Disable pointer events for read-only state */

    input {
      pointer-events: none; /* Disable pointer events for input */
    }
  }

  /* Prepend button styles */
  .prepend-wrapper {
    width: 1.5rem; /* Fixed width */
    height: 1.5rem; /* Fixed height */
    margin-inline-end: 1rem; /* Margin to the right */
    overflow: hidden; /* Hide overflow */
    grid-area: prepend; /* Assign to grid area */
    svg {
      width: 100%; /* Full width for SVG */
      height: 100%; /* Full height for SVG */
      cursor: pointer; /* Pointer cursor on hover */
    }
  }

  /* Input wrapper styles */
  .input-wrapper {
    position: relative; /* Relative positioning */
    grid-area: control; /* Assign to grid area */
    padding: 0 0.625rem; /* Padding */
    display: grid; /* Use grid layout */
    align-items: center; /* Center items vertically */
    grid-template-areas: 'prepend-inner field clear append-inner'; /* Define grid areas */
    grid-template-columns: min-content minmax(0, 1fr) min-content min-content; /* Define column sizes */
    font-size: 1rem; /* Font size */
    letter-spacing: 0.009375em; /* Letter spacing */
    max-width: 100%; /* Full width */
    border-radius: 0.25rem; /* Rounded corners */
    border: 0.0625rem solid grey; /* Border style */

    /* Prepend inner button styles */
    .prepend-inner-wrapper {
      width: 1.5rem; /* Fixed width */
      height: 1.5rem; /* Fixed height */
      margin-inline-end: 0.375rem; /* Margin to the right */
      overflow: hidden; /* Hide overflow */
      grid-area: prepend-inner; /* Assign to grid area */
      svg {
        width: 100%; /* Full width for SVG */
        height: 100%; /* Full height for SVG */
        cursor: pointer; /* Pointer cursor on hover */
      }
    }

    /* Input field wrapper styles */
    .input-field-wrapper {
      grid-area: field; /* Assign to grid area */

      /* Label styles */
      .label {
        font-size: 0.875rem; /* Font size */
        color: #333; /* Text color */
        position: absolute; /* Absolute positioning */
        height: 100%; /* Full height */
        display: flex; /* Flexbox layout */
        align-items: center; /* Center items vertically */

        &:not(.has-inner-prepend) {
          transition: all 0.2s ease; /* Smooth transition for label */
          &.floating {
            top: 0; /* Position at the top */
            left: 0.625rem; /* Left position */
            font-size: 0.625rem; /* Smaller font size */
            height: max-content; /* Adjust height */
            transform: translateY(-50%); /* Center vertically */
            background: white; /* Background color */
            padding: 0 0.25rem; /* Padding */
          }
        }

        &.has-inner-prepend {
          transition: none; /* No transition for inner prepend */

          &.floating {
            animation: float-diagonal 0.2s ease forwards; /* Animation for floating */
            font-size: 0.625rem; /* Smaller font size */
            height: max-content; /* Adjust height */
            transform: translateY(-50%); /* Center vertically */
            left: 0.625rem; /* Left position */
            background: white; /* Background color */
            padding: 0 0.25rem; /* Padding */
          }

          &.un-floating {
            animation: reverse-float-diagonal 0.2s ease forwards; /* Animation for un-floating */
            font-size: 0.875rem; /* Normal font size */
            height: 100%; /* Full height */
            left: calc(0.625rem + 0.375rem + 1.5rem); /* Adjust left position */
            top: 50%; /* Center vertically */
            transform: translateY(-50%); /* Center vertically */
            padding: 0; /* No padding */
          }
        }

        /* Keyframes for floating animation */
        @keyframes float-diagonal {
          0% {
            left: calc(0.625rem + 0.375rem + 1.5rem); /* Start position */
            top: 40%; /* Start vertical position */
          }
          100% {
            left: 0.625rem; /* End position */
            top: 0; /* End vertical position */
          }
        }

        /* Keyframes for reverse floating animation */
        @keyframes reverse-float-diagonal {
          0% {
            left: calc(0.625rem + 0.375rem); /* Start position */
            top: 0%; /* Start vertical position */
          }
          100% {
            left: calc(0.625rem + 0.375rem + 1.5rem); /* End position */
            top: 50%; /* End vertical position */
          }
        }
      }

      /* Input field styles */
      &:has(.label) {
        .input-field {
          &:not(:focus) {
            &::placeholder {
              width: 0; /* Hide placeholder when not focused */
            }
          }
        }
      }

      /* Input field styles */
      input {
        position: relative; /* Relative positioning */
        z-index: 1; /* Layering */
        background: transparent; /* Transparent background */
        padding: 0; /* No padding */
        margin: 0; /* No margin */
        border: none; /* No border */
        outline: 0; /* No outline */
        padding: 1rem 0; /* Padding */
        width: 100%; /* Full width */
        &:focus {
          outline: none; /* No outline on focus */
        }

        &.hideSpinButtons {
          /* For Chrome, Safari, Edge, Opera */
          &[type='number']::-webkit-inner-spin-button,
          &[type='number']::-webkit-outer-spin-button {
            -webkit-appearance: none;
            margin: 0;
          }

          /* For Firefox */
          &[type='number'] {
            -moz-appearance: textfield;
          }
        }
        /* Always set cursor pointer on spin buttons if they exist */
        &[type='number']::-webkit-inner-spin-button,
        &[type='number']::-webkit-outer-spin-button {
          cursor: pointer;
        }
      }

      /* Clear button styles */
      &:has(.clear-wrapper) {
        input:focus {
          width: calc(100% - 2rem); /* Adjust width when focused */
        }
      }

      /* Clear button wrapper styles */
      .clear-wrapper {
        width: 1.5rem; /* Fixed width */
        height: 1.5rem; /* Fixed height */
        position: absolute; /* Absolute positioning */
        top: 50%; /* Center vertically */
        right: 0rem; /* Right position */
        transform: translateY(-50%); /* Center vertically */
        opacity: 0; /* Hidden by default */
        right: 1rem; /* Right position */
        visibility: hidden; /* Hidden by default */
        transition: all 0.2s ease-in-out; /* Smooth transition */
        svg {
          width: 100%; /* Full width for SVG */
          height: 100%; /* Full height for SVG */
          cursor: pointer; /* Pointer cursor on hover */
        }
      }

      /* Show clear button when focused */
      &:focus-within {
        &:has(.has-value) {
          input {
            width: calc(100% - 2rem); /* Adjust width when focused */
          }
          .clear-wrapper {
            opacity: 1; /* Show clear button */
            right: 2.5rem; /* Adjust right position */
            visibility: visible; /* Make visible */
          }
        }
      }
    }

    /* Append inner button styles */
    .append-inner-wrapper {
      width: 1.5rem; /* Fixed width */
      height: 1.5rem; /* Fixed height */
      margin-inline-start: 0.375rem; /* Margin to the left */
      overflow: hidden; /* Hide overflow */
      grid-area: append-inner; /* Assign to grid area */
      svg {
        width: 100%; /* Full width for SVG */
        height: 100%; /* Full height for SVG */
        cursor: pointer; /* Pointer cursor on hover */
      }

      /* Loader animation styles */
      .default-loader {
        animation: rotate 2s linear infinite; /* Rotate animation */
        width: 1.5rem; /* Fixed width */
        height: 1.5rem; /* Fixed height */
      }

      .default-loader .path {
        stroke: #1c274c; /* Stroke color */
        stroke-linecap: round; /* Round stroke ends */
        animation: dash 1.5s ease-in-out infinite; /* Dash animation */
      }

      /* Keyframes for rotation animation */
      @keyframes rotate {
        100% {
          transform: rotate(360deg); /* Full rotation */
        }
      }

      /* Keyframes for dash animation */
      @keyframes dash {
        0% {
          stroke-dasharray: 1, 150; /* Initial dash pattern */
          stroke-dashoffset: 0; /* Initial offset */
        }
        50% {
          stroke-dasharray: 90, 150; /* Mid dash pattern */
          stroke-dashoffset: -35; /* Mid offset */
        }
        100% {
          stroke-dasharray: 90, 150; /* Final dash pattern */
          stroke-dashoffset: -124; /* Final offset */
        }
      }
    }
  }

  /* Append button styles */
  .append-wrapper {
    width: 1.5rem; /* Fixed width */
    height: 1.5rem; /* Fixed height */
    margin-inline-start: 1rem; /* Margin to the left */
    overflow: hidden; /* Hide overflow */
    grid-area: append; /* Assign to grid area */
    svg {
      width: 100%; /* Full width for SVG */
      height: 100%; /* Full height for SVG */
      cursor: pointer; /* Pointer cursor on hover */
    }
  }

  /* Validation details styles */
  .details-wrapper {
    grid-area: messages; /* Assign to grid area */
    padding: 0.375rem 1rem 0; /* Padding */
    overflow: hidden; /* Hide overflow */
    position: relative; /* Relative positioning */
    min-height: 1.375rem; /* Minimum height */
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;

    .message {
      opacity: 0; /* Hidden by default */
      visibility: hidden; /* Hidden by default */
      font-size: 0.75rem; /* Font size */
      min-height: 0.875rem; /* Minimum height */
      min-width: 0.0625rem; /* Minimum width */
      position: relative; /* Relative positioning */
      transform: translateY(-100%); /* Move up */
      transition: all 0.2s ease-in-out; /* Smooth transition */

      &.hint {
        /* Hint styles */
      }

      &.error {
        color: red; /* Error text color */
      }

      &.focused,
      &.persistentDetails {
        opacity: 1; /* Show message */
        visibility: visible; /* Make visible */
        transform: translateY(0); /* Move to original position */
      }
    }
  }
}
</style>
```
