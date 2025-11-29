# Using the Component Library

This guide explains how to integrate and use the Altersquare Vue Component Library in your Vue 3 projects.

## Overview

The Altersquare Component Library is a **copy-paste** component library. This means:
- Components are copied directly into your project
- You have full control over customization
- No external package dependencies for components
- Easy to modify and extend

## Installation Methods

### Method 1: Copy-Paste (Recommended)

This is the primary way to use components from the library.

**Step 1: Browse the Component Documentation**

Visit the [Components](/components/) section to find the component you need.

**Step 2: Copy the Component Code**

Each component has a "Code" tab with the full source code. Copy the entire component file.

**Step 3: Add to Your Project**

Place the component in your `src/components/sharedComponents/` folder:

```
src/components/sharedComponents/
├── OInput.vue          # Form input component
├── OButton.vue         # Button component
├── OToast.vue          # Toast notifications
└── ...
```

**Step 4: Import and Use**

```vue
<script setup>
import OInput from '@/components/sharedComponents/OInput.vue'
import OButton from '@/components/sharedComponents/OButton.vue'
</script>

<template>
  <form @submit.prevent="handleSubmit">
    <OInput
      v-model="email"
      label="Email"
      type="email"
      placeholder="Enter your email"
    />
    <OButton type="submit">Submit</OButton>
  </form>
</template>
```

### Method 2: Clone the Component Library Repo

For bulk component access:

```bash
# Clone the component library
git clone https://github.com/altersquare/vue-ui-component-lib.git

# Copy the components you need
cp -r vue-ui-component-lib/src/components/OInput.vue your-project/src/components/sharedComponents/
```

---

## Component Naming Convention

All components in the library are prefixed with `O` (for "OS" - Open Source):

| Component | File Name | Description |
|-----------|-----------|-------------|
| OInput | `OInput.vue` | Text input field |
| OButton | `OButton.vue` | Button component |
| OCheckbox | `OCheckbox.vue` | Checkbox input |
| ODropdown | `ODropdown.vue` | Dropdown select |
| OToast | `OToast.vue` | Toast notifications |
| OModal | `OModal.vue` | Modal dialogs |
| OTable | `OTable.vue` | Data table |
| ... | ... | ... |

::: tip Why the "O" Prefix?
The prefix helps distinguish library components from your custom components and avoids naming conflicts with HTML elements or other libraries.
:::

---

## Using Components

### Basic Usage

```vue
<script setup>
import OInput from '@/components/sharedComponents/OInput.vue'
import OButton from '@/components/sharedComponents/OButton.vue'

import { ref } from 'vue'

const username = ref('')
const isLoading = ref(false)
</script>

<template>
  <div class="form-group">
    <OInput
      v-model="username"
      label="Username"
      placeholder="Enter username"
      :disabled="isLoading"
    />
    
    <OButton
      :loading="isLoading"
      @click="handleSubmit"
    >
      Save
    </OButton>
  </div>
</template>
```

### Component Props

Each component accepts specific props. Check the **API Reference** page for each component to see all available props.

**Example: OInput Props**

```vue
<OInput
  v-model="value"           <!-- Two-way binding -->
  label="Field Label"       <!-- Label text -->
  type="text"               <!-- Input type: text, email, password, etc. -->
  placeholder="Hint text"   <!-- Placeholder text -->
  :disabled="false"         <!-- Disable input -->
  :required="true"          <!-- Mark as required -->
  :error="errorMessage"     <!-- Error message to display -->
  @input="onInput"          <!-- Input event -->
  @blur="onBlur"            <!-- Blur event -->
/>
```

### Component Events

Components emit events you can listen to:

```vue
<script setup>
import ODropdown from '@/components/sharedComponents/ODropdown.vue'

const options = [
  { value: 'opt1', label: 'Option 1' },
  { value: 'opt2', label: 'Option 2' },
]

const handleSelect = (selectedValue) => {
  console.log('Selected:', selectedValue)
}

const handleOpen = () => {
  console.log('Dropdown opened')
}

const handleClose = () => {
  console.log('Dropdown closed')
}
</script>

<template>
  <ODropdown
    :options="options"
    @select="handleSelect"
    @open="handleOpen"
    @close="handleClose"
  />
</template>
```

### Component Slots

Many components support slots for custom content:

```vue
<OButton>
  <!-- Default slot -->
  <template #default>
    Click Me
  </template>
  
  <!-- Icon slot (if supported) -->
  <template #icon>
    <svg>...</svg>
  </template>
</OButton>
```

