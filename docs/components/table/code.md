# Table Component Code

::: warning Dependencies
This component requires:

- Vue 3 with Composition API
- ScrollObserver component for infinite scroll functionality
:::

## Full Component Code

```vue
<script setup>
import { toRefs } from "vue";
import ScrollObserver from "./ScrollObserver.vue";

/**
 * OTable - A versatile table component with dynamic headers, content, and infinite scroll
 */
const emits = defineEmits([
  'cellClicked',
  'scrolledToEndInTable', 
  'onTableCellKeyDown', 
  'onTableCellBlur'
]);

const props = defineProps({
  /**
   * Array of header objects that define the table columns
   * @example [{ text: "Name", key: "name", classes: "center", headerClasses: "right" }]
   */
  headers: {
    type: Array,
    required: true,
    default: () => []
  },
  
  /**
   * Array of data objects to be displayed in the table
   * Each object should have keys matching the header keys
   */
  tableData: {
    type: Array,
    required: true,
    default: () => []
  },
  
  /**
   * Enables or disables the hover effect on table rows
   */
  enableHover: {
    type: Boolean,
    default: true
  },
  
  /**
   * Enables or disables the infinite scroll functionality
   */
  enableInfiniteScroll: {
    type: Boolean,
    default: true
  }
});

/**
 * Handles cell click events and emits data
 */
const tableCellClicked = (data, cell) => {
  emits('cellClicked', data, cell);
};

/**
 * Handles reaching the end of the table for infinite scroll
 */
function handelLoadMoreData(emit) {
  emit("scrolledToEndInTable");
}

/**
 * Handles keydown events on table cells
 */
function onTableCellKeyDown(event, rowData, cell) {
  emits('onTableCellKeyDown', event, rowData, cell);
}

/**
 * Handles blur events on table cells
 */
function onTableCellBlur(event, rowData, cell) {
  emits('onTableCellBlur', rowData, cell);
}
</script>

<template>
  <div class="table-wrapper">
    <table>
      <tbody>
        <tr 
          v-for="(rowData, rowIndex) in tableData" 
          :key="rowIndex"
          :class="{ 'hover-enabled': enableHover }"
        >
          <td
            v-for="(cell, cellIndex) in headers"
            :key="cellIndex"
            :class="cell.classes"
            @click.stop="tableCellClicked(rowData, cell)"
            tabindex="0"
            @keydown="onTableCellKeyDown($event, rowData, cell)"
            @blur="onTableCellBlur($event, rowData, cell)"
          >
            <slot 
              :name="'cell-' + cell.key" 
              :rowData="rowData" 
              :cell="cell" 
              :tableCellClicked="{ tableCellClicked }"
            >
              {{
                cell.domFunc
                  ? cell.domFunc(rowData[cell.key] ? rowData[cell.key] : "-")
                  : rowData[cell.key]
              }}
            </slot>
          </td>
        </tr>
      </tbody>
      <thead>
        <tr>
          <th
            v-for="(header, index) in headers"
            :key="index"
            :class="header.headerClasses"
          >
            <slot :name="'header-' + index" :cell="header">
              {{ header.text }}
            </slot>
          </th>
        </tr>
      </thead>
    </table>
    <ScrollObserver 
      v-if="enableInfiniteScroll"
      @scrolledToEnd="(...args) => handelLoadMoreData(emits)"
    />
  </div>
</template>

<style lang="scss" scoped>
.table-wrapper {
  width: 100%;
  height: 100%;
  overflow: auto;
  padding: 0 0.25rem;
  border-radius: 0.25rem;
  background: white;
  
  table {
    border-collapse: collapse;
    width: 100%;
    
    thead {
      width: 100%;
      position: sticky;
      top: 0;
      z-index: 1;
    }
    
    tr {
      th {
        padding: 0.5rem;
        text-align: left;
        color: black;
        font-size: 0.75rem;
        font-weight: 600;
        line-height: 138%;
        word-wrap: break-word;
        vertical-align: middle;
        text-transform: capitalize;
        
        &:first-child {
          padding-left: 1rem;
        }
        
        &:last-child {
          padding-right: 1rem;
        }
        
        &.center {
          text-align: center;
        }
        
        &.right {
          text-align: right;
        }
      }
      
      td {
        text-align: left;
        overflow: hidden;
        color: #B697ED;
        font-size: 0.875rem;
        font-weight: 600;
        line-height: 138%;
        height: 3.5rem;
        padding: 0 0.5rem;
        
        &:first-child {
          padding-left: 0.75rem;
        }
        
        &:last-child {
          padding-right: 0.75rem;
        }
        
        &.center {
          text-align: center;
        }
        
        &.right {
          text-align: right;
        }
      }
      
      &:has(th) {
        background-color: #B697ED;
      }
      
      &:has(td):nth-child(2n-1) {
        background: white;
      }
      
      &:has(td):nth-child(2n) {
        background: #D9D9D9;
      }
    }
    
    tbody {
      position: relative;
      
      tr {
        border-bottom: 0.0625rem solid #D9D9D9;
        background: white;
        
        &.hover-enabled:hover, &:hover {
          background: #CBB8ED;
          cursor: pointer;
        }
      }
    }
  }
  
  &::-webkit-scrollbar-thumb {
    background-color: #B697ED;
    border-radius: 1rem;
  }
}
</style>
```
