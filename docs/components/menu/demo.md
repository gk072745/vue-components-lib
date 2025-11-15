# Menu Component Demos

<script setup>
import { ref } from 'vue';

const profileItems = [
  { label: 'Profile', icon: '👤' },
  { label: 'Settings', icon: '⚙️' },
  { label: 'Help Center', icon: '❓' },
  { label: 'Logout', icon: '🚪' },
];

const quickFilters = [
  { label: 'Completed' },
  { label: 'In Progress' },
  { label: 'Blocked' },
  { label: 'Archived' },
];

const statusOptions = [
  { label: 'Draft' },
  { label: 'In Review' },
  { label: 'Published' },
];

const menuRef = ref(null);
const anchoredMenuRef = ref(null);
const anchoredPosition = ref({
  x: 'calc(50vw - 120px)',
  y: '160px',
});

const handleSelect = (item) => {
  console.log('Selected:', item.label);
};

const openMenu = () => menuRef.value?.openMenu();
const closeMenu = () => menuRef.value?.closeMenu();

const moveAnchor = () => {
  const randomY = 120 + Math.round(Math.random() * 200);
  anchoredPosition.value = {
    x: 'calc(50vw - 140px)',
    y: `${randomY}px`,
  };
  anchoredMenuRef.value?.openMenu();
};
</script>

## Basic Menu (Click Trigger)

```vue
<template>
  <OMenu trigger-type="click" placement="bottom-start" :width="300">
    <template #trigger>
      <button class="menu-trigger">
        Account
        <span aria-hidden="true">▾</span>
      </button>
    </template>
    <template #content>
      <div class="menu-items">
        <button v-for="item in profileItems" :key="item.label" class="menu-item" @click="handleSelect(item)">
          <span class="item-icon">{{ item.icon }}</span>
          {{ item.label }}
        </button>
      </div>
    </template>
  </OMenu>
</template>
```

<OMenu trigger-type="click" placement="bottom-start" :width="300">
  <template #trigger>
    <button class="menu-trigger">
      Account
      <span aria-hidden="true">▾</span>
    </button>
  </template>
  <template #content>
    <div class="menu-items">
      <button v-for="item in profileItems" :key="item.label" class="menu-item" @click="handleSelect(item)">
        <span class="item-icon">{{ item.icon }}</span>
        {{ item.label }}
      </button>
    </div>
  </template>
</OMenu>

## Hover Menu

```vue
<template>
  <OMenu trigger-type="hover" placement="bottom" :offset="[0, 0.25]">
    <template #trigger>
      <button class="menu-trigger hover-trigger">
        Hover for actions
        <span aria-hidden="true">▾</span>
      </button>
    </template>
    <template #content>
      <div class="menu-items">
        <button v-for="item in quickFilters" :key="item.label" class="menu-item" @click="handleSelect(item)">
          {{ item.label }}
        </button>
      </div>
    </template>
  </OMenu>
</template>
```

<OMenu trigger-type="hover" placement="bottom" :offset="[0, 0.25]">
  <template #trigger>
    <button class="menu-trigger hover-trigger">
      Hover for actions
      <span aria-hidden="true">▾</span>
    </button>
  </template>
  <template #content>
    <div class="menu-items">
      <button v-for="item in quickFilters" :key="item.label" class="menu-item" @click="handleSelect(item)">
        {{ item.label }}
      </button>
    </div>
  </template>
</OMenu>

## Custom Width & Offset

```vue
<template>
  <OMenu
    trigger-type="click"
    placement="bottom-start"
    :width="280"
    :match-trigger-width="false"
    :offset="[0, 0.5]"
  >
    <template #trigger>
      <button class="menu-trigger">Advanced filters</button>
    </template>
    <template #content>
      <div class="menu-items wide-menu">
        <p class="menu-heading">Choose a status</p>
        <button v-for="item in statusOptions" :key="item.label" class="menu-item" @click="handleSelect(item)">
          {{ item.label }}
        </button>
      </div>
    </template>
  </OMenu>
</template>
```

<OMenu
  trigger-type="click"
  placement="bottom-start"
  :width="280"
  :match-trigger-width="false"
  :offset="[0, 0.5]"
