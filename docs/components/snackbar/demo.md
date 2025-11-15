# Snackbar Component Demos

<script setup>
import { useSnackbar } from '../../../src/composables/useSnackbarComposable.js';

// Get snackbar methods
const { showSnackbar, success, error, warning, info, removeNotification, hasNotification } = useSnackbar();

// Methods for different notification types using convenience methods
const showSuccessNotification = () => {
  success('Success!', {
    secondaryMessage: 'Your action was completed successfully.',
    timeout: 3000
  });
};

const showErrorNotification = () => {
  error('Error!', {
    secondaryMessage: 'Something went wrong. Please try again.',
    timeout: 5000
  });
};

const showWarningNotification = () => {
  warning('Warning!', {
    secondaryMessage: 'Please review your input before proceeding.',
    timeout: 4000
  });
};

const showInfoNotification = () => {
  info('Information', {
    secondaryMessage: 'Here is some helpful information.',
    timeout: 3000
  });
};

const showCustomNotification = () => {
  showSnackbar({
    type: 'info',
    primaryMessage: 'Custom Notification',
    secondaryMessage: 'This is a custom notification with different styling.',
    timeout: 0, // No auto-dismiss
    isPersistent: true,
    showCloseButton: true,
    icon: '<span style="color: #8b5cf6; font-size: 1.2rem;">🎉</span>'
  });
};

const showPersistentNotification = () => {
  showSnackbar({
    type: 'warning',
    primaryMessage: 'Persistent Notification',
    secondaryMessage: 'This notification will not auto-dismiss.',
    timeout: 0, // No auto-dismiss
    isPersistent: true,
    showCloseButton: true
  });
};

const showTopLeftNotification = () => {
  showSnackbar({
    type: 'info',
    primaryMessage: 'Top Left',
    secondaryMessage: 'Positioned at top-left corner.',
    position: 'top-left',
    timeout: 3000,
    icon: '<span style="color: #3b82f6; font-size: 1.2rem;">📍</span>'
  });
};

const showTopRightNotification = () => {
  showSnackbar({
    type: 'info',
    primaryMessage: 'Top Right',
    secondaryMessage: 'Positioned at top-right corner.',
    position: 'top-right',
    timeout: 3000,
    icon: '<span style="color: #3b82f6; font-size: 1.2rem;">📍</span>'
  });
};

const showBottomLeftNotification = () => {
  showSnackbar({
    type: 'info',
    primaryMessage: 'Bottom Left',
    secondaryMessage: 'Positioned at bottom-left corner.',
    position: 'bottom-left',
    timeout: 3000,
    icon: '<span style="color: #3b82f6; font-size: 1.2rem;">📍</span>'
  });
};

const showBottomRightNotification = () => {
  showSnackbar({
    type: 'info',
    primaryMessage: 'Bottom Right',
    secondaryMessage: 'Positioned at bottom-right corner.',
    position: 'bottom-right',
    timeout: 3000,
    icon: '<span style="color: #3b82f6; font-size: 1.2rem;">📍</span>'
  });
};

const showTopCenterNotification = () => {
  showSnackbar({
    type: 'info',
    primaryMessage: 'Top Center',
    secondaryMessage: 'Positioned at top center.',
    position: 'top',
    timeout: 3000,
    icon: '<span style="color: #3b82f6; font-size: 1.2rem;">📍</span>'
  });
};

const showBottomCenterNotification = () => {
  showSnackbar({
    type: 'info',
    primaryMessage: 'Bottom Center',
    secondaryMessage: 'Positioned at bottom center.',
    position: 'bottom',
    timeout: 3000,
    icon: '<span style="color: #3b82f6; font-size: 1.2rem;">📍</span>'
  });
};

const simulateApiCall = async () => {
  // Show loading state
  showSnackbar({
    type: 'info',
    primaryMessage: 'Loading...',
    secondaryMessage: 'Please wait while we process your request.',
    timeout: 0,
    isPersistent: true,
    showCloseButton: false
  });
  
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 2000));
  
  // Show success or error based on random result
  if (Math.random() > 0.3) {
    success('API Success!', {
      secondaryMessage: 'Data has been successfully retrieved.',
      timeout: 4000
    });
  } else {
    error('API Error', {
      secondaryMessage: 'Failed to fetch data. Please try again.',
      timeout: 5000
    });
  }
};
</script>

## Basic Notifications

Simple notifications with different types and default styling using convenience methods.

### Code Example

```vue
<template>
  <div>
    <button @click="showSuccess">Success</button>
    <button @click="showError">Error</button>
    <button @click="showWarning">Warning</button>
    <button @click="showInfo">Info</button>
    
    <OSnackbar />
  </div>
</template>

<script setup>
import { useSnackbar } from './composables/useSnackbarComposable';

const { success, error, warning, info } = useSnackbar();

const showSuccess = () => {
  success('Success!', {
    secondaryMessage: 'Your action was completed successfully.',
    timeout: 3000
  });
};

const showError = () => {
  error('Error!', {
    secondaryMessage: 'Something went wrong. Please try again.',
    timeout: 5000
  });
};

const showWarning = () => {
  warning('Warning!', {
    secondaryMessage: 'Please review your input before proceeding.',
    timeout: 4000
  });
};

const showInfo = () => {
  info('Information', {
    secondaryMessage: 'Here is some helpful information.',
    timeout: 3000
  });
};
</script>
```

