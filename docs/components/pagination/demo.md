# Pagination Component Demos

<script setup>
import { ref } from 'vue';

// Common data for all demos
const currentPage1 = ref(1);
const currentPage2 = ref(5);
const currentPage3 = ref(3);
const currentPage4 = ref(7);
const currentPage5 = ref(1);
const currentPage6 = ref(4);
const currentPage7 = ref(2);
const currentPage8 = ref(1);
const currentPage9 = ref(6);
const currentPage10 = ref(1);

// Different total pages for various scenarios
const totalPages1 = ref(10);
const totalPages2 = ref(20);
const totalPages3 = ref(5);
const totalPages4 = ref(15);
const totalPages5 = ref(8);
const totalPages6 = ref(12);
const totalPages7 = ref(7);
const totalPages8 = ref(25);
const totalPages9 = ref(30);
const totalPages10 = ref(3);

// Methods
const handlePageChange = (page, demoNumber) => {
  console.log(`Demo ${demoNumber}: Page changed to ${page}`);
};

const handleFirst = (page, demoNumber) => {
  console.log(`Demo ${demoNumber}: First page clicked - ${page}`);
};

const handlePrev = (page, demoNumber) => {
  console.log(`Demo ${demoNumber}: Previous page clicked - ${page}`);
};

const handleNext = (page, demoNumber) => {
  console.log(`Demo ${demoNumber}: Next page clicked - ${page}`);
};

const handleLast = (page, demoNumber) => {
  console.log(`Demo ${demoNumber}: Last page clicked - ${page}`);
};
</script>

## Basic Pagination

Simple pagination with default settings.

### Code Example

```vue
<template>
  <OPagination
    v-model="currentPage1"
    :total-pages="totalPages1"
    @update:model-value="(page) => handlePageChange(page, 1)"
  />
</template>

<script setup>
import { ref } from 'vue';

const currentPage1 = ref(1);
const totalPages1 = ref(10);

const handlePageChange = (page) => {
  console.log('Page changed to:', page);
};
</script>
```

### Demo

<OPagination
  v-model="currentPage1"
  :total-pages="totalPages1"
  @update:model-value="(page) => handlePageChange(page, 1)"
/>

<p class="mt-2 text-sm text-gray-600">
  Current page: {{ currentPage1 }} of {{ totalPages1 }}
</p>

## Large Page Count

Pagination with many pages showing ellipsis.

### Code Example

```vue
<template>
  <OPagination
    v-model="currentPage2"
    :total-pages="totalPages2"
    :total-visible="7"
    @update:model-value="(page) => handlePageChange(page, 2)"
  />
</template>
```

### Demo

<OPagination
  v-model="currentPage2"
  :total-pages="totalPages2"
  :total-visible="7"
  @update:model-value="(page) => handlePageChange(page, 2)"
/>

<p class="mt-2 text-sm text-gray-600">
  Current page: {{ currentPage2 }} of {{ totalPages2 }}
</p>

## Size Variants

Different sizes: small, default, and large.

### Code Example

```vue
<template>
  <div class="size-demos">
    <OPagination
      v-model="currentPage3"
      :total-pages="totalPages3"
      size="small"
    />
    
    <OPagination
      v-model="currentPage4"
      :total-pages="totalPages4"
      size="default"
    />
    
    <OPagination
      v-model="currentPage5"
      :total-pages="totalPages5"
      size="large"
    />
  </div>
</template>
```

### Demo

<div class="size-demos">
  <div class="demo-item">
    <h4>Small</h4>
    <OPagination
      v-model="currentPage3"
      :total-pages="totalPages3"
      size="small"
    />
  </div>
  
  <div class="demo-item">
    <h4>Default</h4>
    <OPagination
      v-model="currentPage4"
      :total-pages="totalPages4"
      size="default"
    />
  </div>
  
  <div class="demo-item">
    <h4>Large</h4>
    <OPagination
      v-model="currentPage5"
      :total-pages="totalPages5"
      size="large"
    />
  </div>
