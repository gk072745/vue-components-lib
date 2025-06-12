# TimePicker API Reference

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `value` | String | - | The selected time value in format "HH:MM" |
| `placeholder` | String | "Select time" | Placeholder text when no time is selected |
| `disabled` | Boolean | `false` | Whether the time picker is disabled |
| `use12HourFormat` | Boolean | `true` | Whether to use 12-hour format with AM/PM |
| `hideHeader` | Boolean | `false` | Whether to hide the header in the time picker dropdown |
| `elevation` | Number | `1` | Elevation level for the time picker dropdown (0-24) |
| `scale` | Number | `1` | Scale factor for the time picker dropdown (0 - 1) (EX: .5, 0.25, .75) |
| `bgColor` | String | `'white'` | Background color for the time picker |
| `color` | String | `'black'` | Accent color for the time picker |
| `emitTimeOnCloseDropdown` | Boolean | `false` | Whether to emit time only when dropdown closes |

## Events

| Event | Payload | Description |
|-------|---------|-------------|
| `onSelectTime` | String | Emitted when the selected time changes, with the new time value in "HH:MM" format |

## Slots

| Slot | Props | Description |
|------|-------|-------------|
| `formattedTime` | - | Custom formatting for the selected time display |

## Methods

The component doesn't expose any methods via template refs.

### Example Usage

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
import { OTimePicker } from 'your-component-library'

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

## Dependencies

This component requires the `v-time-picker` component from Vuetify labs to be available, which should be imported and registered in your application.

