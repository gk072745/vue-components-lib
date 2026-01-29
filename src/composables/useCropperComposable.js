import { ref } from 'vue';

export function useCropper() {
  const isModifyingCropperStencil = ref(false);
  const isStencilModified = ref(false);

  function updateCropperProps(key, value) {
    const state = {
      isModifyingCropperStencil,
      isStencilModified,
    };
    if (state[key] !== undefined) {
      state[key].value = value;
    }
  }

  return {
    isModifyingCropperStencil,
    isStencilModified,
    updateCropperProps,
  };
}
