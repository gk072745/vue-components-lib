# Menu Component Demos

<script setup>
import { ref } from 'vue';

// Common data for all demos
const isOpen1 = ref(false);
const isOpen2 = ref(false);
const isOpen3 = ref(false);
const isOpen4 = ref(false);
const isOpen5 = ref(false);
const isOpen6 = ref(false);
const isOpen7 = ref(false);
const isOpen8 = ref(false);
const isOpen9 = ref(false);
const isOpen10 = ref(false);

// Menu items for different demos
const basicMenuItems = [
  { text: 'Profile', icon: '👤' },
  { text: 'Settings', icon: '⚙️' },
  { text: 'Help', icon: '❓' },
  { text: 'Logout', icon: '🚪' }
];

const colorMenuItems = [
  { text: 'Red', color: '#ef4444' },
  { text: 'Blue', color: '#3b82f6' },
  { text: 'Green', color: '#10b981' },
  { text: 'Yellow', color: '#f59e0b' },
  { text: 'Purple', color: '#8b5cf6' }
];

const sizeMenuItems = [
  { text: 'Small', size: 'sm' },
  { text: 'Medium', size: 'md' },
  { text: 'Large', size: 'lg' },
  { text: 'Extra Large', size: 'xl' }
];

// Methods
const handleMenuOpen = (menuNumber) => {
  console.log(`Menu ${menuNumber} opened`);
};

const handleMenuClose = (menuNumber) => {
  console.log(`Menu ${menuNumber} closed`);
};

const handleItemClick = (item) => {
  console.log('Selected:', item);
};
</script>

## Basic Menu

Simple menu with click trigger and default placement.

### Code Example

```vue
<template>
  <OMenu
    v-model:is-open="isOpen1"
    trigger-type="click"
    placement="bottom"
    @open="handleMenuOpen(1)"
    @close="handleMenuClose(1)"
  >
    <template #trigger>
      <button class="menu-trigger">
        Click me
        <span class="arrow">▼</span>
      </button>
    </template>
    <template #content>
      <div class="menu-items">
        <div 
          v-for="item in basicMenuItems" 
          :key="item.text"
          class="menu-item"
          @click="handleItemClick(item)"
        >
          <span class="item-icon">{{ item.icon }}</span>
          {{ item.text }}
        </div>
      </div>
    </template>
  </OMenu>
</template>
```

### Demo

<OMenu
  v-model:is-open="isOpen1"
  trigger-type="click"
  placement="bottom"
  @open="handleMenuOpen(1)"
  @close="handleMenuClose(1)"
>
  <template #trigger>
    <button class="menu-trigger">
      Click me
      <span class="arrow">▼</span>
    </button>
  </template>
  <template #content>
    <div class="menu-items">
      <div 
        v-for="item in basicMenuItems" 
        :key="item.text"
        class="menu-item"
        @click="handleItemClick(item)"
      >
        <span class="item-icon">{{ item.icon }}</span>
        {{ item.text }}
      </div>
    </div>
  </template>
</OMenu>

## Hover Menu

Menu that opens on hover with a small delay to prevent accidental closing.

### Code Example

```vue
<template>
  <OMenu
    v-model:is-open="isOpen2"
    trigger-type="hover"
    placement="bottom-start"
    @open="handleMenuOpen(2)"
    @close="handleMenuClose(2)"
  >
    <template #trigger>
      <button class="menu-trigger hover-trigger">
        Hover me
        <span class="arrow">▼</span>
      </button>
    </template>
    <template #content>
      <div class="menu-items">
        <div 
          v-for="item in basicMenuItems" 
          :key="item.text"
          class="menu-item"
          @click="handleItemClick(item)"
        >
          <span class="item-icon">{{ item.icon }}</span>
          {{ item.text }}
        </div>
      </div>
    </template>
  </OMenu>
</template>
```

### Demo

<OMenu
  v-model:is-open="isOpen2"
  trigger-type="hover"
  placement="bottom-start"
  @open="handleMenuOpen(2)"
  @close="handleMenuClose(2)"
