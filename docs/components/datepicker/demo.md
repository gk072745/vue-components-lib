# DatePicker Demo

This demo showcases the various features and configurations of the ODatePicker component.

<script setup>
import { ref, reactive } from 'vue';

// Basic date picker
const basicDate = ref(null);

// Time picker
const timeValue = ref(null);

// Date and time picker
const dateTimeValue = ref(null);

// Range picker
const dateRange = ref(null);

// Multi-dates picker
const multiDates = ref([]);

// Form validation
const formData = reactive({
  startDate: null,
  endDate: null,
  appointmentTime: null,
});

const formErrors = reactive({
  startDate: '',
  endDate: '',
  appointmentTime: '',
});

// Custom formatting
const customFormatDate = ref(null);
const customFormatTime = ref(null);

// Disabled dates and validation
const restrictedDate = ref(null);
const disabledDates = [
  new Date(2024, 0, 1), // New Year's Day
  new Date(2024, 0, 15), // Martin Luther King Jr. Day
  new Date(2024, 1, 19), // Presidents' Day
];

// Markers and highlights
const highlightedDate = ref(null);
const markers = [
  {
    date: new Date(2024, 2, 15),
    textColor: '#fff',
    backgroundColor: '#3b82f6',
    tooltip: 'Important Meeting'
  },
  {
    date: new Date(2024, 2, 20),
    textColor: '#fff',
    backgroundColor: '#ef4444',
    tooltip: 'Deadline'
  }
];

// Week numbers
const weekNumbersDate = ref(null);

// Month/Year pickers
const monthValue = ref(null);
const yearValue = ref(null);
const quarterValue = ref(null);

// Dark theme
const darkThemeDate = ref(null);
const isDarkTheme = ref(false);

// Custom locale
const localeDate = ref(null);
const currentLocale = ref('en-US');

// Timezone
const timezoneDate = ref(null);
const currentTimezone = ref('UTC');

// Loading state
const loadingDate = ref(null);
const isLoading = ref(false);

// Custom placeholder and labels
const customLabelsDate = ref(null);

// Validation rules
const validationRules = [
  (value) => !!value || 'Date is required',
  (value) => {
    if (!value) return true;
    const selectedDate = new Date(value);
    const today = new Date();
    return selectedDate >= today || 'Date must be today or in the future';
  }
];

// Methods
const validateForm = () => {
  formErrors.startDate = !formData.startDate ? 'Start date is required' : '';
  formErrors.endDate = !formData.endDate ? 'End date is required' : '';
  
  if (formData.startDate && formData.endDate) {
    const start = new Date(formData.startDate);
    const end = new Date(formData.endDate);
    if (end <= start) {
      formErrors.endDate = 'End date must be after start date';
    }
  }
  
  formErrors.appointmentTime = !formData.appointmentTime ? 'Appointment time is required' : '';
};

const submitForm = () => {
  validateForm();
  if (!formErrors.startDate && !formErrors.endDate && !formErrors.appointmentTime) {
    console.log('Form submitted:', formData);
    alert('Form submitted successfully!');
  }
};

const simulateLoading = () => {
  isLoading.value = true;
  setTimeout(() => {
    isLoading.value = false;
  }, 2000);
};

const clearAll = () => {
  basicDate.value = null;
  timeValue.value = null;
  dateTimeValue.value = null;
  dateRange.value = null;
  multiDates.value = [];
  formData.startDate = null;
  formData.endDate = null;
  formData.appointmentTime = null;
  customFormatDate.value = null;
  customFormatTime.value = null;
  restrictedDate.value = null;
  highlightedDate.value = null;
  weekNumbersDate.value = null;
  monthValue.value = null;
  yearValue.value = null;
  quarterValue.value = null;
  darkThemeDate.value = null;
  localeDate.value = null;
  timezoneDate.value = null;
  loadingDate.value = null;
  customLabelsDate.value = null;
};
</script>

## Basic Date Picker

The most basic usage of the date picker component.

```vue
<template>
  <div class="demo-section">
    <ODatePicker
      v-model="basicDate"
      label="Select Date"
      placeholder="Choose a date"
    />
    <p class="mt-2 text-sm text-gray-600">
      Selected: {{ basicDate || 'None' }}
    </p>
  </div>
</template>

<script setup>
import { ref } from 'vue';

const basicDate = ref(null);
</script>
```

