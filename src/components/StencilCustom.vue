<script setup>
// vue imports
import { computed, defineProps, defineEmits, ref, inject } from 'vue';
// libraries
import { DraggableElement, DraggableArea, StencilPreview, ResizeEvent } from 'vue-advanced-cropper';

const cropperData = inject('cropperData');
const { updateCropperProps } = cropperData;

const props = defineProps({
  image: {
    type: Object,
  },
  coordinates: {
    type: Object,
  },
  transitions: {
    type: Object,
  },
  stencilCoordinates: {
    type: Object,
  },
});

const emit = defineEmits(['move', 'move-end', 'resize', 'resize-end']);

const style = computed(() => {
  const { height, width, left, top } = props.stencilCoordinates;
  const computedStyle = {
    width: `${width}px`,
    height: `${height}px`,
    transform: `translate(${left}px, ${top}px)`,
  };
  if (props.transitions && props.transitions.enabled) {
    computedStyle.transition = `${props.transitions.time}ms ${props.transitions.timingFunction}`;
  }
  return computedStyle;
});

function updateStencilModifiedState() {
  updateCropperProps('isStencilModified', true);
}

function onMove(moveEvent) {
  emit('move', moveEvent);
  updateCropperProps('isModifyingCropperStencil', true);
}

function onMoveEnd() {
  emit('move-end');
  updateStencilModifiedState();
  updateCropperProps('isModifyingCropperStencil', false);
}

const MIN_SIZE = 74; // 5rem in pixels

function onResize(dragEvent, corner) {
  updateCropperProps('isModifyingCropperStencil', true);
  const shift = dragEvent.shift();

  const current = props.stencilCoordinates;

  // Calculate what the new dimensions would be
  const newWidth =
    corner.includes('left') || corner.includes('right')
      ? current.width + (corner.includes('right') ? shift.left : -shift.left)
      : current.width;

  const newHeight =
    corner.includes('top') || corner.includes('bottom')
      ? current.height + (corner.includes('bottom') ? shift.top : -shift.top)
      : current.height;

  // Block resize if new size would be smaller than 5rem
  if (newWidth < MIN_SIZE || newHeight < MIN_SIZE) return;

  // Continue with normal resize logic
  const left = corner.includes('left') ? -shift.left : 0;
  const top = corner.includes('top') ? -shift.top : 0;
  const width = corner.includes('right') ? shift.left : -shift.left;
  const height = corner.includes('bottom') ? shift.top : -shift.top;

  emit(
    'resize',
    new ResizeEvent(
      {
        left,
        top,
        right: corner.includes('right') ? width : 0,
        bottom: corner.includes('bottom') ? height : 0,
      },
      {
        compensate: true,
      }
    )
  );
}

function onResizeEnd() {
  updateCropperProps('isModifyingCropperStencil', false);
  emit('resize-end');
  updateStencilModifiedState();
}
</script>

<template>
  <div class="circle-stencil" :style="style">
    <draggable-area @move="onMove" @move-end="onMoveEnd">
      <stencil-preview
        class="circle-stencil__preview"
        :image="image"
        :coordinates="coordinates"
        :width="stencilCoordinates.width"
        :height="stencilCoordinates.height"
        :transitions="transitions"
      />
      <!-- Resizable Corners -->
      <draggable-element
        v-for="corner in ['top-left', 'top-right', 'bottom-left', 'bottom-right']"
        :key="corner"
        class="resize-corner"
        :class="`resize-corner--${corner}`"
        @drag="(event) => onResize(event, corner)"
        @drag-end="onResizeEnd"
      ></draggable-element>
    </draggable-area>
  </div>
</template>

<style lang="scss">
.circle-stencil {
  border-radius: 1rem;
  //   border: 3px solid #ffffff00;
  cursor: move;
  position: absolute;
  box-sizing: border-box;

  &__preview {
    border-radius: 1rem;
    overflow: hidden;
  }

  .resize-corner {
    position: absolute;
    width: 2.5rem;
    height: 2.5rem;
    background: transparent;
    z-index: 2;
    cursor: pointer;
    border-radius: 1rem;
    border: 0.1875rem solid #ffffff;

    &--top-left {
      top: -2px;
      left: -2px;
      cursor: nw-resize;
      border-bottom: none;
      border-right: none;
      border-top-right-radius: 0;
      border-bottom-left-radius: 0;
    }

    &--top-right {
      top: -2px;
      right: -2px;
      cursor: ne-resize;
      border-bottom: none;
      border-left: none;
      border-top-left-radius: 0;
      border-bottom-right-radius: 0;
    }

    &--bottom-left {
      bottom: -2px;
      left: -2px;
      cursor: sw-resize;
      border-top: none;
      border-right: none;
      border-top-left-radius: 0;
      border-bottom-right-radius: 0;
    }

    &--bottom-right {
      bottom: -2px;
      right: -2px;
      cursor: se-resize;
      border-top: none;
      border-left: none;
      border-top-right-radius: 0;
      border-bottom-left-radius: 0;
    }
  }
}
</style>
