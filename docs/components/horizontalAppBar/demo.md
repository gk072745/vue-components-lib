# HorizontalAppBar Component Demo

This page demonstrates the OHorizontalAppBar component with various configurations and examples.

<script setup>
import { ref } from "vue";

const customLogo = "https://cdn-icons-png.flaticon.com/512/1785/1785213.png";

// Demo control
const showDemo = ref(false);
const activeDemo = ref('basic');

const toggleDemo = (demoName) => {
  if (activeDemo.value === demoName && showDemo.value) {
    showDemo.value = false;
  } else {
    activeDemo.value = demoName;
    showDemo.value = true;
  }
};

const hideDemo = () => {
  showDemo.value = false;
};
</script>

## Basic HorizontalAppBar

A simple app bar with default configuration.

### Code Example

```vue
<template>
  <OHorizontalAppBar title="My Application" :elevation="false" />
</template>
```

### Demo

<button class="demo-btn" @click="toggleDemo('basic')">Show Basic Example</button>

<div v-if="showDemo && activeDemo === 'basic'" class="demo-container">
  <OHorizontalAppBar title="My Application" :elevation="false">
    <template #right-content>
      <button class="hide-btn" @click="hideDemo">Hide</button>
    </template>
  </OHorizontalAppBar>
</div>

## Custom Styling

App bar with custom colors and styling.

### Code Example

```vue
<template>
  <OHorizontalAppBar
    title="Custom Styled App Bar"
    backgroundColor="rgba(40, 10, 81, 0.95)"
    textColor="#ffffff"
    height="5rem"
    :elevation="false"
  />
</template>
```

### Demo

<button class="demo-btn" @click="toggleDemo('custom')">Show Custom Styling Example</button>

<div v-if="showDemo && activeDemo === 'custom'" class="demo-container">
  <OHorizontalAppBar
    title="Custom Styled App Bar"
    backgroundColor="rgba(40, 10, 81, 0.95)"
    textColor="#ffffff"
    height="5rem"
    :elevation="false"
  >
    <template #right-content>
      <button class="hide-btn" @click="hideDemo">Hide</button>
    </template>
  </OHorizontalAppBar>
</div>

## With Custom Logo

App bar with a custom logo and title.

### Code Example

```vue
<template>
  <OHorizontalAppBar
    :logo="customLogo"
    title="Custom Logo App Bar"
    :roundLogo="true"
    :elevation="false"
  />
</template>
```

### Demo

<button class="demo-btn" @click="toggleDemo('logo')">Show Logo Example</button>

<div v-if="showDemo && activeDemo === 'logo'" class="demo-container">
  <OHorizontalAppBar
    :logo="customLogo"
    title="Custom Logo App Bar"
    :roundLogo="true"
    :elevation="false"
  >
    <template #right-content>
      <button class="hide-btn" @click="hideDemo">Hide</button>
    </template>
  </OHorizontalAppBar>
</div>

## Position Examples

App bar with different positioning options.

### Code Example

```vue
<template>
  <div class="position-demo">
    <h3>Fixed Position (Default)</h3>
    <OHorizontalAppBar
      title="Fixed Position"
      position="fixed"
      :elevation="false"
    />

    <h3>Sticky Position</h3>
    <OHorizontalAppBar
      title="Sticky Position"
      position="sticky"
      :elevation="false"
    />

    <h3>Static Position</h3>
    <OHorizontalAppBar
      title="Static Position"
      position="static"
      :elevation="false"
    />
  </div>
</template>
```

### Demo

<button class="demo-btn" @click="toggleDemo('fixed')">Show Fixed Example</button>
<button class="demo-btn" @click="toggleDemo('sticky')">Show Sticky Example</button>
<button class="demo-btn" @click="toggleDemo('static')">Show Static Example</button>

<div v-if="showDemo && activeDemo === 'fixed'" class="demo-container">
  <div class="position-demo">
    <h3>Fixed Position (Default)</h3>
    <OHorizontalAppBar
      title="Fixed Position"
      position="fixed"
      :elevation="false"
    >
      <template #right-content>
        <button class="hide-btn" @click="hideDemo">Hide</button>
      </template>
    </OHorizontalAppBar>
  </div>
</div>

