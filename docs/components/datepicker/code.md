# DatePicker Component Code

::: warning Dependencies
This component requires:

- Vue 3 with Composition API
- A date picker component (v-date-picker) for the calendar functionality
:::

## Full Component Code

```vue
<template>
  <div
    class="date-picker-container"
    ref="datePickerContainer"
    tabindex="-1"
    @blur="handleBlur"
  >
    <!-- <div class="label">
      <slot name="datePickerLabel">
        <div v-if="label">{{ label }}</div>
      </slot>
    </div> -->

    <div class="input-wrapper" @click.stop="toggleDatePicker">
      <div class="custom-date-input-wrapper">
        <slot name="formattedDate"> {{ formattedValue }} </slot>
      </div>
      <div
        ref="datePickerMenu"
        v-show="isDatePickerOpen"
        class="date-picker-wrapper"
        :style="dropdownPositioning"
      >
        <v-date-picker
          v-model="selectedDate"
          :min="minDate"
          :max="maxDate"
          :multiple="multiple"
          :hideHeader="hideHeader"
          :hideWeekdays="hideWeekdays"
          :elevation="elevation"
          @update:model-value="handleDateChange"
          @click.stop
        ></v-date-picker>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted, toRefs } from "vue";

const props = defineProps({
  value: {
    type: Date,
    required: false,
  },
  placeholder: {
    type: String,
    required: false,
  },
  minDate: {
    type: Date,
    required: false,
  },
  maxDate: {
    type: Date,
    required: false,
  },
  multiple: {
    type: Boolean,
    required: false,
    default: false,
  },
  hideHeader: {
    type: Boolean,
    required: false,
    default: false,
  },
  hideWeekdays: {
    type: Boolean,
    required: false,
    default: false,
  },
  elevation: {
    type: Number,
    required: false,
    default: 1, // 0 - 24
  }
});

const emit = defineEmits(["onInputChange"]);

const {value} = toRefs(props)

let isDatePickerOpen = ref(false);
let selectedDate = ref(props.value);
let datePickerMenu = ref(null);
let datePickerContainer = ref(null);
let dropdownPositioning = ref(null);
let isContainerInverted = ref(false);

const formattedValue = computed(() => {
  if (!selectedDate.value) return props.placeholder;
  return new Date(selectedDate.value).toLocaleDateString();
});

const handleFocus = () => {
  isDatePickerOpen.value = true;
  openDropDownUpwardsOrDownWards();
};

const handleBlur = () => {
  isDatePickerOpen.value = false;
};

const toggleDatePicker = () => {
  isDatePickerOpen.value = !isDatePickerOpen.value;
  if (isDatePickerOpen.value) {
    openDropDownUpwardsOrDownWards();
  }
};

const handleDateChange = (date) => {
  selectedDate.value = date;
  emit("onInputChange", date);
};

const openDropDownUpwardsOrDownWards = () => {
  if (!datePickerContainer.value || !datePickerMenu.value) return;

  const containerRect = datePickerContainer.value.getBoundingClientRect();
  const menuHeight = 300; // Approximate height of the date picker menu
  const viewportHeight = window.innerHeight;
  const spaceBelow = viewportHeight - containerRect.bottom;
  const spaceAbove = containerRect.top;

  if (spaceBelow < menuHeight && spaceAbove > menuHeight) {
    // Open upwards
    dropdownPositioning.value = {
      position: "absolute",
      bottom: "100%",
      left: "0",
      right: "0",
    };
    isContainerInverted.value = true;
  } else {
    // Open downwards
    dropdownPositioning.value = {
      position: "absolute",
      top: "100%",
      left: "0",
      right: "0",
    };
    isContainerInverted.value = false;
  }
};

onMounted(() => {
  window.addEventListener("resize", openDropDownUpwardsOrDownWards);
});

onUnmounted(() => {
  window.removeEventListener("resize", openDropDownUpwardsOrDownWards);
});
</script>

<style scoped>
.date-picker-container {
  position: relative;
  width: 100%;
}

.input-wrapper {
  position: relative;
  cursor: pointer;
}

.custom-date-input-wrapper {
  padding: 8px;
  border: 1px solid #ccc;
  border-radius: 4px;
}

.date-picker-wrapper {
  z-index: 100;
  background: white;
  border: 1px solid #ccc;
  border-radius: 4px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}
</style>
```
