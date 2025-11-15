# Toast Component Demo

This page demonstrates the Toast component with its new `useToast` composable implementation.

## Interactive Demo

The toast component now uses a powerful composable system for state management:

<script setup>
import { ref } from 'vue'
import { useToast } from '../../../src/composables/useToastComposable.js'
import OToast from '../../../src/components/OToast.vue'

const { 
  success, 
  error, 
  warning, 
  info, 
  showToast, 
  clearAll,
  setPosition,
  setOffset,
  setDefaultTimeout,
  setMaxNotifications
} = useToast()

let maxLimit = ref(null)
let xOffset = ref(1)
let yOffset = ref(1)
let position = ref('bottom-right')

// Simple usage examples
const showSuccessToast = () => {
  success('Operation completed successfully!')
}

const showErrorToast = () => {
  error('Something went wrong', {
    secondaryMessage: 'Please try again later'
  })
}

const showWarningToast = () => {
  warning('This action cannot be undone', {
    secondaryMessage: 'Please proceed with caution'
  })
}

const showInfoToast = () => {
  info('New update available', {
    secondaryMessage: 'Click here to learn more'
  })
}

// Custom toast with all options
const showCustomToast = () => {
  showToast({
    type: 'success',
    primaryMessage: 'Custom notification',
    secondaryMessage: 'With custom settings',
    timeout: 10000,
    isPersistent: false,
    showCloseButton: true,
    position: 'top-right', // Override global position
    offset: { x: 2, y: 2 }, // Override global offset
    icon: `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M8 0L10.2451 5.75488H16L11.8776 9.24512L14.1224 15L8 11.5049L1.87764 15L4.12236 9.24512L0 5.75488H5.75488L8 0Z" fill="#f59e0b"/>
    </svg>`
  })
}

const clearAllToasts = () => {
  clearAll()
}

// Configuration examples
const changePosition = (value) => {
  position.value = value
  setPosition(value)
}

const changeMaxToasts = (max) => {
  maxLimit.value = max
  setMaxNotifications(max)
}

const changeOffset = (x, y) => {
  xOffset.value = x
  yOffset.value = y
  setOffset(x, y)
}
</script>

<div class="demo-page">
  <h3>Basic Toast Types</h3>
  <div class="button-group">
    <button @click="showSuccessToast">Show Success</button>
    <button @click="showErrorToast">Show Error</button>
    <button @click="showWarningToast">Show Warning</button>
    <button @click="showInfoToast">Show Info</button>
    <button @click="showCustomToast">Show Custom</button>
    <button @click="clearAllToasts">Clear All</button>
  </div>
  <h3>Position Configuration: <span>{{ position }}</span></h3>
  <div class="button-group">
    <button @click="changePosition('top-right')">Top Right</button>
    <button @click="changePosition('top-left')">Top Left</button>
    <button @click="changePosition('top')">Top</button>
    <button @click="changePosition('bottom-right')">Bottom Right</button>
    <button @click="changePosition('bottom-left')">Bottom Left</button>
    <button @click="changePosition('bottom')">Bottom</button>
  </div>
  <h3>Max Toasts limit: <span>{{ maxLimit ? maxLimit : 'No limit' }}</span></h3>
  <div class="button-group">
    <button @click="changeMaxToasts(3)">3</button>
    <button @click="changeMaxToasts(4)">4</button>
    <button @click="changeMaxToasts(5)">5</button>
    <button @click="changeMaxToasts(6)">6</button>
    <button @click="changeMaxToasts(null)">Remove limit</button>
  </div>
  <h3>X & Y Offset in Rems: <span>({{ xOffset }}, {{ yOffset }})</span></h3>
  <div class="button-group">
    <button @click="changeOffset(1, 1)">(1,1)</button>
    <button @click="changeOffset(2, 2)">(2,2)</button>
    <button @click="changeOffset(3, 3)">(3,3)</button>
    <button @click="changeOffset(1, 3)">(1,3)</button>
  </div>
</div>

<OToast />

<style scoped>
.demo-page {
  padding: 1rem;
  width: 100%;
}
.demo-page h3 {
  margin: 2rem 0 1rem 0;
  color: #34495e;
  font-size: 1.2rem;
  border-bottom: 2px solid #ecf0f1;
  padding-bottom: 0.5rem;
}
.demo-page h3 span {
  font-weight: normal;
  color: #3498db;
}
.button-group {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 1rem;
}
.button-group button {
  padding: 0.5rem 1rem;
  border: 1px solid #ddd;
  border-radius: 4px;
  background: #fff;
  cursor: pointer;
  font-size: 0.9rem;
  transition: all 0.2s ease;
}
.button-group button:hover {
  background: #f5f5f5;
}
</style>

## Usage Examples

### Basic Usage

```vue
<script setup>
import { useToast } from '@/composables/useToastComposable' 

const { success, error, warning, info } = useToast()

// Simple notifications
const handleSuccess = () => {
  success('Operation completed successfully!')
}

const handleError = () => {
  error('Something went wrong', {
    secondaryMessage: 'Please try again later'
  })
}
</script>
```

### Advanced Configuration

```vue
<script setup>
import { useToast } from '@/composables/useToastComposable'

const { 
  showToast, 
  setPosition, 
  setOffset, 
  setMaxNotifications 
} = useToast()

// Configure toast system
setPosition('top-right')
setOffset(2, 2) // 2rem from edges
setMaxNotifications(5) // Limit to 5 notifications per position

// Custom toast with per-notification position override
const showCustomNotification = () => {
  showToast({
    type: 'warning',
    primaryMessage: 'Custom notification',
    secondaryMessage: 'With advanced options',
    timeout: 8000,
    isPersistent: false,
    position: 'bottom-left', // Override global position for this notification
    offset: { x: 1, y: 1 }, // Override global offset for this notification
    icon: '⚠️'
  })
}
</script>
```

## Features Demonstrated

- **Multiple Types**: Success, error, warning, info, and custom types
- **Flexible Positioning**: All 6 positioning options with per-notification overrides
- **Configuration**: Dynamic offset, max notifications, and timeouts
- **Global State**: Composable-based state management
- **Auto-dismiss**: Configurable timeouts with persistent options
- **Custom Icons**: Support for SVG and emoji icons
- **Stack Management**: Multiple notifications grouped by position with proper ordering
- **Per-Notification Options**: Override position and offset for individual notifications

## Component Integration

```vue
<template>
  <div>
    <!-- Your app content -->
    <button @click="showNotification">Show Toast</button>
    
    <!-- Toast component - place once in your app -->
    <OToast />
  </div>
</template>

<script setup>
import { useToast } from '@/composables/useToastComposable'
import OToast from '@/components/OToast.vue'

const { success } = useToast()

const showNotification = () => {
  success('Hello from toast!')
}
</script>
```

The new implementation provides a much more flexible and powerful toast system using Vue's Composition API! 