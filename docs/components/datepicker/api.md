# DatePicker API Reference

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `value` | Date | - | The selected date value |
| `placeholder` | String | - | Placeholder text when no date is selected |
| `minDate` | Date | - | Minimum selectable date |
| `maxDate` | Date | - | Maximum selectable date |
| `multiple` | Boolean | `false` | Allow selection of multiple dates |
| `hideHeader` | Boolean | `false` | Hide the calendar header |
| `hideWeekdays` | Boolean | `false` | Hide weekday labels |
| `elevation` | Number | `1` | Elevation level for the dropdown (0-24) |

## Events

| Event | Payload | Description |
|-------|---------|-------------|
| `onInputChange` | Date | Emitted when a date is selected |

## Slots

| Slot | Props | Description |
|------|-------|-------------|
| `formattedDate` | - | Custom formatting for the selected date display |
| `datePickerLabel` | - | Custom label for the date picker (currently commented out in the component) |

## Methods

The component doesn't expose any methods via template refs.

### Example Usage

```vue
<template>
  <ODatePicker
    :value="selectedDate"
    placeholder="Select a date"
    :minDate="new Date(2023, 0, 1)"
    :maxDate="new Date(2023, 11, 31)"
    @onInputChange="handleDateChange"
  >
    <template #formattedDate>
      {{ formattedDate }}
    </template>
  </ODatePicker>
</template>

<script setup>
import { ref, computed } from 'vue'
import { ODatePicker } from 'your-component-library'

const selectedDate = ref(null)

const formattedDate = computed(() => {
  if (!selectedDate.value) return 'No date selected'
  return new Date(selectedDate.value).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
})

const handleDateChange = (date) => {
  selectedDate.value = date
}
</script>
```

## Dependencies

This component requires a `v-date-picker` component to be available, which should be imported and registered in your application.
