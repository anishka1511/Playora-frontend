<template>
  <div class="min-h-screen bg-gray-50 p-8">
    <h1 class="text-3xl font-bold text-gray-900">
      Hi {{ authStore.user?.name }}, welcome back! 👋
    </h1>

    <p class="mt-2 text-gray-600">
      Ready to play today?
    </p>
  </div>
</template>



<script setup lang="ts">
import { useAuthStore } from '../stores/authStore';

const authStore = useAuthStore();
</script>