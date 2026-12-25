<template>
  <div class="flex h-screen overflow-hidden bg-gray-50">
    <SideBar />

    <main class="flex-1 overflow-y-auto p-8">
      <RouterView />
    </main>
  </div>
</template>

<script setup lang="ts">
import SideBar from '../../components/venueowner/SideBar.vue';
</script>