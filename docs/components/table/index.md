# Table Component

A versatile table component with dynamic headers, content, infinite scroll, sorting, pagination, and copy functionality.

## Overview

The Table component provides:

- **Dynamic header and cell rendering** with customizable styling
- **Grid-based layout** for modern, responsive design
- **Sorting functionality** with visual indicators and server-side support
- **Built-in pagination** with customizable page sizes
- **Copy to clipboard** functionality for specific columns
- **Infinite scroll** for large datasets
- **Alternate row/column coloring** for better readability
- **Keyboard navigation** and accessibility features
- **Event handling** for cell interactions and data operations

## When to Use

Use the Table component when you need to display tabular data with:

- Dynamic columns and rows
- Custom cell rendering and formatting
- Sorting and filtering capabilities
- Pagination for large datasets
- Copy functionality for user convenience
- Modern grid-based layout
- Server-side data operations
- Interactive cells with click and keyboard events
- Sortable columns
- Paginated data display
- Server-side data handling

## Key Features

### Core Functionality
- **Dynamic Headers**: Define columns with custom styling, sorting, and width specifications
- **Custom Cell Rendering**: Use slots to customize how cells are displayed
- **Data Transformation**: Apply functions to transform cell data before display
- **Grid Layout**: Modern CSS Grid-based layout for responsive design

### Advanced Features
- **Sorting**: Click column headers to sort data (client-side or server-side)
- **Pagination**: Built-in pagination controls with customizable page sizes
- **Copy Functionality**: Enable copy-to-clipboard for specific columns
- **Alternate Coloring**: Enhance readability with row and column color alternation
- **Async Mode**: Handle sorting and pagination on the server side

### User Experience
- **Infinite Scroll**: Load more data automatically when scrolling to the bottom
- **Hover Effects**: Visual feedback on interactive elements
- **Accessibility**: Keyboard navigation and focus management
- **Responsive Design**: Adapts to different screen sizes

## Quick Start

```vue
<template>
  <OTable
    :headers="headers"
    :tableData="data"
    :enablePagination="true"
    :itemsPerPage="10"
  />
</template>

<script setup>
const headers = [
  { text: "Name", key: "name", sortable: true, width: "200px" },
  { text: "Email", key: "email", enableCopy: true },
  { text: "Role", key: "role" }
]

const data = [
  { name: "John Doe", email: "john@example.com", role: "Developer" },
  { name: "Jane Smith", email: "jane@example.com", role: "Designer" }
]
</script>
```

## Header Configuration

Headers support various properties for customization:

```javascript
{
  text: "Column Name",        // Display text
  key: "dataKey",            // Data property key
  sortable: true,            // Enable sorting
  width: "200px",            // Column width
  enableCopy: true,          // Enable copy functionality
  classes: "center",         // CSS classes for cells
  headerClasses: "right",    // CSS classes for header
  domFunc: formatCurrency    // Data transformation function
}
```

## Events and Interactions

The component emits events for various user interactions:

- `cellClicked`: When a cell is clicked
- `onSort`: When a sortable header is clicked
- `onPageChange`: When pagination page changes
- `scrolledToEndInTable`: When reaching the bottom for infinite scroll

[API Reference →](./api)

[View Code →](./code)

[Interactive Demos →](./demo)
