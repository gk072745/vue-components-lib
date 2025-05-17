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
import { ref, computed, onMounted, onUnmounted, nextTick, toRefs } from "vue";

const props = defineProps({
  value: {
    type: String, // Supports both text and number input
  },
  type: {
    type: String,
    default: "text", // Default input type is 'text'
  },
  id: {
    type: String,
    required: false,
    default: "",
  },
  label: {
    type: String,
    required: false,
    default: "",
  },
  placeholder: {
    type: String,
    required: false,
    default: "Select",
  },
  disabled: {
    type: Boolean,
    required: false,
    default: false,
  },
  isI18String: {
    type: Boolean,
    required: false,
    default: true,
  },
  multiple: {
    type: [String, Boolean], // number | boolean | (string & {}) | 'range'
    required: false,
    default: false,
  },
  minDate: {
    required: false,
  },
  maxDate: {
    type: String,
    required: false,
  },
  hideHeader: {
    type: Boolean,
    required: false,
    default: true,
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

const handleDateChange = (date) => {
  emit("onInputChange", date);
  console.log(date);
  if (!props.multiple) {
    isDatePickerOpen.value = false;
  }
};

function toggleDatePicker() {
  isDatePickerOpen.value = !isDatePickerOpen.value;
  console.log(isDatePickerOpen.value);
  openDropDownUpwardsOrDownWards();
}

function handleBlur(e) {
  let { relatedTarget } = e;

  // Check if the blur is caused by clicking on date picker controls
  if (relatedTarget && relatedTarget.closest('.v-date-picker-controls')) {
    datePickerContainer.value.focus();
    return;
  }

  if (
    datePickerContainer.value &&
    (datePickerContainer.value.contains(relatedTarget) ||
      datePickerContainer.value.isEqualNode(relatedTarget))
  ) {
    if (props.multiple) {
      datePickerContainer.value.focus();
    }
    return;
  }

  isDatePickerOpen.value = false;
}

function openDropDownUpwardsOrDownWards() {
  nextTick(() => {
    if (isDatePickerOpen.value && datePickerMenu.value) {
      const dropdownRect = datePickerMenu.value.getBoundingClientRect();
      const datePickerContainerRect =
        datePickerContainer.value.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const viewportWidth = window.innerWidth;

      // Calculate available space below the input
      const spaceBelow = viewportHeight - datePickerContainerRect.bottom;
      const spaceAbove = datePickerContainerRect.top;

      // Open downwards if there's enough space, otherwise open upwards
      isContainerInverted.value =
        spaceBelow < dropdownRect.height && spaceAbove > dropdownRect.height;

      // Check if dropdown would overflow right
      const rightSpace =
        viewportWidth - (datePickerContainerRect.left + dropdownRect.width);
      const leftPosition =
        rightSpace < 0
          ? datePickerContainerRect.left + rightSpace - 14
          : datePickerContainerRect.left;

      dropdownPositioning.value = {
        top: isContainerInverted.value
          ? datePickerContainerRect.top - dropdownRect.height - 8 + "px"
          : datePickerContainerRect.top +
            datePickerContainerRect.height +
            8 +
            "px",
        left: leftPosition + "px",
      };
    }
  });
}
</script>

<style lang="scss" scoped>
.date-picker-container {
  position: relative;
  //   margin-bottom: 200px;
}

.date-picker-wrapper {
  position: fixed;
  z-index: 1000;
  background: white;
  border: 1px solid #ddd;
  border-radius: 4px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.custom-date-input-wrapper {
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

<style lang="scss"></style>