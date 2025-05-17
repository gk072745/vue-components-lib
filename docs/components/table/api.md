# Table API Reference

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `headers` | Array | `[]` | Array of header objects that define the table columns |
| `tableData` | Array | `[]` | Array of data objects to be displayed in the table |
| `enableHover` | Boolean | `true` | Enables or disables the hover effect on table rows |
| `enableInfiniteScroll` | Boolean | `true` | Enables or disables the infinite scroll functionality |

### Header Object Properties

Each header object in the `headers` array can have the following properties:

| Property | Type | Description |
|----------|------|-------------|
| `text` | String | The display text for the header |
| `key` | String | The key to match with data objects |
| `classes` | String | CSS classes to apply to cells in this column |
| `headerClasses` | String | CSS classes to apply to the header cell |
| `domFunc` | Function | Optional function to transform cell data before display |

## Events

| Event | Payload | Description |
|-------|---------|-------------|
| `cellClicked` | `(rowData, cell)` | Emitted when a cell is clicked |
| `scrolledToEndInTable` | - | Emitted when the user scrolls to the bottom of the table |
| `onTableCellKeyDown` | `(event, rowData, cell)` | Emitted when a key is pressed while a cell has focus |
| `onTableCellBlur` | `(rowData, cell)` | Emitted when a cell loses focus |

## Slots

| Slot | Props | Description |
|------|-------|-------------|
| `cell-[key]` | `{ rowData, cell, tableCellClicked }` | Custom content for cells in the column with the specified key |
| `header-[index]` | `{ cell }` | Custom content for the header at the specified index |

### Example Usage

```vue
<template>
  <OTable 
    :headers="headers"
    :tableData="data"
    @cellClicked="handleCellClick"
    @scrolledToEndInTable="loadMoreData"
  >
    <!-- Custom cell rendering for the "action" column -->
    <template #cell-action="{ rowData }">
      <button @click="editItem(rowData)">Edit</button>
    </template>
    
    <!-- Custom header rendering -->
    <template #header-0="{ cell }">
      <div class="custom-header">{{ cell.text }}</div>
    </template>
  </OTable>
</template>

<script setup>
import { ref } from 'vue'

const headers = [
  { text: "Name", key: "name", classes: "center" },
  { text: "Email", key: "email" },
  { text: "Actions", key: "action", headerClasses: "right" }
]

const data = ref([
  { name: "John Doe", email: "john@example.com" },
  { name: "Jane Smith", email: "jane@example.com" }
])

const handleCellClick = (rowData, cell) => {
  console.log('Cell clicked:', rowData, cell)
}

const loadMoreData = () => {
  // Fetch more data and append to the data array
}

const editItem = (item) => {
  // Handle edit action
}
</script>
```