```vue
<OModal>
  <template #header>
    <h2>Modal Title</h2>
  </template>
  
  <template #default>
    <p>Modal content goes here</p>
  </template>
  
  <template #footer>
    <OButton @click="close">Cancel</OButton>
    <OButton variant="primary" @click="confirm">Confirm</OButton>
  </template>
</OModal>
```

---

## Using Composables

The library also provides composable functions for components that require programmatic control.

### Toast Composable

```vue
<script setup>
import { useToast } from '@/composable/useToast'

const toast = useToast()

const showSuccess = () => {
  toast.success('Operation completed successfully!')
}

const showError = () => {
  toast.error('Something went wrong')
}

const showWarning = () => {
  toast.warning('Please review your input')
}

const showInfo = () => {
  toast.info('Did you know...?')
}
</script>
```

### Snackbar Composable

```vue
<script setup>
import { useSnackbar } from '@/composable/useSnackbar'

const snackbar = useSnackbar()

const showSnackbar = () => {
  snackbar.show({
    message: 'Item deleted',
    action: {
      label: 'Undo',
      onClick: () => {
        // Undo logic
      }
    },
    duration: 5000
  })
}
</script>
```

### Popup/Modal Composable

```vue
<script setup>
import { usePopup } from '@/composable/usePopup'

const popup = usePopup()

const showConfirmDialog = async () => {
  const confirmed = await popup.confirm({
    title: 'Delete Item',
    message: 'Are you sure you want to delete this item?',
    confirmText: 'Delete',
    cancelText: 'Cancel'
  })
  
  if (confirmed) {
    // Delete logic
  }
}
</script>
```

::: tip Composable Setup
To use composables, you need to have the corresponding component mounted in your app root. See the component's documentation for setup instructions.
:::

---

## Customizing Components

### Overriding Styles

Since you have the component source code, you can modify styles directly:

**Option 1: Modify the component file**

```vue
<!-- In OButton.vue -->
<style lang="scss" scoped>
.o-button {
  // Your custom styles
  background: $your-primary-color;
  border-radius: 8px;
  
  &--primary {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  }
}
</style>
```

**Option 2: Override with CSS variables**

Many components use CSS variables that can be overridden:

```scss
// In your global.scss or component
:root {
  --o-primary-color: #3498db;
  --o-border-radius: 8px;
  --o-font-family: 'Inter', sans-serif;
}
```

**Option 3: Scoped style overrides**

```vue
<style lang="scss" scoped>
// Override specific component styles
:deep(.o-button) {
  font-weight: 600;
  text-transform: uppercase;
}
</style>
```

### Extending Components

Create wrapper components to add functionality:

```vue
<!-- src/components/MyButton.vue -->
<script setup>
import OButton from '@/components/sharedComponents/OButton.vue'

defineProps({
  ...OButton.props,
  analytics: String  // Add custom prop
})

const emit = defineEmits(['click'])

const handleClick = (event) => {
  // Add analytics tracking
  if (props.analytics) {
    trackEvent('button_click', props.analytics)
  }
  emit('click', event)
}
</script>

<template>
  <OButton v-bind="$attrs" @click="handleClick">
    <slot />
  </OButton>
</template>
```

---

## Theming

### Setting Up Themes

Create theme variables in your SCSS:

```scss
// src/assets/scss/_themes.scss

// Light theme (default)
:root {
  --bg-primary: #ffffff;
  --bg-secondary: #f5f5f5;
  --text-primary: #1a1a1a;
  --text-secondary: #666666;
  --border-color: #e0e0e0;
  --primary: #3498db;
  --success: #2ecc71;
  --warning: #f39c12;
  --danger: #e74c3c;
}

// Dark theme
[data-theme="dark"] {
  --bg-primary: #1a1a1a;
  --bg-secondary: #2d2d2d;
  --text-primary: #ffffff;
  --text-secondary: #a0a0a0;
  --border-color: #404040;
  --primary: #5dade2;
  --success: #58d68d;
  --warning: #f7dc6f;
  --danger: #ec7063;
}
```

### Theme Switching

```vue
<script setup>
import { ref, onMounted } from 'vue'

const theme = ref('light')

const toggleTheme = () => {
  theme.value = theme.value === 'light' ? 'dark' : 'light'
  document.documentElement.setAttribute('data-theme', theme.value)
  localStorage.setItem('theme', theme.value)
}

onMounted(() => {
  const savedTheme = localStorage.getItem('theme') || 'light'
  theme.value = savedTheme
  document.documentElement.setAttribute('data-theme', savedTheme)
})
</script>

<template>
  <button @click="toggleTheme">
    {{ theme === 'light' ? '🌙 Dark' : '☀️ Light' }}
  </button>
</template>
```

---

## Best Practices