<div class="demo-section">
    <ODatePicker
      v-model="basicDate"
      label="Select Date"
      placeholder="Choose a date"
    />
    <p class="mt-2 text-sm text-gray-600">
      Selected: {{ basicDate || 'None' }}
    </p>
</div>

## Time Picker

Select only time with various configurations.

```vue
<template>
  <div class="demo-section">
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <ODatePicker
        v-model="timeValue"
        type="time"
        label="Select Time"
        placeholder="Choose time"
        :is24="true"
        :enable-seconds="false"
      />
      <ODatePicker
        v-model="customFormatTime"
        type="time"
        label="12-Hour Format"
        placeholder="Choose time"
        :is24="false"
        :enable-seconds="true"
        format="hh:mm:ss A"
        display-format="hh:mm:ss A"
      />
    </div>
    <p class="mt-2 text-sm text-gray-600">
        Selected: {{ timeValue || 'None' }}
    </p>
    <p class="mt-2 text-sm text-gray-600">
        Selected: {{ customFormatTime || 'None' }}
    </p>
  </div>
</template>

<script setup>
import { ref } from 'vue';

const timeValue = ref(null);
const customFormatTime = ref(null);
</script>

``` 

<div class="demo-section">
  <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
    <ODatePicker
      v-model="timeValue"
      type="time"
      label="Select Time"
      placeholder="Choose time"
      :is24="true"
      :enable-seconds="false"
    />
    <ODatePicker
      v-model="customFormatTime"
      type="time"
      label="12-Hour Format"
      placeholder="Choose time"
      :is24="false"
      :enable-seconds="true"
      format="hh:mm:ss A"
      display-format="hh:mm:ss A"
    />
  </div>
  <p class="mt-2 text-sm text-gray-600">
    Selected: {{ timeValue || 'None' }}
  </p>
  <p class="mt-2 text-sm text-gray-600">
    Selected: {{ customFormatTime || 'None' }}
  </p>
</div>

## Date and Time Picker

Select both date and time in a single component.

```vue
<template>
  <div class="demo-section">
    <ODatePicker
      v-model="dateTimeValue"
      type="datetime"
      label="Select Date and Time"
      placeholder="Choose date and time"
      :is24="true"
      :enable-seconds="true"
      format="dd/MM/yyyy HH:mm:ss"
      display-format="DD/MM/YYYY HH:mm:ss"
    />
    <p class="mt-2 text-sm text-gray-600">
      Selected: {{ dateTimeValue ? new Date(dateTimeValue).toLocaleString() : 'None' }}
    </p>
  </div>
</template>

<script setup>
import { ref } from 'vue';

const dateTimeValue = ref(null);
</script>

```

<div class="demo-section">
  <ODatePicker
    v-model="dateTimeValue"
    type="datetime"
    label="Select Date and Time"
    placeholder="Choose date and time"
    :is24="true"
    :enable-seconds="true"
    format="dd/MM/yyyy HH:mm:ss"
    display-format="DD/MM/YYYY HH:mm:ss"
  />
  <p class="mt-2 text-sm text-gray-600">
    Selected: {{ dateTimeValue ? new Date(dateTimeValue).toLocaleString() : 'None' }}
  </p>
</div>


## Date Range Picker

Select a range of dates for booking or scheduling.

```vue
<template>
  <div class="demo-section">  
    <ODatePicker
      v-model="dateRange"
      :range="true"
      label="Select Date Range"
      placeholder="Choose start and end dates"
      format="dd/MM/yyyy"
      display-format="DD/MM/YYYY"
      :min-date="new Date()"
    />
    <p class="mt-2 text-sm text-gray-600">
      Selected Range: 
      {{ dateRange && dateRange.length > 0
        ? `${new Date(dateRange[0]).toLocaleDateString()} - ${new Date(dateRange[1]).toLocaleDateString()}`
        : 'None' }}
    </p>
  </div>
</template>

<script setup>
import { ref } from 'vue';

const dateRange = ref(null);
</script>

```
  
