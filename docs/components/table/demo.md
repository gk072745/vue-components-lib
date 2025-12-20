# Table Component Demos

<script setup>
import { ref, computed } from 'vue';

// Basic table data
const basicHeaders = [
  { text: "Name", key: "name", sortable: true },
  { text: "Email", key: "email", sortable: true },
  { text: "Age", key: "age", classes: "center-align", sortable: true },
  { text: "Department", key: "department" }
];

const basicData = ref([
  { _id: '1', name: "John Doe", email: "john@example.com", age: 30, department: "Engineering" },
  { _id: '2', name: "Jane Smith", email: "jane@example.com", age: 25, department: "Marketing" },
  { _id: '3', name: "Bob Johnson", email: "bob@example.com", age: 35, department: "Sales" },
  { _id: '4', name: "Alice Brown", email: "alice@example.com", age: 28, department: "HR" },
  { _id: '5', name: "Charlie Wilson", email: "charlie@example.com", age: 32, department: "Engineering" }
]);

// Table with filtering
const filterHeaders = [
  { text: "Name", key: "name", sortable: true },
  { 
    text: "Department", 
    key: "department",
    filterable: true,
    filter: [
      { text: "Engineering", value: "Engineering" },
      { text: "Marketing", value: "Marketing" },
      { text: "Sales", value: "Sales" },
      { text: "HR", value: "HR" }
    ]
  },
  { text: "Status", key: "status", classes: "center-align" }
];

const filterData = ref([
  { _id: '1', name: "John Doe", department: "Engineering", status: "Active" },
  { _id: '2', name: "Jane Smith", department: "Marketing", status: "Active" },
  { _id: '3', name: "Bob Johnson", department: "Sales", status: "Inactive" },
  { _id: '4', name: "Alice Brown", department: "HR", status: "Active" },
  { _id: '5', name: "Charlie Wilson", department: "Engineering", status: "Active" }
]);

// Table with selection
const selectionHeaders = [
  { text: "Name", key: "name", sortable: true },
  { text: "Email", key: "email" },
  { text: "Department", key: "department" },
  { text: "Status", key: "status", classes: "center-align" }
];

const selectionData = ref([
  { _id: '1', name: "John Doe", email: "john@example.com", department: "Engineering", status: "Active" },
  { _id: '2', name: "Jane Smith", email: "jane@example.com", department: "Marketing", status: "Active" },
  { _id: '3', name: "Bob Johnson", email: "bob@example.com", department: "Sales", status: "Inactive" }
]);

const selectedRows = ref([]);

// Custom cell data
const customHeaders = [
  { text: "Name", key: "name", sortable: true },
  { text: "Email", key: "email" },
  { text: "Status", key: "status" },
  { text: "Actions", key: "actions", classes: "center-align" }
];

const customData = ref([
  { _id: '1', name: "John Doe", email: "john@example.com", status: "Active" },
  { _id: '2', name: "Jane Smith", email: "jane@example.com", status: "Inactive" },
  { _id: '3', name: "Bob Johnson", email: "bob@example.com", status: "Active" }
]);

// Custom width example
const widthHeaders = [
  { text: "Name", key: "name", width: "200px" },
  { text: "Email", key: "email", width: "250px" },
  { text: "Role", key: "role", width: "150px" },
  { text: "Status", key: "status" }
];

const widthData = ref([
  { _id: '1', name: "John Doe", email: "john@example.com", role: "Developer", status: "Active" },
  { _id: '2', name: "Jane Smith", email: "jane@example.com", role: "Designer", status: "Active" },
  { _id: '3', name: "Bob Johnson", email: "bob@example.com", role: "Manager", status: "Away" }
]);

// Event handlers
const handleCellClick = (rowData, cell) => {
  console.log('Cell clicked:', rowData, cell);
};

const handleSelect = (selected) => {
  selectedRows.value = selected;
  console.log('Selected rows:', selected);
};

const editUser = (user) => {
  console.log('Edit user:', user);
};

const deleteUser = (user) => {
  console.log('Delete user:', user);
};

const loadMoreData = () => {
  console.log('Loading more data...');
};

