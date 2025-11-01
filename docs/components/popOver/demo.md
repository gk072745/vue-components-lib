# PopOver Component Demos

<script setup>
import { usePopup } from '../../../src/composables/usePopupComposable.js';
import { ref } from 'vue';

const { showPopup, confirm, alert, custom, closePopup } = usePopup();

// Demo data
const formData = ref({
  name: '',
  email: '',
  role: ''
});

const wizardData = ref({
  projectName: '',
  description: '',
  template: '',
  features: []
});

const currentStep = ref(1);
const stepTitles = ['Basic Info', 'Configuration', 'Review'];

// Methods
const showBasicPopup = () => {
  showPopup({
    title: 'Hello World',
    content: 'This is a basic popup message with a simple OK button.',
    buttonConfig: [
      {
        buttonText: 'OK',
        classNames: ['primary-button'],
        action: closePopup
      }
    ]
  });
};

const showConfirmDialog = () => {
  confirm('Delete Confirmation', 'Are you sure you want to delete this item? This action cannot be undone.', {
    onConfirm: () => {
      console.log('Item deleted');
    },
    onCancel: () => {
      console.log('Deletion cancelled');
    }
  });
};

const showAlertDialog = () => {
  alert('Success!', 'Operation completed successfully. Your changes have been saved.', {
    onOk: () => {
      console.log('OK clicked');
    }
  });
};

const showFormDialog = () => {
  showPopup({
    title: 'Create New User',
    content: 'Please fill in the user details below.',
    showMandatoryFieldsError: true,
    showMandatoryFieldsErrorMsg: 'Please fill all required fields before proceeding.',
    buttonConfig: [
      {
        buttonText: 'Cancel',
        classNames: ['secondary-button-v2'],
        action: () => closePopup()
      },
      {
        buttonText: 'Create User',
        classNames: ['primary-button'],
        action: () => {
          if (!formData.value.name || !formData.value.email) {
            console.log('Validation failed');
            return;
          }
          console.log('User created:', formData.value);
          closePopup();
        }
      }
    ]
  });
};

const showCustomComponentDialog = () => {
  custom('div', {
    innerHTML: `
      <div style="padding: 1rem; min-width: 400px;">
        <h4 style="margin: 0 0 1rem 0; color: #374151;">Custom Component</h4>
        <p style="color: #6b7280; margin-bottom: 1rem;">
          This is a custom component rendered inside the popup.
        </p>
        <div style="background: #f3f4f6; padding: 1rem; border-radius: 0.5rem;">
          <strong>Features:</strong>
          <ul style="margin: 0.5rem 0 0 1rem;">
            <li>Dynamic component rendering</li>
            <li>Custom props support</li>
            <li>Flexible content</li>
          </ul>
        </div>
      </div>
    `
  }, {
    title: 'Custom Component Demo',
    buttonConfig: [
      {
        buttonText: 'Close',
        classNames: ['primary-button'],
        action: () => closePopup()
      }
    ]
  });
};

const showWizardDialog = () => {
  currentStep.value = 1;
  showPopup({
    title: `Step ${currentStep.value} of 3: ${stepTitles[currentStep.value - 1]}`,
    content: 'This is a multi-step wizard dialog.',
    buttonConfig: [
      {
        buttonText: 'Cancel',
        classNames: ['secondary-button-v3'],
        action: () => closePopup()
      },
      {
        buttonText: 'Next',
        classNames: ['primary-button'],
        action: () => {
          if (currentStep.value < 3) {
            currentStep.value++;
            console.log('Moving to step:', currentStep.value);
          } else {
            console.log('Wizard completed');
            closePopup();
          }
        }
      }
    ]
  });
};

const showLoadingDialog = () => {
  showPopup({
    title: 'Processing',
    content: 'Please wait while we process your request...',
    buttonConfig: [
      {
        buttonText: 'Processing...',
        classNames: ['primary-button'],
        action: () => {},
        showSpinningLoader: true,
        isDisabled: true
      }
    ]
  });
  
  // Simulate processing
  setTimeout(() => {
    closePopup();
    alert('Complete!', 'Your request has been processed successfully.');
  }, 3000);
};
</script>

## Basic Popup

Simple popup with static content and a single button.

### Code Example

```vue
<template>
  <OPopOver />
</template>

<script setup>
import { usePopup } from '../composables/usePopupComposable';

const { showPopup, closePopup } = usePopup();

const showBasicPopup = () => {
  showPopup({
    title: 'Hello World',
    content: 'This is a basic popup message with a simple OK button.',
    buttonConfig: [
      {
        buttonText: 'OK',
        classNames: ['primary-button'],
        action: () => closePopup()
      }
    ]
  });
};
</script>
```

### Demo

<button @click="showBasicPopup" class="demo-button">
  Show Basic Popup
</button>
<OPopOver/>

## Confirmation Dialog

Using the built-in `confirm` convenience method.

### Code Example

```vue
<template>
  <OPopOver />
</template>

<script setup>
import { usePopup } from '../composables/usePopupComposable';

const { confirm } = usePopup();

const showConfirmDialog = () => {
  confirm('Delete Confirmation', 'Are you sure you want to delete this item?', {
    onConfirm: () => {
      console.log('Item deleted');
    },
    onCancel: () => {
      console.log('Deletion cancelled');
    }
  });
};
</script>
```

