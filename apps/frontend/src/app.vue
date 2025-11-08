<script lang="ts" setup>
  import { Toaster } from "@shared/components/toast";
</script>

<template>
  <Toaster />
  <main class="bg-background">
    <RouterView />
  </main>
</template>
