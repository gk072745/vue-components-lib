# TimePicker Component Code

::: warning Dependencies
This component requires:

- Vue 3 with Composition API
- Vuetify 3 with VTimePicker from labs
:::

## Full Component Code

```vue
<template>
  <div
    class="time-picker-container"
    ref="timePickerContainer"
    tabindex="-1"
    @blur="handleBlur"
  >
    <div class="input-wrapper" @click.stop="toggleTimePicker">
      <div class="custom-time-input-wrapper">
        <slot name="formattedTime"> {{ formattedValue }} </slot>
      </div>
      <div
        ref="timePickerMenu"
        v-show="isTimePickerOpen"
        class="time-picker-wrapper"
        :style="[dropdownPositioning, { transform: `scale(${scale})` }]"
      >
        <v-time-picker
          v-model="selectedTime"
          :format="use12HourFormat ? 'ampm' : '24hr'"
          :ampm-in-title="use12HourFormat"
          :elevation="elevation"
          :hide-header="hideHeader"
          :bg-color="bgColor"
          :color="color"
          @update:modelValue="handleTimeChange"
          @update:minute="handleUpdateMinute"
          @click.stop
        ></v-time-picker>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, nextTick, toRefs } from "vue";
import { VTimePicker } from 'vuetify/labs/VTimePicker';

const props = defineProps({
  value: {
    type: String,
  },
  placeholder: {
    type: String,
    required: false,
    default: "Select time",
  },
  disabled: {
    type: Boolean,
    required: false,
    default: false,
  },
  use12HourFormat: {
    type: Boolean,
    required: false,
    default: true,
  },
  hideHeader: {
    type: Boolean,
    required: false,
    default: false,
  },
  elevation: {
    type: Number,
    required: false,
    default: 1,
  },
  scale: {
    type: Number,
    required: false,
    default: 1,
  },
  bgColor: {
    type: String,
    required: false,
    default: 'white',
  },
  color: {
    type: String,
    required: false,
    default: 'black',
  },
  emitTimeOnCloseDropdown: {
    type: Boolean,
    required: false,
    default: false,
  },
});

const emit = defineEmits(["onSelectTime"]);

const { value } = toRefs(props);

let isTimePickerOpen = ref(false);
let selectedTime = ref(props.value || null);
let timePickerMenu = ref(null);
let timePickerContainer = ref(null);
let dropdownPositioning = ref(null);
let isContainerInverted = ref(false);

const formattedValue = computed(() => {
  if (!selectedTime.value) return props.placeholder;
  
  // Format the time string based on 12/24 hour format
  try {
    const [hours, minutes] = selectedTime.value.split(':');
    const date = new Date();
    date.setHours(parseInt(hours, 10));
    date.setMinutes(parseInt(minutes, 10));
    
    if (props.use12HourFormat) {
      return date.toLocaleTimeString('en-US', { 
        hour: '2-digit', 
        minute: '2-digit',
        hour12: true 
      });
    } else {
      return date.toLocaleTimeString('en-US', { 
        hour: '2-digit', 
        minute: '2-digit',
        hour12: false 
      });
    }
  } catch (e) {
    return selectedTime.value;
  }
});

function handleTimeChange(time) {
    if (time && !props.emitTimeOnCloseDropdown) {
      emit("onSelectTime", time);
      console.log(time, 'Emitted on Time Change');
      return
    }

    if (time && !isTimePickerOpen.value){
        emit("onSelectTime", time);
        console.log(time, 'Emitted on Close Dropdown');
    }
}

function handleUpdateMinute(value) {
    // console.log(value, 'value');
    if (value) {
        isTimePickerOpen.value = false;
    }
}

function toggleTimePicker() {
  if (props.disabled) return;
  
  isTimePickerOpen.value = !isTimePickerOpen.value;
  if (isTimePickerOpen.value) {
    openDropDownUpwardsOrDownWards();
  }
}

function handleBlur(e) {
  let { relatedTarget } = e;

  if (
    timePickerContainer.value &&
    (timePickerContainer.value.contains(relatedTarget) ||
      timePickerContainer.value.isEqualNode(relatedTarget))
  ) {
    timePickerContainer.value.focus();
    return;
  }

  emit("onSelectTime", selectedTime.value);
  console.log(selectedTime.value, 'Emitted on Close Dropdown');
  isTimePickerOpen.value = false;
}

function openDropDownUpwardsOrDownWards() {
  nextTick(() => {
    if (isTimePickerOpen.value && timePickerMenu.value) {
      const dropdownRect = timePickerMenu.value.getBoundingClientRect();
      const timePickerContainerRect =
        timePickerContainer.value.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const viewportWidth = window.innerWidth;

      // Calculate available space below the input
      const spaceBelow = viewportHeight - timePickerContainerRect.bottom;
      const spaceAbove = timePickerContainerRect.top;

      // Open downwards if there's enough space, otherwise open upwards
      isContainerInverted.value =
        spaceBelow < dropdownRect.height && spaceAbove > dropdownRect.height;

      // Check if dropdown would overflow right
      const rightSpace =
        viewportWidth - (timePickerContainerRect.left + dropdownRect.width);
      const leftPosition =
        rightSpace < 0
          ? timePickerContainerRect.left + rightSpace - 14
          : timePickerContainerRect.left;

      dropdownPositioning.value = {
        top: isContainerInverted.value
          ? timePickerContainerRect.top - dropdownRect.height - 8 + "px"
          : timePickerContainerRect.top +
            timePickerContainerRect.height +
            8 +
            "px",
        left: leftPosition + "px",
      };
    }
  });
}
</script>

<style lang="scss" scoped>
.time-picker-container {
  position: relative;
}

.time-picker-wrapper {
  position: fixed;
  z-index: 1000;
  background: white;
  border-radius: 4px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  transform-origin: top left;
}

.custom-time-input-wrapper {
  cursor: pointer;
  padding: 8px;
  border: 1px solid #ddd;
  border-radius: 4px;
  min-height: 40px;
  display: flex;
  align-items: center;
  outline: none;

  &:focus {
    border-color: #007bff;
    box-shadow: 0 0 0 2px rgba(0, 123, 255, 0.25);
  }
}
</style>
```

## Key Implementation Details

### Dropdown Positioning

The component uses the `openDropDownUpwardsOrDownWards` function to intelligently position the time picker dropdown based on available space:

```js
function openDropDownUpwardsOrDownWards() {
  nextTick(() => {
    // Calculate available space and position dropdown accordingly
    // ...
  });
}
```

### Time Formatting

The component formats the selected time based on the 12/24 hour format setting:

```js
const formattedValue = computed(() => {
  if (!selectedTime.value) return props.placeholder;
  
  // Format time string based on 12/24 hour format
  // ...
});
```

### Focus Management

The component handles focus and blur events to ensure proper dropdown behavior:

```js
function handleBlur(e) {
  let { relatedTarget } = e;

  // Keep dropdown open if focus stays within component
  // Otherwise emit the selected time and close dropdown
  // ...
}
```

### Event Handling

The component emits the `onSelectTime` event when the time value changes:

```js
function handleTimeChange(time) {
  // Emit time based on configuration
  // ...
}
```

