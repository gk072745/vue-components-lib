# Time Picker Demo

The OTimePicker component provides a user-friendly interface for selecting time values.

## Basic Usage

<div class="example-wrapper">
  <OTimePicker
    :value="selectedTime"
    placeholder="Select time"
    :use12HourFormat="true"
    @onSelectTime="handleTimeChange"
  />
</div>

```vue
<template>
  <OTimePicker
    :value="selectedTime"
    placeholder="Select time"
    :use12HourFormat="true"
    @onSelectTime="handleTimeChange"
  />
</template>

<script setup>
import { ref } from 'vue'

const selectedTime = ref(null)

const handleTimeChange = (time) => {
  selectedTime.value = time
}
</script>
```

## With Custom Formatting

<div class="example-wrapper">
  <OTimePicker
    :value="selectedTime"
    placeholder="Select time"
    :use12HourFormat="true"
    @onSelectTime="handleTimeChange"
  >
    <template #formattedTime>
      {{ customFormattedTime }}
    </template>
  </OTimePicker>
</div>

```vue
<template>
  <OTimePicker
    :value="selectedTime"
    placeholder="Select time"
    :use12HourFormat="true"
    @onSelectTime="handleTimeChange"
  >
    <template #formattedTime>
      {{ customFormattedTime }}
    </template>
  </OTimePicker>
</template>

<script setup>
import { ref, computed } from 'vue'

const selectedTime = ref(null)

const customFormattedTime = computed(() => {
  if (!selectedTime.value) return 'No time selected'
  // Custom time formatting logic here
  return selectedTime.value
})

const handleTimeChange = (time) => {
  selectedTime.value = time
}
</script>
```

## 24-Hour Format

<div class="example-wrapper">
  <OTimePicker
    :value="selectedTime24h"
    placeholder="Select time (24h)"
    :use12HourFormat="false"
    @onSelectTime="handleTimeChange24h"
  />
</div>

```vue
<template>
  <OTimePicker
    :value="selectedTime"
    placeholder="Select time (24h)"
    :use12HourFormat="false"
    @onSelectTime="handleTimeChange"
  />
</template>

<script setup>
import { ref } from 'vue'

const selectedTime = ref(null)

const handleTimeChange = (time) => {
  selectedTime.value = time
}
</script>
```

## Custom Colors and Scaling

<div class="example-wrapper">
  <OTimePicker
    :value="selectedTimeCustom"
    placeholder="Custom styled picker"
    :use12HourFormat="true"
    bgColor="#f5f5f5"
    color="primary"
    :scale="0.9"
    @onSelectTime="handleTimeChangeCustom"
  />
</div>

```vue
<template>
  <OTimePicker
    :value="selectedTime"
    placeholder="Custom styled picker"
    :use12HourFormat="true"
    bgColor="#f5f5f5"
    color="primary"
    :scale="0.9"
    @onSelectTime="handleTimeChange"
  />
</template>

<script setup>
import { ref } from 'vue'

const selectedTime = ref(null)

const handleTimeChange = (time) => {
  selectedTime.value = time
}
</script>
```

<script setup>
import { ref, computed } from 'vue'

const selectedTime = ref(null)
const selectedTime24h = ref(null)
const selectedTimeCustom = ref(null)

const customFormattedTime = computed(() => {
  if (!selectedTime.value) return 'Click to select a time'
  
  try {
    const [hours, minutes] = selectedTime.value.split(':')
    return `${hours}:${minutes} (custom formatted)`
  } catch (e) {
    return selectedTime.value
  }
})

const handleTimeChange = (time) => {
  selectedTime.value = time
}

const handleTimeChange24h = (time) => {
  selectedTime24h.value = time
}

const handleTimeChangeCustom = (time) => {
  selectedTimeCustom.value = time
}
</script>

<style>
.example-wrapper {
  margin: 20px 0;
  padding: 20px;
  border: 1px solid #eee;
  border-radius: 4px;
}
</style>