// Async table with infinite scroll
const asyncScrollHeaders = [
  { text: "ID", key: "id", sortable: true },
  { text: "Name", key: "name", sortable: true },
  { 
    text: "Department", 
    key: "department",
    filterable: true,
    filter: [
      { text: "Engineering", value: "Engineering" },
      { text: "Marketing", value: "Marketing" },
      { text: "Sales", value: "Sales" },
      { text: "HR", value: "HR" }
    ]
  },
  { text: "Status", key: "status", classes: "center-align" }
];

// Generate initial data for async table (enough to create scroll)
const asyncScrollData = ref(
  Array.from({ length: 15 }, (_, i) => ({
    _id: String(i + 1),
    id: i + 1,
    name: `User ${i + 1}`,
    department: ['Engineering', 'Marketing', 'Sales', 'HR'][i % 4],
    status: i % 2 === 0 ? "Active" : "Inactive"
  }))
);

const asyncSortState = ref({ sortBy: null, sortOrder: null });
const asyncFilterState = ref({});
const asyncIsLoading = ref(false);
let asyncItemCounter = 16;

const handleAsyncSort = ({ header, sortBy, sortOrder }) => {
  asyncSortState.value = { sortBy, sortOrder };
  console.log('Async Sort:', sortBy, sortOrder);
  // In real app, fetch data from server with new sort parameters
};

const handleAsyncFilter = (filters) => {
  asyncFilterState.value = filters;
  console.log('Async Filters:', filters);
  // In real app, fetch data from server with new filter parameters
};

const loadMoreAsyncData = () => {
  if (asyncIsLoading.value) return;
  
  asyncIsLoading.value = true;
  console.log('Loading more async data...');
  
  // Simulate API call
  setTimeout(() => {
    const newItems = Array.from({ length: 10 }, (_, i) => ({
      _id: String(asyncItemCounter + i),
      id: asyncItemCounter + i,
      name: `User ${asyncItemCounter + i}`,
      department: ['Engineering', 'Marketing', 'Sales', 'HR'][(asyncItemCounter + i) % 4],
      status: (asyncItemCounter + i) % 2 === 0 ? "Active" : "Inactive"
    }));
    
    asyncScrollData.value.push(...newItems);
    asyncItemCounter += 10;
    asyncIsLoading.value = false;
  }, 1000);
};

// Scroll observer with loading state
const infiniteScrollHeaders = [
  { text: "ID", key: "id", sortable: true },
  { text: "Name", key: "name", sortable: true },
  { text: "Email", key: "email" },
  { text: "Status", key: "status", classes: "center-align" }
];

const infiniteScrollData = ref([
  { _id: '1', id: 1, name: "John Doe", email: "john@example.com", status: "Active" },
  { _id: '2', id: 2, name: "Jane Smith", email: "jane@example.com", status: "Active" },
  { _id: '3', id: 3, name: "Bob Johnson", email: "bob@example.com", status: "Inactive" },
  { _id: '4', id: 4, name: "Alice Brown", email: "alice@example.com", status: "Active" },
  { _id: '5', id: 5, name: "Charlie Wilson", email: "charlie@example.com", status: "Active" }
]);

const isLoading = ref(false);
let itemCounter = 6;

const loadMoreWithState = () => {
  if (isLoading.value) return;
  
  isLoading.value = true;
  console.log('Loading more data...');
  
  // Simulate API call
  setTimeout(() => {
    const newItems = Array.from({ length: 5 }, (_, i) => ({
      _id: String(itemCounter + i),
      id: itemCounter + i,
      name: `User ${itemCounter + i}`,
      email: `user${itemCounter + i}@example.com`,
      status: i % 2 === 0 ? "Active" : "Inactive"
    }));
    
    infiniteScrollData.value.push(...newItems);
    itemCounter += 5;
    isLoading.value = false;
  }, 1000);
};

// Table with pagination integration
const paginationHeaders = [
  { text: "ID", key: "id", sortable: true },
  { text: "Name", key: "name", sortable: true },
  { text: "Email", key: "email" },
  { text: "Department", key: "department" }
];

