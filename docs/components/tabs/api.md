# Tabs API Reference

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `tabItems` | Array | `[]` | Array of tab items to display |
| `selected` | Array/String | `null` | Currently selected tab(s) |
| `multiple` | Boolean | `false` | Allow selection of multiple tabs |
| `isLabeli18String` | Boolean | `true` | Whether tab labels are i18n translation keys |

### Tab Item Object Structure

Each item in the `tabItems` array should have this structure:

```js
{
  value: 'tab1', // Unique identifier for the tab
  name: 'Tab 1', // Display name or i18n key
  icon: '<svg>...</svg>' // Optional: SVG icon as string
}
```

## Events

| Event | Payload | Description |
|-------|---------|-------------|
| `item:clicked` | Tab Item | Emitted when a tab is clicked |

## Slots

| Slot | Props | Description |
|------|-------|-------------|
| `tab-icon` | `{ item }` | Custom content for each tab |

## Methods

The component doesn't expose any methods via template refs.

### Example Usage

#### Basic Usage

```vue
<template>
  <OTabs
    :tabItems="tabs"
    :selected="selectedTab"
    @item:clicked="handleTabClick"
  />
  
  <div class="tab-content">
    <component :is="currentTabComponent" />
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { OTabs } from 'your-component-library'
import Tab1Content from './Tab1Content.vue'
import Tab2Content from './Tab2Content.vue'
import Tab3Content from './Tab3Content.vue'

const tabs = [
  { value: 'tab1', name: 'Tab 1' },
  { value: 'tab2', name: 'Tab 2' },
  { value: 'tab3', name: 'Tab 3' }
]

const selectedTab = ref('tab1')

const handleTabClick = (tab) => {
  selectedTab.value = tab.value
}

const currentTabComponent = computed(() => {
  switch (selectedTab.value) {
    case 'tab1': return Tab1Content
    case 'tab2': return Tab2Content
    case 'tab3': return Tab3Content
    default: return null
  }
})
</script>
```

#### With Icons

```vue
<template>
  <OTabs
    :tabItems="tabs"
    :selected="selectedTab"
    :isLabeli18String="false"
    @item:clicked="handleTabClick"
  />
</template>

<script setup>
import { ref } from 'vue'
import { OTabs } from 'your-component-library'

const tabs = [
  { 
    value: 'home', 
    name: 'Home',
    icon: '<svg viewBox="0 0 24 24"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/></svg>'
  },
  { 
    value: 'favorites', 
    name: 'Favorites',
    icon: '<svg viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>'
  },
  { 
    value: 'profile', 
    name: 'Profile',
    icon: '<svg viewBox="0 0 24 24"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>'
  }
]

const selectedTab = ref('home')

const handleTabClick = (tab) => {
  selectedTab.value = tab.value
}
</script>
```

#### Multiple Selection Mode

```vue
<template>
  <OTabs
    :tabItems="filterOptions"
    :selected="selectedFilters"
    :multiple="true"
    @item:clicked="toggleFilter"
  />
  
  <div>
    Selected filters: {{ selectedFilters.join(', ') }}
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { OTabs } from 'your-component-library'

const filterOptions = [
  { value: 'new', name: 'New' },
  { value: 'sale', name: 'On Sale' },
  { value: 'popular', name: 'Popular' },
  { value: 'trending', name: 'Trending' }
]

const selectedFilters = ref(['new'])

const toggleFilter = (filter) => {
  const index = selectedFilters.value.indexOf(filter.value)
  if (index === -1) {
    selectedFilters.value.push(filter.value)
  } else {
    selectedFilters.value.splice(index, 1)
  }
}
</script>
```
