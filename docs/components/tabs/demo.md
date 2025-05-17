# Tabs Component Demo

This page demonstrates the Tabs component with various configurations and examples.

## Basic Tabs

A simple tabs component with default settings.

```vue
<template>
  <div>
    <OTabs
      :tabItems="tabs"
      :selected="selectedTab"
      @item:clicked="handleTabClick"
    />
    
    <div class="tab-content">
      <div v-if="selectedTab === 'tab1'">
        <h3>Tab 1 Content</h3>
        <p>This is the content for Tab 1.</p>
      </div>
      <div v-else-if="selectedTab === 'tab2'">
        <h3>Tab 2 Content</h3>
        <p>This is the content for Tab 2.</p>
      </div>
      <div v-else-if="selectedTab === 'tab3'">
        <h3>Tab 3 Content</h3>
        <p>This is the content for Tab 3.</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const tabs = [
  { value: 'tab1', name: 'Tab 1' },
  { value: 'tab2', name: 'Tab 2' },
  { value: 'tab3', name: 'Tab 3' }
]

const selectedTab = ref('tab1')

const handleTabClick = (tab) => {
  selectedTab.value = tab.value
}
</script>

<style>
.tab-content {
  padding: 16px;
  border: 1px solid #ddd;
  border-top: none;
  border-radius: 0 0 4px 4px;
}
</style>
```

<div class="tabs-demo">
  <OTabs
    :tabItems="[
      { value: 'tab1', name: 'Tab 1' },
      { value: 'tab2', name: 'Tab 2' },
      { value: 'tab3', name: 'Tab 3' }
    ]"
    :selected="'tab1'"
  />
  
  <div class="tab-content">
    <h3>Tab 1 Content</h3>
    <p>This is the content for Tab 1.</p>
  </div>
</div>

<style>
.tabs-demo {
  margin-bottom: 32px;
}

.tab-content {
  padding: 16px;
  border: 1px solid #ddd;
  border-top: none;
  border-radius: 0 0 4px 4px;
}
</style>

## Tabs with Icons

Tabs can include icons alongside or instead of text labels.

```vue
<template>
  <div>
    <OTabs
      :tabItems="tabs"
      :selected="selectedTab"
      :isLabeli18String="false"
      @item:clicked="handleTabClick"
    />
    
    <div class="tab-content">
      <div v-if="selectedTab === 'home'">
        <h3>Home</h3>
        <p>Welcome to the home tab.</p>
      </div>
      <div v-else-if="selectedTab === 'favorites'">
        <h3>Favorites</h3>
        <p>Your favorite items will appear here.</p>
      </div>
      <div v-else-if="selectedTab === 'profile'">
        <h3>Profile</h3>
        <p>Your profile information.</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const tabs = [
  { 
    value: 'home', 
    name: 'Home',
    icon: '<svg viewBox="0 0 24 24" width="16" height="16"><path fill="currentColor" d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/></svg>'
  },
  { 
    value: 'favorites', 
    name: 'Favorites',
    icon: '<svg viewBox="0 0 24 24" width="16" height="16"><path fill="currentColor" d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>'
  },
  { 
    value: 'profile', 
    name: 'Profile',
    icon: '<svg viewBox="0 0 24 24" width="16" height="16"><path fill="currentColor" d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>'
  }
]

const selectedTab = ref('home')

const handleTabClick = (tab) => {
  selectedTab.value = tab.value
}
</script>
```

<div class="tabs-demo">
  <OTabs
    :tabItems="[
      { 
        value: 'home', 
        name: 'Home',
        icon: '<svg viewBox=\"0 0 24 24\" width=\"16\" height=\"16\"><path fill=\"currentColor\" d=\"M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z\"/></svg>'
      },
      { 
        value: 'favorites', 
        name: 'Favorites',
        icon: '<svg viewBox=\"0 0 24 24\" width=\"16\" height=\"16\"><path fill=\"currentColor\" d=\"M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z\"/></svg>'
      },
      { 
        value: 'profile', 
        name: 'Profile',
        icon: '<svg viewBox=\"0 0 24 24\" width=\"16\" height=\"16\"><path fill=\"currentColor\" d=\"M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z\"/></svg>'
      }
    ]"
    :selected="'home'"
    :isLabeli18String="false"
  />
  
  <div class="tab-content">
    <h3>Home</h3>
    <p>Welcome to the home tab.</p>
  </div>
</div>

## Multiple Selection Tabs

Tabs can be configured to allow multiple selections, functioning like a filter.

