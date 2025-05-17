# FileInput Component Code

::: warning Dependencies
This component requires:

- Vue 3 with Composition API
- BasicInput component for the input wrapper
:::

## Full Component Code

Due to the length of this component, only key sections are shown here. For the complete code, please refer to the source file.

```vue
<script setup>
import { ref, useAttrs, computed } from 'vue';
import BasicInput from './BasicInput.vue';

const emit = defineEmits([
  'prepend:click', 'prependInner:click', 'clear:click', 'append:click', 'appendInner:click',
  'update:modelValue', 'validate', 'focus', 'blur', 'input', 'change', 'keydown', 'keyup',
  'keypress', 'click', 'dblclick', 'mousedown', 'mouseup', 'mouseenter', 'mouseleave',
  'copy', 'cut', 'paste', 'compositionstart', 'compositionupdate', 'compositionend',
  'dragenter', 'dragover', 'dragleave', 'drop'
]);

const props = defineProps({
  label: {
    type: String,
    required: false,
    default: (props) => (props.multiple ? 'Upload your files' : 'Upload your file'),
  },
  maxFiles: { type: Number, required: false },
  maxSize: { type: Number, required: false },
  multiple: { type: Boolean, required: false, default: false },
  modelValue: { type: [Object, Array], required: false },
  value: [Object, Array],
  chip: { type: Boolean, required: false, default: false },
  persistentDetails: { type: Boolean, required: false, default: true },
  accept: { type: String, required: false },
});

// Use attributes passed to the component
const attrs = useAttrs();

// Internal state
const fileInputRef = ref(null);
const fileInputComponent = ref(null);
const isDragging = ref(false);

// Computed properties
const internalValue = computed({
  get: () => {
    if (props.modelValue !== undefined) return props.modelValue;
    if (props.value !== undefined) return props.value;
    return props.multiple ? [] : null;
  },
  set: (val) => {
    emit('update:modelValue', val);
  },
});

// Validation rules
const validationRules = computed(() => {
  const rules = [];
  
  // Add file count validation if maxFiles is set
  if (props.maxFiles && props.multiple) {
    rules.push({
      rule: 'custom',
      validator: (value) => {
        if (!value) return true;
        return Array.isArray(value) && value.length <= props.maxFiles;
      },
      message: `Maximum ${props.maxFiles} files allowed`,
    });
  }
  
  // Add file size validation if maxSize is set
  if (props.maxSize) {
    rules.push({
      rule: 'custom',
      validator: (value) => {
        if (!value) return true;
        if (props.multiple) {
          return Array.isArray(value) && value.every((file) => file.size <= props.maxSize);
        }
        return value.size <= props.maxSize;
      },
      message: `Maximum file size is ${formatFileSize(props.maxSize)}`,
    });
  }
  
  return rules;
});

// Methods
const triggerFileInput = () => {
  if (fileInputRef.value) {
    fileInputRef.value.click();
  }
};

const handleFileChange = (event) => {
  const files = event.target.files;
  if (!files || files.length === 0) return;
  
  if (props.multiple) {
    internalValue.value = Array.from(files);
  } else {
    internalValue.value = files[0];
  }
  
  // Reset the input to allow selecting the same file again
  if (fileInputRef.value) {
    fileInputRef.value.value = '';
  }
  
  emit('change', event);
};

const handleRemoveFile = (file) => {
  if (props.multiple) {
    internalValue.value = internalValue.value.filter((f) => f !== file);
  } else {
    internalValue.value = null;
  }
};

const handleClearClick = () => {
  internalValue.value = props.multiple ? [] : null;
  emit('clear:click');
};

// Drag and drop handlers
const handleDragEnter = (event) => {
  event.preventDefault();
  isDragging.value = true;
};

const handleDragOver = (event) => {
  event.preventDefault();
  isDragging.value = true;
};

const handleDragLeave = (event) => {
  event.preventDefault();
  isDragging.value = false;
};

const handleDrop = (event) => {
  event.preventDefault();
  isDragging.value = false;
  
  const files = event.dataTransfer.files;
  if (!files || files.length === 0) return;
  
  if (props.multiple) {
    internalValue.value = Array.from(files);
  } else {
    internalValue.value = files[0];
  }
  
  emit('drop', event);
};

// Helper functions
const formatFileSize = (bytes) => {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};

// Event delegation
const triggerEvent = (eventName, event) => {
  emit(eventName, event);
};
</script>

<template>
  <BasicInput
    ref="fileInputComponent"
    class="file-input-wrapper"
    v-bind="attrs"
    :label="label"
    :value="internalValue"
    :rules="validationRules"
    :persistentDetails="persistentDetails"
    :class="{ 'is-dragging': isDragging }"
    @prepend:click="triggerFileInput"
    @prependInner:click="triggerFileInput"
    @clear:click="handleClearClick"
  >
    <template #input-field>
      <input
        ref="fileInputRef"
        type="file"
        :multiple="multiple"
        :accept="accept"
        class="file-input"
        @change="handleFileChange"
      />
      <div
        class="file-input-placeholder"
        v-if="!(multiple ? internalValue?.length > 0 : internalValue)"
        @click="triggerFileInput"
      ></div>
      <div v-else class="file-input-selected-files" @click="triggerFileInput">
        <template v-if="chip">
          <template v-if="multiple">
            <div class="file-chip" v-for="file in internalValue" :key="file.name" @click.stop>
              <span class="file-name">{{ file.name }}</span>
              <button class="remove-btn" @click.stop="handleRemoveFile(file)">&times;</button>
            </div>
          </template>
          <div v-else class="file-chip" @click.stop>
            <span class="file-name">{{ internalValue?.name }}</span>
            <button class="remove-btn" @click.stop="handleRemoveFile(internalValue)">&times;</button>
          </div>
        </template>
        <template v-else>
          <template v-if="multiple">
            {{ internalValue?.map((file) => file.name)?.join(', ') }}
          </template>
          <template v-else> {{ internalValue?.name }} </template>
        </template>
      </div>
    </template>
    
    <!-- Slots for customization -->
    <template #prepend="{ props }">
      <slot name="prepend" :props="props">
        <!-- Default prepend icon -->
      </slot>
    </template>
    <template #append-inner="{ props }">
      <slot name="append-inner" :props="props">
        <!-- Default upload icon -->
      </slot>
    </template>
    <template #append="{ props }">
      <slot name="append" :props="props">
        <!-- Default append icon -->
      </slot>
    </template>
  </BasicInput>
</template>

<style scoped>
.file-input-wrapper {
  position: relative;
}

.file-input {
  position: absolute;
  width: 0;
  height: 0;
  opacity: 0;
  overflow: hidden;
}

.file-input-placeholder {
  width: 100%;
  height: 100%;
  cursor: pointer;
}

.file-input-selected-files {
  width: 100%;
  padding: 4px 0;
  cursor: pointer;
}

.is-dragging {
  border: 2px dashed #4a90e2;
  background-color: rgba(74, 144, 226, 0.1);
}

.file-chip {
  display: inline-flex;
  align-items: center;
  background-color: #f0f0f0;
  border-radius: 16px;
  padding: 4px 8px;
  margin: 2px;
  max-width: 100%;
}

.file-name {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  margin-right: 4px;
}

.remove-btn {
  background: none;
  border: none;
  cursor: pointer;
  font-size: 16px;
  padding: 0 4px;
  color: #666;
}

.remove-btn:hover {
  color: #ff0000;
}
</style>
```