const paginationTableData = ref([
  { _id: '1', id: 1, name: "John Doe", email: "john@example.com", department: "Engineering" },
  { _id: '2', id: 2, name: "Jane Smith", email: "jane@example.com", department: "Marketing" },
  { _id: '3', id: 3, name: "Bob Johnson", email: "bob@example.com", department: "Sales" },
  { _id: '4', id: 4, name: "Alice Brown", email: "alice@example.com", department: "HR" },
  { _id: '5', id: 5, name: "Charlie Wilson", email: "charlie@example.com", department: "Engineering" },
  { _id: '6', id: 6, name: "Diana Prince", email: "diana@example.com", department: "Marketing" },
  { _id: '7', id: 7, name: "Edward Norton", email: "edward@example.com", department: "Sales" },
  { _id: '8', id: 8, name: "Fiona Gallagher", email: "fiona@example.com", department: "HR" },
  { _id: '9', id: 9, name: "George Martin", email: "george@example.com", department: "Engineering" },
  { _id: '10', id: 10, name: "Helen Troy", email: "helen@example.com", department: "Marketing" }
]);

const currentPage = ref(1);
const itemsPerPage = 3;
const totalPages = computed(() => Math.ceil(paginationTableData.value.length / itemsPerPage));
const paginatedData = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage;
  const end = start + itemsPerPage;
  return paginationTableData.value.slice(start, end);
});

const handlePageChange = (page) => {
  currentPage.value = page;
  console.log('Page changed to:', page);
};
</script>

## Basic Table

Simple table with sorting capabilities and hover effects.

```vue
<template>
  <OTable
    :headers="headers"
    :tableData="tableData"
    @cellClicked="handleCellClick"
  />
</template>

<script setup>
import { ref } from "vue";

const headers = [
  { text: "Name", key: "name", sortable: true },
  { text: "Email", key: "email", sortable: true },
  { text: "Age", key: "age", classes: "center-align", sortable: true },
  { text: "Department", key: "department" },
];

const tableData = ref([
  {
    _id: "1",
    name: "John Doe",
    email: "john@example.com",
    age: 30,
    department: "Engineering",
  },
  {
    _id: "2",
    name: "Jane Smith",
    email: "jane@example.com",
    age: 25,
    department: "Marketing",
  },
  {
    _id: "3",
    name: "Bob Johnson",
    email: "bob@example.com",
    age: 35,
    department: "Sales",
  },
]);

const handleCellClick = (rowData, cell) => {
  console.log("Cell clicked:", rowData, cell);
};
</script>
```

<div class="table-demo">
  <OTable 
    :headers="basicHeaders"
    :tableData="basicData"
    @cellClicked="handleCellClick"
  />
</div>

## Table with Sorting

Table with sortable columns. Click headers to sort (asc → desc → none).

```vue
<template>
  <OTable
    :headers="headers"
    :tableData="tableData"
    @cellClicked="handleCellClick"
  />
</template>

<script setup>
import { ref } from "vue";

const headers = [
  { text: "Name", key: "name", sortable: true },
  { text: "Email", key: "email", sortable: true },
  { text: "Age", key: "age", classes: "center-align", sortable: true },
  { text: "Department", key: "department" },
];

const tableData = ref([
  {
    _id: "1",
    name: "John Doe",
    email: "john@example.com",
    age: 30,
    department: "Engineering",
  },
  {
    _id: "2",
    name: "Jane Smith",
    email: "jane@example.com",
    age: 25,
    department: "Marketing",
  },
  {
    _id: "3",
    name: "Bob Johnson",
    email: "bob@example.com",
    age: 35,
    department: "Sales",
  },
]);
</script>
```

<div class="table-demo">
  <OTable 
    :headers="basicHeaders"
    :tableData="basicData"
    @cellClicked="handleCellClick"
  />
</div>

## Table with Filtering

Table with filterable columns. Click the filter icon to open filter menu.

```vue
<template>
  <OTable
    :headers="headers"
    :tableData="tableData"
    @cellClicked="handleCellClick"
  />
</template>

<script setup>
import { ref } from "vue";

const headers = [
  { text: "Name", key: "name", sortable: true },
  {
    text: "Department",
    key: "department",
    filterable: true,
    filter: [
      { text: "Engineering", value: "Engineering" },
      { text: "Marketing", value: "Marketing" },
      { text: "Sales", value: "Sales" },
      { text: "HR", value: "HR" },
    ],
  },
  { text: "Status", key: "status", classes: "center-align" },
];

const tableData = ref([
  { _id: "1", name: "John Doe", department: "Engineering", status: "Active" },
  { _id: "2", name: "Jane Smith", department: "Marketing", status: "Active" },
  { _id: "3", name: "Bob Johnson", department: "Sales", status: "Inactive" },
  { _id: "4", name: "Alice Brown", department: "HR", status: "Active" },
]);
</script>
```

