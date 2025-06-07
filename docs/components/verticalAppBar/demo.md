# OVerticalAppBar Component Demo

This page demonstrates the OVerticalAppBar component with various configurations and examples.

<script setup>
import { ref } from "vue";

// Demo control
const showDemo = ref(false);
const activeDemo = ref('basic');

const toggleDemo = (demoName) => {
  if (demoName == "hover" || demoName == "click") {
    showDemo.value = false;
    activeDemo.value = demoName;
  } else if (activeDemo.value === demoName && showDemo.value) {
    showDemo.value = false;
  } else {
    activeDemo.value = demoName;
    showDemo.value = true;
  }
};

const hideDemo = () => {
  showDemo.value = false;
};

// Navigation items for demos
const navigationItems = ref([
  {
    label: "Dashboard",
    value: "dashboard",
    icon: "https://cdn-icons-png.flaticon.com/512/1946/1946488.png"
  },
  {
    label: "Settings",
    value: "settings",
    icon: "https://cdn-icons-png.flaticon.com/512/2099/2099058.png",
    children: [
      {
        label: "Profile",
        value: "profile",
        icon: "https://cdn-icons-png.flaticon.com/512/1077/1077114.png"
      },
      {
        label: "Security",
        value: "security",
        icon: "https://cdn-icons-png.flaticon.com/512/2092/2092663.png"
      }
    ]
  },
  {
    label: "Analytics",
    value: "analytics",
    icon: "https://cdn-icons-png.flaticon.com/512/1925/1925081.png"
  }
]);

const activeItem = ref("dashboard");
const isAppBarVisible = ref(true);

const handleItemClick = (item) => {
  activeItem.value = item.value;
};

const handleLogoClick = () => {
  console.log("Logo clicked");
};

const handleCloseClick = () => {
  isAppBarVisible.value = false;
};

const showAppBar = () => {
  isAppBarVisible.value = true;
};
</script>

## Basic VerticalAppBar

A simple vertical app bar with default configuration.

### Code Example

```vue
<template>
  <OVerticalAppBar
    title="My Application"
    :items="navigationItems"
    @logo-click="handleLogoClick"
    @close-click="handleCloseClick"
  />
</template>

<script setup>
import { ref } from "vue";

const navigationItems = ref([
  {
    label: "Dashboard",
    value: "dashboard",
    icon: "dashboard-icon.svg",
  },
  {
    label: "Settings",
    value: "settings",
    icon: "settings-icon.svg",
    children: [
      {
        label: "Profile",
        value: "profile",
        icon: "profile-icon.svg",
      },
      {
        label: "Security",
        value: "security",
        icon: "security-icon.svg",
      },
    ],
  },
]);

const handleLogoClick = () => {
  console.log("Logo clicked");
};

const handleCloseClick = () => {
  console.log("Close clicked");
};
</script>
```

### Demo

<button class="demo-btn" @click="toggleDemo('basic')">Show Basic Example</button>

<div v-if="showDemo && activeDemo === 'basic'" class="demo-container">
  <div>
    <button v-if="!isAppBarVisible" @click="showAppBar" class="show-btn">
      Show App Bar
    </button>
    <OVerticalAppBar
      v-if="isAppBarVisible"
      title="My Application"
      :items="navigationItems"
      @logo-click="handleLogoClick"
      @close-click="handleCloseClick"
    >
      <template #right-content>
        <button class="hide-btn" @click="hideDemo">Hide</button>
      </template>
    </OVerticalAppBar>
  </div>
</div>

## Custom Styling

App bar with custom colors and styling.

### Code Example

```vue
<template>
  <OVerticalAppBar
    v-model="showDemo"
    title="Custom Styled App Bar"
    :items="navigationItems"
    :backgroundColor="'#2c3e50'"
    :titleColor="'#ffffff'"
    :width="'25rem'"
    :elevation="true"
  >
    <template #closeBtn>
      <button class="hide-btn" @click="hideDemo">Hide</button>
    </template>
  </OVerticalAppBar>
</template>
```

### Demo

<button class="demo-btn" @click="toggleDemo('custom')">Show Custom Styling Example</button>

