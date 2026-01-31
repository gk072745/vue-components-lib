<script setup>
import { computed, onUnmounted } from 'vue';

/**
 * Single row: label, chevron (if has children), expand/collapse.
 * When draggable: left of content = drop at parent level; center = as child; top/bottom edge = between rows.
 */
const props = defineProps({
  node: {
    type: Object,
    required: true,
  },
  selected: {
    type: Boolean,
    default: false,
  },
  draggable: {
    type: Boolean,
    default: false,
  },
  isLastSibling: {
    type: Boolean,
    default: false,
  },
});

const emit = defineEmits(['toggle', 'select', 'drop', 'expand-hover']);

/** Left padding in px from node level (16px per level). */
const indentPx = computed(() => props.node.level * 16);

/** Stops event bubbling and emits toggle so only the chevron toggles, not the row. */
function onChevronClick(e) {
  e.stopPropagation();
  emit('toggle', props.node.id);
}

/** Emits select when draggable; emits toggle when the node has children (row click expands/collapses). */
function onRowClick() {
  if (props.draggable) emit('select', props.node.id);
  if (props.node.hasChildren) emit('toggle', props.node.id);
}

/** Sets the dragged node id on dataTransfer so the drop target can resolve which node was dragged. */
function onDragStart(e) {
  if (!props.draggable) return;
  e.dataTransfer.setData('text/plain', props.node.id);
  e.dataTransfer.effectAllowed = 'move';
  e.dataTransfer.dropEffect = 'move';
}

const HOVER_EXPAND_MS = 300;
let hoverTimer = null;
let hoverNodeId = null;

/** Clears the hover-expand timeout and resets hover state so expand does not fire after leave. */
function clearHoverTimer() {
  if (hoverTimer) {
    clearTimeout(hoverTimer);
    hoverTimer = null;
  }
  hoverNodeId = null;
}

onUnmounted(clearHoverTimer);

/** Allows drop and shows move cursor; starts a short delay to emit expand-hover when over a collapsed node with children. */
function onDragOver(e) {
  if (!props.draggable) return;
  e.preventDefault();
  e.dataTransfer.dropEffect = 'move';
  if (props.node.hasChildren && !props.node.expanded) {
    if (hoverNodeId === props.node.id) return;
    clearHoverTimer();
    hoverNodeId = props.node.id;
    hoverTimer = setTimeout(() => {
      emit('expand-hover', props.node.id);
      clearHoverTimer();
    }, HOVER_EXPAND_MS);
  } else {
    clearHoverTimer();
  }
}

/** Clears the hover-expand timer when the pointer leaves the row. */
function onDragLeave() {
  clearHoverTimer();
}

const EDGE = 0.15;
const LAST_SIBLING_AFTER = 0.4;

/** Computes drop intent from pointer position (parent level vs child vs before/after) and emits drop with target and intent. */
function onDrop(e) {
  if (!props.draggable) return;
  e.preventDefault();
  const draggedId = e.dataTransfer.getData('text/plain');
  if (!draggedId || draggedId === props.node.id) return;

  const rect = e.currentTarget.getBoundingClientRect();
  const contentLeft = rect.left + indentPx.value;
  const ratioY = (e.clientY - rect.top) / rect.height;
  const leftOfContent = e.clientX < contentLeft;

  let insertAtParentLevel = false;
  let insertAsChild = false;
  let dropPosition = 'after';

  if (leftOfContent) {
    insertAtParentLevel = true;
    dropPosition = ratioY < 0.5 ? 'before' : 'after';
  } else {
    if (props.isLastSibling && ratioY > LAST_SIBLING_AFTER) {
      dropPosition = 'after';
    } else if (ratioY >= EDGE && ratioY <= 1 - EDGE) {
      insertAsChild = true;
      dropPosition = 'after';
    } else {
      dropPosition = ratioY < 0.5 ? 'before' : 'after';
    }
  }

  emit('drop', {
    draggedNodeId: draggedId,
    targetNodeId: props.node.id,
    dropPosition,
    insertAtParentLevel,
    insertAsChild,
  });
}
</script>

<template>
  <!-- Row root: receives click/drag events; padding-left indents by level. -->
  <div
    class="tree-row"
    :class="{ 'tree-row--selected': selected, 'tree-row--draggable': draggable }"
    :style="{ paddingLeft: indentPx + 'px' }"
    :draggable="draggable"
    @click="onRowClick"
    @dragstart="onDragStart"
    @dragover="onDragOver"
    @dragleave="onDragLeave"
    @drop="onDrop"
  >
    <!-- Inner content: chevron (or spacer), then label. Chevron rotates when expanded. -->
    <div class="tree-row-content">
      <span v-if="node.hasChildren" class="chevron" :class="{ expanded: node.expanded }" @click="onChevronClick">
        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M9 18L15 12L9 6"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </span>
      <span v-else class="chevron-spacer" />
      <span class="tree-label">{{ node.label }}</span>
    </div>
  </div>
</template>

<style scoped lang="scss">
/* Row container: fixed height from CSS var, gap below, no text selection; hover/selected states. */
.tree-row {
  height: var(--row-height, 28px);
  padding-bottom: var(--row-gap, 0.5rem);
  display: flex;
  align-items: center;
  padding-right: 0.5rem;
  cursor: pointer;
  user-select: none;
  transition: background-color 0.15s ease;
  position: relative;
  box-sizing: border-box;
}

.tree-row:hover {
  background-color: #f5f5f5;
}

.tree-row--selected {
  background-color: #e3f2fd;
}

.tree-row--selected:hover {
  background-color: #bbdefb;
}

/* When draggable, row shows grab cursor; grabbing while dragging. */
.tree-row--draggable {
  cursor: grab;
}

.tree-row--draggable:active {
  cursor: grabbing;
}

/* Flex container for chevron + label; label can shrink and ellipsis. */
.tree-row-content {
  display: flex;
  align-items: center;
  gap: 0.25rem;
  width: 100%;
  min-width: 0;
}

/* Chevron icon: fixed size, rotates 90deg when expanded. */
.chevron {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 1rem;
  height: 1rem;
  flex-shrink: 0;
  color: #666;
  transition: transform 0.2s ease;
  cursor: pointer;
}

.chevron:hover {
  color: #1976d2;
}

.chevron.expanded {
  transform: rotate(90deg);
}

.chevron svg {
  width: 0.875rem;
  height: 0.875rem;
}

/* Invisible spacer when node has no children so label alignment matches. */
.chevron-spacer {
  width: 1rem;
  height: 1rem;
  flex-shrink: 0;
}

/* Node label: fills remaining space, truncates with ellipsis. */
.tree-label {
  flex: 1;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 0.875rem;
  color: #333;
  line-height: 1.5;
}
</style>
