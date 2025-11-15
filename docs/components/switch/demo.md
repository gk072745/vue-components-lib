# Switch Component Demos

<script setup>
import { ref } from 'vue';

const basicSwitch = ref(false);
const sizeXs = ref(false);
const sizeSm = ref(false);
const sizeMd = ref(false);
const sizeLg = ref(false);
const sizeXl = ref(false);
const variantDefault = ref(false);
const variantSuccess = ref(false);
const labelRight = ref(false);
const labelLeft = ref(false);
const normalSwitch = ref(false);
const disabledUnchecked = ref(false);
const disabledChecked = ref(true);
const readonlyUnchecked = ref(false);
const readonlyChecked = ref(true);
const customLeftLabel = ref(false);
const customRightLabel = ref(false);
const eventSwitch = ref(false);
const lastEvent = ref('No events yet');
const insetSwitch = ref(false);
const dotLabelsSwitch = ref(false);
const dotLabelsInset = ref(false);

const handleChange = (newValue) => {
  lastEvent.value = `Switch changed to: ${newValue}`;
};
</script>

## Basic Switch

A simple switch with a label.

```vue
<template>
  <OSwitch v-model="isEnabled" label="Enable Feature" />
</template>

<script setup>
import { ref } from 'vue';

const isEnabled = ref(false);
</script>
```

<OSwitch v-model="basicSwitch" label="Enable Feature" />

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
import { ref } from 'vue';

const isEnabled = ref(false);
</script>
```

<div class="switch-size-demo">
  <OSwitch v-model="sizeXs" label="Extra Small" size="xs" />
  <OSwitch v-model="sizeSm" label="Small" size="sm" />
  <OSwitch v-model="sizeMd" label="Medium" size="md" />
  <OSwitch v-model="sizeLg" label="Large" size="lg" />
  <OSwitch v-model="sizeXl" label="Extra Large" size="xl" />
</div>

## Variant Styles

Switches with different variant styles.

```vue
<template>
  <div class="variant-demo">
    <OSwitch
      v-model="isEnabled1"
      label="Default Variant"
      variant="default"
    />
    <OSwitch
      v-model="isEnabled2"
      label="Success Variant"
      variant="success"
    />
  </div>
</template>

<script setup>
import { ref } from 'vue';

const isEnabled1 = ref(false);
const isEnabled2 = ref(false);
</script>
```

<div class="variant-demo">
  <OSwitch
    v-model="variantDefault"
    label="Default Variant"
    variant="default"
  />
  <OSwitch
    v-model="variantSuccess"
    label="Success Variant"
    variant="success"
  />
</div>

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
import { ref } from 'vue';

const isEnabled = ref(false);
</script>
```

<div class="label-position-demo">
  <OSwitch
    v-model="labelRight"
    label="Right Label (Default)"
    label-position="right"
  />
  <OSwitch v-model="labelLeft" label="Left Label" label-position="left" />
</div>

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
      :model-value="true"
      label="Disabled Switch (Checked)"
      :disabled="true"
    />
    <OSwitch
      v-model="isEnabled"
      label="Readonly Switch (Unchecked)"
      :readonly="true"
    />
    <OSwitch
      :model-value="true"
      label="Readonly Switch (Checked)"
      :readonly="true"
    />
  </div>
</template>

<script setup>
import { ref } from 'vue';

const isEnabled = ref(false);
</script>
```

<div class="state-demo">
  <OSwitch v-model="normalSwitch" label="Normal Switch" />
  <OSwitch
    v-model="disabledUnchecked"
    label="Disabled Switch (Unchecked)"
    :disabled="true"
  />
  <OSwitch
    :model-value="disabledChecked"
    label="Disabled Switch (Checked)"
    :disabled="true"
  />
  <OSwitch
    v-model="readonlyUnchecked"
    label="Readonly Switch (Unchecked)"
    :readonly="true"
  />
  <OSwitch
    :model-value="readonlyChecked"
    label="Readonly Switch (Checked)"
    :readonly="true"
  />
</div>

## Custom Label Slots

Switches with custom label content using slots.

```vue
<template>
  <div class="custom-label-demo">
    <OSwitch v-model="isEnabled" label-position="left" label="Notifications">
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
import { ref } from 'vue';

const isEnabled = ref(false);
</script>
```

<div class="custom-label-demo">
  <OSwitch v-model="customLeftLabel" label-position="left" label="Notifications">
    <template #left-label>
      <div class="custom-label">
        <span class="label-icon">🔔</span>
        <span class="label-text">Notifications</span>
      </div>
    </template>
  </OSwitch>

  <OSwitch v-model="customRightLabel" label="Dark Mode">
    <template #right-label>
      <div class="custom-label">
        <span class="label-icon">🌙</span>
        <span class="label-text">Dark Mode</span>
      </div>
    </template>
  </OSwitch>
</div>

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
import { ref } from 'vue';

const isEnabled = ref(false);
const lastEvent = ref('No events yet');

const handleChange = (newValue) => {
  lastEvent.value = `Switch changed to: ${newValue}`;
};
</script>
```

<div class="event-demo">
  <OSwitch
    v-model="eventSwitch"
    label="Event Handling"
    @change="handleChange"
  />
  <div class="event-log">Last event: {{ lastEvent }}</div>
</div>

## Inset Style

Switches with inset style.

```vue
<template>
  <div class="inset-demo">
    <OSwitch v-model="isEnabled" label="Inset Switch" :inset="true" />
    <OSwitch
      v-model="isEnabled"
      label="Inset Success"
      variant="success"
      :inset="true"
    />
  </div>
</template>

<script setup>
import { ref } from 'vue';

const isEnabled = ref(false);
</script>
```

<div class="inset-demo">
  <OSwitch v-model="insetSwitch" label="Inset Switch" :inset="true" />
  <OSwitch
    v-model="insetSwitch"
    label="Inset Success"
    variant="success"
    :inset="true"
  />
</div>

## Dot Labels

Switches with dot labels displayed inside the switch.

```vue
<template>
  <div class="dot-label-demo">
    <OSwitch
      v-model="isEnabled"
      label="Dot Labels"
      :dot-labels="{ true: 'On', false: 'Off' }"
    />
    <OSwitch
      v-model="isEnabled"
      label="Dot Labels (Inset)"
      :dot-labels="{ true: 'On', false: 'Off' }"
      :inset="true"
    />
  </div>
</template>

<script setup>
import { ref } from 'vue';

const isEnabled = ref(false);
</script>
```

<div class="dot-label-demo">
  <OSwitch
    v-model="dotLabelsSwitch"
    label="Dot Labels"
    :dot-labels="{ true: 'On', false: 'Off' }"
  />
  <OSwitch
    v-model="dotLabelsInset"
    label="Dot Labels (Inset)"
    :dot-labels="{ true: 'On', false: 'Off' }"
    :inset="true"
  />
</div>

<style scoped>
.switch-size-demo,
.variant-demo,
.label-position-demo,
.state-demo,
.custom-label-demo,
.event-demo,
.inset-demo,
.dot-label-demo {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-bottom: 1.5rem;
}

.custom-label {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.label-icon {
  font-size: 1.2em;
}

.label-text {
  font-weight: 500;
}

.event-log {
  margin-top: 0.5rem;
  padding: 0.5rem;
  background-color: #f5f5f5;
  border-radius: 0.25rem;
  font-size: 0.875rem;
}
</style>
