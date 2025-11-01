# Menu API Reference

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `triggerType` | String | `'click'` | How the menu is triggered. Options: `'click'`, `'hover'` |
| `offset` | Array | `[0, 0.125]` | Offset from trigger element in rem units. Format: `[x, y]` |
| `placement` | String | `'bottom'` | Menu placement relative to trigger. See placement options below |
| `closeOnOutsideClick` | Boolean | `true` | Close menu when clicking outside |
| `closeOnEsc` | Boolean | `true` | Close menu when pressing Escape key |
| `width` | String/Number | `null` | Custom width for the menu. Can be CSS value or number in pixels |
| `matchTriggerWidth` | Boolean | `true` | Match menu width to trigger element width |

### Placement Options

- `'top'` - Above the trigger, centered
- `'bottom'` - Below the trigger, centered  
- `'left'` - Left of the trigger, centered
- `'right'` - Right of the trigger, centered
- `'top-start'` - Above the trigger, aligned to start
- `'top-end'` - Above the trigger, aligned to end
- `'bottom-start'` - Below the trigger, aligned to start
- `'bottom-end'` - Below the trigger, aligned to end

## Events

| Event | Payload | Description |
|-------|---------|-------------|
| `open` | - | Emitted when menu opens |
| `close` | - | Emitted when menu closes |

## Slots

| Slot | Description |
|------|-------------|
| `trigger` | The element that triggers the menu |
| `content` | The menu content to display |

## Exposed Methods

The component exposes these methods via template refs:

| Method | Description |
|--------|-------------|
| `openMenu()` | Programmatically open the menu |
| `closeMenu()` | Programmatically close the menu |
| `toggleMenu()` | Toggle the menu open/closed state |

## Exposed Properties

| Property | Type | Description |
|----------|------|-------------|
| `isOpen` | Boolean | Current open/closed state of the menu |
| `actualPlacement` | String | The actual placement after collision detection |

## Features

### Collision Detection
The menu automatically detects viewport boundaries and adjusts its position to prevent overflow. If the preferred placement would cause the menu to go outside the viewport, it will automatically flip to the opposite side.

### Hover Support
When `triggerType` is set to `'hover'`, the menu opens on mouse enter and closes on mouse leave with a small delay to prevent accidental closing.

### Responsive Positioning
The menu position updates automatically on window resize and scroll events to maintain proper positioning relative to the trigger element.

### Teleport
Menu content is teleported to the document body for better positioning and to avoid z-index issues with parent containers.

### Example Usage

```vue
<template>
  <OMenu 
    ref="menuRef"
    trigger-type="click"
    placement="bottom-start"
    :width="300"
    :match-trigger-width="false"
    @open="handleOpen"
  >
    <template #trigger>
      <button>Open Menu</button>
    </template>
    <template #content>
      <div class="menu-items">
        <div class="menu-item">Item 1</div>
        <div class="menu-item">Item 2</div>
        <div class="menu-item">Item 3</div>
      </div>
    </template>
  </OMenu>
</template>

<script setup>
import { ref } from 'vue'

const menuRef = ref(null)

// Programmatic control
const openMenu = () => {
  menuRef.value.openMenu()
}

const handleOpen = () => {
  console.log('Menu opened')
}
</script>