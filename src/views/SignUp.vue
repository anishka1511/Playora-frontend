
<template>
    <main class="flex flex-col items-center justify-center min-h-screen bg-gray-100">
    <div class="w-full max-w-md p-8 bg-white rounded-lg shadow-md">
      <h1 class="text-2xl font-bold mb-6 text-center text-black text-3xl">Create Your Account</h1>
      <SignupForm />
    </div>
  </main>
</template>

<script setup lang="ts">
import SignupForm from '../components/auth/SignupForm.vue';

</script>