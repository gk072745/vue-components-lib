# Tooltip Component Demo

This page demonstrates the Tooltip component with various configurations and examples.

<script setup>
import { ref } from 'vue'

// All reactive variables used in the interactive examples
const showEvents = ref('')
const hideEvents = ref('')
const toggleEvents = ref('')

const handleToggle = (isVisible) => {
  toggleEvents.value++
  console.log('Tooltip toggled:', isVisible)
}  
const handleShow = () => {
  showEvents.value++
}

const handleHide = () => {
  hideEvents.value++
}

</script>

## Basic Tooltip

A simple tooltip with default settings (hover trigger, top position).

<OTooltip content="This is a basic tooltip">
  <button class="demo-button">Hover me</button>
</OTooltip>

```vue
<template>
  <OTooltip content="This is a basic tooltip">
    <button>Hover me</button>
  </OTooltip>
</template>

<script setup>
import { OTooltip } from 'your-component-library'
</script>
```

## Different Positions

Tooltips can be positioned in 8 different ways relative to the trigger element.

### Top Position (Default)

<OTooltip content="Tooltip on top" position="top">
  <button class="demo-button">Top</button>
</OTooltip>

### Bottom Position

<OTooltip content="Tooltip on bottom" position="bottom">
  <button class="demo-button">Bottom</button>
</OTooltip>

### Left Position

<OTooltip content="Tooltip on left" position="left">
  <button class="demo-button">Left</button>
</OTooltip>

### Right Position

<OTooltip content="Tooltip on right" position="right">
  <button class="demo-button">Right</button>
</OTooltip>

### Corner Positions

<OTooltip content="Top-left corner" position="top-left">
  <button class="demo-button">Top-Left</button>
</OTooltip>

<OTooltip content="Top-right corner" position="top-right">
  <button class="demo-button">Top-Right</button>
</OTooltip>

<OTooltip content="Bottom-left corner" position="bottom-left">
  <button class="demo-button">Bottom-Left</button>
</OTooltip>

<OTooltip content="Bottom-right corner" position="bottom-right">
  <button class="demo-button">Bottom-Right</button>
</OTooltip>

```vue
<template>
  <div class="position-examples">
    <OTooltip content="Tooltip on top" position="top">
      <button>Top</button>
    </OTooltip>
    
    <OTooltip content="Tooltip on bottom" position="bottom">
      <button>Bottom</button>
    </OTooltip>
    
    <OTooltip content="Tooltip on left" position="left">
      <button>Left</button>
    </OTooltip>
    
    <OTooltip content="Tooltip on right" position="right">
      <button>Right</button>
    </OTooltip>
  </div>
</template>
```

## Different Triggers

Tooltips can be triggered in different ways.

### Hover Trigger (Default)

<OTooltip content="Hover to see this tooltip" trigger="hover">
  <button class="demo-button">Hover Me</button>
</OTooltip>

### Click Trigger

<OTooltip content="Click to toggle this tooltip" trigger="click">
  <button class="demo-button">Click Me</button>
</OTooltip>

### Focus Trigger

<OTooltip content="Focus to see this tooltip" trigger="focus" position="bottom">
  <input type="text" placeholder="Focus me" class="demo-input" />
</OTooltip>

```vue
<template>
  <!-- Hover trigger -->
  <OTooltip content="Hover to see this tooltip" trigger="hover">
    <button>Hover Me</button>
  </OTooltip>
  
  <!-- Click trigger -->
  <OTooltip content="Click to toggle this tooltip" trigger="click">
    <button>Click Me</button>
  </OTooltip>
  
  <!-- Focus trigger -->
  <OTooltip content="Focus to see this tooltip" trigger="focus">
    <input type="text" placeholder="Focus me" />
  </OTooltip>
</template>
```

## Custom Delays

You can customize the show and hide delays for better user experience.

### Fast Tooltip (No Delay)

<OTooltip content="Appears instantly" :delay="0" :hideDelay="0">
  <button class="demo-button">Fast</button>
</OTooltip>

### Slow Tooltip (Long Delay)

<OTooltip content="Takes time to appear" :delay="1000" :hideDelay="500">
  <button class="demo-button">Slow</button>
</OTooltip>

```vue
<template>
  <!-- Fast tooltip -->
  <OTooltip content="Appears instantly" :delay="0" :hideDelay="0">
    <button>Fast</button>
  </OTooltip>
  
  <!-- Slow tooltip -->
  <OTooltip content="Takes time to appear" :delay="1000" :hideDelay="500">
    <button>Slow</button>
  </OTooltip>
</template>
```

