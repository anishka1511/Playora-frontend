<template>
  <div>
    <h1 class="text-3xl font-bold text-gray-900">
      Hi {{ authStore.user?.name }}, welcome back!
    </h1>
    <p class="mt-2 text-gray-600">
      Check out your venues and manage your bookings efficiently.
    </p>

    <p v-if="loading" class="mt-6 text-gray-500">Loading stats...</p>
    <p v-else-if="error" class="mt-6 text-red-600">{{ error }}</p>

    <div v-else class="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
      <div class="rounded-lg bg-white p-5 shadow">
        <p class="text-sm text-gray-500">Venues</p>
        <p class="mt-2 text-3xl font-bold text-gray-900">{{ stats.venueCount }}</p>
      </div>

      <div class="rounded-lg bg-white p-5 shadow">
        <p class="text-sm text-gray-500">Spaces</p>
        <p class="mt-2 text-3xl font-bold text-gray-900">{{ stats.spaceCount }}</p>
      </div>

      <div class="rounded-lg bg-white p-5 shadow">
        <p class="text-sm text-gray-500">Total bookings</p>
        <p class="mt-2 text-3xl font-bold text-gray-900">{{ stats.totalBookings }}</p>
      </div>

      <div class="rounded-lg bg-white p-5 shadow">
        <p class="text-sm text-gray-500">Pending requests</p>
        <p class="mt-2 text-3xl font-bold text-gray-900">{{ stats.pendingRequests }}</p>
      </div>

      <div class="rounded-lg bg-white p-5 shadow">
        <p class="text-sm text-gray-500">Confirmed bookings</p>
        <p class="mt-2 text-3xl font-bold text-gray-900">{{ stats.confirmedBookings }}</p>
      </div>

      <div class="rounded-lg bg-white p-5 shadow">
        <p class="text-sm text-gray-500">Today's bookings</p>
        <p class="mt-2 text-3xl font-bold text-gray-900">{{ stats.todayBookings }}</p>
      </div>
    </div>

    <RouterLink
      to="/venue-owner/venues/new"
      class="mt-8 inline-block rounded bg-green-700 px-4 py-2 text-white"
    >
      Add Venue
    </RouterLink>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { useAuthStore } from '../../stores/authStore.ts';
import { getDashboardStats } from '../../services/venueService';

const authStore = useAuthStore();
const loading = ref(true);
const error = ref('');

const stats = ref({
  venueCount: 0,
  spaceCount: 0,
  totalBookings: 0,
  pendingRequests: 0,
  confirmedBookings: 0,
  todayBookings: 0
});

onMounted(async () => {
  try {
    stats.value = await getDashboardStats();
  } catch (err) {
    error.value = 'Could not load dashboard stats';
  } finally {
    loading.value = false;
  }
});
</script>