<div class="table-demo">
  <OTable 
    :headers="filterHeaders"
    :tableData="filterData"
    @cellClicked="handleCellClick"
  />
</div>

## Table with Row Selection

Table with row selection checkboxes. Select individual rows or use "Select All" in header.

```vue
<template>
  <OTable
    :headers="headers"
    :tableData="tableData"
    :allowSelect="true"
    :selected="selectedRows"
    :rowKey="'_id'"
    @onSelect="handleSelect"
    @cellClicked="handleCellClick"
  />
</template>

<script setup>
import { ref } from "vue";

const headers = [
  { text: "Name", key: "name", sortable: true },
  { text: "Email", key: "email" },
  { text: "Department", key: "department" },
  { text: "Status", key: "status", classes: "center-align" },
];

const tableData = ref([
  {
    _id: "1",
    name: "John Doe",
    email: "john@example.com",
    department: "Engineering",
    status: "Active",
  },
  {
    _id: "2",
    name: "Jane Smith",
    email: "jane@example.com",
    department: "Marketing",
    status: "Active",
  },
  {
    _id: "3",
    name: "Bob Johnson",
    email: "bob@example.com",
    department: "Sales",
    status: "Inactive",
  },
]);

const selectedRows = ref([]);

const handleSelect = (selected) => {
  selectedRows.value = selected;
  console.log("Selected rows:", selected);
};
</script>
```

<div class="table-demo">
  <OTable 
    :headers="selectionHeaders"
    :tableData="selectionData"
    :allowSelect="true"
    :selected="selectedRows"
    :rowKey="'_id'"
    @onSelect="handleSelect"
    @cellClicked="handleCellClick"
  />
</div>

## Table with Custom Cell Content

Table with custom cell rendering using slots.

```vue
<template>
  <OTable
    :headers="headers"
    :tableData="tableData"
    @cellClicked="handleCellClick"
  >
    <template #cell-status="{ rowData }">
      <span :class="['status-badge', rowData.status.toLowerCase()]">
        {{ rowData.status }}
      </span>
    </template>

    <template #cell-actions="{ rowData }">
      <button @click="editUser(rowData)" class="edit-btn">Edit</button>
      <button @click="deleteUser(rowData)" class="delete-btn">Delete</button>
    </template>
  </OTable>
</template>

<script setup>
import { ref } from "vue";

const headers = [
  { text: "Name", key: "name", sortable: true },
  { text: "Email", key: "email" },
  { text: "Status", key: "status" },
  { text: "Actions", key: "actions", classes: "center-align" },
];

const tableData = ref([
  { _id: "1", name: "John Doe", email: "john@example.com", status: "Active" },
  {
    _id: "2",
    name: "Jane Smith",
    email: "jane@example.com",
    status: "Inactive",
  },
  { _id: "3", name: "Bob Johnson", email: "bob@example.com", status: "Active" },
]);

const editUser = (user) => {
  console.log("Edit user:", user);
};

const deleteUser = (user) => {
  console.log("Delete user:", user);
};
</script>
```

<div class="table-demo">
  <OTable 
    :headers="customHeaders"
    :tableData="customData"
    @cellClicked="handleCellClick"
  >
    <template #cell-status="{ rowData }">
      <span :class="['status-badge', rowData.status.toLowerCase()]">
        {{ rowData.status }}
      </span>
    </template>
    
    <template #cell-actions="{ rowData }">
      <button @click="editUser(rowData)" class="edit-btn">Edit</button>
      <button @click="deleteUser(rowData)" class="delete-btn">Delete</button>
    </template>
  </OTable>
</div>

## Table with Custom Column Widths

Table with custom column widths.

