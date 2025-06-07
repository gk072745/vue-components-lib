# Toast API Reference

## Component State

The OToast component manages its own internal state using reactive references:

| State | Type | Default | Description |
|-------|------|---------|-------------|
| `notifications` | Ref\<Array\> | `[...]` | Array of notification objects to be displayed |
| `offset` | Ref\<Object\> | `{ x: 1, y: 1 }` | Offset positioning for the toast container in rem units |
| `notificationPosition` | Ref\<String\> | `'bottom-right'` | Position of the toast container on screen |

### Notification Object Properties

Each notification object in the `notifications` array should have the following properties:

| Property | Type | Required | Description |
|----------|------|----------|-------------|
| `id` | String/Number | Yes | Unique identifier for the notification |
| `iconRef` | String | No | HTML string containing the icon SVG |
| `primaryMessage` | String | Yes | Main message text to display |
| `secondaryMessage` | String | No | Optional secondary message text |
| `showCloseButton` | Boolean | No | Whether to show the close button (default: true) |
| `timeout` | Number | No | Auto-dismiss timeout in milliseconds |
| `isPersistent` | Boolean | No | Whether the notification persists until manually closed |
| `notificationClass` | Array | No | Array of CSS classes for styling the notification type |

### Available Notification Types

The component supports the following notification types through CSS classes:

| Type | Class | Description |
|------|-------|-------------|
| Success | `success` | Green border and text color for positive feedback |
| Error | `error` | Red border and text color for error messages |
| Warning | `warning` | Orange border and text color for warnings |
| Info | `info` | Blue border and text color for informational messages |

### Position Options

| Position | Description |
|----------|-------------|
| `top-left` | Top left corner of the screen |
| `top-right` | Top right corner of the screen |
| `top` | Top center of the screen |
| `bottom-left` | Bottom left corner of the screen |
| `bottom-right` | Bottom right corner of the screen |
| `bottom` | Bottom center of the screen |

## Internal Methods

| Method | Parameters | Description |
|--------|------------|-------------|
| `closeNotification` | `notification` | Handles closing a notification (currently logs to console) |

## Injected Dependencies

| Dependency | Type | Description |
|------------|------|-------------|
| `convertRemToPixels` | Function | Optional injected function to convert rem units to pixels |

## Computed Properties

| Property | Description |
|----------|-------------|
| `containerStyle` | Calculates the positioning styles based on `notificationPosition` and `offset` |

### Example Usage

```vue
<template>
  <!-- The component manages its own state internally -->
  <OToast />
</template>

<script setup>
// No props needed - component manages its own state
</script>
```

### Working with Component State

Since the component uses internal refs, you would need to access them via template refs or modify the component directly:

```vue
<template>
  <div>
    <button @click="addNotification">Add Notification</button>
    <OToast ref="toastRef" />
  </div>
</template>

<script setup>
import { ref } from 'vue'

const toastRef = ref(null)

// Example of how you might interact with the component
// Note: This would require exposing methods from the component
const addNotification = () => {
  // Would need component to expose methods for external interaction
  console.log('Would add notification to toast component')
}
</script>
```

### Default Notification

The component includes a default notification for demonstration:

```javascript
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
```

## Integration with Store

The component has commented-out Pinia store integration that can be enabled:

```javascript
// Uncomment these lines to enable store integration
// import { useToastNotification } from '@/stores/toastNotification.store.js'
// import { storeToRefs } from 'pinia'
// const toastStore = useToastNotification()
// const {notifications, offset, notificationPosition} = storeToRefs(toastStore)
```

### Expected Store Interface

```javascript
// Expected store structure
export const useToastNotification = defineStore('toastNotification', {
  state: () => ({
    notifications: [],
    offset: { x: 1, y: 1 },
    notificationPosition: 'bottom-right'
  }),
  
  actions: {
    addNotification(notification) {
      this.notifications.push(notification)
    },
    
    removeNotification(notification) {
      const index = this.notifications.findIndex(n => n.id === notification.id)
      if (index > -1) {
        this.notifications.splice(index, 1)
      }
    }
  }
})
```

## Notes

- The component currently uses hardcoded internal state
- The `closeNotification` method logs to console but doesn't remove notifications
- For production use, consider integrating with a store or converting to a prop-based interface
- The component includes a commented-out box-shadow style that can be enabled if desired 