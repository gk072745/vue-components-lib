# Loader Component Demo

This page showcases the Loader component in common scenarios using its current API.

## Basic Loader

The default spinner overlay.

```vue
<template>
  <OLoader />
</template>
```

<OLoader />

## Sizes & Stroke Width

Control the overall spinner diameter with `size` and stroke thickness with `width`.

```vue
<template>
  <div class="loader-row">
    <OLoader :size="24" :width="3" />
    <OLoader :size="40" :width="4" />
    <OLoader :size="64" :width="6" />
  </div>
</template>
```

<div class="loader-row">
  <OLoader :size="24" :width="3" />
  <OLoader :size="40" :width="4" />
  <OLoader :size="64" :width="6" />
</div>

## Variants

Use the `variant` prop to switch overlay and spinner colors without custom CSS.

```vue
<template>
  <div class="loader-row">
    <OLoader variant="default" />
    <OLoader variant="success" />
  </div>
</template>
```

<div class="loader-row">
  <OLoader variant="default" />
  <OLoader variant="success" />
</div>

## Custom Image

Provide `src` to replace the spinner with a brand animation or GIF.

```vue
<template>
  <OLoader src="https://i.gifer.com/ZZ5H.gif" :size="64" />
</template>
```

<OLoader src="https://i.gifer.com/ZZ5H.gif" :size="64" />

## Local Loader

Switch `isLocalLoader` to `true` to keep the overlay scoped to a container.

```vue
<template>
  <div class="local-loader">
    <OLoader :isLocalLoader="true" :size="40" />
    <div class="local-loader__content">
      Fetching dashboard data…
    </div>
  </div>
</template>
```

<div class="local-loader">
  <OLoader :isLocalLoader="true" :size="40" />
  <div class="local-loader__content">
    Fetching dashboard data…
  </div>
</div>

## Custom Slot Content

Use the default slot to replace the spinner entirely.

```vue
<template>
  <OLoader>
    <div class="text-loader">
      Loading
      <span class="text-loader__dots">
        <span>.</span><span>.</span><span>.</span>
      </span>
    </div>
  </OLoader>
</template>
```

<OLoader>
  <div class="text-loader">
    Loading
    <span class="text-loader__dots">
      <span>.</span><span>.</span><span>.</span>
    </span>
  </div>
</OLoader>

<style scoped>
.loader-row {
  display: flex;
  align-items: center;
  gap: 1.5rem;
  flex-wrap: wrap;
}

.local-loader {
  position: relative;
  min-height: 180px;
  border: 1px solid #e5e7eb;
  border-radius: 0.5rem;
  overflow: hidden;
}

.local-loader__content {
  padding: 1.5rem;
  text-align: center;
}

.text-loader {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  font-size: 1.25rem;
  font-weight: 600;
}

.text-loader__dots span {
  animation: loader-dots 1.2s infinite;
  display: inline-block;
  margin-left: 0.1rem;
}

.text-loader__dots span:nth-child(2) {
  animation-delay: 0.15s;
}

.text-loader__dots span:nth-child(3) {
  animation-delay: 0.3s;
}

@keyframes loader-dots {
  0%,
  20% {
    opacity: 0;
  }
  40% {
    opacity: 1;
  }
  100% {
    opacity: 0;
  }
}
</style>