>
  <template #trigger>
    <button class="menu-trigger hover-trigger">
      Hover me
      <span class="arrow">▼</span>
    </button>
  </template>
  <template #content>
    <div class="menu-items">
      <div 
        v-for="item in basicMenuItems" 
        :key="item.text"
        class="menu-item"
        @click="handleItemClick(item)"
      >
        <span class="item-icon">{{ item.icon }}</span>
        {{ item.text }}
      </div>
    </div>
  </template>
</OMenu>

## Different Placements

Menus with various placement options demonstrating collision detection.

### Code Example

```vue
<template>
  <div class="placement-demos">
    <!-- Top placement -->
    <OMenu
      v-model:is-open="isOpen3"
      trigger-type="click"
      placement="top"
      @open="handleMenuOpen(3)"
    >
      <template #trigger>
        <button class="menu-trigger">Top</button>
      </template>
      <template #content>
        <div class="menu-items">
          <div class="menu-item">Top placement</div>
        </div>
      </template>
    </OMenu>

    <!-- Right placement -->
    <OMenu
      v-model:is-open="isOpen4"
      trigger-type="click"
      placement="right"
      @open="handleMenuOpen(4)"
    >
      <template #trigger>
        <button class="menu-trigger">Right</button>
      </template>
      <template #content>
        <div class="menu-items">
          <div class="menu-item">Right placement</div>
        </div>
      </template>
    </OMenu>

    <!-- Left placement -->
    <OMenu
      v-model:is-open="isOpen5"
      trigger-type="click"
      placement="left"
      @open="handleMenuOpen(5)"
    >
      <template #trigger>
        <button class="menu-trigger">Left</button>
      </template>
      <template #content>
        <div class="menu-items">
          <div class="menu-item">Left placement</div>
        </div>
      </template>
    </OMenu>
  </div>
</template>
```

### Demo

<div class="placement-demos">
  <!-- Top placement -->
  <OMenu
    v-model:is-open="isOpen3"
    trigger-type="click"
    placement="top"
    @open="handleMenuOpen(3)"
  >
    <template #trigger>
      <button class="menu-trigger">Top</button>
    </template>
    <template #content>
      <div class="menu-items">
        <div class="menu-item">Top placement</div>
      </div>
    </template>
  </OMenu>

  <!-- Right placement -->
  <OMenu
    v-model:is-open="isOpen4"
    trigger-type="click"
    placement="right"
    @open="handleMenuOpen(4)"
  >
    <template #trigger>
      <button class="menu-trigger">Right</button>
    </template>
    <template #content>
      <div class="menu-items">
        <div class="menu-item">Right placement</div>
      </div>
    </template>
  </OMenu>

  <!-- Left placement -->
  <OMenu
    v-model:is-open="isOpen5"
    trigger-type="click"
    placement="left"
    @open="handleMenuOpen(5)"
  >
    <template #trigger>
      <button class="menu-trigger">Left</button>
    </template>
    <template #content>
      <div class="menu-items">
        <div class="menu-item">Left placement</div>
      </div>
    </template>
  </OMenu>
</div>

## Custom Width

Menu with custom width instead of matching trigger width.

### Code Example

```vue
<template>
  <OMenu
    v-model:is-open="isOpen6"
    trigger-type="click"
    :width="300"
    :match-trigger-width="false"
    @open="handleMenuOpen(6)"
  >
    <template #trigger>
      <button class="menu-trigger">Custom Width</button>
    </template>
    <template #content>
      <div class="menu-items wide-menu">
        <div class="menu-item">This menu has a custom width of 300px</div>
        <div class="menu-item">It doesn't match the trigger width</div>
        <div class="menu-item">Useful for content that needs more space</div>
      </div>
    </template>
  </OMenu>
</template>
```

### Demo

<OMenu
  v-model:is-open="isOpen6"
  trigger-type="click"
  :width="300"
  :match-trigger-width="false"
  @open="handleMenuOpen(6)"
