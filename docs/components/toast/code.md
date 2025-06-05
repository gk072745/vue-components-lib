# Toast Component Code

::: warning Dependencies
This component requires:

- Vue 3 with Composition API
- SCSS support for styling
- Optional: Pinia store for global toast management (currently commented out)
:::

## Full Component Code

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
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M10.5 3.5L3.5 10.5M3.5 3.5L10.5 10.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, inject, ref } from 'vue'
// import { useToastNotification } from '@/stores/toastNotification.store.js'
// import { storeToRefs } from 'pinia'

// const toastStore = useToastNotification()
// const {notifications, offset, notificationPosition} = storeToRefs(toastStore)

/**
 * OToast - A versatile toast notification component
 * 
 * Current implementation uses internal state management.
 * Can be configured to use Pinia store by uncommenting store-related code.
 * 
 * Features:
 * - Multiple notification types (success, error, warning, info)
 * - Configurable positioning (6 positions available)
 * - Custom icons and messages
 * - Stack management for multiple notifications
 */

/**
 * Inject convertRemToPixels function for consistent unit conversion
 * Falls back to manual calculation if not provided
 */
const convertRemToPixels = inject('convertRemToPixels', null)

/**
 * Internal reactive state for notifications
 * Contains one default notification for demonstration
 */
const notifications = ref([
  {
    iconRef: `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12.4735 4.80667C12.4115 4.74418 12.3378 4.69458 12.2565 4.66074C12.1753 4.62689 12.0881 4.60947 12.0001 4.60947C11.9121 4.60947 11.825 4.62689 11.7437 4.66074C11.6625 4.69458 11.5888 4.74418 11.5268 4.80667L6.56013 9.78L4.47346 7.68667C4.40911 7.62451 4.33315 7.57563 4.24992 7.54283C4.16668 7.51003 4.0778 7.49394 3.98834 7.49549C3.89889 7.49703 3.81062 7.51619 3.72857 7.55185C3.64651 7.58751 3.57229 7.63898 3.51013 7.70333C3.44797 7.76768 3.39909 7.84364 3.36629 7.92688C3.33349 8.01011 3.3174 8.099 3.31895 8.18845C3.3205 8.2779 3.33965 8.36618 3.37531 8.44823C3.41097 8.53028 3.46245 8.60451 3.5268 8.66667L6.0868 11.2267C6.14877 11.2892 6.22251 11.3387 6.30375 11.3726C6.38498 11.4064 6.47212 11.4239 6.56013 11.4239C6.64814 11.4239 6.73527 11.4064 6.81651 11.3726C6.89775 11.3387 6.97149 11.2892 7.03346 11.2267L12.4735 5.78667C12.5411 5.72424 12.5951 5.64847 12.6321 5.56414C12.669 5.4798 12.6881 5.38873 12.6881 5.29667C12.6881 5.2046 12.669 5.11353 12.6321 5.02919C12.5951 4.94486 12.5411 4.86909 12.4735 4.80667Z" fill="#3A393A"/>
      </svg>`,
    primaryMessage: "message comes here",
    secondaryMessage: "secondary message here",
    showCloseButton: true,
    timeout: 5000,
    isPersistent: false,
    notificationClass: [ "success" ],
  },
])

/**
 * Offset configuration for toast container positioning
 * Values in rem units, converted to pixels in containerStyle computed
 */
const offset = ref({ x: 1, y: 1 }) // offset in rem

/**
 * Current position of the toast notifications
 * Available positions: top-left, top, top-right, bottom-left, bottom, bottom-right
 */
const notificationPosition = ref('bottom-right')

/**
 * Computed property that calculates the container positioning styles
 * Handles rem to pixel conversion and applies appropriate CSS positioning
 */
