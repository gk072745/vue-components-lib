import { ref, onMounted, toRaw } from 'vue';

/**
 * Vue 3 Composable for handling drag and drop functionality
 * @param {Function} emit - The emit function from the component (optional)
 * @returns {Object} - Object containing reactive state and drag/drop methods
 */
export function useDragDrop(emit) {
  // Reactive state
  const dragEvent = ref(null);
  const _dragImage = ref(null);
  const prodDropped = ref(false);

  // Initialize drag image on mount
  onMounted(() => {
    _dragImage.value = new Image();
    _dragImage.value.src = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';
  });

  // Helper function to standardize drag or touch events
  const standardizeDragOrTouchEvent = (event) => {
    if (event.changedTouches && event.changedTouches[0]) {
      let changedTouches = event.changedTouches[0];
      let eventInfo = {
        clientX: changedTouches.clientX,
        clientY: changedTouches.clientY,
        force: changedTouches.force,
        identifier: changedTouches.identifier,
        pageX: changedTouches.pageX,
        pageY: changedTouches.pageY,
        radiusX: changedTouches.radiusX,
        radiusY: changedTouches.radiusY,
        rotationAngle: changedTouches.rotationAngle,
        screenX: changedTouches.screenX,
        screenY: changedTouches.screenY,
      };

      let eventObject = getDummyEvent(event, eventInfo);
      return eventObject;
    }

    return event;
  };

  // Helper function to create a dummy event object
  const getDummyEvent = (sourceEvent, eventInfo) => {
    let targetInfo = {};

    if (sourceEvent.altKey != null) targetInfo.altKey = sourceEvent.altKey;
    if (sourceEvent.bubbles != null) targetInfo.bubbles = sourceEvent.bubbles;
    if (sourceEvent.button != null) targetInfo.button = sourceEvent.button;
    if (sourceEvent.buttons != null) targetInfo.buttons = sourceEvent.buttons;
    if (sourceEvent.cancelable != null) targetInfo.cancelable = sourceEvent.cancelable;
    if (sourceEvent.cancelBubble != null) targetInfo.cancelBubble = sourceEvent.cancelBubble;
    if (sourceEvent.clientX != null) targetInfo.clientX = sourceEvent.clientX;
    if (sourceEvent.clientY != null) targetInfo.clientY = sourceEvent.clientY;
    if (sourceEvent.composed != null) targetInfo.composed = sourceEvent.composed;
    if (sourceEvent.ctrlKey != null) targetInfo.ctrlKey = sourceEvent.ctrlKey;
    if (sourceEvent.currentTarget != null) targetInfo.currentTarget = sourceEvent.currentTarget;
    if (sourceEvent.dataTransfer != null) targetInfo.dataTransfer = sourceEvent.dataTransfer;
    if (sourceEvent.defaultPrevented != null) targetInfo.defaultPrevented = sourceEvent.defaultPrevented;
    if (sourceEvent.detail != null) targetInfo.detail = sourceEvent.detail;
    if (sourceEvent.eventPhase != null) targetInfo.eventPhase = sourceEvent.eventPhase;
    if (sourceEvent.fromElement != null) targetInfo.fromElement = sourceEvent.fromElement;
    if (sourceEvent.isTrusted != null) targetInfo.isTrusted = sourceEvent.isTrusted;
    if (sourceEvent.layerX != null) targetInfo.layerX = sourceEvent.layerX;
    if (sourceEvent.layerY != null) targetInfo.layerY = sourceEvent.layerY;
    if (sourceEvent.metaKey != null) targetInfo.metaKey = sourceEvent.metaKey;
    if (sourceEvent.movementX != null) targetInfo.movementX = sourceEvent.movementX;
    if (sourceEvent.movementY != null) targetInfo.movementY = sourceEvent.movementY;
    if (sourceEvent.offsetX != null) targetInfo.offsetX = sourceEvent.offsetX;
    if (sourceEvent.offsetY != null) targetInfo.offsetY = sourceEvent.offsetY;
    if (sourceEvent.pageX != null) targetInfo.pageX = sourceEvent.pageX;
    if (sourceEvent.pageY != null) targetInfo.pageY = sourceEvent.pageY;
    if (sourceEvent.relatedTarget != null) targetInfo.relatedTarget = sourceEvent.relatedTarget;
    if (sourceEvent.returnValue != null) targetInfo.returnValue = sourceEvent.returnValue;
    if (sourceEvent.screenX != null) targetInfo.screenX = sourceEvent.screenX;
    if (sourceEvent.screenY != null) targetInfo.screenY = sourceEvent.screenY;
    if (sourceEvent.shiftKey != null) targetInfo.shiftKey = sourceEvent.shiftKey;
    if (sourceEvent.sourceCapabilities != null) targetInfo.sourceCapabilities = sourceEvent.sourceCapabilities;
    if (sourceEvent.srcElement != null) targetInfo.srcElement = sourceEvent.srcElement;
    if (sourceEvent.target != null) targetInfo.target = sourceEvent.target;
    if (sourceEvent.timeStamp != null) targetInfo.timeStamp = sourceEvent.timeStamp;
    if (sourceEvent.toElement != null) targetInfo.toElement = sourceEvent.toElement;
    if (sourceEvent.type != null) targetInfo.type = sourceEvent.type;
    if (sourceEvent.view != null) targetInfo.view = sourceEvent.view;
    if (sourceEvent.which != null) targetInfo.which = sourceEvent.which;
    if (sourceEvent.x != null) targetInfo.x = sourceEvent.x;
    if (sourceEvent.y != null) targetInfo.y = sourceEvent.y;

    return Object.assign(targetInfo, eventInfo);
  };

  // Handle drag start
  const dragImgStart = (ev, value) => {
    // value = freezeObj(value);
    if (ev.dataTransfer && _dragImage.value) {
      ev.dataTransfer.setDragImage(_dragImage.value, 0, 0);
    }

    let customEventObject = standardizeDragOrTouchEvent(ev);

    const payload = { value, event: customEventObject };
    onImgDragStart(payload);

    dragEvent.value = null;
    prodDropped.value = false;

    dragImgUpdate();

    return false;
  };

  // Handle drag update
  const dragImgUpdate = (ev, value) => {
    // value = freezeObj(value);
    if (dragEvent.value) {
      const payload = { value, event: dragEvent.value };
      onImgDrag(payload);
    }

    if (!prodDropped.value) {
      requestAnimationFrame(() => dragImgUpdate());
    }
  };

  // Handle drag
  const dragImg = (ev, value) => {
    // value = freezeObj(value);
    console.log('dragImg', value);
    if (ev.dataTransfer && _dragImage.value) {
      ev.dataTransfer.setDragImage(_dragImage.value, 0, 0);
    }

    let customEventObject = standardizeDragOrTouchEvent(ev);

    const payload = { value, event: customEventObject };

    dragEvent.value = ev;
    return false;
  };

  // Handle drop
  const dropImg = (ev, value) => {
    // value = freezeObj(value);
    let customEventObject = standardizeDragOrTouchEvent(ev);
    const payload = { value, event: customEventObject };
    prodDropped.value = true;
    onImgDrop(payload);
    return false;
  };

  // Event emitters
  const onImgDragStart = (payload) => {
    if (emit) {
      emit('dragstart', payload);
    }
  };

  const onImgDrag = (payload) => {
    if (emit) {
      emit('drag', payload);
    }
  };

  const onImgDrop = (payload) => {
    if (emit) {
      emit('dragend', payload);
    }
  };

  // Return public API
  return {
    dragEvent,
    prodDropped,
    dragImgStart,
    dragImgUpdate,
    dragImg,
    dropImg,
  };
}

export default useDragDrop;