```vue
<template>
  <OTable :headers="headers" :tableData="data" :defaultCellWidth="'1fr'" />
</template>

<script setup>
import { ref } from "vue";

const headers = [
  { text: "Name", key: "name", width: "200px" },
  { text: "Email", key: "email", width: "250px" },
  { text: "Role", key: "role", width: "150px" },
  { text: "Status", key: "status" },
];

const data = ref([
  {
    _id: "1",
    name: "John Doe",
    email: "john@example.com",
    role: "Developer",
    status: "Active",
  },
  {
    _id: "2",
    name: "Jane Smith",
    email: "jane@example.com",
    role: "Designer",
    status: "Active",
  },
  {
    _id: "3",
    name: "Bob Johnson",
    email: "bob@example.com",
    role: "Manager",
    status: "Away",
  },
]);
</script>
```

<div class="table-demo">
  <OTable
    :headers="widthHeaders"
    :tableData="widthData"
    :defaultCellWidth="'1fr'"
  />
</div>

## Table with Custom Headers

Table with custom header content using header slots.

```vue
<template>
  <OTable
    :headers="headers"
    :tableData="tableData"
    @cellClicked="handleCellClick"
  >
    <template #header-name="{ header }">
      <div class="custom-header">
        <span>{{ header.text }}</span>
        <span class="required">*</span>
      </div>
    </template>

    <template #header-email="{ header }">
      <div class="custom-header">
        <span>{{ header.text }}</span>
        <span class="info-icon">ℹ️</span>
      </div>
    </template>
  </OTable>
</template>

<script setup>
import { ref } from "vue";

const headers = [
  { text: "Name", key: "name", sortable: true },
  { text: "Email", key: "email", sortable: true },
  { text: "Age", key: "age", classes: "center-align", sortable: true },
];

const tableData = ref([
  { _id: "1", name: "John Doe", email: "john@example.com", age: 30 },
  { _id: "2", name: "Jane Smith", email: "jane@example.com", age: 25 },
  { _id: "3", name: "Bob Johnson", email: "bob@example.com", age: 35 },
]);
</script>
```

<div class="table-demo">
  <OTable 
    :headers="basicHeaders"
    :tableData="basicData"
    @cellClicked="handleCellClick"
  >
    <template #header-name="{ header }">
      <div class="custom-header">
        <span>{{ header.text }}</span>
        <span class="required">*</span>
      </div>
    </template>
    
    <template #header-email="{ header }">
      <div class="custom-header">
        <span>{{ header.text }}</span>
        <span class="info-icon">ℹ️</span>
      </div>
    </template>
  </OTable>
</div>

## Table with Infinite Scroll

Table with infinite scroll functionality for loading more data.

```vue
<template>
  <OTable
    :headers="headers"
    :tableData="tableData"
    :enableInfiniteScroll="true"
    @scrolledToEndInTable="loadMoreData"
  />
</template>

<script setup>
import { ref } from "vue";

const headers = [
  { text: "Name", key: "name", sortable: true },
  { text: "Email", key: "email", sortable: true },
  { text: "Age", key: "age", classes: "center-align", sortable: true },
  { text: "Department", key: "department" },
];

const tableData = ref([
  {
    _id: "1",
    name: "John Doe",
    email: "john@example.com",
    age: 30,
    department: "Engineering",
  },
  {
    _id: "2",
    name: "Jane Smith",
    email: "jane@example.com",
    age: 25,
    department: "Marketing",
  },
  {
    _id: "3",
    name: "Bob Johnson",
    email: "bob@example.com",
    age: 35,
    department: "Sales",
  },
]);

const loadMoreData = () => {
  console.log("Loading more data...");
  // In a real application, you would fetch more data from an API
  // and append it to tableData
};
</script>
```

<div class="table-demo">
  <OTable 
    :headers="basicHeaders"
    :tableData="basicData"
    :enableInfiniteScroll="true"
    @scrolledToEndInTable="loadMoreData"
  />
</div>

## Table with Custom Render Function

Table using `render` function to transform cell data before display.