const containerStyle = computed(() => {
  let { x, y } = offset.value
  x = convertRemToPixels ? convertRemToPixels(x) : x * parseInt(getComputedStyle(document.documentElement).fontSize)
  y = convertRemToPixels ? convertRemToPixels(y) : x * parseInt(getComputedStyle(document.documentElement).fontSize)
  const position = notificationPosition.value 

  const styles = {}

  // Apply positioning based on notification position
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

/**
 * Handles closing a notification
 * Currently logs to console - would need implementation to remove from notifications array
 * @param {Object} notification - The notification object to close
 */
const closeNotification = (notification) => {
  console.log('closeNotification', notification)
  // TODO: Implement actual notification removal
  // const index = notifications.value.findIndex(n => n.id === notification.id)
  // if (index > -1) {
  //   notifications.value.splice(index, 1)
  // }
}
</script>

<style scoped lang="scss">
/**
 * Toast Container Styles
 * Fixed positioning with high z-index for overlay display
 */
.toast-container {
  position: fixed;
  z-index: 9999;
  max-height: 80%;
  overflow-y: auto;
  background: transparent;
}

/**
 * Stack container for multiple notifications
 * Uses flexbox for vertical stacking with gaps
 */
.toast-stack {
  display: flex;
  flex-direction: column;
  gap: .5rem;
}

/**
 * Individual toast notification styling
 * Base styles with modifiers for different types
 */
.toast-notification {
  min-width: 18.75rem;
  max-width: 25rem;
  background: white;
  border-radius: 8px;
  // box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1), 0 2px 4px rgba(0, 0, 0, 0.05);
  border: 1px solid #e5e7eb;
  overflow: hidden;
  
  /**
   * Content wrapper with flexbox layout
   */
  .toast-content {
    display: flex;
    align-items: center;
    padding: .75rem 1rem;
    gap: .75rem;
  }
  
  /**
   * Icon container - flexible shrink and centered alignment
   */
  .toast-icon {
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-top: .125rem;
  }
  
  /**
   * Message container - flexible growth with text overflow handling
   */
  .toast-messages {
    flex: 1;
    min-width: 0;
  }
  
  /**
   * Primary message styling
   */
  .toast-primary-message {
    font-size: .875rem;
    font-weight: 500;
    color: #111827;
    margin: 0;
    line-height: 1.4;
  }
  
  /**
   * Secondary message styling
   */
  .toast-secondary-message {
    font-size: .8125rem;
    color: #6b7280;
    margin: .25rem 0 0 0;
    line-height: 1.4;
  }
  
  /**
   * Close button styling with hover effects
   */
  .toast-close-button {
    flex-shrink: 0;
    background: none;
    border: none;
    cursor: pointer;
    padding: .25rem;
    border-radius: .25rem;
    color: #9ca3af;
    transition: all 0.2s ease;
  
    &:hover {
      color: #6b7280;
      background-color: #f3f4f6;
    }
  }
  
  /**
   * Notification type modifiers
   * Each type has distinct border and text coloring
   */
  &.success {
    border-left: 4px solid #10b981;
    .toast-content {
      .toast-primary-message {
        color: #10b981;
      }
    }
  }

  &.error {
    border-left: 4px solid #ef4444;
    .toast-content {
      .toast-primary-message {
        color: #ef4444;
      }
    }
  }

  &.warning {
    border-left: 4px solid #f59e0b;
    .toast-content {
      .toast-primary-message {
        color: #f59e0b;
      }
    }
  }

  &.info {
    border-left: 4px solid #3b82f6;
    .toast-content {
      .toast-primary-message {
        color: #3b82f6;
      }
    }
  }
}

/**
 * Position-specific stack direction modifiers
 * Bottom positions use reverse column direction for natural stacking
 */
.position-bottom-right {
  .toast-stack {
    flex-direction: column-reverse;
  }
}

.position-bottom-left {
  .toast-stack {
    flex-direction: column-reverse;
  }
}

.position-bottom {
  .toast-stack {
    flex-direction: column-reverse;
  }
}
</style>
```

## Key Features Explained

### 1. Internal State Management
The component uses internal reactive references for state management:

```javascript
const notifications = ref([...]) // Notification array
const offset = ref({ x: 1, y: 1 }) // Positioning offset
const notificationPosition = ref('bottom-right') // Toast position
```

### 2. Store Integration (Optional)
The component can be configured to use Pinia store by uncommenting:

```javascript
// import { useToastNotification } from '@/stores/toastNotification.store.js'
// import { storeToRefs } from 'pinia'
// const toastStore = useToastNotification()
// const {notifications, offset, notificationPosition} = storeToRefs(toastStore)
```

### 3. Dynamic Positioning
The computed `containerStyle` calculates positioning based on:
- `notificationPosition`: Determines screen corner/edge placement
- `offset`: Provides spacing from screen edges (rem units)
- Automatic rem-to-pixel conversion for consistent sizing

### 4. Notification Structure
Each notification object supports:
```javascript
{
  iconRef: "HTML string for SVG icon",
  primaryMessage: "Main message text",
  secondaryMessage: "Optional secondary text",
  showCloseButton: true/false,
  timeout: 5000, // milliseconds (not implemented)
  isPersistent: true/false,
  notificationClass: ["success", "error", "warning", "info"]
}
```

### 5. Styling System
- **Base Styles**: Clean, modern design with optional box-shadow (commented out)
- **Type Modifiers**: Color-coded left borders and text colors for different notification types
- **Responsive**: Flexible width constraints (18.75rem - 25rem)
- **Accessibility**: Proper ARIA labels for close buttons

### 6. Positioning Options
Supports 6 positioning modes with appropriate stacking direction:
- Top positions: normal column direction
- Bottom positions: reverse column direction for natural stacking

## Implementation Notes

### Current Limitations
1. **Close Button**: Logs to console but doesn't remove notifications
2. **No Auto-dismiss**: Timeout functionality not implemented
3. **Static Content**: Single hardcoded notification for demonstration
4. **No External API**: No methods exposed for external interaction

### Recommended Enhancements
1. **Implement Notification Removal**:
```javascript
const closeNotification = (notification) => {
  const index = notifications.value.findIndex(n => n.id === notification.id)
  if (index > -1) {
    notifications.value.splice(index, 1)
  }
}
```

2. **Add Auto-dismiss Functionality**:
```javascript
const addNotification = (notification) => {
  notifications.value.push(notification)
  
  if (!notification.isPersistent && notification.timeout) {
    setTimeout(() => {
      closeNotification(notification)
    }, notification.timeout)
  }
}
```

3. **Enable Store Integration**:
```javascript
// Uncomment store imports and refs for global state management
```

4. **Add Enter/Leave Transitions**:
```vue
<TransitionGroup name="toast" tag="div" class="toast-stack">
  <!-- notification content -->
</TransitionGroup>
```

### Usage Patterns

#### Current Usage (Internal State)
```vue
<template>
  <OToast />
</template>
```

#### With Store Integration
```vue
<script setup>
import { useToastNotification } from '@/stores/toastNotification.store.js'

const toastStore = useToastNotification()

// Add notifications via store
toastStore.addNotification({
  primaryMessage: "Success!",
  notificationClass: ["success"]
})
</script>

<template>
  <OToast />
</template>
```

The component provides a solid foundation for toast notifications but requires additional implementation for production-ready features like notification management and auto-dismiss functionality.

# Store Implementation with Pinia

```js
import { defineStore } from 'pinia';




export const useToastNotification = defineStore('toastNotification', {
  state: () => {
    return { 
      notifications: [
      {
        iconRef: `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12.4735 4.80667C12.4115 4.74418 12.3378 4.69458 12.2565 4.66074C12.1753 4.62689 12.0881 4.60947 12.0001 4.60947C11.9121 4.60947 11.825 4.62689 11.7437 4.66074C11.6625 4.69458 11.5888 4.74418 11.5268 4.80667L6.56013 9.78L4.47346 7.68667C4.40911 7.62451 4.33315 7.57563 4.24992 7.54283C4.16668 7.51003 4.0778 7.49394 3.98834 7.49549C3.89889 7.49703 3.81062 7.51619 3.72857 7.55185C3.64651 7.58751 3.57229 7.63898 3.51013 7.70333C3.44797 7.76768 3.39909 7.84364 3.36629 7.92688C3.33349 8.01011 3.3174 8.099 3.31895 8.18845C3.3205 8.2779 3.33965 8.36618 3.37531 8.44823C3.41097 8.53028 3.46245 8.60451 3.5268 8.66667L6.0868 11.2267C6.14877 11.2892 6.22251 11.3387 6.30375 11.3726C6.38498 11.4064 6.47212 11.4239 6.56013 11.4239C6.64814 11.4239 6.73527 11.4064 6.81651 11.3726C6.89775 11.3387 6.97149 11.2892 7.03346 11.2267L12.4735 5.78667C12.5411 5.72424 12.5951 5.64847 12.6321 5.56414C12.669 5.4798 12.6881 5.38873 12.6881 5.29667C12.6881 5.2046 12.669 5.11353 12.6321 5.02919C12.5951 4.94486 12.5411 4.86909 12.4735 4.80667Z" fill="#3A393A"/>
          </svg>`,
        primaryMessage: "message comes here",
        secondaryMessage: "secondary message here",
        showCloseButton: true,
        timeout: 5000,
        isPersistent: false,
        notificationClass: [ "success" ],
      },
    ],
    notificationTimeoutRefTracker: {},
    notificationPosition: "top-right",
    offset: {
      x: 1,
      y: 1,
    }
  }
  },
	actions: {
		addNotification(notification) {

			let id = new Date().getTime();
			notification.id = id;
			this.insertNotification(notification);

			if (!notification.isPersistent) {

				this.notificationTimeoutRefTracker[id] = setTimeout(() => {

					this.removeNotification(notification);

				}, notification.timeout || 5000);

			}

		},
		removeNotification(notification) {

			this.setNotifications(this.notifications.filter(e => e.id !== notification.id));
			delete this.notificationTimeoutRefTracker[notification.id];

		},
		insertNotification(notification) {
			this.notifications.push(notification);
		},
    setNotifications(notifications) {
      this.notifications = notifications;
    },
	},
	getters: {}
});
```