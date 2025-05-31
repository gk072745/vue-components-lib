# Loader Component Demo

This page demonstrates the Loader component with various configurations and examples.

## Basic Loader

A simple loader with default settings.

```vue
<template>
  <OLoader />
</template>

<script setup>
import { OLoader } from "your-component-library";
</script>
```

<OLoader />

## Different Sizes

Loaders in different sizes.

```vue
<template>
  <div class="size-demo">
    <OLoader :size="24" />
    <OLoader :size="40" />
    <OLoader :size="60" />
    <OLoader :size="80" />
  </div>
</template>

<script setup>
import { OLoader } from "your-component-library";
</script>

<style>
.size-demo {
  display: flex;
  align-items: center;
  gap: 24px;
}
</style>
```

<div class="size-demo">
  <OLoader :size="24" />
  <OLoader :size="40" />
  <OLoader :size="60" />
  <OLoader :size="80" />
</div>

## Custom Colors

Loaders with custom colors for background, fill, and track.

```vue
<template>
  <div class="color-demo">
    <OLoader
      fillColor="#4a90e2"
      emptyColor="#e8f0fe"
      bgColor="rgba(255, 255, 255, 0.9)"
    />

    <OLoader
      fillColor="#e24a4a"
      emptyColor="#fde8e8"
      bgColor="rgba(255, 255, 255, 0.9)"
    />

    <OLoader
      fillColor="#4ae24a"
      emptyColor="#e8fde8"
      bgColor="rgba(255, 255, 255, 0.9)"
    />
  </div>
</template>

<script setup>
import { OLoader } from "your-component-library";
</script>

<style>
.color-demo {
  display: flex;
  align-items: center;
  gap: 24px;
}
</style>
```

<div class="color-demo">
  <OLoader
    fillColor="#4a90e2"
    emptyColor="#e8f0fe"
    bgColor="rgba(255, 255, 255, 0.9)"
  />
  
  <OLoader
    fillColor="#e24a4a"
    emptyColor="#fde8e8"
    bgColor="rgba(255, 255, 255, 0.9)"
  />
  
  <OLoader
    fillColor="#4ae24a"
    emptyColor="#e8fde8"
    bgColor="rgba(255, 255, 255, 0.9)"
  />
</div>

## Custom Image Loader

Loader with a custom image instead of the default spinner.

```vue
<template>
  <div class="image-demo">
    <OLoader src="https://i.gifer.com/ZZ5H.gif" :size="48" />
  </div>
</template>

<script setup>
import { OLoader } from "your-component-library";
</script>

<style>
.image-demo {
  display: flex;
  align-items: center;
  gap: 24px;
}
</style>
```

<div class="image-demo">
  <OLoader src="https://i.gifer.com/ZZ5H.gif" :size="48" />
</div>

## Local Loader

Loader positioned relative to its container.

```vue
<template>
  <div class="local-demo">
    <div class="content-wrapper">
      <OLoader :isLocalLoader="true" :size="32" />
      <div class="content">
        <h3>Content Area</h3>
        <p>This is where your content would appear.</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { OLoader } from "your-component-library";
</script>

<style>
.local-demo {
  margin: 24px 0;
}

.content-wrapper {
  position: relative;
  min-height: 200px;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  padding: 24px;
}

.content {
  text-align: center;
}
</style>
```

<div class="local-demo">
  <div class="content-wrapper">
    <OLoader :isLocalLoader="true" :size="32" />
    <div class="content">
      <h3>Content Area</h3>
      <p>This is where your content would appear.</p>
    </div>
  </div>
</div>

## Custom Loader Content

Loader with custom content using the default slot.

```vue
<template>
  <div class="custom-demo">
    <OLoader>
      <div class="custom-loader">
        <span>Loading</span>
        <div class="dots"><span>.</span><span>.</span><span>.</span></div>
      </div>
    </OLoader>
  </div>
</template>

<script setup>
import { OLoader } from "your-component-library";
</script>

<style>
.custom-demo {
  display: flex;
  align-items: center;
  gap: 24px;
}

.custom-loader {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 1.2rem;
  color: #333;
}

.dots span {
  animation: dots 1.5s infinite;
  animation-delay: calc(var(--i) * 0.2s);
}

@keyframes dots {
  0%,
  20% {
    opacity: 0;
  }
  50% {
    opacity: 1;
  }
  80%,
  100% {
    opacity: 0;
  }
}
</style>
```

<div class="custom-demo">
  <OLoader>
    <div class="custom-loader">
      <span>Loading</span>
      <div class="dots">
        <span>.</span><span>.</span><span>.</span>
      </div>
    </div>
  </OLoader>
</div>
