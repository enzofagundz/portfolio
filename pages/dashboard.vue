<template>
  <div>
    <h1>Dashboard</h1>
  </div>
</template>

<script setup>
definePageMeta({
  title: "Dashboard",
  description: "This is the dashboard page",
  middleware: (to) => {
    if (import.meta.client && !useNuxtApp().isHydrating) {
      return navigateTo(useRouter().resolve(to.fullPath).href, { external: true });
    }
  },
});
</script>

<style></style>
