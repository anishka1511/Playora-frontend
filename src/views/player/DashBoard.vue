<template>
  <div>
    <h1 class="text-3xl font-bold text-gray-900">Venues</h1>
    <p class="mt-2 text-gray-600">Browse venues and open one to book a space.</p>

    <p v-if="loading" class="mt-6 text-gray-500">Loading venues...</p>
    <p v-else-if="error" class="mt-6 text-red-600">{{ error }}</p>
    <p v-else-if="venues.length === 0" class="mt-6 text-gray-500">No venues available.</p>

    <div v-else class="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
      <div
        v-for="venue in venues"
        :key="venue.id"
        class="overflow-hidden rounded-lg bg-white shadow"
      >
        <img
          :src="venue.coverImageUrl || fallbackImage"
          :alt="venue.name"
          class="h-44 w-full object-cover"
        />

        <div class="p-4">
          <h2 class="text-xl font-semibold text-gray-900">{{ venue.name }}</h2>
          <p class="mt-1 text-sm text-gray-500">{{ venue.city }}</p>

          <RouterLink
            :to="`/player/venues/${venue.id}`"
            class="mt-4 inline-block text-sm font-semibold text-green-700"
          >
            View Details
          </RouterLink>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { getAllVenues } from '../../services/venueService';

const venues = ref<any[]>([]);
const loading = ref(true);
const error = ref('');
const fallbackImage = '/venue-placeholder.jpg';

onMounted(async () => {
  try {
    venues.value = await getAllVenues();
  } catch (err) {
    error.value = 'Could not load venues';
  } finally {
    loading.value = false;
  }
});
</script>