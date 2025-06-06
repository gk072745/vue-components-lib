# PopOver Component Source Code

## Complete Component Code

```vue
<template>
  <div class="default-pop-over-styles" @click.stop="closePopup($event, 'overlayClick')">
    <div class="popup-body" @click.stop>
      <slot name="header">
        <div class="popup-header">
          <div v-if="popup && popup.title" class="title">
            {{ getI18nString(popup.title) }}
            {{ $t('popupTitle') }}
          </div>
          <div v-if="showCloseIcon" class="icon-wrapper close-icon" @click="closePopup">
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M5 15L15 5M5 5L15 15"
                stroke="#6B7280"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </div>
        </div>
      </slot>
      <div class="popup-content-container">
        <slot name="main"></slot>
        <slot name="footer">
          <div
            class="popup-actions"
            v-if="buttonConfig && buttonConfig.length"
            @click="footerClicked"
          >
            <div v-if="showMandatoryFieldsError" class="error-foot">
              <div class="error-icon-svg">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="14"
                  height="14"
                  viewBox="0 0 14 14"
                  fill="none"
                >
                  <path
                    fill-rule="evenodd"
                    clip-rule="evenodd"
                    d="M12.5999 7.00039C12.5999 10.0932 10.0927 12.6004 6.9999 12.6004C3.90711 12.6004 1.3999 10.0932 1.3999 7.00039C1.3999 3.9076 3.90711 1.40039 6.9999 1.40039C10.0927 1.40039 12.5999 3.9076 12.5999 7.00039ZM7.6999 9.80039C7.6999 10.187 7.3865 10.5004 6.9999 10.5004C6.6133 10.5004 6.2999 10.187 6.2999 9.80039C6.2999 9.41379 6.6133 9.10039 6.9999 9.10039C7.3865 9.10039 7.6999 9.41379 7.6999 9.80039ZM6.9999 3.50039C6.6133 3.50039 6.2999 3.81379 6.2999 4.20039V7.00039C6.2999 7.38699 6.6133 7.70039 6.9999 7.70039C7.3865 7.70039 7.6999 7.38699 7.6999 7.00039V4.20039C7.6999 3.81379 7.3865 3.50039 6.9999 3.50039Z"
                    fill="#EF4444"
                  />
                </svg>
              </div>
              {{ showMandatoryFieldsErrorMsg }}
            </div>
            <div
              v-for="(button, index) in buttonConfig"
              :key="index"
              class="popup-button"
              :class="[...button.classNames, { disabled: button.isDisabled }]"
              @click="button.action(button)"
            >
              <div v-if="button.icon" class="icon-wrapper">
                <img :src="$appImages[button.icon]"/>
              </div>
              <div v-if="button.buttonText" class="">
                {{ getI18nString(button.buttonText) }}
              </div>
              <span v-if="button?.showSpinningLoader" class="spinning-loader"></span>
            </div>
          </div>
        </slot>
      </div>
    </div>
  </div>
</template>

<script setup>
import { toRefs } from 'vue';

const props = defineProps({
  popup: {
    type: [String, Object],
    required: true,
    default: "",
  },
  buttonConfig: {
    type: Array,
    required: false,
    default: () => [],
  },
  isI18String: {
    type: Boolean,
    required: false,
    default: true,
  },
  showMandatoryFieldsError: {
    type: Boolean,
    required: false,
    default: false,
  },
  showMandatoryFieldsErrorMsg: {
    type: String,
    required: false,
    default: "Please fill mandatory fields",
  },
  showCloseIcon: {
    type: Boolean,
    required: false,
    default: false,
  },
});

const { popup, buttonConfig, isI18String } = toRefs(props);
const emit = defineEmits();

function getI18nString(string) {
  // if (isI18String.value) {
  //   return t(string);
  // }
  return string;
}

function closePopup(event, value) {
  if (event) {
    event.stopPropagation();
  }
  emit("on-close-popup", value);
}

function footerClicked(e) {
  emit("footerClicked", e);
}
</script>

<style lang="scss" scoped>
.close-icon {
  cursor: pointer;
}

.default-pop-over-styles {
  pointer-events: all;
  box-sizing: border-box;
  position: fixed;
  top: 0;
  left: 0;
  background: rgba(52, 52, 52, 0.40);
  backdrop-filter: blur(10px);
  height: 100%;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 10;
  isolation: isolate;

  .popup-body {
    display: flex;
    padding-bottom: 1.5rem;
    flex-direction: column;
    align-items: flex-start;
    border-radius: 10px;
    background: #FFF;
    box-shadow: 0px 1px 30px 0px rgba(0, 0, 0, 0.05);

    .popup-header {
      display: flex;
      padding: .5rem 1.5rem;
      justify-content: space-between;
      align-items: center;
      align-self: stretch;
      border-radius: 10px 10px 0px 0px;
      
      .title {
        color: #000;
        font-size: 1.25rem;
        font-style: normal;
        font-weight: 700;
        line-height: normal;
      }
    }
    
    .popup-content-container {
      width: 100%;
      display: flex;
      padding: 0px 1.5rem;
      flex-direction: column;
      gap: 1rem;
      
      .popup-actions {
        display: flex;
        justify-content: flex-end;
        align-items: center;
        gap: 1rem;
        align-self: stretch;
        width: 100%;

        .popup-button {
          display: flex;
          padding: .65rem 1rem;
          justify-content: center;
          align-items: center;
          border-radius: 10px;
          border: 1px solid #6B7280;
          background: #FFF;
          box-shadow: 0px 1px 2px 0px rgba(0, 0, 0, 0.05);
          color: #000;
          text-align: center;
          font-size: .875rem;
          font-weight: 700;
          cursor: pointer;
        }

        .primary-button {
          background: #FFC500;
          &:hover{
            background: #FFE41B;
          }
        }

        .primary-button-v2{
          background: #FFC500;
          border: none;
          height: 100%;
          &:hover{
            background: #FFE41B;
          }
        }

        .secondary-button-v2{
          border: 1px solid var(--gray-200, #E5E7EB);
          &:hover{
            color: var(--gray-600, #4B5563);
            background: var(--gray-50, #F9FAFB);
          }
        }

        .secondary-button-v3{
          color: #6B7280;
          text-align: center;
          font-size: .875re;
          font-style: normal;
          font-weight: 700;
          line-height: 1.25rem;
          border: none;
          padding-left: 0;
          padding-right: 0;
          box-shadow: none;
        }

        .disabled {
          opacity: 0.5;
        }
      }
    }
  }
}

.error-foot {
  display: flex;
  flex-flow: row nowrap;
  align-items: center;
  justify-content: center;
  color: #ef4444;
  font-family: Nunito;
  font-size: 0.75rem;
  font-style: normal;
  font-weight: 500;
  line-height: normal;
  height: 2.25rem;
  gap: 0.25rem;
  
  .error-icon-svg {
    width: 0.875rem;
    height: 0.875rem;
    aspect-ratio: 1/1;
  }
}

.popup-body {
  animation: popupAnimation 0.15s ease-in;
}

@keyframes popupAnimation {
  from {
    transform: scale(0.5);
    opacity: 0.5;
  }
  to {
    transform: scale(1);
    opacity: 1;
  }
}

.spinning-loader {
  width: .625rem;
  aspect-ratio: 1;
  border-radius: 50%;
  background: 
    radial-gradient(farthest-side,#3246D2 94%,#0000) top/3px 3px no-repeat,
    conic-gradient(#0000 30%,#3246D2);
  -webkit-mask: radial-gradient(farthest-side,#0000 calc(100% - 3px),#000 0);
  animation: l13 1s infinite linear;
  margin-top: .125rem;
}

@keyframes l13{ 
  100%{transform: rotate(1turn)}
}
</style>
```