<div class="demo-section">
  <ODatePicker
    v-model="dateRange"
    :range="true"
    label="Select Date Range"
    placeholder="Choose start and end dates"
    format="dd/MM/yyyy"
    display-format="DD/MM/YYYY"
    :min-date="new Date()"
  />
  <p class="mt-2 text-sm text-gray-600">
    Selected Range: 
    {{ dateRange && dateRange.length > 0
      ? `${new Date(dateRange[0]).toLocaleDateString()} - ${new Date(dateRange[1]).toLocaleDateString()}`
      : 'None' }}
  </p>
</div>

## Multi-Dates Picker

Select multiple individual dates for events or appointments.

```vue
<template>
  <div class="demo-section">
    <ODatePicker
      v-model="multiDates"
      :multi-dates="true"
      :multi-dates-limit="5"
      label="Select Multiple Dates"
      placeholder="Choose up to 5 dates"
      format="dd/MM/yyyy"
      display-format="DD/MM/YYYY"
    />
    <p class="mt-2 text-sm text-gray-600">
      Selected Dates: 
      {{ multiDates && multiDates.length > 0 
        ? multiDates.map(date => new Date(date).toLocaleDateString()).join(', ')
        : 'None' }}
    </p>
  </div>
</template>

<script setup>
import { ref } from 'vue';

const multiDates = ref([]);
</script>
```

<div class="demo-section">
  <ODatePicker
    v-model="multiDates"
    :multi-dates="true"
    :multi-dates-limit="5"
    label="Select Multiple Dates"
    placeholder="Choose up to 5 dates"
    format="dd/MM/yyyy"
    display-format="DD/MM/YYYY"
  />
  <p class="mt-2 text-sm text-gray-600">
    Selected Dates: 
    {{ multiDates && multiDates.length > 0 
      ? multiDates.map(date => new Date(date).toLocaleDateString()).join(', ')  
      : 'None' }}
  </p>
</div>

## Form Integration with Validation

Complete form example with validation rules and error handling.

```vue
<template>
  <div class="demo-section">
    <form @submit.prevent="submitForm" class="space-y-4">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <ODatePicker
          v-model="formData.startDate"
          label="Start Date"
          placeholder="Select start date"
          :rules="validationRules"
          :min-date="new Date()"
        />
        <ODatePicker
          v-model="formData.endDate"
          label="End Date"
          placeholder="Select end date"
          :rules="validationRules"
          :min-date="formData.startDate || new Date()"
        />
      </div>
      
      <ODatePicker
        v-model="formData.appointmentTime"
        type="time"
        label="Appointment Time"
        placeholder="Select appointment time"
        :rules="[(v) => !!v || 'Time is required']"
        :is24="false"
      />
      
      <div class="flex gap-2">
        <button 
          type="submit" 
          class="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          Submit Form
        </button>
        <button 
          type="button" 
          @click="validateForm"
          class="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600"
        >
          Validate Only
        </button>
      </div>
      
      <!-- Error Display -->
      <div v-if="formErrors.startDate || formErrors.endDate || formErrors.appointmentTime" class="mt-4 p-3 bg-red-50 border border-red-200 rounded">
        <h4 class="text-red-800 font-medium">Validation Errors:</h4>
        <ul class="text-red-700 text-sm mt-1">
          <li v-if="formErrors.startDate">{{ formErrors.startDate }}</li>
          <li v-if="formErrors.endDate">{{ formErrors.endDate }}</li>
          <li v-if="formErrors.appointmentTime">{{ formErrors.appointmentTime }}</li>
        </ul>
      </div>
    </form>
  </div>
</template>

<script setup>
import { ref } from 'vue';

const formData = ref({
  startDate: null,
  endDate: null,
  appointmentTime: null
});
</script>
```

 <div class="demo-section">
    <form @submit.prevent="submitForm" class="space-y-4">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <ODatePicker
          v-model="formData.startDate"
          label="Start Date"
          placeholder="Select start date"
          :rules="validationRules"
          :min-date="new Date()"
        />
        <ODatePicker
          v-model="formData.endDate"
          label="End Date"
          placeholder="Select end date"
          :rules="validationRules"
          :min-date="formData.startDate || new Date()"
        />
      </div>
      <ODatePicker
        v-model="formData.appointmentTime"
        type="time"
        label="Appointment Time"
        placeholder="Select appointment time"
        :rules="[(v) => !!v || 'Time is required']"
        :is24="false"
      />
      <div class="flex gap-2">
        <button 
          type="submit" 
          class="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          Submit Form
        </button>
        <button 
          type="button" 
          @click="validateForm"
          class="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600"
        >
          Validate Only
        </button>
      </div>
      <!-- Error Display -->
      <div v-if="formErrors.startDate || formErrors.endDate || formErrors.appointmentTime" class="mt-4 p-3 bg-red-50 border border-red-200 rounded">
        <h4 class="text-red-800 font-medium">Validation Errors:</h4>
        <ul class="text-red-700 text-sm mt-1">
          <li v-if="formErrors.startDate">{{ formErrors.startDate }}</li>
          <li v-if="formErrors.endDate">{{ formErrors.endDate }}</li>
          <li v-if="formErrors.appointmentTime">{{ formErrors.appointmentTime }}</li>
        </ul>
      </div>
      <div  class="mt-4 p-3 bg-green-50 border border-green-200 rounded">
        <h4 class="text-green-800 font-medium">Submitted Results:</h4>
        <pre class="text-green-700 text-sm mt-1">{{ JSON.stringify(formData) }}</pre>
      </div>
    </form>
  </div>

