# Switch Component Demo

This page demonstrates the Switch component with various configurations and examples.

## Basic Switch Button

A simple switch with a label.

```vue
<template>
  <!-- Using v-model -->
  <OSwitch v-model="isEnabled" label="Enable Feature" />
</template>

<script setup>
import { ref } from "vue";

const isEnabled = ref(false);
</script>
```

<OSwitch v-model="isEnabled" label="Enable Feature" />

## Switch Sizes

Switches in different sizes (xs, sm, md, lg, xl).

```vue
<template>
  <div class="switch-size-demo">
    <OSwitch v-model="isEnabled" label="Extra Small" size="xs" />
    <OSwitch v-model="isEnabled" label="Small" size="sm" />
    <OSwitch v-model="isEnabled" label="Medium" size="md" />
    <OSwitch v-model="isEnabled" label="Large" size="lg" />
    <OSwitch v-model="isEnabled" label="Extra Large" size="xl" />
  </div>
</template>

<script setup>
import { ref } from "vue";

const isEnabled = ref(false);
</script>

<style>
.switch-size-demo {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
</style>
```

<div class="switch-size-demo">
  <OSwitch v-model="isEnabled" label="Extra Small" size="xs" />
  <OSwitch v-model="isEnabled" label="Small" size="sm" />
  <OSwitch v-model="isEnabled" label="Medium" size="md" />
  <OSwitch v-model="isEnabled" label="Large" size="lg" />
  <OSwitch v-model="isEnabled" label="Extra Large" size="xl" />
</div>

