

<template>
  <div>
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-3xl font-bold text-gray-900">My Venues</h1>
        <p class="mt-2 text-gray-600">
          View and manage your venues.
        </p>
      </div>

      <RouterLink
        to="/venue-owner/venues/new"
        class="rounded bg-green-700 px-4 py-2 text-white"
      >
        Add Venue
      </RouterLink>
    </div>

    <p v-if="loading" class="mt-6 text-gray-500">
      Loading venues...
    </p>

    <p v-else-if="error" class="mt-6 text-red-600">
      {{ error }}
    </p>

    <p v-else-if="venues.length === 0" class="mt-6 text-gray-500">
      No venues yet.
    </p>

    <div
      v-else
      class="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3"
    >
      <div
        v-for="venue in venues"
        :key="venue.id"
        class="overflow-hidden rounded-lg bg-white shadow"
      >
        <img
          :src="venue.coverImage"
          :alt="venue.name"
          class="h-44 w-full object-cover"
        />

        <div class="p-4">
          <h2 class="text-xl font-semibold text-gray-900">
            {{ venue.name }}
          </h2>

          <p class="mt-1 text-sm text-gray-500">
            {{ venue.city }}
          </p>

          <RouterLink
            :to="`/venue-owner/venues/${venue.id}`"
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
import {
  getMyVenues,
  getVenueImages
} from '../../services/venueService';

const venues = ref<any[]>([]);
const loading = ref(true);
const error = ref('');

const fallbackImage = '/venue-placeholder.jpg';

const getCoverImage = (images: any[]) => {
  if (!images || images.length === 0) {
    return fallbackImage;
  }

  const primary = images.find(
    (image) => image.primary || image.isPrimary
  );

  return primary?.imageUrl ||
    images[0].imageUrl ||
    fallbackImage;
};

onMounted(async () => {
  try {
    const venueList = await getMyVenues();

    venues.value = await Promise.all(
      venueList.map(async (venue: any) => {
        try {
          const images = await getVenueImages(venue.id);

          return {
            ...venue,
            coverImage: getCoverImage(images)
          };
        } catch (err) {
          return {
            ...venue,
            coverImage: fallbackImage
          };
        }
      })
    );

  } catch (err) {
    error.value = 'Could not load venues';
  } finally {
    loading.value = false;
  }
});
</script>




