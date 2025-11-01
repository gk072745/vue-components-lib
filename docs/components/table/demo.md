# Table Component Demo

This page demonstrates the Table component with various configurations and examples.

## Basic Table

A simple table with static data.

```vue
<template>
  <OTable
    :headers="headers"
    :tableData="data"
    @cellClicked="handleCellClick"
  />
</template>

<script setup>
import { ref } from 'vue'

const headers = [
  { text: "Name", key: "name", classes: ["center"] },
  { text: "Email", key: "email" },
  { text: "Role", key: "role" },
  { text: "Status", key: "status", headerClasses: ["right"] }
]

const data = [
  { name: "John Doe", email: "john@example.com", role: "Developer", status: "Active" },
  { name: "Jane Smith", email: "jane@example.com", role: "Designer", status: "Active" },
  { name: "Bob Johnson", email: "bob@example.com", role: "Manager", status: "Away" },
  { name: "Alice Brown", email: "alice@example.com", role: "Developer", status: "Inactive" },
  { name: "Charlie Wilson", email: "charlie@example.com", role: "Designer", status: "Active" }
]

const handleCellClick = (rowData, cell) => {
  console.log('Cell clicked:', rowData, cell)
}
</script>
```

<OTable
  :headers="[
    { text: 'Name', key: 'name', classes: ['center'] },
    { text: 'Email', key: 'email' },
    { text: 'Role', key: 'role' },
    { text: 'Status', key: 'status', headerClasses: ['right'] }
  ]"
  :tableData="[
    { name: 'John Doe', email: 'john@example.com', role: 'Developer', status: 'Active' },
    { name: 'Jane Smith', email: 'jane@example.com', role: 'Designer', status: 'Active' },
    { name: 'Bob Johnson', email: 'bob@example.com', role: 'Manager', status: 'Away' },
    { name: 'Alice Brown', email: 'alice@example.com', role: 'Developer', status: 'Inactive' },
    { name: 'Charlie Wilson', email: 'charlie@example.com', role: 'Designer', status: 'Active' }
  ]"
  :defaultCellWidth="'10rem'"
/>

## Table with Pagination

This example demonstrates the pagination functionality.

```vue
<template>
  <OTable
    :headers="headers"
    :tableData="data"
    :enablePagination="true"
    :itemsPerPage="2"
    :currentPage="currentPage"
    :totalItems="totalItems"
    :async="true"
    @onPageChange="handlePageChange"
  />
</template>

<script setup>
import { ref } from 'vue'

const headers = [
  { text: "Name", key: "name", classes: "center", sortable: true },
  { text: "Email", key: "email", sortable: true },
  { text: "Role", key: "role", sortable: true },
  { text: "Status", key: "status", headerClasses: "right", sortable: true }
]

const data = [
  { name: "John Doe", email: "john@example.com", role: "Developer", status: "Active" },
  { name: "Jane Smith", email: "jane@example.com", role: "Designer", status: "Active" },
  { name: "Bob Johnson", email: "bob@example.com", role: "Manager", status: "Away" },
  { name: "Alice Brown", email: "alice@example.com", role: "Developer", status: "Inactive" },
  { name: "Charlie Wilson", email: "charlie@example.com", role: "Designer", status: "Active" }
]

const currentPage = ref(1)
const totalItems = ref(5)

const handlePageChange = (page) => {
  currentPage.value = page
  // In a real application, you would fetch the data for the new page here
  console.log('Page changed to:', page)
}
</script>
```

<OTable
  :headers="[
    { text: 'Name', key: 'name', classes: 'center', sortable: true },
    { text: 'Email', key: 'email', sortable: true },
    { text: 'Role', key: 'role', sortable: true },
    { text: 'Status', key: 'status', headerClasses: 'right', sortable: true }
  ]"
  :tableData="[
    { name: 'John Doe', email: 'john@example.com', role: 'Developer', status: 'Active' },
    { name: 'Jane Smith', email: 'jane@example.com', role: 'Designer', status: 'Active' }
  ]"
  :enablePagination="true"
  :itemsPerPage="2"
  :currentPage="1"
  :totalItems="5"
/>