```vue
<template>
  <OTable :headers="headers" :tableData="data" />
</template>

<script setup>
import { ref } from "vue";

const formatCurrency = (rowData) => {
  const value = rowData.salary;
  if (!value && value !== 0) return "-";
  return `$${parseFloat(value).toFixed(2)}`;
};

const headers = [
  { text: "Name", key: "name" },
  {
    text: "Salary",
    key: "salary",
    render: formatCurrency,
    classes: "right-align",
  },
];

const data = ref([
  { _id: "1", name: "John Doe", salary: 75000 },
  { _id: "2", name: "Jane Smith", salary: 82000 },
  { _id: "3", name: "Bob Johnson", salary: 65000 },
]);
</script>
```

<div class="table-demo">
  <OTable
    :headers="[
      { text: 'Name', key: 'name' },
      { text: 'Salary', key: 'salary', render: (rowData) => `$${parseFloat(rowData.salary || 0).toFixed(2)}`, classes: 'right-align' }
    ]"
    :tableData="[
      { _id: '1', name: 'John Doe', salary: 75000 },
      { _id: '2', name: 'Jane Smith', salary: 82000 },
      { _id: '3', name: 'Bob Johnson', salary: 65000 }
    ]"
  />
</div>

## Table with Infinite Scroll and Loading State

Table with infinite scroll that shows loading state while fetching more data.

```vue
<template>
  <div>
    <OTable
      :headers="headers"
      :tableData="tableData"
      :enableInfiniteScroll="true"
      @scrolledToEndInTable="loadMoreData"
    />
    <div v-if="isLoading" class="loading-indicator">Loading more data...</div>
  </div>
</template>

<script setup>
import { ref } from "vue";

const headers = [
  { text: "ID", key: "id", sortable: true },
  { text: "Name", key: "name", sortable: true },
  { text: "Email", key: "email" },
  { text: "Status", key: "status", classes: "center-align" },
];

const tableData = ref([
  {
    _id: "1",
    id: 1,
    name: "John Doe",
    email: "john@example.com",
    status: "Active",
  },
  {
    _id: "2",
    id: 2,
    name: "Jane Smith",
    email: "jane@example.com",
    status: "Active",
  },
  {
    _id: "3",
    id: 3,
    name: "Bob Johnson",
    email: "bob@example.com",
    status: "Inactive",
  },
]);

const isLoading = ref(false);
let itemCounter = 4;

const loadMoreData = () => {
  if (isLoading.value) return;

  isLoading.value = true;

  // Simulate API call
  setTimeout(() => {
    const newItems = Array.from({ length: 5 }, (_, i) => ({
      _id: String(itemCounter + i),
      id: itemCounter + i,
      name: `User ${itemCounter + i}`,
      email: `user${itemCounter + i}@example.com`,
      status: i % 2 === 0 ? "Active" : "Inactive",
    }));

    tableData.value.push(...newItems);
    itemCounter += 5;
    isLoading.value = false;
  }, 1000);
};
</script>
```

<div class="table-demo">
  <OTable 
    :headers="infiniteScrollHeaders"
    :tableData="infiniteScrollData"
    :enableInfiniteScroll="true"
    @scrolledToEndInTable="loadMoreWithState"
  />
  <div v-if="isLoading" class="loading-indicator">
    Loading more data...
  </div>
</div>

## Table with Pagination Component

Table integrated with OPagination component for page-based navigation.