>
  <template #trigger>
    <button class="menu-trigger">Custom Width</button>
  </template>
  <template #content>
    <div class="menu-items wide-menu">
      <div class="menu-item">This menu has a custom width of 300px</div>
      <div class="menu-item">It doesn't match the trigger width</div>
      <div class="menu-item">Useful for content that needs more space</div>
    </div>
  </template>
</OMenu>

## Custom Offset

Menu with custom offset from the trigger element.

### Code Example

```vue
<template>
  <OMenu
    v-model:is-open="isOpen7"
    trigger-type="click"
    :offset="[0, 0.5]"
    @open="handleMenuOpen(7)"
  >
    <template #trigger>
      <button class="menu-trigger">Custom Offset</button>
    </template>
    <template #content>
      <div class="menu-items">
        <div class="menu-item">This menu has a larger offset</div>
        <div class="menu-item">More space between trigger and menu</div>
      </div>
    </template>
  </OMenu>
</template>
```

### Demo

<OMenu
  v-model:is-open="isOpen7"
  trigger-type="click"
  :offset="[0, 0.5]"
  @open="handleMenuOpen(7)"
>
  <template #trigger>
    <button class="menu-trigger">Custom Offset</button>
  </template>
  <template #content>
    <div class="menu-items">
      <div class="menu-item">This menu has a larger offset</div>
      <div class="menu-item">More space between trigger and menu</div>
    </div>
  </template>
</OMenu>

## Color Picker Menu

Menu with custom content for color selection.

### Code Example

```vue
<template>
  <OMenu
    v-model:is-open="isOpen8"
    trigger-type="click"
    placement="bottom-start"
    :width="200"
    :match-trigger-width="false"
    @open="handleMenuOpen(8)"
  >
    <template #trigger>
      <button class="menu-trigger color-trigger">
        <span class="color-preview"></span>
        Choose Color
      </button>
    </template>
    <template #content>
      <div class="menu-items">
        <div 
          v-for="item in colorMenuItems" 
          :key="item.text"
          class="menu-item color-item"
          @click="handleItemClick(item)"
        >
          <span 
            class="color-dot"
            :style="{ backgroundColor: item.color }"
          ></span>
          {{ item.text }}
        </div>
      </div>
    </template>
  </OMenu>
</template>
```

### Demo

<OMenu
  v-model:is-open="isOpen8"
  trigger-type="click"
  placement="bottom-start"
  :width="200"
  :match-trigger-width="false"
  @open="handleMenuOpen(8)"
>
  <template #trigger>
    <button class="menu-trigger color-trigger">
      <span class="color-preview"></span>
      Choose Color
    </button>
  </template>
  <template #content>
    <div class="menu-items">
      <div 
        v-for="item in colorMenuItems" 
        :key="item.text"
        class="menu-item color-item"
        @click="handleItemClick(item)"
      >
        <span 
          class="color-dot"
          :style="{ backgroundColor: item.color }"
        ></span>
        {{ item.text }}
      </div>
    </div>
  </template>
</OMenu>

## Size Selector Menu

Menu with size options and custom styling.

### Code Example

```vue
<template>
  <OMenu
    v-model:is-open="isOpen9"
    trigger-type="click"
    placement="bottom-end"
    @open="handleMenuOpen(9)"
  >
    <template #trigger>
      <button class="menu-trigger size-trigger">
        Size: Medium
        <span class="arrow">▼</span>
      </button>
    </template>
    <template #content>
      <div class="menu-items">
        <div 
          v-for="item in sizeMenuItems" 
          :key="item.text"
          class="menu-item size-item"
          :class="{ 'selected': item.size === 'md' }"
          @click="handleItemClick(item)"
        >
          <span class="size-label">{{ item.text }}</span>
          <span class="size-badge">{{ item.size.toUpperCase() }}</span>
        </div>
      </div>
    </template>
  </OMenu>
</template>
```

### Demo

<OMenu
  v-model:is-open="isOpen9"
  trigger-type="click"
  placement="bottom-end"
  @open="handleMenuOpen(9)"