## Table with Custom Cell Rendering

This example demonstrates how to use slots to customize cell rendering.

```vue
<template>
  <OTable
    :headers="headers"
    :tableData="data"
  >
    <template #cell-status="{ rowData }">
      <span 
        class="status-badge"
        :class="{
          'active': rowData.status === 'Active',
          'away': rowData.status === 'Away',
          'inactive': rowData.status === 'Inactive'
        }"
      >
        {{ rowData.status }}
      </span>
    </template>
    
    <template #cell-actions="{ rowData }">
      <button class="action-btn edit" @click="editItem(rowData)">Edit</button>
      <button class="action-btn delete" @click="deleteItem(rowData)">Delete</button>
    </template>
  </OTable>
</template>

<script setup>
import { ref } from 'vue'

const headers = [
  { text: "Name", key: "name", sortable: true },
  { text: "Email", key: "email", sortable: true },
  { text: "Role", key: "role", sortable: true },
  { text: "Status", key: "status", sortable: true },
  { text: "Actions", key: "actions" }
]

const data = [
  { name: "John Doe", email: "john@example.com", role: "Developer", status: "Active" },
  { name: "Jane Smith", email: "jane@example.com", role: "Designer", status: "Active" },
  { name: "Bob Johnson", email: "bob@example.com", role: "Manager", status: "Away" },
  { name: "Alice Brown", email: "alice@example.com", role: "Developer", status: "Inactive" }
]

const editItem = (item) => {
  console.log('Edit item:', item)
}

const deleteItem = (item) => {
  console.log('Delete item:', item)
}
</script>

<style>
.status-badge {
  display: inline-block;
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: bold;
}

.status-badge.active {
  background-color: #d4edda;
  color: #155724;
}

.status-badge.away {
  background-color: #fff3cd;
  color: #856404;
}

.status-badge.inactive {
  background-color: #f8d7da;
  color: #721c24;
}

.action-btn {
  margin: 0 4px;
  padding: 4px 8px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 12px;
}

.action-btn.edit {
  background-color: #cce5ff;
  color: #004085;
}

.action-btn.delete {
  background-color: #f8d7da;
  color: #721c24;
}
</style>
```

<OTable
  :headers="[
    { text: 'Name', key: 'name', sortable: true },
    { text: 'Email', key: 'email', sortable: true },
    { text: 'Role', key: 'role', sortable: true },
    { text: 'Status', key: 'status', sortable: true },
    { text: 'Actions', key: 'actions' }
  ]"
  :tableData="[
    { name: 'John Doe', email: 'john@example.com', role: 'Developer', status: 'Active' },
    { name: 'Jane Smith', email: 'jane@example.com', role: 'Designer', status: 'Active' },
    { name: 'Bob Johnson', email: 'bob@example.com', role: 'Manager', status: 'Away' },
    { name: 'Alice Brown', email: 'alice@example.com', role: 'Developer', status: 'Inactive' }
  ]"
  :defaultCellWidth="'10rem'"
>
  <template #cell-status="{ rowData }">
    <span 
      class="status-badge"
      :class="{
        'active': rowData.status === 'Active',
        'away': rowData.status === 'Away',
        'inactive': rowData.status === 'Inactive'
      }"
    >
      {{ rowData.status }}
    </span>
  </template>
  
  <template #cell-actions="{ rowData }">
    <button class="action-btn edit">Edit</button>
    <button class="action-btn delete">Delete</button>
  </template>
</OTable>

<style>
.status-badge {
  display: inline-block;
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: bold;
}

.status-badge.active {
  background-color: #d4edda;
  color: #155724;
}

.status-badge.away {
  background-color: #fff3cd;
  color: #856404;
}

.status-badge.inactive {
  background-color: #f8d7da;
  color: #721c24;
}

.action-btn {
  margin: 0 4px;
  padding: 4px 8px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 12px;
}

.action-btn.edit {
  background-color: #cce5ff;
  color: #004085;
}

.action-btn.delete {
  background-color: #f8d7da;
  color: #721c24;
}
</style>

## Table with Server-Side Sorting and Pagination

This example demonstrates how to use the table with server-side sorting and pagination.

