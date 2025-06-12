# PopOver API Reference

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `popup` | String \| Object | `""` | **Required.** Popup configuration object or string containing popup title |
| `buttonConfig` | Array | `[]` | Array of button configuration objects for footer actions |
| `isI18String` | Boolean | `true` | Whether to apply internationalization to text strings |
| `showMandatoryFieldsError` | Boolean | `false` | Shows validation error message for mandatory fields |
| `showMandatoryFieldsErrorMsg` | String | `"Please fill mandatory fields"` | Custom error message for mandatory field validation |
| `showCloseIcon` | Boolean | `false` | Shows close icon (×) in the header |

### Popup Object Properties

When `popup` is an object, it can have the following properties:

| Property | Type | Description |
|----------|------|-------------|
| `title` | String | The title text to display in the popup header |

### Button Configuration Object Properties

Each button object in the `buttonConfig` array can have the following properties:

| Property | Type | Description |
|----------|------|-------------|
| `buttonText` | String | The text to display on the button |
| `action` | Function | Function to execute when button is clicked, receives the button object as parameter |
| `classNames` | Array | Array of CSS class names to apply to the button |
| `isDisabled` | Boolean | Whether the button should be disabled |
| `icon` | String | Icon key to display alongside button text |
| `showSpinningLoader` | Boolean | Whether to show a loading spinner on the button |

### Pre-defined Button Classes

The component includes several pre-defined button style classes:

- `primary-button` - Yellow primary button with hover effect
- `primary-button-v2` - Alternative primary button style
- `secondary-button-v2` - Secondary button with gray border
- `secondary-button-v3` - Text-only secondary button

## Events

| Event | Payload | Description |
|-------|---------|-------------|
| `on-close-popup` | `value` | Emitted when popup should be closed. Value can be 'overlayClick' when clicking outside |
| `footerClicked` | `event` | Emitted when footer area is clicked |

## Slots

| Slot | Props | Description |
|------|-------|-------------|
| `header` | - | Custom content for the popup header. Replaces default title and close icon |
| `main` | - | Main content area of the popup |
| `footer` | - | Custom footer content. Replaces default button configuration |

## Example Usage

### Basic Popup with Buttons

```vue
<template>
  <OPopOver
    :popup="{ title: 'Confirm Action' }"
    :buttonConfig="buttons"
    :showCloseIcon="true"
    @on-close-popup="handleClose"
  >
    <template #main>
      <p>Are you sure you want to delete this item?</p>
    </template>
  </OPopOver>
</template>

<script setup>
import { ref } from 'vue'

const buttons = [
  {
    buttonText: 'Cancel',
    classNames: ['secondary-button-v2'],
    action: (button) => handleCancel()
  },
  {
    buttonText: 'Delete',
    classNames: ['primary-button'],
    action: (button) => handleDelete(),
    showSpinningLoader: false
  }
]

const handleClose = (reason) => {
  console.log('Popup closed:', reason)
}

const handleCancel = () => {
  // Handle cancel action
}

const handleDelete = () => {
  // Handle delete action
}
</script>
```

### Custom Header and Footer

```vue
<template>
  <OPopOver
    :popup="{ title: 'Custom Popup' }"
    @on-close-popup="handleClose"
  >
    <template #header>
      <div class="custom-header">
        <h2>Custom Title</h2>
        <button @click="handleClose">×</button>
      </div>
    </template>
    
    <template #main>
      <form>
        <input type="text" placeholder="Enter name" />
        <textarea placeholder="Enter description"></textarea>
      </form>
    </template>
    
    <template #footer>
      <div class="custom-footer">
        <button @click="handleSave">Save</button>
        <button @click="handleClose">Cancel</button>
      </div>
    </template>
  </OPopOver>
</template>
```

### With Validation Error

```vue
<template>
  <OPopOver
    :popup="{ title: 'Form Popup' }"
    :buttonConfig="buttons"
    :showMandatoryFieldsError="hasValidationError"
    :showMandatoryFieldsErrorMsg="errorMessage"
    @on-close-popup="handleClose"
  >
    <template #main>
      <form>
        <input v-model="formData.name" type="text" placeholder="Name *" required />
        <input v-model="formData.email" type="email" placeholder="Email *" required />
      </form>
    </template>
  </OPopOver>
</template>

<script setup>
import { ref, computed } from 'vue'

const formData = ref({
  name: '',
  email: ''
})

const hasValidationError = ref(false)
const errorMessage = ref('Please fill all required fields')

const buttons = [
  {
    buttonText: 'Submit',
    classNames: ['primary-button'],
    action: () => handleSubmit()
  }
]

const handleSubmit = () => {
  if (!formData.value.name || !formData.value.email) {
    hasValidationError.value = true
    return
  }
  // Process form
}

const handleClose = () => {
  hasValidationError.value = false
}
</script>
``` 