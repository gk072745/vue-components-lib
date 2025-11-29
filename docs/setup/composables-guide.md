# Composables Guide

This guide covers everything you need to know about Vue composables - what they are, when to use them, how to create them, and best practices.

## What Are Composables?

Composables are **reusable functions** that leverage Vue's Composition API to encapsulate and share **stateful logic** between components. They are the Vue 3 equivalent of mixins, but with better TypeScript support, clearer data flow, and no naming conflicts.

### Key Characteristics

- **Start with `use` prefix** by convention (e.g., `useCounter`, `useAuth`)
- **Return reactive state** and methods
- **Can be used in any component** via the `setup()` function or `<script setup>`
- **Composable functions can call other composables**

---

## Basic Example

Here's a simple example to help you understand how composables work:

### useCommonUtility

A simple composable for route navigation:

```js
// src/composable/useCommonUtility.js
import { useRouter } from "vue-router";

export function useCommonUtility() {
  const router = useRouter();

  const goToRoute = (route) => {
    router.push(route);
  };

  return {
    goToRoute,
  };
}
```

**Usage:**

```vue
<script setup>
import { useCommonUtility } from "@/composable/useCommonUtility";

const { goToRoute } = useCommonUtility();
</script>

<template>
  <div>
    <button @click="goToRoute('/dashboard')">Go to Dashboard</button>
  </div>
</template>
```

---

## Component Library Composables

Our component library includes several production-ready composables for common use cases:

📖 **View all composables documentation:** [Composables Documentation →](/components/composable/popup)

---

## Best Practices

1. **Single Responsibility** - Each composable should do one thing well
2. **Return Consistent API** - Keep return values predictable across similar composables
3. **Handle Cleanup** - Always clean up side effects (event listeners, timers, etc.) in `onUnmounted`
4. **Make Dependencies Explicit** - Accept reactive values as parameters rather than using `inject` for hidden dependencies
5. **Use Options Objects** - For multiple parameters, use an options object instead of many positional parameters
6. **Document Your Composables** - Add JSDoc comments explaining what the composable does and how to use it

---

## Summary

| Concept  | Description                                        |
| -------- | -------------------------------------------------- |
| **What** | Reusable functions with reactive state             |
| **When** | Sharing logic between components                   |
| **How**  | `use` prefix, return reactive refs/methods         |
| **Why**  | Better code organization, reusability, testability |

---

## Next Steps

- 📖 **View all composables:** [Composables Documentation →](/components/composable/popup)
- 📁 Learn about [Project Structure](/setup/project-structure)
- 🧩 Check out [Using the Component Library](/setup/using-component-library)