```vue
<template>
  <div>
    <OTable
      :headers="headers"
      :tableData="paginatedData"
      :enableInfiniteScroll="false"
      @cellClicked="handleCellClick"
    />
    <div class="pagination-wrapper">
      <OPagination
        v-model="currentPage"
        :total-pages="totalPages"
        @update:model-value="handlePageChange"
      />
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from "vue";

const headers = [
  { text: "ID", key: "id", sortable: true },
  { text: "Name", key: "name", sortable: true },
  { text: "Email", key: "email" },
  { text: "Department", key: "department" },
];

const tableData = ref([
  {
    _id: "1",
    id: 1,
    name: "John Doe",
    email: "john@example.com",
    department: "Engineering",
  },
  {
    _id: "2",
    id: 2,
    name: "Jane Smith",
    email: "jane@example.com",
    department: "Marketing",
  },
  {
    _id: "3",
    id: 3,
    name: "Bob Johnson",
    email: "bob@example.com",
    department: "Sales",
  },
  {
    _id: "4",
    id: 4,
    name: "Alice Brown",
    email: "alice@example.com",
    department: "HR",
  },
  {
    _id: "5",
    id: 5,
    name: "Charlie Wilson",
    email: "charlie@example.com",
    department: "Engineering",
  },
  {
    _id: "6",
    id: 6,
    name: "Diana Prince",
    email: "diana@example.com",
    department: "Marketing",
  },
  {
    _id: "7",
    id: 7,
    name: "Edward Norton",
    email: "edward@example.com",
    department: "Sales",
  },
  {
    _id: "8",
    id: 8,
    name: "Fiona Gallagher",
    email: "fiona@example.com",
    department: "HR",
  },
  {
    _id: "9",
    id: 9,
    name: "George Martin",
    email: "george@example.com",
    department: "Engineering",
  },
  {
    _id: "10",
    id: 10,
    name: "Helen Troy",
    email: "helen@example.com",
    department: "Marketing",
  },
]);

const currentPage = ref(1);
const itemsPerPage = 3;
const totalPages = computed(() =>
  Math.ceil(tableData.value.length / itemsPerPage)
);
const paginatedData = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage;
  const end = start + itemsPerPage;
  return tableData.value.slice(start, end);
});

const handlePageChange = (page) => {
  currentPage.value = page;
  console.log("Page changed to:", page);
};
</script>
```

<div class="table-demo">
  <OTable 
    :headers="paginationHeaders"
    :tableData="paginatedData"
    :enableInfiniteScroll="false"
    @cellClicked="handleCellClick"
  />
  <div class="pagination-wrapper">
    <OPagination
      v-model="currentPage"
      :total-pages="totalPages"
      @update:model-value="handlePageChange"
    />
  </div>
</div>

## Async Table with Server-side Sorting, Filtering, and Infinite Scroll

Table configured for server-side data handling with async mode, including infinite scroll functionality. Scroll to the bottom to load more data.

```vue
<template>
  <div class="async-table-wrapper">
    <div class="async-table-container">
      <OTable
        :headers="headers"
        :tableData="tableData"
        :async="true"
        :sort="sortState"
        :filters="filterState"
        :enableInfiniteScroll="true"
        @onSort="handleSort"
        @onFilter="handleFilter"
        @scrolledToEndInTable="loadMoreData"
      />
    </div>
    <div v-if="isLoading" class="loading-indicator">Loading more data...</div>
  </div>
</template>

<script setup>
import { ref } from "vue";

const headers = [
  { text: "ID", key: "id", sortable: true },
  { text: "Name", key: "name", sortable: true },
  {
    text: "Department",
    key: "department",
    filterable: true,
    filter: [
      { text: "Engineering", value: "Engineering" },
      { text: "Marketing", value: "Marketing" },
      { text: "Sales", value: "Sales" },
      { text: "HR", value: "HR" },
    ],
  },
  { text: "Status", key: "status", classes: "center-align" },
];

// Initial data - enough to create scrollable area
const tableData = ref(
  Array.from({ length: 15 }, (_, i) => ({
    _id: String(i + 1),
    id: i + 1,
    name: `User ${i + 1}`,
    department: ["Engineering", "Marketing", "Sales", "HR"][i % 4],
    status: i % 2 === 0 ? "Active" : "Inactive",
  }))
);

const sortState = ref({ sortBy: null, sortOrder: null });
const filterState = ref({});
const isLoading = ref(false);
let itemCounter = 16;

const handleSort = ({ header, sortBy, sortOrder }) => {
  sortState.value = { sortBy, sortOrder };
  console.log("Sort:", sortBy, sortOrder);
  // In real app, fetch data from server with new sort parameters
  // Reset and fetch first page
  itemCounter = 16;
  tableData.value = Array.from({ length: 15 }, (_, i) => ({
    _id: String(i + 1),
    id: i + 1,
    name: `User ${i + 1}`,
    department: ["Engineering", "Marketing", "Sales", "HR"][i % 4],
    status: i % 2 === 0 ? "Active" : "Inactive",
  }));
};

const handleFilter = (filters) => {
  filterState.value = filters;
  console.log("Filters:", filters);
  // In real app, fetch data from server with new filter parameters
  // Reset and fetch first page
  itemCounter = 16;
  tableData.value = Array.from({ length: 15 }, (_, i) => ({
    _id: String(i + 1),
    id: i + 1,
    name: `User ${i + 1}`,
    department: ["Engineering", "Marketing", "Sales", "HR"][i % 4],
    status: i % 2 === 0 ? "Active" : "Inactive",
  }));
};

const loadMoreData = () => {
  if (isLoading.value) return;

  isLoading.value = true;
  console.log("Loading more data from server...");

  // Simulate API call to fetch more data
  setTimeout(() => {
    const newItems = Array.from({ length: 10 }, (_, i) => ({
      _id: String(itemCounter + i),
      id: itemCounter + i,
      name: `User ${itemCounter + i}`,
      department: ["Engineering", "Marketing", "Sales", "HR"][
        (itemCounter + i) % 4
      ],
      status: (itemCounter + i) % 2 === 0 ? "Active" : "Inactive",
    }));

    tableData.value.push(...newItems);
    itemCounter += 10;
    isLoading.value = false;
  }, 1000);
};
</script>
```