</div>

## Color Themes

Different color variants for the active page.

### Code Example

```vue
<template>
  <div class="color-demos">
    <OPagination
      v-model="currentPage6"
      :total-pages="totalPages6"
      color="primary"
    />
    
    <OPagination
      v-model="currentPage7"
      :total-pages="totalPages7"
      color="success"
    />
    
    <OPagination
      v-model="currentPage8"
      :total-pages="totalPages8"
      color="error"
    />
  </div>
</template>
```

### Demo

<div class="color-demos">
  <div class="demo-item">
    <h4>Primary</h4>
    <OPagination
      v-model="currentPage6"
      :total-pages="totalPages6"
      color="primary"
    />
  </div>
  
  <div class="demo-item">
    <h4>Success</h4>
    <OPagination
      v-model="currentPage7"
      :total-pages="totalPages7"
      color="success"
    />
  </div>
  
  <div class="demo-item">
    <h4>Error</h4>
    <OPagination
      v-model="currentPage8"
      :total-pages="totalPages8"
      color="error"
    />
  </div>
</div>

## Rounded Buttons

Pagination with rounded button styling.

### Code Example

```vue
<template>
  <OPagination
    v-model="currentPage9"
    :total-pages="totalPages9"
    :rounded="true"
    color="info"
  />
</template>
```

### Demo

<OPagination
  v-model="currentPage9"
  :total-pages="totalPages9"
  :rounded="true"
  color="info"
/>

<p class="mt-2 text-sm text-gray-600">
  Current page: {{ currentPage9 }} of {{ totalPages9 }}
</p>

## Without First/Last Buttons

Pagination without first and last navigation buttons.

### Code Example

```vue
<template>
  <OPagination
    v-model="currentPage10"
    :total-pages="totalPages10"
    :show-first-last="false"
    color="warning"
  />
</template>
```

### Demo

<OPagination
  v-model="currentPage10"
  :total-pages="totalPages10"
  :show-first-last="false"
  color="warning"
/>

<p class="mt-2 text-sm text-gray-600">
  Current page: {{ currentPage10 }} of {{ totalPages10 }}
</p>

## Custom Navigation

Pagination with custom navigation button styling.

### Code Example

```vue
<template>
  <OPagination
    v-model="currentPage1"
    :total-pages="totalPages1"
    @first="(page) => handleFirst(page, 1)"
    @prev="(page) => handlePrev(page, 1)"
    @next="(page) => handleNext(page, 1)"
    @last="(page) => handleLast(page, 1)"
  >
    <template #prev="{ onClick, disabled }">
      <button 
        @click="onClick" 
        :disabled="disabled"
        class="custom-nav-btn"
      >
        ← Prev
      </button>
    </template>
    
    <template #next="{ onClick, disabled }">
      <button 
        @click="onClick" 
        :disabled="disabled"
        class="custom-nav-btn"
      >
        Next →
      </button>
    </template>
  </OPagination>
</template>
```

### Demo

<OPagination
  v-model="currentPage1"
  :total-pages="totalPages1"
  @first="(page) => handleFirst(page, 1)"
  @prev="(page) => handlePrev(page, 1)"
  @next="(page) => handleNext(page, 1)"
  @last="(page) => handleLast(page, 1)"
>
  <template #prev="{ onClick, disabled }">
    <button 
      @click="onClick" 
      :disabled="disabled"
      class="custom-nav-btn"
    >
      ← Prev
    </button>
  </template>
  
  <template #next="{ onClick, disabled }">
    <button 
      @click="onClick" 
      :disabled="disabled"
      class="custom-nav-btn"
    >
      Next →
    </button>
  </template>
</OPagination>

<p class="mt-2 text-sm text-gray-600">
  Current page: {{ currentPage1 }} of {{ totalPages1 }}