### 1. Organize Components by Type

```
src/components/
├── sharedComponents/     # Library components (from this library)
│   ├── OInput.vue
│   ├── OButton.vue
│   └── OTable.vue
├── common/               # Your common components
│   ├── AppHeader.vue
│   └── AppFooter.vue
└── features/             # Feature-specific components
    ├── Dashboard/
    └── Profile/
```

### 2. Create Component Barrel Exports

```js
// src/components/sharedComponents/index.js
export { default as OInput } from './OInput.vue'
export { default as OButton } from './OButton.vue'
export { default as OCheckbox } from './OCheckbox.vue'
export { default as ODropdown } from './ODropdown.vue'
// ... more exports
```

**Usage:**
```vue
<script setup>
import { OInput, OButton, OCheckbox } from '@/components/sharedComponents'
</script>
```

### 3. Register Global Components (Optional)

For frequently used components:

```js
// main.js
import OButton from '@/components/sharedComponents/OButton.vue'
import OInput from '@/components/sharedComponents/OInput.vue'

app.component('OButton', OButton)
app.component('OInput', OInput)
```

Now use without importing:
```vue
<template>
  <OButton>Click Me</OButton>
</template>
```

### 4. Keep Components Updated

When the library updates:
1. Check the [changelog](/guides/) for breaking changes
2. Copy the updated component code
3. Re-apply your customizations
4. Test thoroughly

---

## Component Categories

### Form Components
| Component | Description | Link |
|-----------|-------------|------|
| Input | Text input field | [View →](/components/input/) |
| TextArea | Multi-line text input | [View →](/components/textarea/) |
| Checkbox | Checkbox input | [View →](/components/checkbox/) |
| Radio | Radio button group | [View →](/components/radio/) |
| Dropdown | Select dropdown | [View →](/components/dropdown/) |
| DatePicker | Date selection | [View →](/components/datepicker/) |
| TimePicker | Time selection | [View →](/components/timepicker/) |
| FileInput | File upload | [View →](/components/fileinput/) |
| Switch | Toggle switch | [View →](/components/switch/) |
| Slider | Range slider | [View →](/components/slider/) |
| Range | Min/max range input | [View →](/components/range/) |
| ColorPicker | Color selection | [View →](/components/colorpicker/) |

### UI Components
| Component | Description | Link |
|-----------|-------------|------|
| Accordion | Collapsible sections | [View →](/components/accordion/) |
| Tabs | Tab navigation | [View →](/components/tabs/) |
| Pagination | Page navigation | [View →](/components/pagination/) |
| BreadCrumb | Breadcrumb navigation | [View →](/components/breadcrumb/) |
| Snackbar | Brief messages | [View →](/components/snackbar/) |

### Feedback Components
| Component | Description | Link |
|-----------|-------------|------|
| Toast | Toast notifications | [View →](/components/toast/) |
| Loader | Loading spinner | [View →](/components/loader/) |
| CircularProgress | Circular progress | [View →](/components/circularprogress/) |
| LinearProgress | Linear progress bar | [View →](/components/linearprogress/) |

### Navigation Components
| Component | Description | Link |
|-----------|-------------|------|
| HorizontalAppBar | Top navigation bar | [View →](/components/horizontalAppBar/) |
| VerticalAppBar | Side navigation | [View →](/components/verticalAppBar/) |
| Menu | Dropdown menu | [View →](/components/menu/) |

### Overlay Components
| Component | Description | Link |
|-----------|-------------|------|
| Tooltip | Hover tooltips | [View →](/components/tooltip/) |
| PopOver | Click popovers | [View →](/components/popOver/) |
| SpotlightOverlay | Feature highlighting | [View →](/components/spotlightOverlay/) |

---

## Troubleshooting

### "Component not found" Error

Make sure the import path is correct:
```vue
<!-- ✅ Correct -->
<script setup>
import OInput from '@/components/sharedComponents/OInput.vue'
</script>

<!-- ❌ Wrong -->
<script setup>
import OInput from '@/components/OInput.vue'  // Missing sharedComponents
</script>
```

### Styles Not Applied

1. Ensure SCSS is imported in your main file
2. Check that CSS variables are defined
3. Verify scoped styles aren't blocking component styles

### Props Not Working

Check the component's API Reference for correct prop names and types:
```vue
<!-- ✅ Correct -->
<OInput :disabled="true" />

<!-- ❌ Wrong -->
<OInput disabled="true" />  <!-- Should be boolean, not string -->
```

---

## Next Steps

- Explore all [Components](/components/)
- Learn about [Composables](/setup/composables-guide)
- Check [Project Structure](/setup/project-structure) for organization tips

