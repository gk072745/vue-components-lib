# Table Component Demos

<script setup>
import { ref, computed } from 'vue';

// Sample data for demos
const basicHeaders = [
  { text: "Name", key: "name", sortable: true },
  { text: "Email", key: "email", sortable: true },
  { text: "Age", key: "age", classes: "center", sortable: true },
  { text: "Department", key: "department" }
];

const basicData = ref([
  { name: "John Doe", email: "john@example.com", age: 30, department: "Engineering" },
  { name: "Jane Smith", email: "jane@example.com", age: 25, department: "Marketing" },
  { name: "Bob Johnson", email: "bob@example.com", age: 35, department: "Sales" },
  { name: "Alice Brown", email: "alice@example.com", age: 28, department: "HR" },
  { name: "Charlie Wilson", email: "charlie@example.com", age: 32, department: "Engineering" }
]);

const paginationHeaders = [
  { text: "ID", key: "id", sortable: true },
  { text: "Name", key: "name", sortable: true },
  { text: "Email", key: "email" },
  { text: "Status", key: "status", classes: "center" }
];

const paginationData = ref([
  { id: 1, name: "John Doe", email: "john@example.com", status: "Active" },
  { id: 2, name: "Jane Smith", email: "jane@example.com", status: "Active" },
  { id: 3, name: "Bob Johnson", email: "bob@example.com", status: "Inactive" },
  { id: 4, name: "Alice Brown", email: "alice@example.com", status: "Active" },
  { id: 5, name: "Charlie Wilson", email: "charlie@example.com", status: "Active" },
  { id: 6, name: "Diana Prince", email: "diana@example.com", status: "Inactive" },
  { id: 7, name: "Edward Norton", email: "edward@example.com", status: "Active" },
  { id: 8, name: "Fiona Gallagher", email: "fiona@example.com", status: "Active" }
]);

const customHeaders = [
  { text: "Name", key: "name", sortable: true },
  { text: "Email", key: "email" },
  { text: "Status", key: "status" },
  { text: "Actions", key: "actions", classes: "center" }
];

const customData = ref([
  { name: "John Doe", email: "john@example.com", status: "Active" },
  { name: "Jane Smith", email: "jane@example.com", status: "Inactive" },
  { name: "Bob Johnson", email: "bob@example.com", status: "Active" }
]);

// Pagination state
const currentPage = ref(1);
const itemsPerPage = 3;
const totalItems = computed(() => paginationData.value.length);

// Event handlers
const handleCellClick = (rowData, cell) => {
  console.log('Cell clicked:', rowData, cell);
};

const handlePageChange = (page) => {
  currentPage.value = page;
};

