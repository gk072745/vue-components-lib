# Chat Components – Demo

```vue
<script setup>
import ChatViewWrapper from "@/components/ChatAgentComponents/ChatComponents/ChatViewWrapper.vue";
import DraggableChatBoxWrapper from "@/components/ChatAgentComponents/ChatComponents/DraggableChatBoxWrapper.vue";
</script>

<template>
  <section class="chat-shell-demo">
    <ChatViewWrapper />
    <DraggableChatBoxWrapper />
  </section>
</template>
```

## Live Preview

<ClientOnly>
  <section class="chat-shell-demo">
    <ChatViewWrapper />
    <DraggableChatBoxWrapper />
  </section>
</ClientOnly>

<style scoped>
.chat-shell-demo {
  height: 640px;
  padding: 1rem;
  border-radius: 1rem;
  border: 1px solid rgba(99, 102, 241, 0.12);
  background: linear-gradient(135deg, #eef2ff 0%, #f8fafc 50%, #ffffff 100%);
  overflow: hidden;
}
</style>
