# Project Structure

This guide provides a comprehensive overview of the Vue 3 boilerplate folder structure. Understanding this architecture will help you navigate and extend the codebase effectively.

## Overview

```
vue3-boilerplate/
├── public/                          # Static assets served as-is
│   └── favicon.ico
├── src/
│   ├── assets/                      # Processed assets (SCSS, images)
│   │   ├── scss/
│   │   │   ├── _variables.scss      # SCSS variables (colors, spacing, breakpoints)
│   │   │   ├── _typography.scss     # Font sizes, base HTML font scaling
│   │   │   ├── _mixins.scss         # Reusable SCSS mixins
│   │   │   └── global.scss          # Main stylesheet (imports all partials)
│   │   ├── images/                  # Image assets organized by feature
│   │   │   ├── icons/
│   │   │   ├── backgrounds/
│   │   │   └── [your images]
│   │   └── getAssets.js             # Image loader utility for dynamic imports
│   ├── components/                  # Reusable Vue components
│   │   ├── sharedComponents/        # Cross-project reusable components
│   │   │   ├── Button.vue
│   │   │   ├── Modal.vue
│   │   │   └── CircularProgressBar.vue
│   │   └── [FeatureName]/           # Feature-specific components
│   │       └── [ComponentName].vue
│   ├── composable/                  # Composition API utilities
│   │   ├── useAuth.js
│   │   ├── useLocalStorage.js
│   │   └── use[FeatureName].js
│   ├── locales/                     # Internationalization files
│   │   ├── en.json                  # English translations
│   │   ├── es.json                  # Spanish translations
│   │   └── [lang].json              # Additional languages
│   ├── network/                     # API layer
│   │   ├── appAxios.js              # Axios instance with base URL & interceptors
│   │   ├── api.js                   # HTTP method wrappers (GET, POST, PUT, DELETE)
│   │   ├── apiRoutes.js             # API endpoint URL definitions
│   │   └── project.service.js       # API call functions used by stores
│   ├── router/                      # Vue Router configuration
│   │   └── index.js                 # Route definitions and navigation guards
│   ├── stores/                      # Pinia state management
│   │   ├── auth.store.js            # Authentication state
│   │   ├── user.store.js            # User data state
│   │   └── [name].store.js          # Additional stores
│   ├── views/                       # Page-level components (route targets)
│   │   ├── HomeWrapper.vue
│   │   ├── LoginWrapper.vue
│   │   ├── DashboardWrapper.vue
│   │   └── [RouteName]Wrapper.vue
│   ├── Constants.js                 # Global constants (attached to window)
│   ├── i18n.js                      # i18n instance configuration
│   └── Provider.vue                 # App entry component (auth check, providers)
├── .env                             # Environment variables (VITE_API_BASE_URL)
├── .eslintrc.cjs                    # ESLint configuration
├── .prettierrc.json                 # Prettier configuration
├── index.html                       # Entry HTML file
├── jsConfig.json                    # JavaScript/path alias configuration
├── package.json                     # Dependencies and npm scripts
└── vite.config.js                   # Vite build configuration
```

---

## Assets Directory

The `assets/` folder contains all static resources that are processed by Vite during build.

### Structure

```
src/assets/
├── scss/
│   ├── _variables.scss      # SCSS variables
│   ├── _typography.scss     # Font and text styles
│   ├── _mixins.scss         # SCSS mixins
│   └── global.scss          # Main stylesheet (imports others)
├── images/
│   └── [your images]
└── getAssets.js             # Image loader utility
```

### SCSS Files

#### `_variables.scss`
Contains all SCSS variables used throughout the application:

```scss
// Colors
$primary-color: #3498db;
$secondary-color: #2ecc71;
$error-color: #e74c3c;
$warning-color: #f39c12;

// Spacing
$spacing-xs: 0.25rem;
$spacing-sm: 0.5rem;
$spacing-md: 1rem;
$spacing-lg: 1.5rem;
$spacing-xl: 2rem;

// Breakpoints
$breakpoint-sm: 576px;
$breakpoint-md: 768px;
$breakpoint-lg: 992px;
$breakpoint-xl: 1200px;

// Typography
$font-family-base: 'Inter', sans-serif;
$font-size-base: 1rem;
```

::: tip Underscore Convention
Files prefixed with `_` (underscore) are SCSS partials. They are not compiled directly but imported into other files.
:::

#### `_typography.scss`
Controls the base font sizing, which affects all `rem` units in the application:

```scss
html {
  // Base font size - affects all rem calculations
  // 62.5% = 10px (makes 1rem = 10px for easier calculations)
  font-size: 62.5%;
  
  @media (max-width: $breakpoint-md) {
    font-size: 56.25%; // Scales down on mobile
  }
}

body {
  font-family: $font-family-base;
  font-size: 1.6rem; // 16px
  line-height: 1.5;
}
```

#### `_mixins.scss`
Reusable SCSS patterns:

```scss
// Flexbox centering
@mixin flex-center {
  display: flex;
  justify-content: center;
  align-items: center;
}

// Responsive breakpoint
@mixin respond-to($breakpoint) {
  @media (max-width: $breakpoint) {
    @content;
  }
}

// Text truncation
@mixin truncate($lines: 1) {
  @if $lines == 1 {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  } @else {
    display: -webkit-box;
    -webkit-line-clamp: $lines;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
}

// Usage example:
// .my-class {
//   @include flex-center;
//   @include respond-to($breakpoint-md) {
//     flex-direction: column;
//   }
// }
```

#### `global.scss`
The main entry point that imports all other SCSS files:

```scss
// Import partials
@import 'variables';
@import 'typography';
@import 'mixins';

// Global styles
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

// Utility classes
.text-center { text-align: center; }
.text-left { text-align: left; }
.text-right { text-align: right; }

// Add more global styles...
```

### Image Management with `getAssets.js`

The `getAssets.js` utility provides a centralized way to import and use images:

```js
// src/assets/getAssets.js
const images = import.meta.glob('./images/**/*', { eager: true })

const appImages = {}

for (const path in images) {
  const key = path.replace('./images/', '').replace(/\.[^.]+$/, '')
  appImages[key] = images[path].default
}

export default appImages
```

**Using images in components:**

```vue
<script setup>
import { inject } from 'vue'

// Images are provided globally in Provider.vue
const appImages = inject('appImages')
</script>

<template>
  <img :src="appImages['logo']" alt="Logo" />
  <img :src="appImages['icons/arrow']" alt="Arrow" />
</template>
```

::: info Folder Organization
Organize images by feature or type:
```
images/
├── icons/
├── backgrounds/
├── avatars/
└── logos/
```
:::

---

## Components Directory

Contains all reusable Vue components.

### Structure

```
src/components/
├── sharedComponents/    # Cross-project reusable components
│   ├── Button.vue
│   ├── Modal.vue
│   └── CircularProgressBar.vue
├── HomePage/            # Components specific to HomePage
│   ├── HeroSection.vue
│   └── FeatureCard.vue
└── [FeatureName]/       # Group by feature
```

### Naming Convention

- **CapitalCase** for component files: `MyComponent.vue`
- Group components by:
  - **Route/Page**: Components used only on specific pages
  - **Feature**: Components related to specific features
  - **Shared**: Components used across multiple pages/features

### Shared Components

The `sharedComponents/` folder contains components that:
- Are not tied to any specific project
- Can be transferred to other projects
- Follow a consistent API and styling approach

**Example: Button Component**

```vue
<!-- src/components/sharedComponents/Button.vue -->
<script setup>
defineProps({
  variant: {
    type: String,
    default: 'primary',
    validator: (v) => ['primary', 'secondary', 'danger'].includes(v)
  },
  size: {
    type: String,
    default: 'md',
    validator: (v) => ['sm', 'md', 'lg'].includes(v)
  },
  disabled: {
    type: Boolean,
    default: false
  }
})

defineEmits(['click'])
</script>

<template>
  <button
    :class="['btn', `btn--${variant}`, `btn--${size}`]"
    :disabled="disabled"
    @click="$emit('click', $event)"
  >
    <slot />
  </button>
</template>

<style lang="scss" scoped>
.btn {
  border: none;
  border-radius: 0.4rem;
  cursor: pointer;
  font-weight: 500;
  transition: all 0.2s ease;

  &--primary {
    background: $primary-color;
    color: white;
  }

  &--sm { padding: 0.4rem 0.8rem; font-size: 1.2rem; }
  &--md { padding: 0.8rem 1.6rem; font-size: 1.4rem; }
  &--lg { padding: 1.2rem 2.4rem; font-size: 1.6rem; }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
}
</style>
```

---

## Composable Directory

Contains reusable composition functions (composables) that encapsulate and share stateful logic.

### Structure

```
src/composable/
├── useAuth.js           # Authentication logic
├── useLocalStorage.js   # LocalStorage utilities
├── useDebounce.js       # Debounce utility
└── useApi.js            # API fetch wrapper
```

### What Are Composables?

