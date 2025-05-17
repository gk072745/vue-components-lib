# Tabs Component Code

::: warning Dependencies
This component requires:

- Vue 3 with Composition API
- Optional: i18n library if using translation keys
:::

## Full Component Code

```vue
<script setup>
import { toRefs } from "vue";
const props = defineProps({
  tabItems: {
    type: Array,
    required: false,
    default: () => [],
  },
  selected: {
    type: [Array, String],
    required: false,
    default: null,
  },
  multiple: {
    type: Boolean,
    required: false,
    default: false,
  },
  isLabeli18String: {
    type: Boolean,
    required: false,
    default: true,
  },
});
const { tabItems, selected, multiple } = toRefs(props);
const emit = defineEmits(["item:clicked"]);
function handleTabItemClick(item) {
  emit("item:clicked", item);
}
</script>
<template>
  <div class="basic-tabs-wrapper">
    <div class="overflow-container">
      <div
        v-for="item of tabItems"
        :key="item.value"
        class="tab"
        :class="{
          selected: multiple
            ? selected.includes(item.value)
            : selected === item.value,
        }"
        @click="handleTabItemClick(item)"
      >
        <slot name="tab-icon" :item="item">
          <template v-if="isLabeli18String && item.name">
            {{ $t(item.name) }}
          </template>
          <template v-else-if="item.name">
            {{ item.name }}
          </template>
          <div class="icon" v-else-if="item.icon" v-html="item.icon"></div>
        </slot>
      </div>
    </div>
  </div>
</template>
<style scoped lang="scss">
.basic-tabs-wrapper {
  display: flex;
  position: relative;
  overflow-x: hidden;
  width: 100%;
  .overflow-container {
    display: flex;
    align-items: center;
    justify-content: start;
    overflow-x: auto;
    width: 100%;
    scrollbar-width: none;
    -ms-overflow-style: none;
    &::-webkit-scrollbar {
      display: none;
    }
    .tab {
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 0.5rem 1rem;
      cursor: pointer;
      white-space: nowrap;
      border-bottom: 2px solid transparent;
      transition: all 0.2s ease-in-out;
      &.selected {
        border-bottom: 2px solid currentColor;
        font-weight: 600;
      }
      &:hover {
        background-color: rgba(0, 0, 0, 0.05);
      }
      .icon {
        display: flex;
        align-items: center;
        justify-content: center;
        svg {
          width: 1.25rem;
          height: 1.25rem;
        }
      }
    }
  }
}
</style>
```

## Usage Notes

### Tab Items Structure

The `tabItems` prop expects an array of objects with this structure:

```js
[
  {
    value: 'tab1', // Unique identifier for the tab
    name: 'Tab 1', // Display name or i18n key
    icon: '<svg>...</svg>' // Optional: SVG icon as string
  },
  // More tabs...
]
```

### Internationalization

When `isLabeli18String` is set to `true` (default), the component will attempt to translate tab names using the Vue i18n `$t` function. Make sure your i18n setup is properly configured.

### Multiple Selection

When `multiple` is set to `true`, the component allows multiple tabs to be selected simultaneously. In this mode, the `selected` prop should be an array of tab values.

### Custom Tab Content

Use the `tab-icon` slot to completely customize the appearance of each tab:

```vue
<OTabs :tabItems="tabs" :selected="selectedTab">
  <template #tab-icon="{ item }">
    <div class="custom-tab">
      <img :src="item.icon" v-if="item.icon" />
      <span>{{ item.name }}</span>
    </div>
  </template>
</OTabs>
```