```vue
<template>
  <OTable
    :headers="headers"
    :tableData="data"
    :enablePagination="true"
    :itemsPerPage="10"
    :currentPage="currentPage"
    :totalItems="totalItems"
    :async="true"
    @onSort="handleSort"
    @onPageChange="handlePageChange"
  />
</template>

<script setup>
import { ref } from 'vue'

const headers = [
  { text: "Name", key: "name", classes: "center", sortable: true },
  { text: "Email", key: "email", sortable: true },
  { text: "Role", key: "role", sortable: true },
  { text: "Status", key: "status", headerClasses: "right", sortable: true }
]
</script>

<style>
.custom-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
}

.sort-icon {
  font-size: 14px;
}
</style>
```

<OTable
  :headers="[
    { text: 'Name', key: 'name' },
    { text: 'Email', key: 'email' },
    { text: 'Role', key: 'role' }
  ]"
  :tableData="[
    { name: 'John Doe', email: 'john@example.com', role: 'Developer' },
    { name: 'Jane Smith', email: 'jane@example.com', role: 'Designer' },
    { name: 'Bob Johnson', email: 'bob@example.com', role: 'Manager' }
  ]"
  :defaultCellWidth="'10rem'"
>
  <template #header-0="{ cell }">
    <div class="custom-header">
      <span>{{ cell.text }}</span>
      <span class="sort-icon">↑</span>
    </div>
  </template>
</OTable>

<style>
.custom-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
}

.sort-icon {
  font-size: 14px;
}
</style>

## Table with Data Transformation

This example demonstrates how to use the `domFunc` property to transform cell data before display.

```vue
<template>
  <OTable
    :headers="headers"
    :tableData="data"
  />
</template>

<script setup>
import { ref } from 'vue'

const formatDate = (dateString) => {
  if (!dateString) return '-'
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  })
}

const formatCurrency = (value) => {
  if (!value && value !== 0) return '-'
  return `$${parseFloat(value).toFixed(2)}`
}

const headers = [
  { text: "Name", key: "name" },
  { text: "Joined Date", key: "joinedDate", domFunc: formatDate },
  { text: "Salary", key: "salary", domFunc: formatCurrency, classes: ["right"] }
]

const data = [
  { name: "John Doe", joinedDate: "2022-01-15", salary: 75000 },
  { name: "Jane Smith", joinedDate: "2021-06-22", salary: 82000 },
  { name: "Bob Johnson", joinedDate: "2023-03-10", salary: 65000 },
  { name: "Alice Brown", joinedDate: "2022-11-05", salary: 78000 }
]
</script>
```

<OTable
  :headers="[
    { text: 'Name', key: 'name' },
    { 
      text: 'Joined Date', 
      key: 'joinedDate', 
      domFunc: (dateString) => {
        if (!dateString) return '-'
        const date = new Date(dateString)
        return date.toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'short',
          day: 'numeric'
        })
      } 
    },
    { 
      text: 'Salary', 
      key: 'salary', 
      domFunc: (value) => {
        if (!value && value !== 0) return '-'
        return `$${parseFloat(value).toFixed(2)}`
      },
      classes: ['right']
    }
  ]"
  :tableData="[
    { name: 'John Doe', joinedDate: '2022-01-15', salary: 75000 },
    { name: 'Jane Smith', joinedDate: '2021-06-22', salary: 82000 },
    { name: 'Bob Johnson', joinedDate: '2023-03-10', salary: 65000 },
    { name: 'Alice Brown', joinedDate: '2022-11-05', salary: 78000 }
  ]"
  :defaultCellWidth="'10rem'"
/>

## Table with Alternate colored rows & columns

This example demonstrates how to use the `domFunc` property to transform cell data before display.

