# Virtual Tree Component Demo

This page demonstrates the Virtual Tree component with chunked roots and lazy children: **local** (in-memory) vs **backend** (simulated API), and **draggable** vs read-only.

## Intro

Roots load in **chunks**; **children** load on expand. Examples below: local (in-memory) vs backend (simulated API); draggable (reorder) vs read-only.

<script setup>
import { ref } from 'vue';

const CHUNK_SIZE = 500;
const TOTAL_ROOTS = 2000;

const makeRootNode = (i) => ({
  id: `root-${i}`,
  label: `Root ${i + 1}`,
  expanded: false,
  hasChildren: true,
  children: [],
});

const makeChildrenForNode = (parentId, parentLabel, count = 4) => {
  const children = [];
  for (let j = 1; j <= count; j++) {
    children.push({
      id: `${parentId}-child-${j}`,
      label: `${parentLabel} – Child ${j}`,
      expanded: false,
      hasChildren: j <= 2,
      children: [],
    });
  }
  return children;
};

// Local chunks + local children
const loadChunkLocal = async (startIndex, endIndex) => {
  const nodes = [];
  const endIdx = Math.min(endIndex, TOTAL_ROOTS);
  for (let i = startIndex; i < endIdx; i++) {
    nodes.push(makeRootNode(i));
  }
  return nodes;
};

const loadChildrenLocal = async (node) => {
  return makeChildrenForNode(node.id, node.label);
};

// Backend (simulated API delay)
const loadChunkBackend = async (startIndex, endIndex) => {
  await new Promise((r) => setTimeout(r, 280));
  const nodes = [];
  const endIdx = Math.min(endIndex, TOTAL_ROOTS);
  for (let i = startIndex; i < endIdx; i++) {
    nodes.push(makeRootNode(i));
  }
  return nodes;
};

const loadChildrenBackend = async (node) => {
  await new Promise((r) => setTimeout(r, 220));
  return makeChildrenForNode(node.id, node.label);
};

const treeLocalRef = ref(null);
const treeLocalNoDragRef = ref(null);
const treeBackendRef = ref(null);
const treeBackendNoDragRef = ref(null);

const handleNodeClick = (payload) => {
  console.log('Event: node-click', payload);
};

const handleLoadChildren = (payload) => {
  console.log('Event: load-children', payload);
};

const moveLog = ref([]);
const handleNodeMove = (payload) => {
  console.log('Event: node-move', payload);
  moveLog.value = [
    { ...payload, at: new Date().toLocaleTimeString() },
    ...moveLog.value,
  ].slice(0, 20);
};

const clearMoveLog = () => {
  moveLog.value = [];
};
</script>

## 1. Local chunks + local children — draggable

**Scale:** {{ TOTAL_ROOTS }} root nodes; each can have up to 4 children (loaded on expand). Chunk size: {{ CHUNK_SIZE }}.

**Use case:** In-memory or preloaded data with reorder. No network; good for file trees, categories, or any tree where data is already in the client and users can drag to reorder.

<div class="virtual-tree-demo draggable-layout">
  <div class="virtual-tree-demo-tree">
    <OVirtualTree
      ref="treeLocalRef"
      :chunk-size="CHUNK_SIZE"
      :load-node-chunk="loadChunkLocal"
      :load-children="loadChildrenLocal"
      draggable
      @node-click="handleNodeClick"
      @load-children="handleLoadChildren"
      @node-move="handleNodeMove"
    />
  </div>
  <div class="virtual-tree-demo-move-log">
    <div class="move-log-header">
      <span>Move log (last 20)</span>
      <button type="button" class="clear-btn" @click="clearMoveLog">Clear</button>
    </div>
    <ul v-if="moveLog.length" class="move-log-list">
      <li v-for="(entry, i) in moveLog" :key="i" class="move-log-item">
        <span class="move-log-time">{{ entry.at }}</span>
        <span class="move-log-detail">
          <strong>{{ entry.label }}</strong> ({{ entry.nodeId }}) →
          from <code>{{ entry.fromParentId ?? 'root' }}</code> [{{ entry.fromIndex }}]
          to <code>{{ entry.toParentId ?? 'root' }}</code> [{{ entry.toIndex }}]
        </span>
      </li>
    </ul>
    <p v-else class="move-log-empty">No moves yet. Drag or use Ctrl+↑/↓.</p>
  </div>
</div>

## 2. Local chunks + local children — read-only

Same data source as above but without reorder. Use when the tree is for navigation or display only.

<OVirtualTree
  ref="treeLocalNoDragRef"
  :chunk-size="CHUNK_SIZE"
  :load-node-chunk="loadChunkLocal"
  :load-children="loadChildrenLocal"
  @node-click="handleNodeClick"
  @load-children="handleLoadChildren"
/>

## 3. Backend chunks + backend children — draggable

Chunks and children are fetched with simulated API delay (~280ms / ~220ms). Server-backed tree with reorder; persist order via your backend.

<OVirtualTree
  ref="treeBackendRef"
  :chunk-size="CHUNK_SIZE"
  :load-node-chunk="loadChunkBackend"
  :load-children="loadChildrenBackend"
  draggable
  @node-click="handleNodeClick"
  @load-children="handleLoadChildren"
  @node-move="handleNodeMove"
/>

## 4. Backend chunks + backend children — read-only

Server-backed tree for browsing only (no reorder). Use when you need chunked + lazy loading from an API but users should not change the structure.

<OVirtualTree
  ref="treeBackendNoDragRef"
  :chunk-size="CHUNK_SIZE"
  :load-node-chunk="loadChunkBackend"
  :load-children="loadChildrenBackend"
  @node-click="handleNodeClick"
  @load-children="handleLoadChildren"
/>

<style scoped>
.virtual-tree-demo {
  margin: 1rem 0;
}

.draggable-layout {
  display: grid;
  grid-template-columns: 1fr 320px;
  gap: 1.5rem;
  align-items: start;
}

.virtual-tree-demo-tree {
  min-height: 20rem;
}

.virtual-tree-demo-move-log {
  border: 1px solid #e5e7eb;
  border-radius: 0.5rem;
  background: #f9fafb;
  padding: 1rem;
  max-height: 37.5rem;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.move-log-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.75rem;
  font-weight: 600;
  font-size: 0.875rem;
  color: #374151;
}

.clear-btn {
  padding: 0.25rem 0.5rem;
  font-size: 0.75rem;
  background: #e5e7eb;
  border: 1px solid #d1d5db;
  border-radius: 0.25rem;
  cursor: pointer;
  color: #4b5563;
}

.clear-btn:hover {
  background: #d1d5db;
}

.move-log-list {
  list-style: none;
  margin: 0;
  padding: 0;
  overflow-y: auto;
  flex: 1;
  min-height: 0;
}

.move-log-item {
  font-size: 0.75rem;
  padding: 0.5rem 0;
  border-bottom: 1px solid #e5e7eb;
  color: #6b7280;
  line-height: 1.4;
}

.move-log-item:last-child {
  border-bottom: none;
}

.move-log-time {
  display: block;
  font-weight: 500;
  color: #6366f1;
  margin-bottom: 0.25rem;
}

.move-log-detail code {
  background: #e5e7eb;
  padding: 0.0625rem 0.25rem;
  border-radius: 0.125rem;
  font-size: 0.7rem;
  color: #4b5563;
}

.move-log-empty {
  margin: 0;
  font-size: 0.8125rem;
  color: #9ca3af;
}
</style>
