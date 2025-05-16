<template>
    <div
      class="custom-menu-container"
      ref="menuContainer"
      tabindex="0"
      @focusin="handleFocusIn"
      @focusout="handleFocusOut"
    >
      <!-- Trigger element using a slot -->
      <div
        ref="triggerEl"
        @click="triggerType === 'click' ? toggleMenu() : null"
        @mouseenter="triggerType === 'hover' ? openMenu() : null"
        @mouseleave="triggerType === 'hover' ? closeMenu() : null"
      >
        <slot name="trigger"></slot>
      </div>
  
      <!-- Menu content using teleport to move it to body for better positioning -->
      <Teleport to="body">
        <Transition name="menu-fade">
          <div
            v-if="isOpen"
            ref="menuEl"
            class="menu-content"
            :style="menuStyle"
            @mouseenter="triggerType === 'hover' ? openMenu() : null"
            @mouseleave="triggerType === 'hover' ? closeMenu() : null"
          >
            <slot name="content"></slot>
          </div>
        </Transition>
      </Teleport>
    </div>
  </template>
  
  <script setup>
  import { ref, computed, onMounted, onUnmounted, watch, nextTick, inject } from 'vue'
  
  // Props
  const props = defineProps({
    triggerType: {
      type: String,
      default: 'click', // 'click' or 'hover'
      validator: (value) => ['click', 'hover'].includes(value),
    },
    offset: {
      type: Array,
      default: () => [0, 5], // [x, y] offset
    },
    placement: {
      type: String,
      default: 'bottom', // 'top', 'bottom', 'left', 'right'
      validator: (value) =>
        [
          'top',
          'bottom',
          'left',
          'right',
          'top-start',
          'top-end',
          'bottom-start',
          'bottom-end',
        ].includes(value),
    },
    closeOnOutsideClick: {
      type: Boolean,
      default: true,
    },
    closeOnEsc: {
      type: Boolean,
      default: true,
    },
  })
  
  // Emits
  const emit = defineEmits(['open', 'close'])
  
  // Refs
  const menuContainer = ref(null)
  const triggerEl = ref(null)
  const menuEl = ref(null)
  const isOpen = ref(false)
  const hasFocus = ref(false)
  const timeoutId = ref(null)
  
  // Computed
  const menuStyle = computed(() => {
    if (!isOpen.value || !triggerEl.value) {
      return { display: 'none' }
    }
  
    return {
      position: 'absolute',
      ...calculatePosition(),
    }
  })
  
  // Methods
  const toggleMenu = () => {
    isOpen.value = !isOpen.value
  
    if (isOpen.value) {
      emit('open')
      nextTick(updatePosition)
      // Focus the menu container when opening
      nextTick(() => {
        if (menuContainer.value) {
          menuContainer.value.focus()
        }
      })
    } else {
      emit('close')
    }
  }
  
  const openMenu = () => {
    if (!isOpen.value) {
      isOpen.value = true
      emit('open')
      nextTick(updatePosition)
  
      // Focus the menu container when opening
      nextTick(() => {
        if (menuContainer.value) {
          menuContainer.value.focus()
        }
      })
    }
  }
  
  const closeMenu = () => {
    if (isOpen.value) {
      isOpen.value = false
      emit('close')
    }
  }
  
  const calculatePosition = () => {
    if (!triggerEl.value) return {}
  
    const triggerRect = triggerEl.value.getBoundingClientRect()
    const scrollTop = window.scrollY || document.documentElement.scrollTop
    const scrollLeft = window.scrollX || document.documentElement.scrollLeft
  
    // Use the injected rem-to-pixel conversion (fallback to document calculation if not available)
    const convertRemToPixels = inject('convertRemToPixels', null)
    const remToPixel = inject('remToPixel', ref(16))
  
    // Convert rem offsets to pixels
    const offsetX = convertRemToPixels
      ? convertRemToPixels(props.offset[0])
      : props.offset[0] * parseInt(getComputedStyle(document.documentElement).fontSize)
    const offsetY = convertRemToPixels
      ? convertRemToPixels(props.offset[1])
      : props.offset[1] * parseInt(getComputedStyle(document.documentElement).fontSize)
  
    const positions = {
      bottom: {
        top: `${triggerRect.bottom + scrollTop + offsetY}px`,
        left: `${triggerRect.left + scrollLeft + offsetX}px`,
      },
      top: {
        top: `${triggerRect.top + scrollTop - (menuEl.value?.offsetHeight || 0) - offsetY}px`,
        left: `${triggerRect.left + scrollLeft + offsetX}px`,
      },
      right: {
        top: `${triggerRect.top + scrollTop + offsetY}px`,
        left: `${triggerRect.right + scrollLeft + offsetX}px`,
      },
      left: {
        top: `${triggerRect.top + scrollTop + offsetY}px`,
        left: `${triggerRect.left + scrollLeft - (menuEl.value?.offsetWidth || 0) - offsetX}px`,
      },
      'bottom-start': {
        top: `${triggerRect.bottom + scrollTop + offsetY}px`,
        left: `${triggerRect.left + scrollLeft + offsetX}px`,
      },
      'bottom-end': {
        top: `${triggerRect.bottom + scrollTop + offsetY}px`,
        left: `${triggerRect.right + scrollLeft - (menuEl.value?.offsetWidth || 0) - offsetX}px`,
      },
      'top-start': {
        top: `${triggerRect.top + scrollTop - (menuEl.value?.offsetHeight || 0) - offsetY}px`,
        left: `${triggerRect.left + scrollLeft + offsetX}px`,
      },
      'top-end': {
        top: `${triggerRect.top + scrollTop - (menuEl.value?.offsetHeight || 0) - offsetY}px`,
        left: `${triggerRect.right + scrollLeft - (menuEl.value?.offsetWidth || 0) - offsetX}px`,
      },
    }
  
    return positions[props.placement] || positions['bottom']
  }
  
  const updatePosition = () => {
    if (menuEl.value && isOpen.value) {
      const style = calculatePosition()
      Object.assign(menuEl.value.style, style)
  
      // Check for overflow and adjust if needed
      nextTick(() => {
        if (!menuEl.value) return
  
        const menuRect = menuEl.value.getBoundingClientRect()
        const viewportWidth = window.innerWidth
        const viewportHeight = window.innerHeight
  
        // Adjust horizontal position if overflowing
        if (menuRect.right > viewportWidth) {
          // Get the safe margin in pixels using rem conversion (0.625rem default)
          const convertRemToPixels = inject('convertRemToPixels', null)
          const safeMargin = convertRemToPixels
            ? convertRemToPixels(0.625)
            : 0.625 * parseInt(getComputedStyle(document.documentElement).fontSize)
  
          menuEl.value.style.left = `${viewportWidth - menuRect.width - safeMargin}px`
        }
  
        // Adjust vertical position if overflowing
        if (menuRect.bottom > viewportHeight) {
          // Get the safe margin in pixels using rem conversion (0.625rem default)
          const convertRemToPixels = inject('convertRemToPixels', null)
          const safeMargin = convertRemToPixels
            ? convertRemToPixels(0.625)
            : 0.625 * parseInt(getComputedStyle(document.documentElement).fontSize)
  
          menuEl.value.style.top = `${viewportHeight - menuRect.height - safeMargin}px`
        }
      })
    }
  }
  
  // Focus handling
  const handleFocusIn = () => {
    hasFocus.value = true
  
    // Clear any pending timeout for close on focus out
    if (timeoutId.value) {
      clearTimeout(timeoutId.value)
      timeoutId.value = null
    }
  }
  
  const handleFocusOut = (event) => {
    // Use a timeout to check if focus moved to an element inside our component
    // This helps with the focus moving from one element to another within the menu
    timeoutId.value = setTimeout(() => {
      const newFocusElement = document.activeElement
      const menuElement = menuEl.value
      const containerElement = menuContainer.value
  
      // Check if the new focus is within our component or the menu
      if (
        containerElement &&
        !containerElement.contains(newFocusElement) &&
        menuElement &&
        !menuElement.contains(newFocusElement)
      ) {
        hasFocus.value = false
  
        // Only close if we are configured to close on outside clicks
        if (props.closeOnOutsideClick) {
          closeMenu()
        }
      }
    }, 0)
  }
  
  // Handle clicks outside the menu
  const handleOutsideClick = (event) => {
    if (
      props.closeOnOutsideClick &&
      isOpen.value &&
      menuEl.value &&
      triggerEl.value &&
      !menuEl.value.contains(event.target) &&
      !triggerEl.value.contains(event.target) &&
      !menuContainer.value.contains(event.target)
    ) {
      closeMenu()
    }
  }
  
  // Handle ESC key press
  const handleKeyDown = (event) => {
    if (props.closeOnEsc && isOpen.value && event.key === 'Escape') {
      closeMenu()
  
      // Return focus to the trigger
      if (triggerEl.value) {
        const focusableEl = triggerEl.value.querySelector(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
        )
        if (focusableEl) {
          focusableEl.focus()
        } else {
          triggerEl.value.focus()
        }
      }
    }
  }
  
  // Handle window resize to update position
  const handleResize = () => {
    if (isOpen.value) {
      updatePosition()
    }
  }
  
  // Handle scroll to update position
  const handleScroll = () => {
    if (isOpen.value) {
      updatePosition()
    }
  }
  
  // Lifecycle hooks
  onMounted(() => {
    document.addEventListener('click', handleOutsideClick)
    document.addEventListener('keydown', handleKeyDown)
    window.addEventListener('resize', handleResize)
    window.addEventListener('scroll', handleScroll)
  })
  
  onUnmounted(() => {
    document.removeEventListener('click', handleOutsideClick)
    document.removeEventListener('keydown', handleKeyDown)
    window.removeEventListener('resize', handleResize)
    window.removeEventListener('scroll', handleScroll)
  
    // Clear any pending timeouts
    if (timeoutId.value) {
      clearTimeout(timeoutId.value)
    }
  })
  
  // Watch for changes in placement to update position
  watch(
    () => props.placement,
    () => {
      if (isOpen.value) {
        nextTick(updatePosition)
      }
    },
  )
  
  // Expose methods for parent component
  defineExpose({
    isOpen,
    openMenu,
    closeMenu,
    toggleMenu,
  })
  </script>
  
  <style scoped>
  .custom-menu-container {
    position: relative;
    display: inline-block;
    outline: none; /* Remove the focus outline on the container */
  }
  
  .menu-content {
    z-index: 10;
    background-color: white;
    border-radius: 0.25rem;
    box-shadow: 0 0.125rem 0.5rem rgba(0, 0, 0, 0.15);
    padding: 0.5rem 0;
    min-width: 7.5rem;
    max-height: 18.75rem;
    overflow-y: auto;
  }
  
  .menu-fade-enter-active,
  .menu-fade-leave-active {
    transition:
      opacity 0.2s,
      transform 0.2s;
  }
  
  .menu-fade-enter-from,
  .menu-fade-leave-to {
    opacity: 0;
    transform: translateY(10px);
  }
  </style>
  