<div v-if="showDemo && activeDemo === 'custom'" class="demo-container">
  <OVerticalAppBar
    v-model="showDemo"
    title="Custom Styled App Bar"
    :items="navigationItems"
    :backgroundColor="'#2c3e50'"
    :titleColor="'#ffffff'"
    :width="'25rem'"
    :elevation="true"
  >
    <template #closeBtn>
      <button class="hide-btn" @click="hideDemo">Hide</button>
    </template>
  </OVerticalAppBar>
</div>

## With Custom Logo

App bar with a custom logo and title.

### Code Example

```vue
<template>
  <OVerticalAppBar
    v-model="showDemo"
    :logo="'https://cdn-icons-png.flaticon.com/512/1785/1785213.png'"
    title="Custom Logo App Bar"
    :roundedLogo="true"
    :logoSize="'3rem'"
  >
    <template #closeBtn>
      <button class="hide-btn" @click="hideDemo">Hide</button>
    </template>
  </OVerticalAppBar>
</template>

<script setup>
const customLogo = "https://cdn-icons-png.flaticon.com/512/1785/1785213.png";
</script>
```

### Demo

<button class="demo-btn" @click="toggleDemo('logo')">Show Logo Example</button>

<div v-if="showDemo && activeDemo === 'logo'" class="demo-container">
  <OVerticalAppBar
    v-model="showDemo"
    :logo="'https://cdn-icons-png.flaticon.com/512/1785/1785213.png'"
    title="Custom Logo App Bar"
    :roundedLogo="true"
    :logoSize="'3rem'"
  >
    <template #closeBtn>
      <button class="hide-btn" @click="hideDemo">Hide</button>
    </template>
  </OVerticalAppBar>
</div>

## Position Examples

App bar with different positioning options.

### Code Example

```vue
<template>
  <div class="position-demo">
    <h3>Left Position (Default)</h3>
    <OVerticalAppBar
      v-model="showDemo"
      title="Left Position"
      :items="navigationItems"
      position="left"
    >
      <template #right-content>
        <button class="hide-btn" @click="hideDemo">Hide</button>
      </template>
    </OVerticalAppBar>

    <h3>Right Position</h3>
  <OVerticalAppBar
    v-model="showDemo"
    title="Right Position"
    :items="navigationItems"
    position="right"
  >
    <template #right-content>
      <button class="hide-btn" @click="hideDemo">Hide</button>
    </template>
  </div>
</template>
```

### Demo

<button class="demo-btn" @click="toggleDemo('left')">Show Left Position</button>
<button class="demo-btn" @click="toggleDemo('right')">Show Right Position</button>

<div v-if="showDemo && activeDemo === 'left'" class="demo-container">
  <OVerticalAppBar
    v-model="showDemo"
    title="Left Position"
    :items="navigationItems"
    position="left"
  >
    <template #right-content>
      <button class="hide-btn" @click="hideDemo">Hide</button>
    </template>
  </OVerticalAppBar>
</div>

<div v-if="showDemo && activeDemo === 'right'" class="demo-container">
  <OVerticalAppBar
    v-model="showDemo"
    title="Right Position"
    :items="navigationItems"
    position="right"
  >
    <template #right-content>
      <button class="hide-btn" @click="hideDemo">Hide</button>
    </template>
  </OVerticalAppBar>
</div>

## Expandable Behavior

App bar with different expandable behaviors.

### Code Example

```vue
<template>
  <div class="expand-demo">
    <h3>Expand on Hover</h3>
    <OVerticalAppBar
      v-model="showDemo"
      title="Hover Expand"
      :items="navigationItems"
      :expandOnHover="true"
      :persistIconsOnHide="true"
    >
      <template #right-content>
        <button class="hide-btn" @click="hideDemo">Hide</button>
      </template>
    </OVerticalAppBar>

    <h3>Expand on Click</h3>
    <OVerticalAppBar
      v-model="showDemo"
      title="Click Expand"
      :items="navigationItems"
      :expandOnClick="true"
      :persistIconsOnHide="true"
    >
      <template #right-content>
        <button class="hide-btn" @click="hideDemo">Hide</button>
      </template>
    </OVerticalAppBar>
  </div>
</template>
```

### Demo

<button class="demo-btn" @click="toggleDemo('hover')">Show Hover Expand</button>
<button class="demo-btn" @click="toggleDemo('click')">Show Click Expand</button>