```vue
<template>
  <div>
    <OTabs
      :tabItems="filterOptions"
      :selected="selectedFilters"
      :multiple="true"
      @item:clicked="toggleFilter"
    />
    
    <div class="tab-content">
      <h3>Selected Filters</h3>
      <p v-if="selectedFilters.length === 0">No filters selected.</p>
      <ul v-else>
        <li v-for="filter in selectedFilters" :key="filter">{{ filter }}</li>
      </ul>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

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

<div class="tabs-demo">
  <OTabs
    :tabItems="[
      { value: 'new', name: 'New' },
      { value: 'sale', name: 'On Sale' },
      { value: 'popular', name: 'Popular' },
      { value: 'trending', name: 'Trending' }
    ]"
    :selected="['new']"
    :multiple="true"
  />
  
  <div class="tab-content">
    <h3>Selected Filters</h3>
    <ul>
      <li>new</li>
    </ul>
  </div>
</div>

## Custom Tab Styling

You can customize the appearance of tabs using the slot system.

```vue
<template>
  <div>
    <OTabs
      :tabItems="tabs"
      :selected="selectedTab"
      :isLabeli18String="false"
      @item:clicked="handleTabClick"
    >
      <template #tab-icon="{ item }">
        <div class="custom-tab" :class="{ active: selectedTab === item.value }">
          <span v-if="item.icon" v-html="item.icon"></span>
          <span class="tab-text">{{ item.name }}</span>
        </div>
      </template>
    </OTabs>
    
    <div class="tab-content">
      <div v-if="selectedTab === 'tab1'">
        <h3>Tab 1 Content</h3>
        <p>This is the content for Tab 1.</p>
      </div>
      <div v-else-if="selectedTab === 'tab2'">
        <h3>Tab 2 Content</h3>
        <p>This is the content for Tab 2.</p>
      </div>
      <div v-else-if="selectedTab === 'tab3'">
        <h3>Tab 3 Content</h3>
        <p>This is the content for Tab 3.</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const tabs = [
  { 
    value: 'tab1', 
    name: 'Tab 1',
    icon: '<svg viewBox="0 0 24 24" width="16" height="16"><path fill="currentColor" d="M3 13h2v-2H3v2zm0 4h2v-2H3v2zm0-8h2V7H3v2zm4 4h14v-2H7v2zm0 4h14v-2H7v2zM7 7v2h14V7H7z"/></svg>'
  },
  { 
    value: 'tab2', 
    name: 'Tab 2',
    icon: '<svg viewBox="0 0 24 24" width="16" height="16"><path fill="currentColor" d="M3 13h2v-2H3v2zm0 4h2v-2H3v2zm0-8h2V7H3v2zm4 4h14v-2H7v2zm0 4h14v-2H7v2zM7 7v2h14V7H7z"/></svg>'
  },
  { 
    value: 'tab3', 
    name: 'Tab 3',
    icon: '<svg viewBox="0 0 24 24" width="16" height="16"><path fill="currentColor" d="M3 13h2v-2H3v2zm0 4h2v-2H3v2zm0-8h2V7H3v2zm4 4h14v-2H7v2zm0 4h14v-2H7v2zM7 7v2h14V7H7z"/></svg>'
  }
]

const selectedTab = ref('tab1')

const handleTabClick = (tab) => {
  selectedTab.value = tab.value
}
</script>

<style>
.custom-tab {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  border-radius: 4px;
  transition: background-color 0.2s;
}

.custom-tab:hover {
  background-color: rgba(0, 0, 0, 0.05);
}

.custom-tab.active {
  background-color: rgba(0, 0, 0, 0.1);
  font-weight: bold;
}

.tab-text {
  font-size: 14px;
}
</style>
```

<div class="tabs-demo">
  <OTabs
    :tabItems="[
      { 
        value: 'tab1', 
        name: 'Tab 1',
        icon: '<svg viewBox=\"0 0 24 24\" width=\"16\" height=\"16\"><path fill=\"currentColor\" d=\"M3 13h2v-2H3v2zm0 4h2v-2H3v2zm0-8h2V7H3v2zm4 4h14v-2H7v2zm0 4h14v-2H7v2zM7 7v2h14V7H7z\"/></svg>'
      },
      { 
        value: 'tab2', 
        name: 'Tab 2',
        icon: '<svg viewBox=\"0 0 24 24\" width=\"16\" height=\"16\"><path fill=\"currentColor\" d=\"M3 13h2v-2H3v2zm0 4h2v-2H3v2zm0-8h2V7H3v2zm4 4h14v-2H7v2zm0 4h14v-2H7v2zM7 7v2h14V7H7z\"/></svg>'
      },
      { 
        value: 'tab3', 
        name: 'Tab 3',
        icon: '<svg viewBox=\"0 0 24 24\" width=\"16\" height=\"16\"><path fill=\"currentColor\" d=\"M3 13h2v-2H3v2zm0 4h2v-2H3v2zm0-8h2V7H3v2zm4 4h14v-2H7v2zm0 4h14v-2H7v2zM7 7v2h14V7H7z\"/></svg>'
      }
    ]"
    :selected="'tab1'"
    :isLabeli18String="false"
  >
    <template #tab-icon="{ item }">
      <div class="custom-tab" :class="{ active: 'tab1' === item.value }">
        <span v-if="item.icon" v-html="item.icon"></span>
        <span class="tab-text">{{ item.name }}</span>
      </div>
    </template>
  </OTabs>
  
  <div class="tab-content">
    <h3>Tab 1 Content</h3>
    <p>This is the content for Tab 1.</p>
  </div>
</div>

<style>
.custom-tab {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  border-radius: 4px;
  transition: background-color 0.2s;
}

.custom-tab:hover {
  background-color: rgba(0, 0, 0, 0.05);
}

.custom-tab.active {
  background-color: rgba(0, 0, 0, 0.1);
  font-weight: bold;
}

.tab-text {
  font-size: 14px;
}
</style>