## Custom Formatting

Examples with custom date and time formats.

```vue
<template>
  <div class="demo-section">
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <ODatePicker
        v-model="customFormatDate"
        label="Custom Date Format"
        placeholder="Select date"
        format="yyyy-MM-dd"
        display-format="YYYY-MM-DD"
        output-format="YYYY-MM-DD"
      />
      <ODatePicker
        v-model="customFormatTime"
        type="time"
        label="Custom Time Format"
        placeholder="Select time"
        format="HH:mm"
        display-format="HH:mm"
        output-format="HH:mm"
        :is24="true"
      />
    </div>
    <p class="mt-2 text-sm text-gray-600">
      Date: {{ customFormatDate || 'None' }} | 
      Time: {{ customFormatTime || 'None' }}
    </p>
  </div>
</template>

<script setup>
import { ref } from 'vue';

const customFormatDate = ref(null);
const customFormatTime = ref(null);
</script>

```

  <div class="demo-section">
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <ODatePicker
        v-model="customFormatDate"
        label="Custom Date Format"
        placeholder="Select date"
        format="yyyy-MM-dd"
        display-format="YYYY-MM-DD"
        output-format="YYYY-MM-DD"
      />
      <ODatePicker
        v-model="customFormatTime"
        type="time"
        label="Custom Time Format"
        placeholder="Select time"
        format="HH:mm"
        display-format="HH:mm"
        output-format="HH:mm"
        :is24="true"
      />
    </div>
    <p class="mt-2 text-sm text-gray-600">
      Date: {{ customFormatDate || 'None' }} | 
      Time: {{ customFormatTime || 'None' }}
    </p>
  </div>

  
<!-- styles -->
<style scoped>
.demo-section {
  margin-bottom: 2rem;
  padding: 1.5rem;
  border: 1px solid #e5e7eb;
  border-radius: 0.5rem;
  background-color: #fff;
}

.demo-section h3 {
  margin-bottom: 1rem;
  font-size: 1.125rem;
  font-weight: 600;
  color: #1f2937;
}

.dark .demo-section {
  background-color: #1f2937;
  border-color: #374151;
  color: #f9fafb;
}

.dark .demo-section h3 {
  color: #f9fafb;
}

.mt-2 { margin-top: 0.5rem; }
.mt-4 { margin-top: 1rem; }
.mb-4 { margin-bottom: 1rem; }
.text-sm { font-size: 0.875rem; }
.text-xs { font-size: 0.75rem; }
.text-gray-600 { color: #4b5563; }
.text-gray-500 { color: #6b7280; }
.grid { display: grid; }
.grid-cols-1 { grid-template-columns: repeat(1, minmax(0, 1fr)); }
.gap-4 { gap: 1rem; }
.space-y-4 > * + * { margin-top: 1rem; }

@media (min-width: 768px) {
  .md\\:grid-cols-2 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .md\\:grid-cols-3 { grid-template-columns: repeat(3, minmax(0, 1fr)); }
}
</style>