>
  <template #trigger>
    <button class="menu-trigger">Advanced filters</button>
  </template>
  <template #content>
    <div class="menu-items wide-menu">
      <p class="menu-heading">Choose a status</p>
      <button v-for="item in statusOptions" :key="item.label" class="menu-item" @click="handleSelect(item)">
        {{ item.label }}
      </button>
    </div>
  </template>
</OMenu>

## Anchored Menu (Fixed Coordinates)

```vue
<template>
  <OMenu
    ref="anchoredMenuRef"
    trigger-type="click"
    :fixed-x="anchoredPosition.x"
    :fixed-y="anchoredPosition.y"
    :match-trigger-width="false"
  >
    <template #trigger>
      <button class="menu-trigger" @click="moveAnchor">
        Pin near viewport center
      </button>
    </template>
    <template #content>
      <div class="menu-items">
        <div class="menu-item">This menu ignores the trigger position.</div>
        <div class="menu-item">Use fixedX/fixedY for global hotkeys, fab menus, etc.</div>
      </div>
    </template>
  </OMenu>
</template>
```

<OMenu
  ref="anchoredMenuRef"
  trigger-type="click"
  :fixed-x="anchoredPosition.x"
  :fixed-y="anchoredPosition.y"
  :match-trigger-width="false"
>
  <template #trigger>
    <button class="menu-trigger" @click="moveAnchor">
      Pin near viewport center
    </button>
  </template>
  <template #content>
    <div class="menu-items">
      <div class="menu-item">
        This menu ignores the trigger position.
      </div>
      <div class="menu-item">
        Use `fixedX` / `fixedY` for floating command palettes.
      </div>
    </div>
  </template>
</OMenu>

## Programmatic Control & Custom Panel

```vue
<template>
  <OMenu
    ref="menuRef"
    trigger-type="click"
    placement="bottom-end"
    :menu-content-class="['menu-panel']"
  >
    <template #trigger>
      <button class="menu-trigger">Programmatic menu</button>
    </template>
    <template #content>
      <div class="menu-items">
        <div class="menu-item">Programmatic open/close via exposed methods.</div>
      </div>
    </template>
  </OMenu>

  <div class="menu-actions">
    <button @click="openMenu">Open</button>
    <button @click="closeMenu">Close</button>
  </div>
</template>
```

<OMenu
  ref="menuRef"
  trigger-type="click"
  placement="bottom-end"
  :menu-content-class="['menu-panel']"
>
  <template #trigger>
    <button class="menu-trigger">Programmatic menu</button>
  </template>
  <template #content>
    <div class="menu-items">
      <div class="menu-item">Programmatic open/close via exposed methods.</div>
      <div class="menu-item">Add elevation with `menuContentClass`.</div>
    </div>
  </template>
</OMenu>

<div class="menu-actions">
  <button @click="openMenu">Open</button>
  <button @click="closeMenu">Close</button>
</div>

<style>
.menu-items {
  background: #fff;
}
</style>

<style scoped>
.menu-trigger {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  padding: 0.5rem 0.85rem;
  border-radius: 0.375rem;
  border: 1px solid #d1d5db;
  background: #fff;
  cursor: pointer;
  font-weight: 500;
}

.hover-trigger {
  background: #1f2937;
  color: #fff;
  border-color: #1f2937;
}

.menu-items {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  padding: 0.75rem;
}

.menu-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  border: none;
  background: transparent;
  padding: 0.4rem;
  border-radius: 0.375rem;
  text-align: left;
  cursor: pointer;
}

.menu-item:hover {
  background: #f3f4f6;
}

.item-icon {
  width: 1.25rem;
  text-align: center;
}

.wide-menu {
  gap: 0.5rem;
}

.menu-heading {
  font-size: 0.85rem;
  font-weight: 600;
  text-transform: uppercase;
  color: #6b7280;
  margin: 0;
}

.menu-panel {
  box-shadow:
    0 15px 35px rgba(15, 23, 42, 0.15),
    0 5px 15px rgba(15, 23, 42, 0.08);
}

.menu-actions {
  display: flex;
  gap: 0.5rem;
  margin-top: 1rem;
}

.menu-actions button {
  padding: 0.45rem 0.9rem;
  border-radius: 0.375rem;
  border: 1px solid #d1d5db;
  background: #fff;
  cursor: pointer;
}
</style>
