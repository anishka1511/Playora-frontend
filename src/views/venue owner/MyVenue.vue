

<template>
  <div>
    <div class="flex items-center justify-between">
    <!-- <div class="flex  justify-between"> -->
      <div>
        <h1 class="page-header">My Venues</h1>
        <p class="mt-2 text-gray-600">
          View and manage your venues.
        </p>
      </div>

      <RouterLink
        to="/venue-owner/venues/new"
        class="green-button ">
        Add Venue
      </RouterLink>
    </div>

     <p v-if="loading" class="text-gray-500">Loading venue...</p>
    <p v-else-if="error" class="text-red-600">{{ error }}</p>



    <p v-else-if="venues.length === 0" class="mt-6 text-gray-500">
      No venues yet. Click "Add Venue" to create your first venue.
    </p>

    <div v-else class="mt-6 grid grid-cols-3 gap-5">
      <div
        v-for="venue in venues"
        :key="venue.id"
        class="overflow-hidden rounded-lg bg-white shadow"
      >
        <img
          :src="venue.coverImage "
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

//=============================================================================
onMounted(async () => {
  try {
    const venueList = await getMyVenues();

    venues.value = await Promise.all( //extra api call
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


  // const venueList = await getMyVenues();
  // const result = [];

  // for (const venue of venueList) {
  //   try {
  //     const images = await getVenueImages(venue.id);
  //     result.push({
  //       ...venue,
  //       coverImage: getCoverImage(images)
  //     });
  //   } catch (err) {
  //     result.push({
  //       ...venue,
  //       coverImage: fallbackImage
  //     });
  //   }
  // }

  // venues.value = result;
</script>