<div class="async-table-wrapper">
  <div class="async-table-container">
    <OTable 
      :headers="asyncScrollHeaders"
      :tableData="asyncScrollData"
      :async="true"
      :sort="asyncSortState"
      :filters="asyncFilterState"
      :enableInfiniteScroll="true"
      @onSort="handleAsyncSort"
      @onFilter="handleAsyncFilter"
      @scrolledToEndInTable="loadMoreAsyncData"
    />
  </div>
  <div v-if="asyncIsLoading" class="loading-indicator">
    Loading more data from server...
  </div>
</div>

<style scoped>
.table-demo {
  margin: 1.5rem 0;
  border: 1px solid #e5e7eb;
  border-radius: 0.5rem;
  overflow: hidden;
  max-height: 400px;
}

.table-demo-wrapper {
  margin: 1.5rem 0;
  display: flex;
  flex-direction: column;
  height: 500px;
  overflow: hidden;
  border: 1px solid #e5e7eb;
  border-radius: 0.5rem;
}

.table-demo-wrapper .table-demo {
  flex: 1;
  flex-grow: 1;
  min-height: 0;
  margin: 0;
  max-height: none;
  height: 100%;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.async-table-wrapper {
  margin: 1.5rem 0;
  display: flex;
  flex-direction: column;
  height: 500px;
  border: 1px solid #e5e7eb;
  border-radius: 0.5rem;
  overflow: hidden;
}

.async-table-container {
  flex: 1;
  flex-grow: 1;
  min-height: 0;
  overflow: hidden;
  width: 100%;
  display: flex;
  flex-direction: column;
}

.status-badge {
  padding: 0.25rem 0.5rem;
  border-radius: 0.25rem;
  font-size: 0.75rem;
  font-weight: 600;
}

.status-badge.active {
  background: #10b981;
  color: white;
}

.status-badge.inactive {
  background: #ef4444;
  color: white;
}

.edit-btn, .delete-btn {
  padding: 0.25rem 0.5rem;
  margin: 0 0.25rem;
  border: none;
  border-radius: 0.25rem;
  cursor: pointer;
  font-size: 0.75rem;
}

.edit-btn {
  background: #3b82f6;
  color: white;
}

.delete-btn {
  background: #ef4444;
  color: white;
}

.custom-header {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.required {
  color: #ef4444;
  font-weight: bold;
}

.info-icon {
  font-size: 0.75rem;
  cursor: help;
}

.loading-indicator {
  padding: 1rem;
  text-align: center;
  color: #6b7280;
  font-size: 0.875rem;
  background: #f9fafb;
  border-top: 1px solid #e5e7eb;
}

.pagination-wrapper {
  display: flex;
  justify-content: center;
  padding: 1rem;
  background: #ffffff;
  border-top: 1px solid #e5e7eb;
}

.async-table-wrapper {
  margin: 1.5rem 0;
  display: flex;
  flex-direction: column;
  height: 500px;
  border: 1px solid #e5e7eb;
  border-radius: 0.5rem;
  overflow: hidden;
}

.async-table-container {
  flex: 1;
  flex-grow: 1;
  min-height: 0;
  overflow: hidden;
  width: 100%;
  display: flex;
  flex-direction: column;
}
</style>