### Demo

<div class="notification-demo">
  <button @click="showSuccessNotification" class="demo-btn success-btn">
    Success
  </button>
  <button @click="showErrorNotification" class="demo-btn error-btn">
    Error
  </button>
  <button @click="showWarningNotification" class="demo-btn warning-btn">
    Warning
  </button>
  <button @click="showInfoNotification" class="demo-btn info-btn">
    Info
  </button>
<OSnackbar />

</div>

## Different Positions

Notifications positioned at different screen locations.

### Code Example

```vue
<template>
  <div class="position-demo">
    <button @click="showTopLeft">Top Left</button>
    <button @click="showTopCenter">Top Center</button>
    <button @click="showTopRight">Top Right</button>
    <button @click="showBottomLeft">Bottom Left</button>
    <button @click="showBottomCenter">Bottom Center</button>
    <button @click="showBottomRight">Bottom Right</button>
    
    <OSnackbar />
  </div>
</template>

<script setup>
import { useSnackbar } from './composables/useSnackbarComposable';

const { showSnackbar } = useSnackbar();

const showTopLeft = () => {
  showSnackbar({
    type: 'info',
    primaryMessage: 'Top Left',
    secondaryMessage: 'Positioned at top-left corner.',
    position: 'top-left',
    timeout: 3000,
    icon: '<span style="color: #3b82f6; font-size: 1.2rem;">📍</span>'
  });
};

// ... other position methods
</script>
```

### Demo

<div class="position-demo">
  <div class="position-row">
    <button @click="showTopLeftNotification" class="demo-btn">Top Left</button>
    <button @click="showTopCenterNotification" class="demo-btn">Top Center</button>
    <button @click="showTopRightNotification" class="demo-btn">Top Right</button>
  </div>
  <div class="position-row">
    <button @click="showBottomLeftNotification" class="demo-btn">Bottom Left</button>
    <button @click="showBottomCenterNotification" class="demo-btn">Bottom Center</button>
    <button @click="showBottomRightNotification" class="demo-btn">Bottom Right</button>
  </div>
</div>

## Custom Notifications

Notifications with custom content, icons, and styling.

### Code Example

```vue
<template>
  <div>
    <button @click="showCustom">Custom Notification</button>
    <button @click="showPersistent">Persistent Notification</button>
    
    <OSnackbar />
  </div>
</template>

<script setup>
import { useSnackbar } from './composables/useSnackbarComposable';

const { showSnackbar } = useSnackbar();

const showCustom = () => {
  showSnackbar({
    type: 'info',
    primaryMessage: 'Custom Notification',
    secondaryMessage: 'This is a custom notification with different styling.',
    timeout: 0, // No auto-dismiss
    isPersistent: true,
    showCloseButton: true,
    icon: '<span style="color: #8b5cf6; font-size: 1.2rem;">🎉</span>'
  });
};

const showPersistent = () => {
  showSnackbar({
    type: 'warning',
    primaryMessage: 'Persistent Notification',
    secondaryMessage: 'This notification will not auto-dismiss.',
    timeout: 0, // No auto-dismiss
    isPersistent: true,
    showCloseButton: true
  });
};
</script>
```

### Demo

<div class="custom-demo">
  <button @click="showCustomNotification" class="demo-btn custom-btn">
    Custom Notification
  </button>
  <button @click="showPersistentNotification" class="demo-btn persistent-btn">
    Persistent Notification
  </button>
</div>

## Form Feedback

Real-world example of using notifications for form feedback.

### Code Example

```vue
<template>
  <div class="form-demo">
    <form @submit.prevent="handleSubmit">
      <div class="form-group">
        <label for="email">Email:</label>
        <input 
          id="email" 
          v-model="email" 
          type="email" 
          required 
          placeholder="Enter your email"
        />
      </div>
      
      <div class="form-group">
        <label for="message">Message:</label>
        <textarea 
          id="message" 
          v-model="message" 
          required 
          placeholder="Enter your message"
        ></textarea>
      </div>
      
      <button type="submit" class="submit-btn">Submit Form</button>
    </form>
    
    <OSnackbar />
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useSnackbar } from './composables/useSnackbarComposable';

const { success, error } = useSnackbar();
const email = ref('');
const message = ref('');

const handleSubmit = () => {
  // Simulate form submission
  if (email.value && message.value) {
    success('Form Submitted!', {
      secondaryMessage: 'Your message has been sent successfully.',
      timeout: 4000
    });
    
    // Reset form
    email.value = '';
    message.value = '';
  } else {
    error('Validation Error', {
      secondaryMessage: 'Please fill in all required fields.',
      timeout: 5000
    });
  }
};
</script>
```