```vue
<template>
  <OTable
    :headers="headers"
    :tableData="data"
    :isAlternateColumnColored="true"
    :isAlternateRowColored="true"
  />
</template>

<script setup>
import { ref } from 'vue'

const formatDate = (dateString) => {
  if (!dateString) return '-'
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  })
}

const formatCurrency = (value) => {
  if (!value && value !== 0) return '-'
  return `$${parseFloat(value).toFixed(2)}`
}

const headers = [
  { text: "Name", key: "name" },
  { text: "Joined Date", key: "joinedDate", domFunc: formatDate },
  { text: "Salary", key: "salary", domFunc: formatCurrency, classes: ["right"] }
]

const data = [
  { name: "John Doe", joinedDate: "2022-01-15", salary: 75000 },
  { name: "Jane Smith", joinedDate: "2021-06-22", salary: 82000 },
  { name: "Bob Johnson", joinedDate: "2023-03-10", salary: 65000 },
  { name: "Alice Brown", joinedDate: "2022-11-05", salary: 78000 }
]
</script>
```

<OTable
  :headers="[
    { text: 'Name', key: 'name' },
    { 
      text: 'Joined Date', 
      key: 'joinedDate', 
      domFunc: (dateString) => {
        if (!dateString) return '-'
        const date = new Date(dateString)
        return date.toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'short',
          day: 'numeric'
        })
      } 
    },
    { 
      text: 'Salary', 
      key: 'salary', 
      domFunc: (value) => {
        if (!value && value !== 0) return '-'
        return `$${parseFloat(value).toFixed(2)}`
      },
      classes: ['right']
    }
  ]"
  :tableData="[
    { name: 'John Doe', joinedDate: '2022-01-15', salary: 75000 },
    { name: 'Jane Smith', joinedDate: '2021-06-22', salary: 82000 },
    { name: 'Bob Johnson', joinedDate: '2023-03-10', salary: 65000 },
    { name: 'Alice Brown', joinedDate: '2022-11-05', salary: 78000 }
  ]"
  :defaultCellWidth="'10rem'"
  :isAlternateColumnColored="true"
  :isAlternateRowColored="true"
/>

## Table with Header & Body cell Alignment, with copy Body cell value

This example demonstrates how to use the `domFunc` property to transform cell data before display.

```vue
<template>
  <OTable
    :headers="headers"
    :tableData="data"
    :isAlternateColumnColored="true"
    :isAlternateRowColored="true"
  />
</template>

<script setup>
import { ref } from 'vue'

const formatDate = (dateString) => {
  if (!dateString) return '-'
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  })
}

const formatCurrency = (value) => {
  if (!value && value !== 0) return '-'
  return `$${parseFloat(value).toFixed(2)}`
}

const headers = [
  { text: "Name", key: "name", enableCopy: true, headerClasses: ['right-align'] },
  { text: "Joined Date", key: "joinedDate", domFunc: formatDate },
  { text: "Salary", key: "salary", domFunc: formatCurrency, classes: "right", classes:['right-align'] }
]

const data = [
  { name: "John Doe", joinedDate: "2022-01-15", salary: 75000 },
  { name: "Jane Smith", joinedDate: "2021-06-22", salary: 82000 },
  { name: "Bob Johnson", joinedDate: "2023-03-10", salary: 65000 },
  { name: "Alice Brown", joinedDate: "2022-11-05", salary: 78000 }
]
</script>
```

<OTable
  :headers="[
    { text: 'Name', key: 'name', enableCopy: true, headerClasses: ['right-align'] },
    { 
      text: 'Joined Date', 
      key: 'joinedDate', 
      domFunc: (dateString) => {
        if (!dateString) return '-'
        const date = new Date(dateString)
        return date.toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'short',
          day: 'numeric'
        })
      } 
    },
    { 
      text: 'Salary', 
      key: 'salary', 
      domFunc: (value) => {
        if (!value && value !== 0) return '-'
        return `$${parseFloat(value).toFixed(2)}`
      },
      classes: ['right-align'],
    }
  ]"
  :tableData="[
    { name: 'John Doe', joinedDate: '2022-01-15', salary: 75000 },
    { name: 'Jane Smith', joinedDate: '2021-06-22', salary: 82000 },
    { name: 'Bob Johnson', joinedDate: '2023-03-10', salary: 65000 },
    { name: 'Alice Brown', joinedDate: '2022-11-05', salary: 78000 }
  ]"
  :defaultCellWidth="'10rem'"
  :isAlternateColumnColored="true"
  :isAlternateRowColored="true"
/>
