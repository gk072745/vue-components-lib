# Menu API Reference

## Props

| Prop                    | Type    | Default      | Description                                                     |
| ----------------------- | ------- | ------------ | --------------------------------------------------------------- |
| `triggerType`         | String  | `'click'`  | How the menu is triggered. Options:`'click'`, `'hover'`     |
| `offset`              | Array   | `[0, 5]`   | Offset from trigger element in rem units. Format:`[x, y]`     |
| `placement`           | String  | `'bottom'` | Menu placement relative to trigger. See placement options below |
| `closeOnOutsideClick` | Boolean | `true`     | Close menu when clicking outside                                |
| `closeOnEsc`          | Boolean | `true`     | Close menu when pressing Escape key                             |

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

| Event     | Payload | Description              |
| --------- | ------- | ------------------------ |
| `open`  | -       | Emitted when menu opens  |
| `close` | -       | Emitted when menu closes |

## Slots

| Slot        | Description                        |
| ----------- | ---------------------------------- |
| `trigger` | The element that triggers the menu |
| `content` | The menu content to display        |

## Exposed Methods

The component exposes these methods via template refs:

| Method           | Description                       |
| ---------------- | --------------------------------- |
| `openMenu()`   | Programmatically open the menu    |
| `closeMenu()`  | Programmatically close the menu   |
| `toggleMenu()` | Toggle the menu open/closed state |

### Example Usage

```vue
<template>
  <OMenu 
    ref="menuRef"
    trigger-type="click"
    placement="bottom-start"
    @open="handleOpen"
  >
    <template #trigger>
      <button>Open Menu</button>
    </template>
    <template #content>
      <div class="menu-items">
        <!-- Menu items -->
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
</script>
```