### Demo

<button @click="showConfirmDialog" class="demo-button">
  Show Confirmation Dialog
</button>

## Alert Dialog

Using the built-in `alert` convenience method.

### Code Example

```vue
<template>
  <OPopOver />
</template>

<script setup>
import { usePopup } from '../composables/usePopupComposable';

const { alert } = usePopup();

const showAlertDialog = () => {
  alert('Success!', 'Operation completed successfully.', {
    onOk: () => {
      console.log('OK clicked');
    }
  });
};
</script>
```

### Demo

<button @click="showAlertDialog" class="demo-button">
  Show Alert Dialog
</button>

## Form Dialog with Validation

Popup with form content and validation error handling.

### Code Example

```vue
<template>
  <OPopOver />
</template>

<script setup>
import { usePopup } from '../composables/usePopupComposable';

const { showPopup, closePopup } = usePopup();

const showFormDialog = () => {
  showPopup({
    title: 'Create New User',
    content: 'Please fill in the user details below.',
    showMandatoryFieldsError: true,
    showMandatoryFieldsErrorMsg: 'Please fill all required fields before proceeding.',
    buttonConfig: [
      {
        buttonText: 'Cancel',
        classNames: ['secondary-button-v2'],
        action: () => closePopup()
      },
      {
        buttonText: 'Create User',
        classNames: ['primary-button'],
        action: () => {
          // Handle form submission
          console.log('Form submitted');
          closePopup();
        }
      }
    ]
  });
};
</script>
```

### Demo

<button @click="showFormDialog" class="demo-button">
  Show Form Dialog
</button>

## Custom Component Dialog

Using the `custom` method to render dynamic components.

### Code Example

```vue
<template>
  <OPopOver />
</template>

<script setup>
import { usePopup } from '../composables/usePopupComposable';
import MyCustomComponent from './MyCustomComponent.vue';

const { custom } = usePopup();

const showCustomComponentDialog = () => {
  custom(MyCustomComponent, {
    initialData: { name: '', email: '' }
  }, {
    title: 'Custom Component Demo',
    buttonConfig: [
      {
        buttonText: 'Save',
        classNames: ['primary-button'],
        action: () => {
          console.log('Saving...');
        }
      },
      {
        buttonText: 'Cancel',
        classNames: ['secondary-button-v2'],
        action: () => {
          console.log('Cancelled');
        }
      }
    ]
  });
};
</script>
```

### Demo

<button @click="showCustomComponentDialog" class="demo-button">
  Show Custom Component Dialog
</button>

## Loading State Dialog

Popup with loading spinner and disabled button.

### Code Example

```vue
<template>
  <OPopOver />
</template>

<script setup>
import { usePopup } from '../composables/usePopupComposable';

const { showPopup, closePopup, alert } = usePopup();

const showLoadingDialog = () => {
  showPopup({
    title: 'Processing',
    content: 'Please wait while we process your request...',
    buttonConfig: [
      {
        buttonText: 'Processing...',
        classNames: ['primary-button'],
        action: () => {},
        showSpinningLoader: true,
        isDisabled: true
      }
    ]
  });
  
  // Simulate processing
  setTimeout(() => {
    closePopup();
    alert('Complete!', 'Your request has been processed successfully.');
  }, 3000);
};
</script>
```

### Demo

<button @click="showLoadingDialog" class="demo-button">
  Show Loading Dialog
</button>

## Multi-step Wizard

Complex dialog with multiple steps and dynamic button configuration.

### Code Example

```vue
<template>
  <OPopOver />
</template>

<script setup>
import { usePopup } from '../composables/usePopupComposable';
import { ref, computed } from 'vue';

const { showPopup, closePopup } = usePopup();

const currentStep = ref(1);
const stepTitles = ['Basic Info', 'Configuration', 'Review'];

const showWizardDialog = () => {
  currentStep.value = 1;
  showPopup({
    title: `Step ${currentStep.value} of 3: ${stepTitles[currentStep.value - 1]}`,
    content: 'This is a multi-step wizard dialog.',
    buttonConfig: [
      {
        buttonText: 'Cancel',
        classNames: ['secondary-button-v3'],
        action: () => closePopup()
      },
      {
        buttonText: 'Next',
        classNames: ['primary-button'],
        action: () => {
          if (currentStep.value < 3) {
            currentStep.value++;
            console.log('Moving to step:', currentStep.value);
          } else {
            console.log('Wizard completed');
            closePopup();
          }
        }
      }
    ]
  });
};
</script>
```

### Demo

<button @click="showWizardDialog" class="demo-button">
  Show Wizard Dialog
</button>

<style scoped>
.demo-button {
  padding: 0.75rem 1.5rem;
  background: #3b82f6;
  color: white;
  border: none;
  border-radius: 0.5rem;
  cursor: pointer;
  font-size: 0.875rem;
  font-weight: 500;
  margin: 0.5rem;
  transition: background-color 0.2s;
}

.demo-button:hover {
  background: #2563eb;
}

.demo-button:active {
  transform: translateY(1px);
}
</style> 