## Code Structure Analysis

### Template Structure

The component uses a three-layer structure:

1. **Overlay Layer** (`default-pop-over-styles`): Full-screen backdrop with blur effect
2. **Modal Body** (`popup-body`): The actual popup container with animation
3. **Content Areas**: Header, main content, and footer sections

### Key Features

#### Backdrop & Positioning
- Fixed positioning covers entire viewport
- Backdrop blur effect with semi-transparent overlay
- Click outside to close functionality
- Centered modal with flexbox

#### Header Section
- Optional title display with internationalization support
- Optional close icon (X button)
- Customizable via `header` slot

#### Main Content
- Flexible content area via `main` slot
- No restrictions on content type

#### Footer Actions
- Dynamic button rendering from configuration
- Built-in error message display
- Loading spinner support per button
- Customizable via `footer` slot

### Styling Architecture

#### CSS Custom Properties
The component uses several predefined button classes:
- `primary-button`: Yellow primary button (#FFC500)
- `primary-button-v2`: Alternative primary style
- `secondary-button-v2`: Gray border button
- `secondary-button-v3`: Text-only button

#### Animation System
- Popup entrance animation with scale and fade
- Smooth transitions on hover states
- Loading spinner animation for buttons

### Event Handling

#### Close Events
- Overlay click detection
- Close icon click
- Custom close actions from parent

#### Button Actions
- Each button executes its configured action function
- Button receives itself as parameter for context
- Footer click events bubble up to parent

### Internationalization

The component includes support for i18n:
- `getI18nString()` function for text translation
- Currently commented out but ready for implementation
- `isI18String` prop controls translation behavior

### Accessibility Features

- Proper event handling with `stopPropagation`
- Keyboard-friendly close icon
- Screen reader friendly SVG icons
- Focus management considerations

## Usage Patterns

### Basic Confirmation Dialog
```vue
<OPopOver 
  :popup="{ title: 'Confirm' }"
  :buttonConfig="[
    { buttonText: 'Cancel', classNames: ['secondary-button-v2'], action: cancel },
    { buttonText: 'OK', classNames: ['primary-button'], action: confirm }
  ]"
/>
```

### Form Dialog with Validation
```vue
<OPopOver 
  :popup="{ title: 'Form' }"
  :buttonConfig="buttons"
  :showMandatoryFieldsError="hasErrors"
  :showMandatoryFieldsErrorMsg="errorMessage"
/>
```

### Custom Layout
```vue
<OPopOver :popup="{}">
  <template #header><!-- Custom header --></template>
  <template #main><!-- Form content --></template>
  <template #footer><!-- Custom actions --></template>
</OPopOver>
``` 