# Toast Component Demo

This page demonstrates the Toast component with its current implementation.

## Default State

The component displays with its default notification configuration:

```vue
<template>
  <OToast />
</template>
```
<OToast></OToast>

This will show a success toast with the default message "message comes here" and secondary message "secondary message here".

## Current Implementation

The component currently uses internal reactive state:

```vue
<template>
  <div 
    v-if="notifications.length > 0"
    :class="[
      'toast-container',
      `position-${notificationPosition}`
    ]"
    :style="containerStyle"
  >
    <div class="toast-stack">
      <div
        v-for="notification in notifications"
        :key="notification.id"
        :class="[
          'toast-notification',
          ...notification.notificationClass
        ]"
      >
        <div class="toast-content">
          <div class="toast-icon" v-if="notification.iconRef" v-html="notification.iconRef"></div>
          <div class="toast-messages">
            <div class="toast-primary-message">{{ notification.primaryMessage }}</div>
            <div v-if="notification.secondaryMessage" class="toast-secondary-message">
              {{ notification.secondaryMessage }}
            </div>
          </div>
          <button
            v-if="notification.showCloseButton"
            @click="closeNotification(notification)"
            class="toast-close-button"
            aria-label="Close notification"
          >
            <!-- Close icon SVG -->
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, inject, ref } from 'vue'

const convertRemToPixels = inject('convertRemToPixels', null)

// Internal state management
const notifications = ref([
  {
    iconRef: `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12.4735 4.80667C12.4115 4.74418 12.3378 4.69458 12.2565 4.66074..." fill="#3A393A"/>
      </svg>`,
    primaryMessage: "message comes here",
    secondaryMessage: "secondary message here",
    showCloseButton: true,
    timeout: 5000,
    isPersistent: false,
    notificationClass: ["success"]
  }
])

const offset = ref({ x: 1, y: 1 }) // offset in rem
const notificationPosition = ref('bottom-right')

// Computed style for positioning
const containerStyle = computed(() => {
  let { x, y } = offset.value
  x = convertRemToPixels ? convertRemToPixels(x) : x * parseInt(getComputedStyle(document.documentElement).fontSize)
  y = convertRemToPixels ? convertRemToPixels(y) : y * parseInt(getComputedStyle(document.documentElement).fontSize)
  const position = notificationPosition.value

  const styles = {}

  switch (position) {
    case 'top-right':
      styles.top = `${y}px`
      styles.right = `${x}px`
      break
    case 'top-left':
      styles.top = `${y}px`
      styles.left = `${x}px`
      break
    case 'top':
      styles.top = `${y}px`
      styles.left = '50%'
      styles.transform = 'translateX(-50%)'
      break
    case 'bottom-right':
      styles.bottom = `${y}px`
      styles.right = `${x}px`
      break
    case 'bottom-left':
      styles.bottom = `${y}px`
      styles.left = `${x}px`
      break
    case 'bottom':
      styles.bottom = `${y}px`
      styles.left = '50%'
      styles.transform = 'translateX(-50%)'
      break
  }

  return styles
})

// Close notification handler (currently logs to console)
const closeNotification = (notification) => {
  console.log('closeNotification', notification)
  // Note: Currently doesn't remove the notification from the array
}
</script>
```

## Available Notification Types

The component supports different notification types through CSS classes:

### Success Notification
```css
.toast-notification.success {
  border-left: 4px solid #10b981;
}
.toast-notification.success .toast-primary-message {
  color: #10b981;
}
```

### Error Notification
```css
.toast-notification.error {
  border-left: 4px solid #ef4444;
}
.toast-notification.error .toast-primary-message {
  color: #ef4444;
}
```

### Warning Notification
```css
.toast-notification.warning {
  border-left: 4px solid #f59e0b;
}
.toast-notification.warning .toast-primary-message {
  color: #f59e0b;
}
```

### Info Notification
```css
.toast-notification.info {
  border-left: 4px solid #3b82f6;
}
.toast-notification.info .toast-primary-message {
  color: #3b82f6;
}
```

## Positioning Options

The component supports 6 different positioning options:

- `top-left`: Top left corner of the screen
- `top`: Top center of the screen  
- `top-right`: Top right corner of the screen
- `bottom-left`: Bottom left corner of the screen
- `bottom`: Bottom center of the screen
- `bottom-right`: Bottom right corner of the screen (default)

## Store Integration

The component can be modified to work with a Pinia store by uncommenting the store-related code:

```javascript
// Uncomment these lines in the component:
// import { useToastNotification } from '@/stores/toastNotification.store.js'
// import { storeToRefs } from 'pinia'
// const toastStore = useToastNotification()
// const {notifications, offset, notificationPosition} = storeToRefs(toastStore)
```

### Example Store Implementation

```javascript
import { defineStore } from 'pinia'

export const useToastNotification = defineStore('toastNotification', {
  state: () => ({
    notifications: [],
    offset: { x: 1, y: 1 },
    notificationPosition: 'bottom-right'
  }),
  
  actions: {
    addNotification(notification) {
      this.notifications.push({
        id: Date.now(),
        ...notification
      })
    },
    
    removeNotification(notification) {
      const index = this.notifications.findIndex(n => n.id === notification.id)
      if (index > -1) {
        this.notifications.splice(index, 1)
      }
    },
    
    clearAllNotifications() {
      this.notifications = []
    }
  }
})
```

## Customization Notes

To customize the component for production use:

1. **Enable Store Integration**: Uncomment the store-related imports and refs
2. **Implement Notification Removal**: Update the `closeNotification` method to actually remove notifications
3. **Add Animation**: Consider adding enter/leave transitions for better UX
4. **Enable Box Shadow**: Uncomment the box-shadow CSS for more depth
5. **Add Auto-dismiss**: Implement timeout functionality for non-persistent notifications

## Current Limitations

- Store integration is needed

For production use, consider implementing these features or using a props-based approach for better component reusability. 