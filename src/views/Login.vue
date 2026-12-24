
<template>
    <main class="flex flex-col items-center justify-center min-h-screen bg-gray-100">
    <div class="w-full max-w-md p-8 bg-white rounded-lg shadow-md">
      <h1 class="text-2xl font-bold mb-6 text-center text-black text-3xl">Log In</h1>
      <LoginForm />
    </div>
  </main>
</template>

<script setup lang="ts">
import LoginForm from '../components/auth/LoginForm.vue';

</script>