Composables are functions that leverage Vue's Composition API to extract and reuse stateful logic. They:
- Start with `use` prefix by convention
- Return reactive state and methods
- Can be used in any component

**Example: useLocalStorage**

```js
// src/composable/useLocalStorage.js
import { ref, watch } from 'vue'

export function useLocalStorage(key, defaultValue) {
  // Get initial value from localStorage or use default
  const storedValue = localStorage.getItem(key)
  const data = ref(storedValue ? JSON.parse(storedValue) : defaultValue)

  // Watch for changes and sync to localStorage
  watch(data, (newValue) => {
    localStorage.setItem(key, JSON.stringify(newValue))
  }, { deep: true })

  // Clear function
  const clear = () => {
    localStorage.removeItem(key)
    data.value = defaultValue
  }

  return { data, clear }
}
```

**Usage in component:**

```vue
<script setup>
import { useLocalStorage } from '@/composable/useLocalStorage'

const { data: theme, clear } = useLocalStorage('theme', 'light')

const toggleTheme = () => {
  theme.value = theme.value === 'light' ? 'dark' : 'light'
}
</script>
```

::: tip Learn More
For a comprehensive guide on creating and using composables, see the [Composables Guide](/setup/composables-guide).
:::

---

## Locales Directory (i18n)

Contains translation files for internationalization.

### Structure

```
src/locales/
├── en.json    # English translations
├── es.json    # Spanish translations
├── jp.json    # Japanese translations
└── ...
```

### Translation File Format

```json
// src/locales/en.json
{
  "common": {
    "save": "Save",
    "cancel": "Cancel",
    "delete": "Delete",
    "loading": "Loading..."
  },
  "auth": {
    "login": "Log In",
    "logout": "Log Out",
    "email": "Email Address",
    "password": "Password",
    "forgotPassword": "Forgot Password?"
  },
  "errors": {
    "required": "This field is required",
    "invalidEmail": "Please enter a valid email"
  }
}
```

### Adding a New Language

1. Create a new JSON file (e.g., `fr.json`)
2. Copy the structure from `en.json`
3. Translate all values
4. Import in `i18n.js`:

```js
// src/i18n.js
import { createI18n } from 'vue-i18n'
import en from './locales/en.json'
import es from './locales/es.json'
import fr from './locales/fr.json' // Add new import

const i18n = createI18n({
  locale: 'en',
  fallbackLocale: 'en',
  messages: {
    en,
    es,
    fr // Add new language
  }
})

export default i18n
```

### Using Translations

```vue
<template>
  <button>{{ $t('common.save') }}</button>
  <p>{{ $t('auth.login') }}</p>
</template>

<script setup>
import { useI18n } from 'vue-i18n'

const { t, locale } = useI18n()

// Change language
const switchLanguage = (lang) => {
  locale.value = lang
}

// Use in script
console.log(t('common.loading'))
</script>
```

---

## Network Directory

Contains all API-related code with a clean separation of concerns.

### Structure

```
src/network/
├── appAxios.js         # Axios instance configuration
├── api.js              # Generic HTTP methods wrapper
├── apiRoutes.js        # API endpoint definitions
└── project.service.js  # API call functions
```

### `appAxios.js` - Axios Instance

```js
// src/network/appAxios.js
import axios from 'axios'

const appAxios = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json'
  }
})

// Request interceptor - add auth token
appAxios.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('authToken')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => Promise.reject(error)
)

// Response interceptor - handle errors
appAxios.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Handle unauthorized (e.g., redirect to login)
      localStorage.removeItem('authToken')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

export default appAxios
```

### `api.js` - HTTP Method Wrappers

```js
// src/network/api.js
import appAxios from './appAxios'

export const GET = async (url, params = {}) => {
  const response = await appAxios.get(url, { params })
  return response.data
}

export const POST = async (url, data = {}) => {
  const response = await appAxios.post(url, data)
  return response.data
}

export const PUT = async (url, data = {}) => {
  const response = await appAxios.put(url, data)
  return response.data
}

export const DELETE = async (url) => {
  const response = await appAxios.delete(url)
  return response.data
}

export const PATCH = async (url, data = {}) => {
  const response = await appAxios.patch(url, data)
  return response.data
}
```

### `apiRoutes.js` - Endpoint Definitions