</p>

## Disabled State

Pagination in disabled state.

### Code Example

```vue
<template>
  <OPagination
    v-model="currentPage3"
    :total-pages="totalPages3"
    :disabled="true"
  />
</template>
```

### Demo

<OPagination
  v-model="currentPage3"
  :total-pages="totalPages3"
  :disabled="true"
/>

<p class="mt-2 text-sm text-gray-600">
  Pagination is disabled - no interactions allowed
</p>

## Custom Page Items

Pagination with custom page number styling.

### Code Example

```vue
<template>
  <OPagination
    v-model="currentPage4"
    :total-pages="totalPages4"
  >
    <template #item="{ isActive, page, props }">
      <button
        v-bind="props"
        :class="{ 'custom-page-active': isActive }"
        class="custom-page-btn"
      >
        {{ page }}
      </button>
    </template>
  </OPagination>
</template>
```

### Demo

<OPagination
  v-model="currentPage4"
  :total-pages="totalPages4"
>
  <template #item="{ isActive, page, props }">
    <button
      v-bind="props"
      :class="{ 'custom-page-active': isActive }"
      class="custom-page-btn"
    >
      {{ page }}
    </button>
  </template>
</OPagination>

<p class="mt-2 text-sm text-gray-600">
  Current page: {{ currentPage4 }} of {{ totalPages4 }}
</p>

## Event Handling

Pagination with comprehensive event handling.

### Code Example

```vue
<template>
  <OPagination
    v-model="currentPage5"
    :total-pages="totalPages5"
    @first="(page) => handleFirst(page, 5)"
    @prev="(page) => handlePrev(page, 5)"
    @next="(page) => handleNext(page, 5)"
    @last="(page) => handleLast(page, 5)"
  />
</template>
```

### Demo

<OPagination
  v-model="currentPage5"
  :total-pages="totalPages5"
  @first="(page) => handleFirst(page, 5)"
  @prev="(page) => handlePrev(page, 5)"
  @next="(page) => handleNext(page, 5)"
  @last="(page) => handleLast(page, 5)"
/>

<p class="mt-2 text-sm text-gray-600">
  Current page: {{ currentPage5 }} of {{ totalPages5 }}
</p>

<p class="mt-2 text-sm text-gray-500">
  Check console for event logs when clicking navigation buttons
</p>

<style scoped>
.size-demos,
.color-demos {
  display: flex;
  gap: 2rem;
  flex-wrap: wrap;
  margin: 1rem 0;
}

.demo-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
}

.demo-item h4 {
  margin: 0;
  font-size: 0.875rem;
  font-weight: 500;
  color: #374151;
}

.custom-nav-btn {
  padding: 0.5rem 1rem;
  background: #3b82f6;
  color: white;
  border: none;
  border-radius: 0.25rem;
  cursor: pointer;
  font-size: 0.875rem;
  transition: background-color 0.2s;
}

.custom-nav-btn:hover:not(:disabled) {
  background: #2563eb;
}

.custom-nav-btn:disabled {
  background: #9ca3af;
  cursor: not-allowed;
}

.custom-page-btn {
  padding: 0.5rem 0.75rem;
  background: #f3f4f6;
  border: 1px solid #d1d5db;
  border-radius: 0.375rem;
  cursor: pointer;
  font-size: 0.875rem;
  transition: all 0.2s;
}

.custom-page-btn:hover:not(:disabled) {
  background: #e5e7eb;
  border-color: #9ca3af;
}

.custom-page-active {
  background: #10b981 !important;
  color: white !important;
  border-color: #10b981 !important;
}

.custom-page-active:hover {
  background: #059669 !important;
}

.mt-2 { margin-top: 0.5rem; }
.text-sm { font-size: 0.875rem; }
.text-gray-600 { color: #4b5563; }
.text-gray-500 { color: #6b7280; }
</style>
