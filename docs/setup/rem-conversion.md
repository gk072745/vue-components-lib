# REM Conversion Utilities

The App.vue provides global REM to pixel conversion utilities that ensure consistent sizing across the application.

## How it Works

The app monitors the actual rendered size of `1rem` and provides conversion functions that work with the browser's current font settings.

## Usage

These utilities are provided globally via Vue's `provide/inject`:

```js
// In any component
import { inject } from 'vue'

const convertRemToPixels = inject('convertRemToPixels')
const convertPixelsToRem = inject('convertPixelsToRem')
const remToPixel = inject('remToPixel') // Current rem value in pixels

// Convert 2rem to pixels
const pixels = convertRemToPixels(2) // e.g., 32px if 1rem = 16px

// Convert 24px to rem
const rem = convertPixelsToRem(24) // e.g., 1.5rem if 1rem = 16px
```