```js
// src/network/apiRoutes.js
export const API_ROUTES = {
  // Authentication
  AUTH: {
    LOGIN: '/auth/login',
    LOGOUT: '/auth/logout',
    REFRESH: '/auth/refresh',
    REGISTER: '/auth/register'
  },
  
  // Users
  USERS: {
    LIST: '/users',
    DETAIL: (id) => `/users/${id}`,
    UPDATE: (id) => `/users/${id}`,
    DELETE: (id) => `/users/${id}`
  },
  
  // Projects
  PROJECTS: {
    LIST: '/projects',
    CREATE: '/projects',
    DETAIL: (id) => `/projects/${id}`
  },
  
  // External APIs (full URLs)
  EXTERNAL: {
    WEATHER: 'https://api.weather.com/v1/current'
  }
}
```

### `project.service.js` - API Service Functions

```js
// src/network/project.service.js
import { GET, POST, PUT, DELETE } from './api'
import { API_ROUTES } from './apiRoutes'

// Handle 401 errors
const handle401 = () => {
  localStorage.removeItem('authToken')
  window.location.href = '/login'
}

// Auth Services
export const loginUser = async (credentials) => {
  try {
    return await POST(API_ROUTES.AUTH.LOGIN, credentials)
  } catch (error) {
    if (error.response?.status === 401) {
      throw new Error('Invalid credentials')
    }
    throw error
  }
}

export const logoutUser = async () => {
  return await POST(API_ROUTES.AUTH.LOGOUT)
}

// User Services
export const fetchUsers = async (params) => {
  return await GET(API_ROUTES.USERS.LIST, params)
}

export const fetchUserById = async (id) => {
  return await GET(API_ROUTES.USERS.DETAIL(id))
}

export const updateUser = async (id, data) => {
  return await PUT(API_ROUTES.USERS.UPDATE(id), data)
}

export const deleteUser = async (id) => {
  return await DELETE(API_ROUTES.USERS.DELETE(id))
}

// Project Services
export const fetchProjects = async () => {
  return await GET(API_ROUTES.PROJECTS.LIST)
}

export const createProject = async (data) => {
  return await POST(API_ROUTES.PROJECTS.CREATE, data)
}
```

**Usage in stores or components:**

```js
import { fetchUsers, updateUser } from '@/network/project.service'

// In a Pinia store action
async fetchAllUsers() {
  this.loading = true
  try {
    this.users = await fetchUsers({ page: 1, limit: 10 })
  } finally {
    this.loading = false
  }
}
```

---

## Router Directory

Contains Vue Router configuration.

### Structure

```
src/router/
└── index.js    # Main router configuration
```

### Router Configuration

```js
// src/router/index.js
import { createRouter, createWebHistory } from 'vue-router'

// Lazy load views for better performance
const HomeWrapper = () => import('@/views/HomeWrapper.vue')
const LoginWrapper = () => import('@/views/LoginWrapper.vue')
const DashboardWrapper = () => import('@/views/DashboardWrapper.vue')
const NotFoundWrapper = () => import('@/views/NotFoundWrapper.vue')

const routes = [
  {
    path: '/',
    name: 'Home',
    component: HomeWrapper,
    meta: { requiresAuth: false }
  },
  {
    path: '/login',
    name: 'Login',
    component: LoginWrapper,
    meta: { requiresAuth: false, guestOnly: true }
  },
  {
    path: '/dashboard',
    name: 'Dashboard',
    component: DashboardWrapper,
    meta: { requiresAuth: true }
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: NotFoundWrapper
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    return { top: 0 }
  }
})

// Navigation guards
router.beforeEach((to, from, next) => {
  const isAuthenticated = !!localStorage.getItem('authToken')
  
  if (to.meta.requiresAuth && !isAuthenticated) {
    next({ name: 'Login', query: { redirect: to.fullPath } })
  } else if (to.meta.guestOnly && isAuthenticated) {
    next({ name: 'Dashboard' })
  } else {
    next()
  }
})

export default router
```

---

## Stores Directory

Contains Pinia state management stores.

### Structure

```
src/stores/
├── auth.store.js      # Authentication state
├── user.store.js      # User data state
└── app.store.js       # App-wide state (theme, sidebar, etc.)
```

### Naming Convention

Files follow the pattern: `[name].store.js`

### Example Store

```js
// src/stores/auth.store.js
import { defineStore } from 'pinia'
import { loginUser, logoutUser } from '@/network/project.service'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null,
    token: localStorage.getItem('authToken') || null,
    loading: false,
    error: null
  }),

  getters: {
    isAuthenticated: (state) => !!state.token,
    currentUser: (state) => state.user
  },

  actions: {
    async login(credentials) {
      this.loading = true
      this.error = null
      
      try {
        const response = await loginUser(credentials)
        this.token = response.token
        this.user = response.user
        localStorage.setItem('authToken', response.token)
        return response
      } catch (error) {
        this.error = error.message
        throw error
      } finally {
        this.loading = false
      }
    },

    async logout() {
      try {
        await logoutUser()
      } finally {
        this.token = null
        this.user = null
        localStorage.removeItem('authToken')
      }
    },

    clearError() {
      this.error = null
    }
  }
})
```

