<script setup>
import TreeRow from "./TreeRow.vue";
import { useVirtualTree } from "../composables/useVirtualTree";

/**
 * Virtual tree: roots loaded in chunks (optional) and children on expand.
 * Data: setNodes(roots) or loadNodeChunk(start, end) + loadChildren(node).
 * Optional: draggable (drag-and-drop + Ctrl+Up/Down).
 */
const props = defineProps({
  loadChildren: { type: Function, default: null },
  loadNodeChunk: { type: Function, default: null },
  chunkSize: { type: Number, default: 500 },
  draggable: { type: Boolean, default: false },
});

const emit = defineEmits(["load-children", "node-click", "node-move"]);

const {
  treeRef,
  viewportRef,
  visibleRows,
  spacerTopPx,
  spacerBottomPx,
  isChunkLoading,
  selectedId,
  setSelected,
  getDropTarget,
  moveNode,
  moveSelectedUp,
  moveSelectedDown,
  onScroll,
  toggleNode,
  expandIfCollapsed,
  expandAll,
  collapseAll,
  getExpandedIds,
  loadChunk,
  setNodes,
} = useVirtualTree(props);

function onToggle(nodeId) {
  toggleNode(nodeId, emit);
}

function onSelect(nodeId) {
  if (props.draggable) setSelected(nodeId);
}

function onExpandHover(nodeId) {
  if (props.draggable && nodeId) expandIfCollapsed(nodeId, emit);
}

async function onDrop(payload) {
  if (!props.draggable || !payload) return;
  const target = getDropTarget(
    payload.targetNodeId,
    payload.dropPosition,
    payload.insertAtParentLevel,
    payload.insertAsChild
  );
  if (target) await moveNode(payload.draggedNodeId, target, emit);
}

async function onKeydown(e) {
  if (!props.draggable) return;
  if (e.ctrlKey && e.key === "ArrowUp") {
    e.preventDefault();
    await moveSelectedUp(emit);
  } else if (e.ctrlKey && e.key === "ArrowDown") {
    e.preventDefault();
    await moveSelectedDown(emit);
  }
}

defineExpose({
  expandAll,
  collapseAll,
  getExpandedNodes: getExpandedIds,
  loadChunk,
  setNodes,
  isChunkLoading,
  selectedNodeId: selectedId,
  setSelectedNode: setSelected,
  moveNode,
});
</script>

<template>
  <!-- Root: tree container; viewport scrolls and shows virtual rows -->
  <div
    ref="treeRef"
    class="virtual-tree"
    :class="{ 'virtual-tree--draggable': draggable }"
  >
    <div
      ref="viewportRef"
      class="viewport"
      :tabindex="draggable ? 0 : -1"
      @scroll="onScroll"
      @keydown="onKeydown"
    >
      <div class="spacer" :style="{ height: spacerTopPx + 'px' }" />
      <TreeRow
        v-for="row in visibleRows"
        :key="row.id"
        :node="row"
        :selected="draggable && selectedId === row.id"
        :draggable="draggable"
        :is-last-sibling="row.isLastSibling"
        @toggle="onToggle"
        @select="onSelect"
        @drop="onDrop"
        @expand-hover="onExpandHover"
      />
      <div class="spacer" :style="{ height: spacerBottomPx + 'px' }" />
    </div>
  </div>
</template>

<style scoped lang="scss">
.virtual-tree {
  width: 100%;
  border: 1px solid #e0e0e0;
  border-radius: 4px;
  overflow: hidden;
  background: #fff;
  --viewport-height: 37.5rem;
  --row-height: 1.75rem;
  --row-gap: 0.5rem;
  --buffer: 5;
}

.viewport {
  height: var(--viewport-height, 37.5rem);
  overflow-y: auto;
  overflow-x: hidden;
  position: relative;
}

.viewport::-webkit-scrollbar {
  width: 0.5rem;
}
.viewport::-webkit-scrollbar-track {
  background: #f5f5f5;
}
.viewport::-webkit-scrollbar-thumb {
  background: #c0c0c0;
  border-radius: 4px;
}
.viewport::-webkit-scrollbar-thumb:hover {
  background: #a0a0a0;
}

.spacer {
  width: 100%;
  pointer-events: none;
}
</style>
