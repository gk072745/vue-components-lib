<template>
  <div v-if="buttons.length > 0" class="floating-nav-buttons">
    <a
      v-for="button in buttons"
      :key="button.link"
      :href="button.link"
      class="floating-nav-button"
      :title="button.label"
    >
      <span class="button-icon">{{ button.icon }}</span>
      <span class="button-label">{{ button.label }}</span>
    </a>
  </div>
</template>

<script setup>
import { computed } from "vue";
import { useRoute } from "vitepress";

const route = useRoute();

const buttons = computed(() => {
  const path = route.path;
  const buttonsList = [];

  // For composables guide
  if (path.includes("/setup/composables-guide")) {
    buttonsList.push({
      label: "View All Composables",
      link: "/components/composable/popup",
      icon: "🧩",
    });
  }

  // For component library usage
  if (path.includes("/setup/using-component-library")) {
    buttonsList.push({
      label: "Browse Components",
      link: "/components/",
      icon: "📦",
    });
  }

  // For getting started - show both
  if (path.includes("/setup/getting-started")) {
    buttonsList.push(
      {
        label: "Composables",
        link: "/setup/composables-guide",
        icon: "🧩",
      },
      {
        label: "Components",
        link: "/components/",
        icon: "📦",
      }
    );
  }

  // For project structure
  if (path.includes("/setup/project-structure")) {
    buttonsList.push(
      {
        label: "Components",
        link: "/components/",
        icon: "📦",
      },
      {
        label: "Composables",
        link: "/setup/composables-guide",
        icon: "🧩",
      }
    );
  }

  // For setup index
  if (path === "/setup/" || path === "/setup/index.html") {
    buttonsList.push(
      {
        label: "Components",
        link: "/components/",
        icon: "📦",
      },
      {
        label: "Composables",
        link: "/setup/composables-guide",
        icon: "🧩",
      }
    );
  }

  // For rem conversion
  if (path.includes("/setup/rem-conversion")) {
    buttonsList.push(
      {
        label: "Components",
        link: "/components/",
        icon: "📦",
      },
      {
        label: "Composables",
        link: "/setup/composables-guide",
        icon: "🧩",
      }
    );
  }

  return buttonsList;
});
</script>

<style lang="scss" scoped>
.floating-nav-buttons {
  position: fixed;
  bottom: 2rem;
  right: 2rem;
  z-index: 100;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.floating-nav-button {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1rem;
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-divider);
  border-radius: 0.5rem;
  color: var(--vp-c-text-1);
  text-decoration: none;
  font-size: 0.875rem;
  font-weight: 500;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  transition: all 0.2s ease;
  cursor: pointer;
  min-width: 140px;

  &:hover {
    background: var(--vp-c-bg-alt);
    border-color: var(--vp-c-brand);
    transform: translateY(-2px);
    box-shadow: 0 6px 16px rgba(0, 0, 0, 0.15);
  }

  .button-icon {
    font-size: 1.25rem;
    line-height: 1;
  }

  .button-label {
    white-space: nowrap;
  }
}

@media (max-width: 768px) {
  .floating-nav-buttons {
    bottom: 1rem;
    right: 1rem;
  }

  .floating-nav-button {
    padding: 0.625rem 0.875rem;
    font-size: 0.8125rem;
    min-width: 120px;
  }
}
</style>
