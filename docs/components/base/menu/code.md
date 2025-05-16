
# Dropdown Component Code

::: warning Dependencies
This component requires:

- Vue 3 with Composition API
- [OMenu](/components/base/menu/) component
  :::

## Full Component Code

```vue
<template>
  <OMenu
    ref="menuRef"
    :triggerType="triggerType"
    :placement="placement"
    :offset="offset"
    :closeOnOutsideClick="closeOnOutsideClick"
    :closeOnEsc="closeOnEsc"
    @open="$emit('open')"
    @close="$emit('close')"
  >
    <!-- Dropdown trigger -->
    <template #trigger>
      <div class="o-dropdown-trigger" :class="{ 'o-dropdown-trigger--active': isOpen }">
        <slot name="trigger">
          <button class="o-dropdown-button">
            <span class="o-dropdown-selected">
              {{ displayLabel }}
            </span>
            <span class="o-dropdown-arrow" :class="{ 'o-dropdown-arrow--open': isOpen }">
              ▼
            </span>
          </button>
        </slot>
      </div>
    </template>

    <!-- Dropdown content -->
    <template #content>
      <div class="o-dropdown-content">
        <slot>
          <ul class="o-dropdown-list">
            <li
              v-for="(item, index) in items"
              :key="index"
              class="o-dropdown-item"
              :class="{
                'o-dropdown-item--active': isItemActive(item),
                'o-dropdown-item--disabled': item.disabled,
              }"
              @click="!item.disabled && selectItem(item)"
            >
              <slot name="item" :item="item" :index="index" :active="isItemActive(item)">
                <span v-if="item.icon" class="o-dropdown-item-icon">{{ item.icon }}</span>
                <span class="o-dropdown-item-label">{{ getItemText(item) }}</span>
              </slot>
            </li>
          </ul>
        </slot>
      </div>
    </template>
  </OMenu>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import OMenu from './OMenu.vue'

const props = defineProps({
  modelValue: {
    type: [String, Number, Object, Array],
    default: null,
  },
  items: {
    type: Array,
    default: () => [],
  },
  label: {
    type: String,
    default: 'Select an option',
  },
  triggerType: {
    type: String,
    default: 'click',
    validator: (value) => ['click', 'hover'].includes(value),
  },
  placement: {
    type: String,
    default: 'bottom-start',
  },
  offset: {
    type: Array,
    default: () => [0, 5],
  },
  closeOnOutsideClick: {
    type: Boolean,
    default: true,
  },
  closeOnEsc: {
    type: Boolean,
    default: true,
  },
  closeOnSelect: {
    type: Boolean,
    default: true,
  },
  multiple: {
    type: Boolean,
    default: false,
  },
  valueKey: {
    type: String,
    default: 'value',
  },
  textKey: {
    type: String,
    default: 'label',
  },
})

const emit = defineEmits(['update:modelValue', 'change', 'select', 'open', 'close'])

const menuRef = ref(null)
const isOpen = computed(() => menuRef.value?.isOpen || false)

// Get text value from item
const getItemText = (item) => {
  if (typeof item === 'object' && item !== null) {
    return item[props.textKey] || item.toString()
  }
  return item.toString()
}

// Get value from item
const getItemValue = (item) => {
  if (typeof item === 'object' && item !== null) {
    return item[props.valueKey]
  }
  return item
}

// Computed for display label
const displayLabel = computed(() => {
  if (props.multiple && Array.isArray(props.modelValue) && props.modelValue.length > 0) {
    // Show count for multiple selections
    if (props.modelValue.length === 1) {
      // For a single selection in multiple mode, show the text
      const selectedItem = props.items.find(item => 
        getItemValue(item) === (typeof props.modelValue[0] === 'object' 
          ? props.modelValue[0][props.valueKey] 
          : props.modelValue[0])
      )
      return selectedItem ? getItemText(selectedItem) : props.label
    }
    return `${props.modelValue.length} selected`
  }
  
  if (!props.multiple && props.modelValue !== null) {
    // Find the selected item and display its text
    const selectedItem = props.items.find(item => 
      getItemValue(item) === (typeof props.modelValue === 'object' 
        ? props.modelValue[props.valueKey] 
        : props.modelValue)
    )
    return selectedItem ? getItemText(selectedItem) : props.label
  }
  
  return props.label
})

// Methods
const isItemActive = (item) => {
  const itemValue = getItemValue(item)
  
  if (props.multiple && Array.isArray(props.modelValue)) {
    return props.modelValue.some(val => 
      typeof val === 'object' ? val[props.valueKey] === itemValue : val === itemValue
    )
  }
  
  if (typeof props.modelValue === 'object' && props.modelValue !== null) {
    return props.modelValue[props.valueKey] === itemValue
  }
  
  return props.modelValue === itemValue
}

const selectItem = (item) => {
  if (item.disabled) return
  
  const itemValue = getItemValue(item)
  let newValue = itemValue
  
  // Handle multiple selections
  if (props.multiple) {
    const currentValue = Array.isArray(props.modelValue) ? [...props.modelValue] : []
    const existingIndex = currentValue.findIndex(val => 
      typeof val === 'object' ? val[props.valueKey] === itemValue : val === itemValue
    )
  
    if (existingIndex >= 0) {
      currentValue.splice(existingIndex, 1)
    } else {
      currentValue.push(itemValue)
    }
  
    newValue = currentValue
  }
  
  emit('update:modelValue', newValue)
  emit('change', newValue)
  emit('select', item)
  
  if (props.closeOnSelect && !props.multiple) {
    menuRef.value?.closeMenu()
  }
}

// Public methods exposed
const openDropdown = () => {
  menuRef.value?.openMenu()
}

const closeDropdown = () => {
  menuRef.value?.closeMenu()
}

const toggleDropdown = () => {
  menuRef.value?.toggleMenu()
}

// Expose methods
defineExpose({
  openDropdown,
  closeDropdown,
  toggleDropdown,
  isOpen,
})
</script>

<style scoped>
.o-dropdown-trigger {
  display: inline-block;
  cursor: pointer;
}

.o-dropdown-button {
  display: inline-flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.5rem 1rem;
  background-color: white;
  border: 1px solid #d1d5db;
  border-radius: 0.25rem;
  font-size: 0.875rem;
  cursor: pointer;
  outline: none;
  min-width: 10rem;
}

.o-dropdown-button:hover {
  border-color: #9ca3af;
}

.o-dropdown-trigger--active .o-dropdown-button {
  border-color: #8B5CF6;
  box-shadow: 0 0 0 1px #8B5CF6;
}

.o-dropdown-selected {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  flex: 1;
  text-align: left;
}

.o-dropdown-arrow {
  margin-left: 0.5rem;
  font-size: 0.75rem;
  transition: transform 0.2s ease;
}

.o-dropdown-arrow--open {
  transform: rotate(180deg);
}

.o-dropdown-content {
  min-width: 10rem;
}

.o-dropdown-list {
  list-style: none;
  margin: 0;
  padding: 0;
}

.o-dropdown-item {
  display: flex;
  align-items: center;
  padding: 0.5rem 1rem;
  cursor: pointer;
  transition: background-color 0.2s, color 0.2s;
}

.o-dropdown-item:hover:not(.o-dropdown-item--disabled) {
  background-color: #EDE9FE;
  color: #6D28D9;
}

.o-dropdown-item--active {
  background-color: #EDE9FE;
  color: #8B5CF6;
  font-weight: 500;
}

.o-dropdown-item--disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.o-dropdown-item-icon {
  margin-right: 0.5rem;
  display: inline-flex;
  align-items: center;
}
</style>
```