<style>
.switch-size-demo {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
</style>

## Custom Colors

Switches with custom colors for both active and inactive states.

```vue
<template>
  <div class="custom-color-demo">
    <OSwitch v-model="isEnabled" label="Default Colors" />

    <OSwitch
      v-model="isEnabled"
      label="Blue Theme"
      bg-color="#e0e0e0"
      active-bg-color="#4a90e2"
      slider-color="#ffffff"
      active-slider-color="#ffffff"
    />

    <OSwitch
      v-model="isEnabled"
      label="Dark Theme"
      bg-color="#e0e0e0"
      active-bg-color="#2c3e50"
      slider-color="#ffffff"
      active-slider-color="#ffffff"
    />

    <OSwitch
      v-model="isEnabled"
      label="Green Theme"
      bg-color="#e0e0e0"
      active-bg-color="#2ecc71"
      slider-color="#ffffff"
      active-slider-color="#ffffff"
    />

    <OSwitch
      v-model="isEnabled"
      label="Purple Theme"
      bg-color="#e0e0e0"
      active-bg-color="#9b59b6"
      slider-color="#ffffff"
      active-slider-color="#ffffff"
    />
  </div>
</template>

<script setup>
import { ref } from "vue";

const isEnabled = ref(false);
</script>

<style>
.custom-color-demo {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
</style>
```

<div class="custom-color-demo">
  <OSwitch v-model="isEnabled" label="Default Colors" />
  
  <OSwitch
    v-model="isEnabled"
    label="Blue Theme"
    bg-color="#e0e0e0"
    active-bg-color="#4a90e2"
    slider-color="#ffffff"
    active-slider-color="#ffffff"
  />
  
  <OSwitch
    v-model="isEnabled"
    label="Dark Theme"
    bg-color="#e0e0e0"
    active-bg-color="#2c3e50"
    slider-color="#ffffff"
    active-slider-color="#ffffff"
  />
  
  <OSwitch
    v-model="isEnabled"
    label="Green Theme"
    bg-color="#e0e0e0"
    active-bg-color="#2ecc71"
    slider-color="#ffffff"
    active-slider-color="#ffffff"
  />
  
  <OSwitch
    v-model="isEnabled"
    label="Purple Theme"
    bg-color="#e0e0e0"
    active-bg-color="#9b59b6"
    slider-color="#ffffff"
    active-slider-color="#ffffff"
  />
</div>

<style>
.custom-color-demo {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
</style>

## Label Positions

Switches with labels on different positions.

```vue
<template>
  <div class="label-position-demo">
    <OSwitch
      v-model="isEnabled"
      label="Right Label (Default)"
      label-position="right"
    />

    <OSwitch v-model="isEnabled" label="Left Label" label-position="left" />
  </div>
</template>

<script setup>
import { ref } from "vue";

const isEnabled = ref(false);
</script>

<style>
.label-position-demo {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
</style>
```

<div class="label-position-demo">
  <OSwitch
    v-model="isEnabled"
    label="Right Label (Default)"
    label-position="right"
  />
  
  <OSwitch v-model="isEnabled" label="Left Label" label-position="left" />
</div>

<style>
.label-position-demo {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
</style>

## Disabled and Readonly States

Switches in disabled and readonly states.

```vue
<template>
  <div class="state-demo">
    <OSwitch v-model="isEnabled" label="Normal Switch" />

    <OSwitch
      v-model="isEnabled"
      label="Disabled Switch (Unchecked)"
      :disabled="true"
    />

    <OSwitch
      label="Disabled Switch (Checked)"
      :disabled="true"
      :value="!isEnabled"
      @change="isEnabled = $event"
    />

    <OSwitch
      v-model="isEnabled"
      label="Readonly Switch (Unchecked)"
      :readonly="true"
    />

    <OSwitch
      label="Readonly Switch (Checked)"
      :readonly="true"
      :value="!isEnabled"
      @change="isEnabled = $event"
    />
  </div>
</template>

<script setup>
import { ref } from "vue";

const isEnabled = ref(false);
</script>

<style>
.state-demo {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
</style>
```

<div class="state-demo">
  <OSwitch v-model="isEnabled" label="Normal Switch" />
  
  <OSwitch
    v-model="isEnabled"
    label="Disabled Switch (Unchecked)"
    :disabled="true"
  />
  
  <OSwitch
    label="Disabled Switch (Checked)"
    :disabled="true"
    :value="!isEnabled"
    @change="isEnabled = $event"
  />
  
  <OSwitch
    v-model="isEnabled"
    label="Readonly Switch (Unchecked)"
    :readonly="true"
  />
  
  <OSwitch
    label="Readonly Switch (Checked)"
    :readonly="true"
    :value="!isEnabled"
    @change="isEnabled = $event"
  />
</div>

<style>
.state-demo {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
</style>

## Custom Label Slots

Switches with custom label content using slots.

```vue
<template>
  <div class="custom-label-demo">
    <OSwitch v-model="isEnabled" labelPosition="left" label="Notifications">
      <template #left-label>
        <div class="custom-label">
          <span class="label-icon">🔔</span>
          <span class="label-text">Notifications</span>
        </div>
      </template>
    </OSwitch>

    <OSwitch v-model="isEnabled" label="Dark Mode">
      <template #right-label>
        <div class="custom-label">
          <span class="label-icon">🌙</span>
          <span class="label-text">Dark Mode</span>
        </div>
      </template>
    </OSwitch>
  </div>
</template>

<script setup>
import { ref } from "vue";

const isEnabled = ref(false);
</script>

<style>
.custom-label-demo {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.custom-label {
  display: flex;
  align-items: center;
  gap: 8px;
}

.label-icon {
  font-size: 1.2em;
}

.label-text {
  font-weight: 500;
}
</style>
```

<div class="custom-label-demo">
  <OSwitch v-model="isEnabled" labelPosition="left" label="Notifications">
    <template #left-label>
      <div class="custom-label">
        <span class="label-icon">🔔</span>
        <span class="label-text">Notifications</span>
      </div>
    </template>
  </OSwitch>

  <OSwitch v-model="isEnabled" label="Dark Mode">
    <template #right-label>
      <div class="custom-label">
        <span class="label-icon">🌙</span>
        <span class="label-text">Dark Mode</span>
      </div>
    </template>
  </OSwitch>
</div>

<style>
.custom-label-demo {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.custom-label {
  display: flex;
  align-items: center;
  gap: 8px;
}

.label-icon {
  font-size: 1.2em;
}

.label-text {
  font-weight: 500;
}
</style>

## Event Handling

Example of handling switch events.

```vue
<template>
  <div class="event-demo">
    <OSwitch
      v-model="isEnabled"
      label="Event Handling"
      @change="handleChange"
    />

    <div class="event-log">Last event: {{ lastEvent }}</div>
  </div>
</template>

<script setup>
import { ref } from "vue";

const isEnabled = ref(false);
const lastEvent = ref("No events yet");

const handleChange = (newValue) => {
  lastEvent.value = `Switch changed to: ${newValue}`;
};
</script>

<style>
.event-demo {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.event-log {
  margin-top: 16px;
  padding: 8px;
  background-color: #f5f5f5;
  border-radius: 4px;
}
</style>
```

<script setup>
import { ref } from "vue";

const isEnabled = ref(false);
const lastEvent = ref("No events yet");

const handleChange = (newValue) => {
  lastEvent.value = `Switch changed to: ${newValue}`;
};
</script>
<div class="event-demo">
  <OSwitch
    v-model="isEnabled"
    label="Event Handling"
    @change="handleChange"
  />
  
  <div class="event-log">Last event: {{ lastEvent }}</div>
</div>

<style>
.event-demo {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.event-log {
  margin-top: 16px;
  padding: 8px;
  background-color: #f5f5f5;
  border-radius: 4px;
}
</style>

## Inset Style

Switches with inset style.

```vue
<template>
  <div class="event-demo">
    <OSwitch
      v-model="isEnabled"
      label="Inset Switch"
      inset
    />
  </div>
</template>

<script setup>
import { ref } from "vue";

const isEnabled = ref(false);
</script>
```

<div class="inset-demo">
  <OSwitch v-model="isEnabled" label="Inset Switch" inset />
</div>

# Dot Labels

Switches with dot labels.

```vue
<template>
  <div class="dot-label-demo">
    <OSwitch
      v-model="isEnabled"
      label="Dot Labels"
      :dotLabels="{ true: 'On', false: 'Off' }"
    />
    <OSwitch
      v-model="isEnabled"
      label="Dot Labels"
      :dotLabels="{ true: 'On', false: 'Off' }"
      inset
    />
  </div>
</template>

<script setup>
import { ref } from "vue";

const isEnabled = ref(false);
</script>

<style>
.dot-label-demo {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
</style>
```

<div class="dot-label-demo">
    <OSwitch
     v-model="isEnabled" 
     label="Dot Labels" 
     :dotLabels="{ true: 'On', false: 'Off' }"
    />
    <OSwitch
      v-model="isEnabled"
      label="Dot Labels"
      :dotLabels="{ true: 'On', false: 'Off' }"
      inset
    />
</div>

<style>
.dot-label-demo {
  display: flex;
  flex-direction: column;
  gap: 32px;
}
</style>