**Usage in components:**

```vue
<script setup>
import { useAuthStore } from '@/stores/auth.store'
import { storeToRefs } from 'pinia'

const authStore = useAuthStore()
const { user, loading, isAuthenticated } = storeToRefs(authStore)

const handleLogin = async (credentials) => {
  await authStore.login(credentials)
}
</script>
```

---

## Views Directory

Contains page-level components that correspond to routes.

### Naming Convention

Files follow the pattern: `[RouteName]Wrapper.vue`

### Structure

```
src/views/
├── HomeWrapper.vue
├── LoginWrapper.vue
├── DashboardWrapper.vue
├── ProfileWrapper.vue
└── NotFoundWrapper.vue
```

### Example View

```vue
<!-- src/views/DashboardWrapper.vue -->
<script setup>
import { onMounted } from 'vue'
import { useAuthStore } from '@/stores/auth.store'
import DashboardHeader from '@/components/Dashboard/DashboardHeader.vue'
import DashboardStats from '@/components/Dashboard/DashboardStats.vue'
import DashboardChart from '@/components/Dashboard/DashboardChart.vue'

const authStore = useAuthStore()

onMounted(() => {
  // Fetch dashboard data when component mounts
})
</script>

<template>
  <div class="dashboard">
    <DashboardHeader :user="authStore.currentUser" />
    
    <main class="dashboard__content">
      <DashboardStats />
      <DashboardChart />
    </main>
  </div>
</template>

<style lang="scss" scoped>
.dashboard {
  min-height: 100vh;
  background: $background-color;

  &__content {
    padding: $spacing-lg;
    max-width: 1200px;
    margin: 0 auto;
  }
}
</style>
```

---

## Root Files

### `Provider.vue`

The main app entry component that:
- Checks authentication status
- Provides global dependencies (images, constants)
- Sets up app-wide providers

```vue
<!-- src/Provider.vue -->
<script setup>
import { provide, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import appImages from '@/assets/getAssets'
import constants from '@/Constants'

const router = useRouter()

// Provide globals
provide('appImages', appImages)
provide('constants', constants)

// Attach to window for non-Vue access
window.appImages = appImages
window.constants = constants

onMounted(() => {
  // Check auth status on app load
  const token = localStorage.getItem('authToken')
  if (!token && router.currentRoute.value.meta.requiresAuth) {
    router.push('/login')
  }
})
</script>

<template>
  <router-view />
</template>
```

### `Constants.js`

Centralized constants used throughout the app:

```js
// src/Constants.js
export default {
  // API
  PAGE_SIZE: 20,
  MAX_FILE_SIZE: 5 * 1024 * 1024, // 5MB
  
  // UI
  TOAST_DURATION: 3000,
  DEBOUNCE_DELAY: 300,
  
  // Validation
  PASSWORD_MIN_LENGTH: 8,
  USERNAME_MAX_LENGTH: 50,
  
  // Storage Keys
  STORAGE_KEYS: {
    AUTH_TOKEN: 'authToken',
    THEME: 'theme',
    LOCALE: 'locale'
  },
  
  // Status
  STATUS: {
    PENDING: 'pending',
    ACTIVE: 'active',
    COMPLETED: 'completed',
    CANCELLED: 'cancelled'
  }
}
```

### `i18n.js`

Vue-i18n configuration (see [Locales Directory](#locales-directory-i18n) for details).

---

## Summary

| Folder | Purpose | Naming Convention |
|--------|---------|-------------------|
| `assets/` | Static resources (SCSS, images) | Partials: `_name.scss` |
| `components/` | Reusable Vue components | `CapitalCase.vue` |
| `composable/` | Composition API utilities | `useName.js` |
| `locales/` | i18n translation files | `lang.json` |
| `network/` | API layer | Descriptive names |
| `router/` | Routing configuration | `index.js` |
| `stores/` | Pinia state stores | `name.store.js` |
| `views/` | Page components | `NameWrapper.vue` |

---

## Next Steps

- Learn how to integrate the component library → [Using the Component Library](/setup/using-component-library)
- Deep dive into composables → [Composables Guide](/setup/composables-guide)
- Explore available components → [Components](/components/)