### Demo

<div class="form-demo">
  <form @submit.prevent="() => {
    if (Math.random() > 0.5) {
      showSuccessNotification();
    } else {
      showErrorNotification();
    }
  }">
    <div class="form-group">
      <label for="demo-email">Email:</label>
      <input 
        id="demo-email" 
        type="email" 
        required 
        placeholder="Enter your email"
      />
    </div>
    <div class="form-group">
      <label for="demo-message">Message:</label>
      <textarea 
        id="demo-message" 
        required 
        placeholder="Enter your message"
      ></textarea>
    </div>
    <button type="submit" class="submit-btn">Submit Form</button>
  </form>
</div>

## API Response Notifications

Example of using notifications for API response feedback.

### Code Example

```vue
<template>
  <div>
    <button @click="simulateApiCall">Simulate API Call</button>
    <OSnackbar />
  </div>
</template>

<script setup>
import { useSnackbar } from './composables/useSnackbarComposable';

const { showSnackbar, success, error } = useSnackbar();

const simulateApiCall = async () => {
  // Show loading state
  showSnackbar({
    type: 'info',
    primaryMessage: 'Loading...',
    secondaryMessage: 'Please wait while we process your request.',
    timeout: 0,
    isPersistent: true,
    showCloseButton: false
  });
  
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 2000));
  
  // Show success or error based on random result
  if (Math.random() > 0.3) {
    success('API Success!', {
      secondaryMessage: 'Data has been successfully retrieved.',
      timeout: 4000
    });
  } else {
    error('API Error', {
      secondaryMessage: 'Failed to fetch data. Please try again.',
      timeout: 5000
    });
  }
};
</script>
```

### Demo

<div class="api-demo">
  <button @click="simulateApiCall" class="demo-btn api-btn">
    Simulate API Call
  </button>
</div>

## Configuration Examples

Examples of configuring the snackbar behavior.

### Code Example

```vue
<template>
  <div>
    <button @click="configureAndShow">Configure & Show</button>
    <OSnackbar />
  </div>
</template>

<script setup>
import { useSnackbar } from './composables/useSnackbarComposable';

const { 
  showSnackbar, 
  setPosition, 
  setOffset, 
  setDefaultTimeout 
} = useSnackbar();

const configureAndShow = () => {
  // Configure snackbar settings
  setPosition('top-right');
  setOffset(2, 2); // 2rem from top and right
  setDefaultTimeout(6000); // 6 seconds
  
  // Show notification with new settings
  showSnackbar({
    type: 'success',
    primaryMessage: 'Configured Notification',
    secondaryMessage: 'This notification uses custom configuration.',
    timeout: 6000
  });
};
</script>
```

### Demo

<div class="config-demo">
  <button @click="() => {
    showSnackbar({
      type: 'success',
      primaryMessage: 'Configured Notification',
      secondaryMessage: 'This notification uses custom configuration.',
      timeout: 6000
    });
  }" class="demo-btn config-btn">
    Configure & Show
  </button>
</div>

<style scoped>
.notification-demo,
.position-demo,
.custom-demo,
.form-demo,
.api-demo,
.config-demo {
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin: 20px 0;
}

.position-row {
  display: flex;
  gap: 12px;
  justify-content: center;
}

.demo-btn {
  padding: 8px 16px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-size: 14px;
  font-weight: 500;
  transition: all 0.2s ease;
}

.success-btn {
  background: #10b981;
  color: white;
}

.success-btn:hover {
  background: #059669;
}

.error-btn {
  background: #ef4444;
  color: white;
}

.error-btn:hover {
  background: #dc2626;
}

.warning-btn {
  background: #f59e0b;
  color: white;
}

.warning-btn:hover {
  background: #d97706;
}

.info-btn {
  background: #3b82f6;
  color: white;
}

.info-btn:hover {
  background: #2563eb;
}

.custom-btn {
  background: #8b5cf6;
  color: white;
}

.custom-btn:hover {
  background: #7c3aed;
}

.persistent-btn {
  background: #f59e0b;
  color: white;
}

.persistent-btn:hover {
  background: #d97706;
}

.api-btn {
  background: #6366f1;
  color: white;
}

.api-btn:hover {
  background: #4f46e5;
}

.config-btn {
  background: #06b6d4;
  color: white;
}

.config-btn:hover {
  background: #0891b2;
}

.form-demo {
  max-width: 400px;
  padding: 20px;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  background: #f9fafb;
}

.form-group {
  margin-bottom: 16px;
}

.form-group label {
  display: block;
  margin-bottom: 4px;
  font-weight: 500;
  color: #374151;
}

.form-group input,
.form-group textarea {
  width: 100%;
  padding: 8px 12px;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  font-size: 14px;
}

.form-group textarea {
  min-height: 80px;
  resize: vertical;
}

.submit-btn {
  width: 100%;
  padding: 10px 16px;
  background: #3b82f6;
  color: white;
  border: none;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.2s ease;
}

.submit-btn:hover {
  background: #2563eb;
}
</style>