<div v-if="showDemo && activeDemo === 'sticky'" class="demo-container">
  <div class="position-demo">
    <h3>Sticky Position</h3>
    <OHorizontalAppBar
      title="Sticky Position"
      position="sticky"
      :elevation="false"
    >
      <template #right-content>
        <button class="hide-btn" @click="hideDemo">Hide</button>
      </template>
    </OHorizontalAppBar>
  </div>
</div>

<div v-if="showDemo && activeDemo === 'static'" class="demo-container">
  <div class="position-demo">
    <h3>Static Position</h3>
    <OHorizontalAppBar
      title="Static Position"
      position="static"
      :elevation="false"
    >
      <template #right-content>
        <button class="hide-btn" @click="hideDemo">Hide</button>
      </template>
    </OHorizontalAppBar>
  </div>
</div>

## With Custom Content

App bar with custom content in different slots.

### Code Example

```vue
<template>
  <OHorizontalAppBar :elevation="false">
    <template #left-content>
      <button class="custom-btn">Menu</button>
    </template>

    <template #center-content>
      <div class="search-bar">
        <input type="text" placeholder="Search..." />
      </div>
    </template>

    <template #right-content>
      <button class="custom-btn">Profile</button>
      <button class="custom-btn">Settings</button>
    </template>
  </OHorizontalAppBar>
</template>
```

### Demo

<button class="demo-btn" @click="toggleDemo('content')">Show Custom Content Example</button>

<div v-if="showDemo && activeDemo === 'content'" class="demo-container">
  <OHorizontalAppBar :elevation="false">
    <template #left-content>
      <button class="custom-btn">Menu</button>
    </template>

    <template #center-content>
      <div class="search-bar">
        <input type="text" placeholder="Search..." />
      </div>
    </template>

    <template #right-content>
      <button class="custom-btn">Profile</button>
      <button class="custom-btn">Settings</button>
      <button class="hide-btn" @click="hideDemo">Hide</button>
    </template>

  </OHorizontalAppBar>
</div>

## With Elevation

App bar with and without elevation.

### Code Example

```vue
<template>
  <div class="elevation-demo">
    <h3>With Elevation (Default)</h3>
    <OHorizontalAppBar title="With Elevation" :elevation="true" />

    <h3>Without Elevation</h3>
    <OHorizontalAppBar title="Without Elevation" :elevation="false" />
  </div>
</template>
```

### Demo

<button class="demo-btn" @click="toggleDemo('elevation')">Show Elevation Examples</button>

<div v-if="showDemo && activeDemo === 'elevation'" class="demo-container">
  <div class="elevation-demo">
    <h3>With Elevation (Default)</h3>
    <OHorizontalAppBar title="With Elevation" :elevation="true">
      <template #right-content>
        <button class="hide-btn" @click="hideDemo">Hide</button>
      </template>
    </OHorizontalAppBar>
  </div>
</div>

## Custom Z-Index

App bar with custom z-index for layering.

### Code Example

```vue
<template>
  <OHorizontalAppBar title="Custom Z-Index" :zIndex="2000" :elevation="false" />
</template>
```

### Demo

<button class="demo-btn" @click="toggleDemo('zindex')">Show Z-Index Example</button>

<div v-if="showDemo && activeDemo === 'zindex'" class="demo-container">
  <OHorizontalAppBar title="Custom Z-Index" :zIndex="2000" :elevation="false">
    <template #right-content>
      <button class="hide-btn" @click="hideDemo">Hide</button>
    </template>
  </OHorizontalAppBar>
</div>

<style>
.demo-btn {
  padding: 0.5rem 1rem;
  background: #6a9ce2; /* Lighter background color */
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.3s ease;
  margin-bottom: 1rem;
  margin-right: 0.5rem; /* Add spacing between buttons */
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
}

.position-demo,
.elevation-demo {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.position-demo h3,
.elevation-demo h3 {
  margin-bottom: 1rem;
  padding: 0 1rem;
}

.custom-btn {
  padding: 0.5rem 1rem;
  background: #4a90e2;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.custom-btn:hover {
  background: #357abd;
}

.search-bar input {
  padding: 0.5rem;
  border: 1px solid #ddd;
  border-radius: 4px;
  width: 200px;
}
</style>