<div v-if="activeDemo === 'hover'" class="demo-container">
  <OVerticalAppBar
    v-model="showDemo"
    title="Hover Expand"
    :items="navigationItems"
    :expandOnHover="true"
    :persistIconsOnHide="true"
  >
    <template #right-content>
      <button class="hide-btn" @click="hideDemo">Hide</button>
    </template>
  </OVerticalAppBar>
</div>

<div v-if="activeDemo === 'click'" class="demo-container">
  <OVerticalAppBar
    v-model="showDemo"
    title="Click Expand"
    :items="navigationItems"
    :expandOnClick="true"
    :persistIconsOnHide="true"
  >
    <template #right-content>
      <button class="hide-btn" @click="hideDemo">Hide</button>
    </template>
  </OVerticalAppBar>
</div>

## Custom Navigation Items

App bar with custom navigation items and styling.

### Code Example

```vue
<template>
  <OVerticalAppBar
    v-model="showDemo"
    title="Custom Navigation"
    :items="navigationItems"
    :multiExpand="true"
    :showChevron="true"
  >
    <template #content>
      <div class="custom-navigation">
        <div
          v-for="item in navigationItems"
          :key="item.value"
          class="nav-item"
          :class="{ active: item.value === activeItem }"
          @click="handleItemClick(item)"
        >
          <img :src="item.icon" :alt="item.label" class="nav-icon" />
          <span class="nav-label">{{ item.label }}</span>
        </div>
      </div>
    </template>
  </OVerticalAppBar>
</template>

<style>
.custom-navigation {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  padding: 0.5rem;
}

.nav-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem;
  border-radius: 0.25rem;
  cursor: pointer;
  transition: all 0.2s ease;
}

.nav-item:hover {
  background-color: rgba(0, 0, 0, 0.05);
}

.nav-item.active {
  background-color: rgba(0, 0, 0, 0.1);
}

.nav-icon {
  width: 1.5rem;
  height: 1.5rem;
}

.nav-label {
  font-size: 0.875rem;
}
</style>
```

### Demo

<button class="demo-btn" @click="toggleDemo('custom-nav')">Show Custom Navigation</button>

<div v-if="showDemo && activeDemo === 'custom-nav'" class="demo-container">
  <OVerticalAppBar
    v-model="showDemo"
    title="Custom Navigation"
    :items="navigationItems"
    :multiExpand="true"
    :showChevron="true"
  >
    <template #content>
      <div class="custom-navigation">
        <div
          v-for="item in navigationItems"
          :key="item.value"
          class="nav-item"
          :class="{ active: item.value === activeItem }"
          @click="handleItemClick(item)"
        >
          <img :src="item.icon" :alt="item.label" class="nav-icon" />
          <span class="nav-label">{{ item.label }}</span>
        </div>
      </div>
    </template>
    <template #right-content>
      <button class="hide-btn" @click="hideDemo">Hide</button>
    </template>
  </OVerticalAppBar>
</div>

<style>
.demo-btn {
  padding: 0.5rem 1rem;
  background: #4a90e2;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.3s ease;
  margin-bottom: 1rem;
  margin-right: 0.5rem;
}

.demo-btn:hover {
  background: #357abd;
}

.hide-btn {
  padding: 0.25rem 0.5rem;
  background: rgba(255, 255, 255, 0.2);
  color: inherit;
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.hide-btn:hover {
  background: rgba(255, 255, 255, 0.3);
}

.demo-container {
  border: 1px solid #ddd;
  border-radius: 8px;
  overflow: hidden;
  margin-bottom: 2rem;
  min-height: 400px;
  position: relative;
}

.show-btn {
  padding: 0.5rem 1rem;
  background: #4a90e2;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.3s ease;
  margin: 1rem;
}

.show-btn:hover {
  background: #357abd;
}

.custom-navigation {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  padding: 0.5rem;
}

.nav-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem;
  border-radius: 0.25rem;
  cursor: pointer;
  transition: all 0.2s ease;
}

.nav-item:hover {
  background-color: rgba(0, 0, 0, 0.05);
}

.nav-item.active {
  background-color: rgba(0, 0, 0, 0.1);
}

.nav-icon {
  width: 1.5rem;
  height: 1.5rem;
}

.nav-label {
  font-size: 0.875rem;
}
</style>