## Theme Variants

Tooltips come with built-in theme variants for different use cases.

### Light Theme

<OTooltip content="Light theme tooltip" customClass="tooltip-light">
  <button class="demo-button">Light</button>
</OTooltip>

### Success Theme

<OTooltip content="Success message" customClass="tooltip-success">
  <button class="demo-button">Success</button>
</OTooltip>

### Error Theme

<OTooltip content="Error message" customClass="tooltip-error">
  <button class="demo-button">Error</button>
</OTooltip>

### Warning Theme

<OTooltip content="Warning message" customClass="tooltip-warning">
  <button class="demo-button">Warning</button>
</OTooltip>

```vue
<template>
  <div class="theme-examples">
    <OTooltip content="Light theme tooltip" customClass="tooltip-light">
      <button>Light</button>
    </OTooltip>
    
    <OTooltip content="Success message" customClass="tooltip-success">
      <button>Success</button>
    </OTooltip>
    
    <OTooltip content="Error message" customClass="tooltip-error">
      <button>Error</button>
    </OTooltip>
    
    <OTooltip content="Warning message" customClass="tooltip-warning">
      <button>Warning</button>
    </OTooltip>
  </div>
</template>
```

## Without Arrow

Tooltips can be displayed without the arrow indicator.

<OTooltip content="No arrow tooltip" :showArrow="false">
  <button class="demo-button">No Arrow</button>
</OTooltip>

```vue
<template>
  <OTooltip content="No arrow tooltip" :showArrow="false">
    <button>No Arrow</button>
  </OTooltip>
</template>
```

## Custom Content

You can use slots to provide custom HTML content instead of plain text.

<OTooltip position="top">
  <button class="demo-button">Custom Content</button>
  <template #tooltip>
    <div class="custom-tooltip">
      <h4>Custom Title</h4>
      <p>This tooltip has custom HTML content with multiple elements.</p>
      <button @click="handleCustomAction" class="custom-action-btn">
        Action Button
      </button>
    </div>
  </template>
</OTooltip>

```vue
<template>
  <OTooltip position="top">
    <button>Custom Content</button>
    <template #tooltip>
      <div class="custom-tooltip">
        <h4>Custom Title</h4>
        <p>This tooltip has custom HTML content with multiple elements.</p>
        <button @click="handleCustomAction" class="custom-action-btn">
          Action Button
        </button>
      </div>
    </template>
  </OTooltip>
</template>

<script setup>
import { OTooltip } from 'your-component-library'

const handleCustomAction = () => {
  console.log('Custom action clicked!')
}
</script>

<style>
.custom-tooltip {
  text-align: center;
}

.custom-tooltip h4 {
  margin: 0 0 8px 0;
  color: white;
}

.custom-tooltip p {
  margin: 0 0 12px 0;
  color: rgba(255, 255, 255, 0.9);
}

.custom-action-btn {
  background: rgba(255, 255, 255, 0.2);
  border: 1px solid rgba(255, 255, 255, 0.3);
  color: white;
  padding: 4px 8px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 12px;
}

.custom-action-btn:hover {
  background: rgba(255, 255, 255, 0.3);
}
</style>
```

## Programmatic Control

You can control tooltips programmatically using refs and exposed methods.

<OTooltip 
  ref="programmaticTooltip"
  content="Programmatically controlled tooltip"
  trigger="click"
>
  <button class="demo-button">Programmatic</button>
</OTooltip>

<div class="control-buttons">
  <button @click="showTooltip" class="control-btn">Show</button>
  <button @click="hideTooltip" class="control-btn">Hide</button>
  <button @click="toggleTooltip" class="control-btn">Toggle</button>
</div>

```vue
<template>
  <OTooltip 
    ref="tooltipRef"
    content="Programmatically controlled tooltip"
    trigger="click"
  >
    <button>Programmatic</button>
  </OTooltip>
  
  <div class="control-buttons">
    <button @click="showTooltip">Show</button>
    <button @click="hideTooltip">Hide</button>
    <button @click="toggleTooltip">Toggle</button>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { OTooltip } from 'your-component-library'

const tooltipRef = ref(null)

const showTooltip = () => {
  tooltipRef.value?.show()
}

const hideTooltip = () => {
  tooltipRef.value?.hide()
}

const toggleTooltip = () => {
  tooltipRef.value?.toggle()
}
</script>
```

## Event Handling