const handleSort = ({ key, direction }) => {
  console.log('Sort:', key, direction);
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
</script>

## Basic Table

Simple table with sorting capabilities and hover effects.

### Code Example

```vue
<template>
  <OTable 
    :headers="headers"
    :tableData="tableData"
    @cellClicked="handleCellClick"
  />
</template>

<script setup>
import { ref } from 'vue';

const headers = [
  { text: "Name", key: "name", sortable: true },
  { text: "Email", key: "email", sortable: true },
  { text: "Age", key: "age", classes: "center", sortable: true },
  { text: "Department", key: "department" }
];

const tableData = ref([
  { name: "John Doe", email: "john@example.com", age: 30, department: "Engineering" },
  { name: "Jane Smith", email: "jane@example.com", age: 25, department: "Marketing" },
  { name: "Bob Johnson", email: "bob@example.com", age: 35, department: "Sales" }
]);

const handleCellClick = (rowData, cell) => {
  console.log('Cell clicked:', rowData, cell);
};
</script>
```

### Demo

<div class="table-demo">
  <OTable 
    :headers="basicHeaders"
    :tableData="basicData"
    @cellClicked="handleCellClick"
  />
</div>

## Table with Pagination

Table with built-in pagination controls.

### Code Example

```vue
<template>
  <OTable 
    :headers="headers"
    :tableData="tableData"
    :enablePagination="true"
    :itemsPerPage="3"
    :currentPage="currentPage"
    :totalItems="totalItems"
    @onPageChange="handlePageChange"
  />
</template>

<script setup>
import { ref, computed } from 'vue';

const headers = [
  { text: "ID", key: "id", sortable: true },
  { text: "Name", key: "name", sortable: true },
  { text: "Email", key: "email" },
  { text: "Status", key: "status", classes: "center" }
];

const tableData = ref([
  { id: 1, name: "John Doe", email: "john@example.com", status: "Active" },
  { id: 2, name: "Jane Smith", email: "jane@example.com", status: "Active" },
  { id: 3, name: "Bob Johnson", email: "bob@example.com", status: "Inactive" },
  { id: 4, name: "Alice Brown", email: "alice@example.com", status: "Active" },
  { id: 5, name: "Charlie Wilson", email: "charlie@example.com", status: "Active" }
]);

const currentPage = ref(1);
const totalItems = computed(() => tableData.value.length);

const handlePageChange = (page) => {
  currentPage.value = page;
};
</script>
```

### Demo

<div class="table-demo">
  <OTable 
    :headers="paginationHeaders"
    :tableData="paginationData"
    :enablePagination="true"
    :itemsPerPage="3"
    :currentPage="currentPage"
    :totalItems="totalItems"
    @onPageChange="handlePageChange"
  />
</div>

## Table with Custom Cell Content

Table with custom cell rendering using slots.

### Code Example

```vue
<template>
  <OTable 
    :headers="headers"
    :tableData="tableData"
    @cellClicked="handleCellClick"
  >
    <!-- Custom cell for status column -->
    <template #cell-status="{ rowData }">
      <span :class="['status-badge', rowData.status.toLowerCase()]">
        {{ rowData.status }}
      </span>
    </template>
    
    <!-- Custom cell for actions column -->
    <template #cell-actions="{ rowData }">
      <button @click="editUser(rowData)" class="edit-btn">Edit</button>
      <button @click="deleteUser(rowData)" class="delete-btn">Delete</button>
    </template>
  </OTable>
</template>

<script setup>
import { ref } from 'vue';

const headers = [
  { text: "Name", key: "name", sortable: true },
  { text: "Email", key: "email" },
  { text: "Status", key: "status" },
  { text: "Actions", key: "actions", classes: "center" }
];

const tableData = ref([
  { name: "John Doe", email: "john@example.com", status: "Active" },
  { name: "Jane Smith", email: "jane@example.com", status: "Inactive" },
  { name: "Bob Johnson", email: "bob@example.com", status: "Active" }
]);

const handleCellClick = (rowData, cell) => {
  console.log('Cell clicked:', rowData, cell);
};

const editUser = (user) => {
  console.log('Edit user:', user);
};

const deleteUser = (user) => {
  console.log('Delete user:', user);
};
</script>

<style scoped>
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
</style>
```

### Demo

<div class="table-demo">
  <OTable 
    :headers="customHeaders"
    :tableData="customData"
    @cellClicked="handleCellClick"
  >
    <!-- Custom cell for status column -->
    <template #cell-status="{ rowData }">
      <span :class="['status-badge', rowData.status.toLowerCase()]">
        {{ rowData.status }}
      </span>
    </template>
    
    <!-- Custom cell for actions column -->
    <template #cell-actions="{ rowData }">
      <button @click="editUser(rowData)" class="edit-btn">Edit</button>
      <button @click="deleteUser(rowData)" class="delete-btn">Delete</button>
    </template>
  </OTable>
</div>

## Table with Alternate Row Colors

Table with alternating row background colors for better readability.

### Code Example

```vue
<template>
  <OTable 
    :headers="headers"
    :tableData="tableData"
    :isAlternateRowColored="true"
    @cellClicked="handleCellClick"
  />
</template>

<script setup>
import { ref } from 'vue';

const headers = [
  { text: "Name", key: "name", sortable: true },
  { text: "Email", key: "email", sortable: true },
  { text: "Age", key: "age", classes: "center", sortable: true },
  { text: "Department", key: "department" }
];

const tableData = ref([
  { name: "John Doe", email: "john@example.com", age: 30, department: "Engineering" },
  { name: "Jane Smith", email: "jane@example.com", age: 25, department: "Marketing" },
  { name: "Bob Johnson", email: "bob@example.com", age: 35, department: "Sales" },
  { name: "Alice Brown", email: "alice@example.com", age: 28, department: "HR" },
  { name: "Charlie Wilson", email: "charlie@example.com", age: 32, department: "Engineering" }
]);

const handleCellClick = (rowData, cell) => {
  console.log('Cell clicked:', rowData, cell);
};
</script>
```

### Demo

<div class="table-demo">
  <OTable 
    :headers="basicHeaders"
    :tableData="basicData"
    :isAlternateRowColored="true"
    @cellClicked="handleCellClick"
  />
</div>

## Table with Infinite Scroll

Table with infinite scroll functionality for loading more data.

### Code Example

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
import { ref } from 'vue';

const headers = [
  { text: "Name", key: "name", sortable: true },
  { text: "Email", key: "email", sortable: true },
  { text: "Age", key: "age", classes: "center", sortable: true },
  { text: "Department", key: "department" }
];

const tableData = ref([
  { name: "John Doe", email: "john@example.com", age: 30, department: "Engineering" },
  { name: "Jane Smith", email: "jane@example.com", age: 25, department: "Marketing" },
  { name: "Bob Johnson", email: "bob@example.com", age: 35, department: "Sales" }
]);

const loadMoreData = () => {
  // Simulate loading more data
  console.log('Loading more data...');
  // In a real application, you would fetch more data from an API
  // and append it to tableData
};
</script>
```

### Demo

<div class="table-demo">
  <OTable 
    :headers="basicHeaders"
    :tableData="basicData"
    :enableInfiniteScroll="true"
    @scrolledToEndInTable="loadMoreData"
  />
</div>

## Async Table with Server-side Sorting

Table configured for server-side data handling with async mode.

### Code Example

```vue
<template>
  <OTable 
    :headers="headers"
    :tableData="tableData"
    :async="true"
    :enablePagination="true"
    :currentPage="currentPage"
    :totalItems="totalItems"
    @onSort="handleSort"
    @onPageChange="handlePageChange"
  />
</template>

<script setup>
import { ref, onMounted } from 'vue';

const headers = [
  { text: "Name", key: "name", sortable: true },
  { text: "Email", key: "email", sortable: true },
  { text: "Created", key: "createdAt", sortable: true }
];

const tableData = ref([]);
const currentPage = ref(1);
const totalItems = ref(0);
const sortKey = ref(null);
const sortDirection = ref('asc');

const fetchData = async () => {
  // Simulate API call
  const response = await fetch(`/api/users?page=${currentPage.value}&sort=${sortKey.value}&direction=${sortDirection.value}`);
  const data = await response.json();
  
  tableData.value = data.users;
  totalItems.value = data.total;
};

const handleSort = ({ key, direction }) => {
  sortKey.value = key;
  sortDirection.value = direction;
  fetchData();
};

const handlePageChange = (page) => {
  currentPage.value = page;
  fetchData();
};

onMounted(() => {
  fetchData();
});
</script>
```

### Demo

<div class="table-demo">
  <OTable 
    :headers="paginationHeaders"
    :tableData="paginationData"
    :async="true"
    :enablePagination="true"
    :currentPage="currentPage"
    :totalItems="totalItems"
    @onSort="handleSort"
    @onPageChange="handlePageChange"
  />
</div>

## Table with Custom Headers

Table with custom header content using header slots.

### Code Example

```vue
<template>
  <OTable 
    :headers="headers"
    :tableData="tableData"
    @cellClicked="handleCellClick"
  >
    <!-- Custom header for name column -->
    <template #header-name="{ cell }">
      <div class="custom-header">
        <span>{{ cell.text }}</span>
        <span class="required">*</span>
      </div>
    </template>
    
    <!-- Custom header for email column -->
    <template #header-email="{ cell }">
      <div class="custom-header">
        <span>{{ cell.text }}</span>
        <span class="info-icon">ℹ️</span>
      </div>
    </template>
  </OTable>
</template>

<script setup>
import { ref } from 'vue';

const headers = [
  { text: "Name", key: "name", sortable: true },
  { text: "Email", key: "email", sortable: true },
  { text: "Age", key: "age", classes: "center", sortable: true }
];

const tableData = ref([
  { name: "John Doe", email: "john@example.com", age: 30 },
  { name: "Jane Smith", email: "jane@example.com", age: 25 },
  { name: "Bob Johnson", email: "bob@example.com", age: 35 }
]);

const handleCellClick = (rowData, cell) => {
  console.log('Cell clicked:', rowData, cell);
};
</script>

<style scoped>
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
</style>
```

### Demo

<div class="table-demo">
  <OTable 
    :headers="basicHeaders"
    :tableData="basicData"
    @cellClicked="handleCellClick"
  >
    <!-- Custom header for name column -->
    <template #header-name="{ cell }">
      <div class="custom-header">
        <span>{{ cell.text }}</span>
        <span class="required">*</span>
      </div>
    </template>
    
    <!-- Custom header for email column -->
    <template #header-email="{ cell }">
      <div class="custom-header">
        <span>{{ cell.text }}</span>
        <span class="info-icon">ℹ️</span>
      </div>
    </template>
  </OTable>
</div>

<style scoped>
.table-demo {
  margin: 20px 0;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  overflow: hidden;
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
</style>