>
  <template #trigger>
    <button class="menu-trigger size-trigger">
      Size: Medium
      <span class="arrow">▼</span>
    </button>
  </template>
  <template #content>
    <div class="menu-items">
      <div 
        v-for="item in sizeMenuItems" 
        :key="item.text"
        class="menu-item size-item"
        :class="{ 'selected': item.size === 'md' }"
        @click="handleItemClick(item)"
      >
        <span class="size-label">{{ item.text }}</span>
        <span class="size-badge">{{ item.size.toUpperCase() }}</span>
      </div>
    </div>
  </template>
</OMenu>

## Disabled Menu

Menu with disabled state and custom styling.

### Code Example

```vue
<template>
  <OMenu
    v-model:is-open="isOpen10"
    trigger-type="click"
    placement="bottom"
    @open="handleMenuOpen(10)"
  >
    <template #trigger>
      <button class="menu-trigger disabled-trigger" disabled>
        Disabled Menu
        <span class="arrow">▼</span>
      </button>
    </template>
    <template #content>
      <div class="menu-items disabled-menu">
        <div class="menu-item disabled-item">
          This menu is disabled
        </div>
        <div class="menu-item disabled-item">
          No interactions allowed
        </div>
      </div>
    </template>
  </OMenu>
</template>
```

### Demo

<OMenu
  v-model:is-open="isOpen10"
  trigger-type="click"
  placement="bottom"
  @open="handleMenuOpen(10)"
>
  <template #trigger>
    <button class="menu-trigger disabled-trigger" disabled>
      Disabled Menu
      <span class="arrow">▼</span>
    </button>
  </template>
  <template #content>
    <div class="menu-items disabled-menu">
      <div class="menu-item disabled-item">
        This menu is disabled
      </div>
      <div class="menu-item disabled-item">
        No interactions allowed
      </div>
    </div>
  </template>
</OMenu>

<style scoped>
.menu-trigger {
  padding: 0.5rem 1rem;
  background: #3b82f6;
  color: white;
  border: none;
  border-radius: 0.25rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.875rem;
  transition: background-color 0.2s;
}

.menu-trigger:hover {
  background: #2563eb;
}

.menu-trigger:disabled {
  background: #9ca3af;
  cursor: not-allowed;
}

.arrow {
  font-size: 0.75rem;
  transition: transform 0.2s;
}

.hover-trigger:hover .arrow {
  transform: rotate(180deg);
}

.menu-items {
  padding: 0.5rem 0;
}

.menu-item {
  padding: 0.5rem 1rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  transition: background-color 0.2s;
}

.menu-item:hover {
  background: #f3f4f6;
}

.menu-item:disabled {
  cursor: not-allowed;
  opacity: 0.5;
}

.item-icon {
  font-size: 1rem;
}

.placement-demos {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
  margin: 1rem 0;
}

.color-trigger {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.color-preview {
  width: 1rem;
  height: 1rem;
  background: #3b82f6;
  border-radius: 50%;
  border: 2px solid white;
  box-shadow: 0 0 0 1px #d1d5db;
}

.color-item {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.color-dot {
  width: 1rem;
  height: 1rem;
  border-radius: 50%;
  border: 2px solid white;
  box-shadow: 0 0 0 1px #d1d5db;
}

.size-trigger {
  min-width: 120px;
}

.size-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.size-item.selected {
  background: #eff6ff;
  color: #1d4ed8;
}

.size-badge {
  background: #e5e7eb;
  color: #374151;
  padding: 0.125rem 0.375rem;
  border-radius: 0.25rem;
  font-size: 0.75rem;
  font-weight: 500;
}

.disabled-trigger {
  background: #9ca3af !important;
  cursor: not-allowed !important;
}

.disabled-menu {
  opacity: 0.6;
}

.disabled-item {
  cursor: not-allowed !important;
  color: #6b7280;
}

.disabled-item:hover {
  background: transparent !important;
}

.wide-menu .menu-item {
  padding: 0.75rem 1rem;
  border-bottom: 1px solid #f3f4f6;
}

.wide-menu .menu-item:last-child {
  border-bottom: none;
}

.mt-2 { margin-top: 0.5rem; }
.text-sm { font-size: 0.875rem; }
.text-gray-600 { color: #4b5563; }
</style>