Tooltips emit events that you can listen to for custom behavior.

<OTooltip 
  content="This tooltip emits events"
  @show="handleShow"
  @hide="handleHide"
  @toggle="handleToggle"
>
  <button class="demo-button">Events</button>
</OTooltip>

<div class="event-log">
  <p><strong>Show events:</strong> {{ showEvents }}</p>
  <p><strong>Hide events:</strong> {{ hideEvents }}</p>
  <p><strong>Toggle events:</strong> {{ toggleEvents }}</p>
</div>

```vue
<template>
  <OTooltip 
    content="This tooltip emits events"
    @show="handleShow"
    @hide="handleHide"
    @toggle="handleToggle"
  >
    <button>Events</button>
  </OTooltip>
  
  <div class="event-log">
    <p><strong>Show events:</strong> {{ showEvents }}</p>
    <p><strong>Hide events:</strong> {{ hideEvents }}</p>
    <p><strong>Toggle events:</strong> {{ toggleEvents }}</p>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { OTooltip } from 'your-component-library'

const showEvents = ref(0)
const hideEvents = ref(0)
const toggleEvents = ref(0)

const handleShow = () => {
  showEvents.value++
}

const handleHide = () => {
  hideEvents.value++
}

const handleToggle = (isVisible) => {
  toggleEvents.value++
  console.log('Tooltip toggled:', isVisible)
}
</script>
```

## Form Integration

Tooltips work well with form elements for validation messages and help text.

<div class="form-example">
  <div class="form-group">
    <label>Email Address</label>
    <OTooltip 
      content="Please enter a valid email address"
      trigger="focus"
      position="bottom"
      customClass="tooltip-error"
    >
      <input type="email" placeholder="Enter your email" class="form-input" />
    </OTooltip>
  </div>
  
  <div class="form-group">
    <label>Password</label>
    <OTooltip 
      content="Password must be at least 8 characters long"
      trigger="focus"
      position="bottom"
      customClass="tooltip-warning"
    >
      <input type="password" placeholder="Enter your password" class="form-input" />
    </OTooltip>
  </div>
  
  <div class="form-group">
    <label>Help Icon</label>
    <OTooltip 
      content="This field is optional but recommended"
      position="right"
    >
      <span class="help-icon">?</span>
    </OTooltip>
  </div>
</div>

```vue
<template>
  <div class="form-example">
    <div class="form-group">
      <label>Email Address</label>
      <OTooltip 
        content="Please enter a valid email address"
        trigger="focus"
        position="bottom"
        customClass="tooltip-error"
      >
        <input type="email" placeholder="Enter your email" />
      </OTooltip>
    </div>
    
    <div class="form-group">
      <label>Password</label>
      <OTooltip 
        content="Password must be at least 8 characters long"
        trigger="focus"
        position="bottom"
        customClass="tooltip-warning"
      >
        <input type="password" placeholder="Enter your password" />
      </OTooltip>
    </div>
  </div>
</template>
```

<style>
.demo-button {
  padding: 8px 16px;
  margin: 4px;
  border: 1px solid #ccc;
  border-radius: 4px;
  background: white;
  cursor: pointer;
  font-size: 14px;
}

.demo-button:hover {
  background: #f0f0f0;
}

.demo-input {
  padding: 8px;
  border: 1px solid #ccc;
  border-radius: 4px;
  font-size: 14px;
  width: 200px;
}

.control-buttons {
  margin-top: 10px;
}

.control-btn {
  padding: 4px 8px;
  margin: 0 4px;
  border: 1px solid #ccc;
  border-radius: 4px;
  background: white;
  cursor: pointer;
  font-size: 12px;
}

.event-log {
  margin-top: 10px;
  padding: 10px;
  background: #f5f5f5;
  border-radius: 4px;
  font-size: 12px;
}

.form-example {
  margin-top: 20px;
}

.form-group {
  margin-bottom: 15px;
}

.form-group label {
  display: block;
  margin-bottom: 5px;
  font-weight: 500;
}

.form-input {
  padding: 8px;
  border: 1px solid #ccc;
  border-radius: 4px;
  font-size: 14px;
  width: 250px;
}

.help-icon {
  display: inline-block;
  width: 20px;
  height: 20px;
  line-height: 20px;
  text-align: center;
  background: #007bff;
  color: white;
  border-radius: 50%;
  cursor: pointer;
  font-size: 12px;
  font-weight: bold;
}

.position-examples,
.theme-examples {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  margin: 10px 0;
}
</style>

